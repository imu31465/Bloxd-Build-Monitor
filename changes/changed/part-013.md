# Changed — Bundle Modifications Report (Part 013 / 073)

- **Updated at**: `2026-12-02T00:57 JST`
- **Part**: `13 / 73` (**297** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 012](part-012.md) · [Part 014 →](part-014.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/243.js` (2goem.1258214c → 1zrnn8.1a81ae0c · continued)

- **File**: `bundles/bloxd.io/chunks/js/243.js` (38 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9)

#### 28. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L488-L490` → after: `L476-L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L476-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/243.js#L476-L509) · [Before (L488-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/243.js#L488-L490)

```diff
-       var Hx, Ox, rx, Kx;
-       const hx = null !== (Hx = xx.minFilter) && void 0 !== Hx ? Hx : 9987;
-       return 9729 === (null !== (Ox = xx.magFilter) && void 0 !== Ox ? Ox : 9729) ? null !== (rx = gx[hx]) && void 0 !== rx ? rx : 3 : null !== (Kx = Cx[hx]) && void 0 !== Kx ? Kx : 4
+       let {
+         view: Me,
+         needsLogin: Pe,
+         busy: fe,
+         highlight: Qe,
+         onBuy: Fe
+       } = ee;
+       const {
+         t: ge
+       } = (0, Ne.A)();
+       return (0, ie.jsxs)("div", {
+         className: Ee()("NewPlayerDealPacks", Me.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
+         children: [Me.packs.map(((ee, Me) => (0, ie.jsxs)(Be.Fragment, {
+           children: [Me > 0 && (0, ie.jsx)("div", {
+             className: "NewPlayerDealDivider",
+             "aria-hidden": !0,
+ ... (18 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L492-L495` → after: `L511-L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L511-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/243.js#L511-L537) · [Before (L492-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/243.js#L492-L495)

```diff
-     const yx = {
-       33071: 0,
-       33648: 2
-     };
+   },
+   36230: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       e: () => ve,
+       f: () => Ae
+     });
+     Pe(36221);
+     var Be = Pe(4370),
+       fe = Pe(1729),
+       Ee = Pe(3168),
+       Ne = Pe(4362),
+       Qe = Pe(4332),
+       Fe = Pe(4365),
+       ge = Pe(4321),
+       Ue = Pe(1355),
+       Ke = Pe(1605),
+ ... (11 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L497-L499` → after: `L539-L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L539-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/243.js#L539-L543) · [Before (L497-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/243.js#L497-L499)

```diff
-     function vx(xx) {
-       var Hx;
-       return null !== (Hx = yx[null !== xx && void 0 !== xx ? xx : 10497]) && void 0 !== Hx ? Hx : 1
+     function De(ee, Me) {
+       null !== ee && (0, Re.w)(ee) || ((0, fe.reportAnalyticsClick)({
+         id: "store.purchase_done",
+         value: `self:${Me.pack.packageId}`
+       }), null !== ee && (0, Re.A)(ee), ve(Me.pack.gems))
```

#### 31. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L502-L503` → after: `L546-L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L546-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/243.js#L546-L564) · [Before (L502-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/243.js#L502-L503)

```diff
-     function xH(xx) {
-       return 9728 === xx.minFilter || 9729 === xx.minFilter
+     function be(ee, Me, Pe) {
+       const fe = (0, Re.e)(Me);
+       switch (ee.kind) {
+         case "completed":
+           De(fe, Pe);
+           break;
+         case "pending":
+         case "blocked":
+           Ee = ee.intentId, Ne = () => {
+             Oe.k.refresh(), De(fe, Pe)
+           }, Ie || (Ie = !0, re.listen()), re.follow(Ee, Ne);
+           break;
+         case "unknownPackage":
+           (0, Re.S)(Me, null);
+           break;
+         case "failed":
+ ... (3 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L507-L513` → after: `L568-L575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L568-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/243.js#L568-L575) · [Before (L507-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/243.js#L507-L513)

```diff
-       var Hx, Ox, rx;
-       const Kx = Float64Array.from(null !== (Hx = xx.scale) && void 0 !== Hx ? Hx : [1, 1, 1]);
-       return xx.hasCamera && (Kx[0] = -1), {
-         translation: Float64Array.from(null !== (Ox = xx.translation) && void 0 !== Ox ? Ox : [0, 0, 0]),
-         rotation: Float64Array.from(null !== (rx = xx.rotation) && void 0 !== rx ? rx : [0, 0, 0, 1]),
-         scale: Kx
-       }
+       Ke.NotificationProvider.showCustomPopup({
+         body: Me => (0, Se.jsx)(ne, {
+           gems: ee,
+           close: Me
+         }),
+         middleScreenPopupClassName: "NewPlayerDealAddedPopup",
+         disableExitButton: !0
+       })
```

#### 33. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L516` → after: `L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/243.js#L578) · [Before (L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/243.js#L516)

```diff
-     function OH(xx, Hx) {
+     function ne(ee) {
```

#### 34. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L518-L520` → after: `L580-L581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L580-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/243.js#L580-L581) · [Before (L518-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/243.js#L518-L520)

```diff
-         translation: Ox,
-         rotation: rx,
-         scale: Kx
+         gems: Me,
+         close: Pe
```

#### 35. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L522-L707` → after: `L583-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L583-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/243.js#L583-L602) · [Before (L522-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/243.js#L522-L707)

```diff
-       const hx = new Float32Array(16);
-       return (0, bx.b)(Kx, 0, rx, 0, Ox, 0, hx), Hx && (0, bx.l)(hx, Hx, 0, hx), hx
-     }
-     class rH {
-       constructor(xx, Hx, Ox, rx) {
-         this.model = xx, this.decode = Hx, this.fileInfo = Ox, this.uniqueRootUrl = rx, this.primitives = void 0, this.parents = new Map, this.uses = new Map, this.own = new Map;
-         const Kx = new Set,
-           hx = (Hx, Ox) => {
-             const rx = xx.nodes[Hx];
-             if (this.parents.has(rx)) throw new Qx.i(`/nodes/${Hx}: Invalid recursive node hierarchy`);
-             this.parents.set(rx, Ox);
-             const cx = null === rx.mesh ? [] : xx.meshes[rx.mesh].primitives,
-               Jx = cx.map((xx => {
-                 const Hx = cx.length > 1;
-                 return {
-                   name: Hx ? `${Bx(rx)}_primitive${xx.index}` : Bx(rx),
- ... (170 more removed lines; see GitHub link above)
+       const {
+         t: Be
+       } = (0, Ue.A)();
+       return (0, Se.jsxs)("div", {
+         className: "NewPlayerDealAdded",
+         children: [(0, Se.jsxs)("div", {
+           className: "NewPlayerDealAddedHead",
+           children: [(0, Se.jsx)(de.c, {
+             name: "circle-check"
+           }), (0, Se.jsx)(me.b, {
+             amount: Me
+           }), (0, Se.jsx)("span", {
+             children: Be("newPlayerDeal:added")
+           })]
+         }), (0, Se.jsx)(ie.o, {
+           className: "NewPlayerDealAddedOk",
+ ... (4 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L711-L925` → after: `L606-L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L606-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/243.js#L606-L629) · [Before (L711-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/243.js#L711-L925)

```diff
-       (0, cH.h)(xx) || (xx.geometry && xx.geometry.useBoundingInfoFromGeometry ? xx._updateBoundingInfo() : xx.refreshBoundingInfo(!0, !0))
-     }
-     class DH {
-       constructor(xx, Hx) {
-         this.oN = xx, this.decode = Hx, this.bufferData = Promise.resolve(), this.viewData = new Map, this.viewBuffers = new Map, this.vertexBuffers = new Map, this.dracoGeometry = new Map
-       }
-       viewBytes(xx) {
-         let Hx = this.viewData.get(xx.index);
-         return Hx || (Hx = this.bufferData.then((() => xx.bytes)), this.viewData.set(xx.index, Hx)), Hx
-       }
-       viewBuffer(xx) {
-         let Hx = this.viewBuffers.get(xx.index);
-         return Hx || (Hx = this.viewBytes(xx).then((xx => new((0, hH.d)().Po)(this.oN.rj(), xx, !1))), this.viewBuffers.set(xx.index, Hx)), Hx
-       }
-       vertexBuffer(xx, Hx) {
-         const {
- ... (199 more removed lines; see GitHub link above)
+       let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
+       const {
+         userContext: Pe
+       } = (0, ke.c)(), Be = (ee, Pe) => {
+         Me(), (0, Ne.b)(ee, Pe, {
+           newPlayerDeal: !0
+         })
+       }, {
+         purchaseUnderWay: fe,
+         notice: Fe,
+         buy: ge
+       } = (0, Qe.e)(Be), Ue = (0, ue.k)(), Ke = Pe.mayBuy() || (0, Ee.guestsMayBuy)(), ie = null === Ue ? !Ke : Ue.guest && !Pe.isLoggedIn();
+       return {
+         purchaseUnderWay: fe,
+         notice: Fe,
+         needsLogin: ie,
+ ... (8 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L927-L939` → after: `L631-L635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L631-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/243.js#L631-L635) · [Before (L927-L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/243.js#L927-L939)

```diff
-             for (const Hx of xx.children) rx.push(this.loadNode(this.asset.model.nodes[Hx], (xx => {
-               xx.parent = Kx
-             })));
-             (Ox => {
-               aH(Ox, xx.extras), Hx(Ox)
-             })(Kx)
-           };
-         if (null === xx.mesh) {
-           const Hx = this.node(Bx(xx), !1);
-           this.nodeObjects.set(xx.index, Hx), Kx(Hx)
-         } else {
-           const Hx = this.asset.model.meshes[xx.mesh];
-           rx.push(this.loadMesh(`/meshes/${Hx.index}`, xx, Hx, Kx))
+           }(fe), null, {
+             followPending: !1
+           }).then((ee => {
+             be(ee, Pe, fe)
+           })) : ie ? Be(fe.pack.packageId, null) : De((0, Re.e)(Pe), fe)
```

#### 38. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L1086-L1088` → after: `L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/243.js#L640) · [Before (L1086-L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/243.js#L1086-L1088)

```diff
-   54881: (xx, Hx, Ox) => {
-     xx.exports = Ox.p + "static/media/draco_decoder_gltf_v2_1.1207caa8c6e38dc2aa04.wasm"
-   }
+   36221: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/244.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/244.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38)

#### 1. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/244.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/244.js#L2)

```diff
- export const ids = [244];
+ export const ids = [244, 625];
```

#### 2. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/244.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/244.js#L4)

```diff
-   54890: (xx, Hx, Ox) => {
+   54905: (ee, Me, Pe) => {
```

#### 3. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/244.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/244.js#L6)

```diff
-       default: () => hx
+       CharacterCustomisationUI: () => QM
```

#### 4. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L8-L9` → after: `L8-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L8-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/244.js#L8-L238) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/244.js#L8-L9)

```diff
-     var rx = Ox(38213),
-       Kx = Ox.n(rx);
+     var Be = Pe(59),
+       fe = Pe(3159),
+       Ee = Pe(4928),
+       Ne = Pe(4908),
+       Qe = Pe(1272),
+       Fe = Pe(1276),
+       ge = Pe(1251),
+       Ue = Pe.n(ge),
+       Ke = Pe(1408),
+       ke = Pe(651),
+       ie = Pe(638),
+       de = Pe(1355),
+       me = Pe(3248),
+       Oe = Pe(1820),
+       Re = Pe(3738),
+       ue = Pe(36244),
+ ... (215 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L12` → after: `L241-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L241-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/244.js#L241-L245) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/244.js#L12)

```diff
-       return Kx()('/*! For license information please see 2goem.procGen.worker.b5929bc2.worker.js.LICENSE.txt */\n(()=>{var xx={64:xx=>{const Hx="object"===typeof performance&&performance&&"function"===typeof performance.now?performance:Date,Ox=()=>Hx.now(),rx=xx=>xx===1/0||(xx=> … [truncated]
+       (0, De.n)({
+         mode: "self",
+         source: "characterCustomisation",
+         openItem: "superRank"
+       })
```

#### 6. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L14-L19` → after: `L247-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L247-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/244.js#L247-L659) · [Before (L14-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/244.js#L14-L19)

```diff
-   },
-   38213: xx => {
-     xx.exports = function(xx, Hx, Ox, rx) {
-       var Kx = self || window;
-       try {
-         try {
+ 
+     function he(ee) {
+       let {
+         lE: Me,
+         GE: Pe,
+         missingRanks: Be,
+         playerRanks: fe,
+         canBuy: Ee,
+         closePopup: Ne
+       } = ee;
+       const {
+         t: Qe
+       } = (0, de.A)(), Fe = (0, be.s)(Date.now()), ge = ie.s.find((ee => fe.includes(ee.rank))), Ue = Qe((void 0 === ge ? Fe : (0, be.l)(ge.id)).nameKey), {
+         title: Ke,
+         subtitle: me,
+         textOpts: Oe,
+ ... (397 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L21-L31` → after: `L661-L1412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L661-L1412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/244.js#L661-L1412) · [Before (L21-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/244.js#L21-L31)

```diff
-           try {
-             hx = new Kx.Blob([xx])
-           } catch (Sx) {
-             (hx = new(Kx.BlobBuilder || Kx.WebKitBlobBuilder || Kx.MozBlobBuilder || Kx.MSBlobBuilder)).append(xx), hx = hx.getBlob()
-           }
-           var cx = Kx.URL || Kx.webkitURL,
-             Jx = cx.createObjectURL(hx),
-             tx = new Kx[Hx](Jx, Ox);
-           return cx.revokeObjectURL(Jx), tx
-         } catch (Sx) {
-           return new Kx[Hx]("data:application/javascript,".concat(encodeURIComponent(xx)), Ox)
+           const fe = Me.get(ee),
+             Ee = ee ? null === (Pe = le.e[Be].colourGroups) || void 0 === Pe ? void 0 : Pe[ee] : void 0,
+             Ne = !0 === (null === Ee || void 0 === Ee ? void 0 : Ee.showSwatchSelector) && !aM.has(`${Be}_${ee}`);
+           if (Ne && Ee) {
+             var Qe;
+             const Me = null !== (Qe = xe[`${Be}_${Ze}_${ee}`]) && void 0 !== Qe ? Qe : (0, le.k)(Ee.colours);
+             return {
+               groupName: ee,
+               showSwatch: Ne,
+               cosmetics: fe.filter((ee => {
+                 const Pe = (0, me.l)(ee);
+                 return !Pe || Me.toString() === Pe[1].toString()
+               }))
+             }
+           }
+           return {
+ ... (736 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/245.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/245.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc)

#### 1. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L4-L6` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/245.js#L4-L8) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/245.js#L4-L6)

```diff
-   54901: (xx, Hx, Ox) => {
-     Ox.r(Hx), Ox.d(Hx, {
-       default: () => hx
+   36286: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       b: () => Qe,
+       e: () => Ee,
+       h: () => fe
```

#### 2. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L8-L9` → after: `L10-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L10-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/245.js#L10-L14) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/245.js#L8-L9)

```diff
-     var rx = Ox(38213),
-       Kx = Ox.n(rx);
+     let Be = "/";
+ 
+     function fe(ee) {
+       Be = ee
+     }
```

#### 3. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L12` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/245.js#L17) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/245.js#L12)

```diff
-       return Kx()('(()=>{var xx={7:(xx,Hx,Ox)=>{xx.exports=Ox.p+"static/media/zstdDecodeWorker.56586d806d55a98f8484.js"},13:(xx,Hx,Ox)=>{xx.exports=Ox.p+"static/media/bloxd_wasm_bg.58a912fdc54c5eedbba2.wasm"},18:(xx,Hx,Ox)=>{xx.exports=Ox.p+"static/media/bloxd_wasm_textures_bg.25 … [truncated]
+       return Be
```

#### 4. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L14-L18` → after: `L19-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L19-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/245.js#L19-L22) · [Before (L14-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/245.js#L14-L18)

```diff
-   },
-   38213: xx => {
-     xx.exports = function(xx, Hx, Ox, rx) {
-       var Kx = self || window;
-       try {
+     let Ne = !1;
+     async function Qe(ee, Me) {
+       if (!Ne) {
+         Ne = !0;
```

#### 5. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L20-L29` → after: `L24-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L24-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/245.js#L24-L36) · [Before (L20-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/245.js#L20-L29)

```diff
-           var hx;
-           try {
-             hx = new Kx.Blob([xx])
-           } catch (Sx) {
-             (hx = new(Kx.BlobBuilder || Kx.WebKitBlobBuilder || Kx.MozBlobBuilder || Kx.MSBlobBuilder)).append(xx), hx = hx.getBlob()
-           }
-           var cx = Kx.URL || Kx.webkitURL,
-             Jx = cx.createObjectURL(hx),
-             tx = new Kx[Hx](Jx, Ox);
-           return cx.revokeObjectURL(Jx), tx
+           const [{
+             reloadBloxd: Be
+           }, {
+             NotificationProvider: fe
+           }] = await Promise.all([Promise.resolve().then((() => Pe(2034))), Promise.resolve().then((() => Pe(1605)))]);
+           if (!ee || !0 === await fe.showPromptPopup({
+               title: "Unsaved changes",
+               subtitle: "Exit and lose your unsaved changes?",
+               confirmText: "Exit",
+               destructive: !0,
+               cancelText: "Cancel",
+               unlockPointerKey: "replayExitUnsavedChanges"
+             }).getResult()) return void Be(Me)
```

#### 6. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L31` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/245.js#L38) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/245.js#L31)

```diff
-           return new Kx[Hx]("data:application/javascript,".concat(encodeURIComponent(xx)), Ox)
+           console.error("Leaving the replay failed", Be)
```

#### 7. `bundles/bloxd.io/chunks/js/245.js` (Changed code · before: `L33-L35` → after: `L40-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31ccR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bac7addcefb3cac5a95ae1d99a3172b3d417fd4242b888e2bf46cc9188ea31cc) · [After (L40-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/245.js#L40-L108) · [Before (L33-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/245.js#L33-L35)

```diff
-       } catch (Sx) {
-         if (!rx) throw Error("Inline worker is not supported");
-         return new Kx[Hx](rx, Ox)
+         Ne = !1
+       }
+     }
+   },
+   43737: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       d: () => Ue,
+       h: () => Ne,
+       i: () => Fe,
+       k: () => Ee,
+       o: () => Qe,
+       s: () => ge
+     });
+     let Be = null,
+       fe = null;
+ 
+ ... (53 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/246.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/246.js` (54 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835)

#### 1. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L4-L13` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/246.js#L4) · [Before (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/246.js#L4-L13)

```diff
-   38304: (xx, Hx, Ox) => {
-     function rx(xx, Hx, Ox) {
-       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(xx, Hx).getContext("2d", Ox);
-       const rx = document.createElement("canvas");
-       return rx.width = xx, rx.height = Hx, rx.getContext("2d", Ox)
-     }
- 
-     function Kx(xx, Hx) {
-       return xx.getContext("2d", Hx)
-     }
+   36312: (ee, Me, Pe) => {
```

#### 2. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L15` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/246.js#L6) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/246.js#L15)

```diff
-       e: () => Kx,
+       c: () => fe,
```

#### 3. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L23-L26` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/246.js#L9) · [Before (L23-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/246.js#L23-L26)

```diff
-     const rx = 1 << 20,
-       Kx = 1 << 21,
-       hx = 1024,
-       cx = 2048;
+     var Be = Pe(4704);
```

#### 4. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L28-L32` → after: `L11-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L11-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/246.js#L11-L27) · [Before (L28-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/246.js#L28-L32)

```diff
-     function Jx(xx, Hx, Ox) {
-       const Jx = xx + rx,
-         tx = Hx + hx,
-         Sx = Ox + rx;
-       return Jx < 0 || Jx >= Kx || Sx < 0 || Sx >= Kx || tx < 0 || tx >= cx ? -1 : (Jx * Kx + Sx) * cx + tx
+     function fe() {
+       if ("undefined" === typeof BroadcastChannel) return null;
+       const ee = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
+       try {
+         const Me = new BroadcastChannel(Be.k);
+         Me.postMessage({
+           stored: ee
+         }), Me.close()
+       } catch {
+         return null
+       }
+       return ee
+     }
+ 
+     function Ee(ee) {
+       const Me = "object" === typeof ee && null !== ee ? ee.stored : null;
+ ... (1 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L35` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/246.js#L30) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/246.js#L35)

```diff
-   38567: (xx, Hx, Ox) => {
+   36310: (ee, Me, Pe) => {
```

#### 6. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L39-L44` → after: `L33-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/246.js#L33-L34) · [Before (L39-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/246.js#L39-L44)

```diff
-       i: () => Kx,
-       k: () => hx,
-       m: () => Dx,
-       o: () => Sx,
-       p: () => tx,
-       s: () => Jx
+       g: () => fe,
+       i: () => Ee
```

#### 7. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L46-L59` → after: `L36-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L36-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/246.js#L36-L48) · [Before (L46-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/246.js#L46-L59)

```diff
-     Ox(5007);
-     Ox(38575);
- 
-     function rx(xx) {}
- 
-     function Kx(xx) {}
- 
-     function hx(xx) {}
- 
-     function cx(xx) {}
- 
-     function Jx(xx) {}
- 
-     function tx(xx, Hx, Ox) {}
+     var Be = Pe(4704);
+     async function fe(ee, Me, Pe) {
+       let fe = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
+       const Ee = Ne(await ee.getItem(Be.f, Me));
+       if (null === Ee || fe()) return null;
+       const Qe = await ee.getItem(Be.g, Me);
+       return fe() ? null : (await async function(ee) {
+         await Promise.all([ee.removeItem(Be.f), ee.removeItem(Be.g)])
+       }(ee).catch(Pe), {
+         pack: Ee,
+         source: "string" === typeof Qe ? Qe : null
+       })
+     }
```

#### 8. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L61` → after: `L50-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L50-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/246.js#L50-L54) · [Before (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/246.js#L61)

```diff
-     function Sx(xx) {}
+     function Ee(ee) {
+       return (0, Be.t)() ? Promise.resolve(null) : fe(ee, !1, (ee => {
+         console.error("Error removing temporary texture pack: ", ee)
+       }), Be.t)
+     }
```

#### 9. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L63` → after: `L56-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L56-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/246.js#L56-L60) · [Before (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/246.js#L63)

```diff
-     function Dx(xx) {}
+     function Ne(ee) {
+       if ("object" !== typeof ee || null === ee) return null;
+       const Me = ee.metaData;
+       return "object" !== typeof Me || null === Me || "string" !== typeof Me.id ? null : ee
+     }
```

#### 10. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L65` → after: `L62-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L62-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/246.js#L62-L65) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/246.js#L65)

```diff
-   38551: (xx, Hx, Ox) => {
+   56322: (ee, Me, Pe) => {
+     function Be(ee) {
+       return null === ee.gameSource ? "player" : "customGame"
+     }
```

#### 11. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L69-L83` → after: `L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/246.js#L70) · [Before (L69-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/246.js#L69-L83)

```diff
-       k: () => Cx,
-       m: () => bx,
-       p: () => Bx,
-       q: () => mx,
-       t: () => sx,
-       v: () => ax,
-       x: () => fx,
-       A: () => Tx,
-       C: () => Gx,
-       F: () => Lx,
-       I: () => Yx,
-       L: () => Ex,
-       N: () => gx,
-       O: () => nx,
-       Q: () => ex
+       k: () => Be
```

#### 12. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L85-L183` → after: `L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/246.js#L72) · [Before (L85-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/246.js#L85-L183)

```diff
-     var rx = Ox(5956),
-       Kx = Ox(38560),
-       hx = (Ox(38567), Ox(8));
-     class cx {
-       constructor(xx, Hx) {
-         this.memory = xx, this.access = Hx, this.cursor = 0, this.dropped = 0, this.buffer = null, this.ptr = 0, this.ji = 0, this.u32 = new hx.m(0), this.f32 = new hx.f(0), this.u8 = new hx.c(0), this.dataView = new hx.j(new ArrayBuffer(0)), this.refresh()
-       }
-       refresh() {
-         this.ptr = this.access.ptr(), this.ji = this.access.ji(), this.buffer = (0, hx.L)(this.memory()), this.u32 = new hx.m(this.buffer, this.ptr, this.ji >>> 2), this.f32 = new hx.f(this.buffer, this.ptr, this.ji >>> 2), this.u8 = new hx.c(this.buffer, this.ptr, this.ji), this … [truncated]
-       }
-       ensureViews() {
-         (0, hx.L)(this.memory()) !== this.buffer && this.refresh()
-       }
-       get view() {
-         return this.ensureViews(), this.dataView
-       }
- ... (83 more removed lines; see GitHub link above)
+     const fe = /^data:[\w.+/-]*;base64,[A-Za-z0-9+/]*={0,2}$/;
```

#### 13. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L186-L189` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/246.js#L75) · [Before (L186-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/246.js#L186-L189)

```diff
-       if (0 === xx) return Jx;
-       const Hx = new hx.c(rx.Nb);
-       for (let Ox = 0; Ox < rx.Nb; Ox++) Hx[Ox] = xx >>> 8 * Ox & 255;
-       return Hx
+       return "" === ee || "string" === typeof ee && fe.test(ee)
```

#### 14. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L191-L213` → after: `L77-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L77-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/246.js#L77-L82) · [Before (L191-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/246.js#L191-L213)

```diff
-     class Sx {
-       constructor(xx, Hx) {
-         this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new cx(Hx, {
-           ptr: () => xx.Mi(),
-           ji: () => xx.Bhx(),
-           reserve: Hx => xx.Ncx(Hx)
-         }), this.net = new cx(Hx, {
-           ptr: () => xx.rcx(),
-           ji: () => xx.Ocx(),
-           reserve: Hx => xx.Acx(Hx)
-         }), this.worker = new cx(Hx, {
-           ptr: () => xx.gcx(),
-           ji: () => xx.Zcx(),
-           reserve: Hx => xx.fcx(Hx)
-         }), this.cmd = new cx(Hx, {
-           ptr: () => xx.Ghx(),
- ... (7 more removed lines; see GitHub link above)
+ 
+     function Ne(ee) {
+       return "object" === typeof ee && null !== ee && ("earth" === ee.type || Object.entries(ee).every((ee => {
+         let [Me, Pe] = ee;
+         return "type" === Me || Ee(Pe)
+       })))
```

#### 15. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L215-L238` → after: `L84-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L84-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/246.js#L84-L89) · [Before (L215-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/246.js#L215-L238)

```diff
-     var Dx = Ox(4299),
-       ox = Ox(38236),
-       ix = Ox(3602),
-       Xx = Ox(5948),
-       Ix = Ox(38577);
-     const jx = 1 << 24,
-       Nx = "coreFrame",
-       Ax = "fatalStatus",
-       fx = "otherCall",
-       Tx = "coreRings",
-       ax = "netIn",
-       Px = "abi",
-       zx = "netOut",
-       Wx = "workerOut",
-       Yx = "worldgenHost",
-       Fx = "eventWalker",
- ... (8 more removed lines; see GitHub link above)
+     const Qe = /(?:src|image|image-set|cross-fade)\(/i,
+       Fe = /url\(\s*(?:"(?<doubleQuoted>[^"]*)"|'(?<singleQuoted>[^']*)'|(?<unquoted>[^"'()\s]*))\s*\)/gi,
+       ge = /url\(/gi,
+       Ue = ["https://bloxd.invalid/", "http://bloxd.invalid/"],
+       Ke = new Set([...Ue.map((ee => new URL(ee).origin)), "https://fonts.gstatic.com"]),
+       ke = new Set(["https://i.imgur.com/MEcjBFQ.png"]);
```

#### 16. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L240-L252` → after: `L91-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L91-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/246.js#L91-L109) · [Before (L240-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/246.js#L240-L252)

```diff
-     function nx(xx, Hx) {
-       xx.forEachWorkerOut(((Ox, Kx, hx) => {
-         if ((0, rx.Vd)(Ox)) try {
-           var cx;
-           null === (cx = Hx.worldgen) || void 0 === cx || cx.take(Ox, hx)
-         } catch (tx) {
-           xx.crash(Yx, tx)
-         } else try {
-           var Jx;
-           null === (Jx = Hx.mesh) || void 0 === Jx || Jx.take(Ox, Kx, hx)
-         } catch (tx) {
-           xx.crash(sx, tx)
-         }
+     function ie(ee) {
+       var Me, Pe;
+       if (ee.includes("\\") || Qe.test(ee)) return !0;
+       const Be = [...ee.matchAll(Fe)];
+       return Be.length !== (null !== (Me = null === (Pe = ee.match(ge)) || void 0 === Pe ? void 0 : Pe.length) && void 0 !== Me ? Me : 0) || !Be.every((ee => {
+         var Me, Pe, Be;
+         let {
+           groups: fe
+         } = ee;
+         return function(ee) {
+           try {
+             return Ue.every((Me => {
+               const Pe = new URL(ee, Me);
+               return "data:" === Pe.protocol || Ke.has(Pe.origin) || ke.has(Pe.href)
+             }))
+           } catch {
+ ... (3 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L255` → after: `L112-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L112-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/246.js#L112-L118) · [Before (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/246.js#L255)

```diff
-     const lx = 1048576;
+ 
+     function de(ee) {
+       var Me, Pe, Be, fe, Qe, Fe, ge;
+       const Ue = [...Object.values(null !== (Me = ee.textureOverrides) && void 0 !== Me ? Me : {}), ...Object.values(null !== (Pe = ee.modelOverrides) && void 0 !== Pe ? Pe : {})],
+         Ke = [...Object.values(null !== (Be = null === (fe = ee.customCss) || void 0 === fe ? void 0 : fe.fontFaces) && void 0 !== Be ? Be : {}), ...Object.values(null !== (Qe = null === (Fe = ee.customCss) || void 0 === Fe ? void 0 : Fe.classStyles) && void 0 !== Qe ? Qe : {})]. … [truncated]
+       return !Ue.every(Ee) || !Object.values(null !== (ge = ee.skyBoxes) && void 0 !== ge ? ge : {}).every(Ne) || Ke.some((ee => "string" === typeof ee && ie(ee)))
+     }
```

#### 18. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L258-L260` → after: `L121-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L121-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/246.js#L121-L123) · [Before (L258-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/246.js#L258-L260)

```diff
-       let Ox = !1;
-       const rx = () => {
-         Ox = !1, Hx()
+       if (null === ee || "player" === Me || !de(ee)) return ee;
+       const Pe = {
+         ...ee
```

#### 19. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L262-L264` → after: `L125-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L125-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/246.js#L125-L137) · [Before (L262-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/246.js#L262-L264)

```diff
-       return () => {
-         !Ox && xx.cursor >= lx && (Ox = !0, queueMicrotask(rx))
-       }
+       return ee.textureOverrides && (Pe.textureOverrides = Re(ee.textureOverrides, Ee, "texture")), ee.modelOverrides && (Pe.modelOverrides = Re(ee.modelOverrides, Ee, "model")), ee.skyBoxes && (Pe.skyBoxes = Re(ee.skyBoxes, Ne, "sky")), ee.customCss && (Pe.customCss = function(e … [truncated]
+         const Me = ee => Re(ee, (ee => "string" === typeof ee && !ie(ee)), "CSS"),
+           {
+             fontFaces: Pe,
+             classStyles: Be
+           } = Oe(ee) ? ee : {},
+           fe = {};
+         for (const [Ee, Ne] of Object.entries(Oe(Be) ? Be : {})) fe[Ee] = Me(Ne);
+         return {
+           fontFaces: (Array.isArray(Pe) ? Pe : []).map(Me),
+           classStyles: fe
+         }
+       }(ee.customCss)), Pe
```

#### 20. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L269` → after: `L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/246.js#L141) · [Before (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/246.js#L269)

```diff
-       return Qx.has(xx.site) ? xx.error instanceof WebAssembly.RuntimeError || (0, Kx.l)(xx.error) : !px.has(xx.site) && xx.error instanceof Error
+       return "object" === typeof ee && null !== ee && !Array.isArray(ee)
```

#### 21. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L284-L298` → after: `L144-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L144-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/246.js#L144-L160) · [Before (L284-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/246.js#L284-L298)

```diff
-     function gx(xx, Hx) {
-       const {
-         site: Ox,
-         error: Kx,
-         header: hx
-       } = xx, cx = hx ? (0, rx.Pd)(hx.lastError) : "noFrame", Jx = `CORE-${Ox===Ax?cx:Ox}`, tx = null === Kx || void 0 === Kx ? "" : ` ${(0,ox.h)(Kx)}`, Sx = {
-         site: Ox,
-         wasmBuild: Hx.wasm,
-         clientVersion: Hx.client
-       };
-       return hx && (Sx.status = String(hx.status), Sx.lastError = cx, Sx.lastErrorCode = String(hx.lastError), Sx.lastErrorDetail = String(hx.lastErrorDetail), Sx.errorCount = String(hx.errorCount), Sx.frameIndex = String(hx.frameIndex), Sx.tickIndex = String(hx.tickIndex)), {
-         code: Jx,
-         message: `core ${Ox}, last error ${cx};${tx}`,
-         details: Sx
-       }
+     function Re(ee, Me, Pe) {
+       const Be = Object.entries(Oe(ee) ? ee : {}),
+         fe = Be.filter((ee => {
+           let [, Pe] = ee;
+           return !Me(Pe)
+         }));
+       if (fe.length > 0) {
+         const ee = fe.map((ee => {
+           let [Me] = ee;
+           return Me
+         }));
+         console.warn(`Ignoring a custom game texture pack's ${Pe} files that name another site: ${ee.join(", ")}`)
+       }
+       return Object.fromEntries(Be.filter((ee => {
+         let [, Pe] = ee;
+         return Me(Pe)
+ ... (1 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L301-L312` → after: `L184-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L184-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/246.js#L184-L185) · [Before (L301-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/246.js#L301-L312)

```diff
-       constructor(xx, Hx, Ox) {
-         let rx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-         this.core = xx, this.memory = Hx, this.handlers = Ox, this.webGpu = rx, this.rings = void 0, this.lastHeader = null, this.lastFrameKind = "none", this.stopped = !1, this.netKept = 0, this.keptFrames = 0, this.headerBuffer = null, this.header = new Uint32Array(0), this.loa … [truncated]
-           ptr: 0,
-           len: 0,
-           net: Ux,
-           netOffsets: this.netOffsets,
-           kind: "none"
-         }, this.unsentEnvPrefs = null, this.unsentLookPrefs = null, this.envEvents = [], this.graceEvents = [], this.unsentOptions = [], this.optionsDropped = 0, this.drawsHeld = !1, this.gameHost = null, this.atSendsStop = !1, this.rings = new Sx(xx, Hx)
-       }
-       get netKeptFrames() {
-         return this.keptFrames
+       constructor(ee) {
+         this.host = ee, this.ready = void 0, this.state = ie, this.playerPack = null, this.onGamePack = !1, this.confirmGamePack = null, this.skippedKey = null, this.ownAnnouncements = new Set, this.listeners = new Map, this.ownListeners = new Set, this.changes = 0, this.picks =  … [truncated]
```

#### 23. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L314-L315` → after: `L187-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L187-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/246.js#L187-L190) · [Before (L314-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/246.js#L314-L315)

```diff
-       get netWrittenSinceFrame() {
-         return this.rings.net.cursor - this.netKept
+       readyWithin(ee) {
+         return Promise.race([this.ready, new Promise((Me => {
+           setTimeout(Me, ee)
+         }))])
```

#### 24. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L317-L318` → after: `L192-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L192-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/246.js#L192-L193) · [Before (L317-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/246.js#L317-L318)

```diff
-       hasPendingCommands() {
-         return this.rings.cmd.cursor > 0
+       current() {
+         return this.state
```

#### 25. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L320-L325` → after: `L195-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L195-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/246.js#L195-L198) · [Before (L320-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/246.js#L320-L325)

```diff
-       framePaces(xx) {
-         if (this.stopped || this.drawsHeld) return !1;
-         try {
-           return this.core.Lhx(xx)
-         } catch (Hx) {
-           return this.crash(Nx, Hx), !1
+       playerState() {
+         return {
+           pack: this.playerPack,
+           gameSource: null
```

#### 26. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L328-L333` → after: `L201-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L201-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/246.js#L201-L203) · [Before (L328-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/246.js#L328-L333)

```diff
-       renderMid(xx) {
-         if (this.stopped || this.drawsHeld || !this.writePendingInput()) return rx.Fb.Refused;
-         try {
-           return this.core.iA(xx, this.rings.input.cursor)
-         } catch (Hx) {
-           return this.crash(Nx, Hx), rx.Fb.Refused
+       onPlayerPackChange(ee) {
+         return this.ownListeners.add(ee), () => {
+           this.ownListeners.delete(ee)
```

#### 27. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L336-L342` → after: `L206-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L206-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/246.js#L206-L207) · [Before (L336-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/246.js#L336-L342)

```diff
-       midRefusal(xx) {
-         if (this.stopped || this.drawsHeld || void 0 === this.core.Hcx) return jx;
-         try {
-           return this.core.Hcx(xx)
-         } catch (Hx) {
-           return this.crash(Nx, Hx), jx
-         }
+       isUsingCustomGameTexturePack(ee) {
+         return (0, Ke.h)(this.state, ee)
```

#### 28. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L344-L345` → after: `L209-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L209-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/246.js#L209-L210) · [Before (L344-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/246.js#L344-L345)

```diff
-       get isStopped() {
-         return this.stopped
+       setGamePackConfirm(ee) {
+         this.confirmGamePack = ee
```

#### 29. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L347-L416` → after: `L212-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L212-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/246.js#L212-L216) · [Before (L347-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/246.js#L347-L416)

```diff
-       frame(xx, Hx) {
-         var Ox;
-         let hx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         if (this.stopped) return !1;
-         if (!this.writePendingInput()) return !1;
-         const {
-           input: cx,
-           net: Jx,
-           worker: tx,
-           cmd: Sx
-         } = this.rings, Dx = Jx.cursor, ox = Hx && !this.drawsHeld;
-         let ix = rx.E.Fatal;
-         const jx = cx.cursor,
-           fx = tx.cursor,
-           Tx = Sx.cursor;
-         let Px, zx = null;
- ... (54 more removed lines; see GitHub link above)
+       subscribe(ee) {
+         return this.listeners.set(ee, null), this.ready.then((() => {
+           this.deliver(ee)
+         })), () => {
+           this.listeners.delete(ee)
```

#### 30. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L429-L436` → after: `L219-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L219-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/246.js#L219-L251) · [Before (L429-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/246.js#L429-L436)

```diff
-       handEnvEvents() {
-         for (const hx of this.graceEvents) {
-           if (this.stopped) return !1;
-           try {
-             var xx, Hx;
-             null === (xx = (Hx = this.handlers).onReconnectGrace) || void 0 === xx || xx.call(Hx, hx)
-           } catch (Kx) {
-             return this.crashOn(ux, Kx), !1
+       async setPlayerPack(ee) {
+         const Me = Oe(ee) ? null : ee;
+         this.picks++, this.playerPicked = !0, this.ownChanges++, this.setOwn(Me), this.change({
+           pack: Me,
+           gameSource: null
+         }, !1);
+         const Pe = await this.storePlayerPack(Me);
+         return Pe && this.announce(), Pe
+       }
+       async packForGame(ee, Me, Pe) {
+         let fe = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !0;
+         await this.readyWithin(Math.max(0, (null !== Pe && void 0 !== Pe ? Pe : performance.now() + Ue.e) - performance.now()));
+         const Ee = ++this.picks,
+           Ne = () => this.Jd || this.picks !== Ee || !fe(),
+           Qe = () => {
+             this.Jd || this.picks !== Ee || fe() || this.usePlayerPack()
+ ... (17 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L438-L445` → after: `L253-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L253-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/246.js#L253-L262) · [Before (L438-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/246.js#L438-L445)

```diff
-         }
-         for (const hx of this.envEvents) {
-           if (this.stopped) return !1;
-           try {
-             var Ox, rx;
-             null === (Ox = (rx = this.handlers).onEnvEvent) || void 0 === Ox || Ox.call(rx, hx)
-           } catch (Kx) {
-             return this.crashOn(dx, Kx), !1
+         }(2e4);
+         try {
+           const ee = await Promise.race([Me.packKey(Fe), de.passed]);
+           if (null !== ee && this.onGamePack && this.state.gameSource === ee) return void Qe();
+           if (null !== ee && ee === this.skippedKey) return void(this.Jd || this.picks !== Ee || this.usePlayerPack());
+           Ke = null === ee ? null : await Promise.race([me(Fe, ee, Me), de.passed])
+         } catch (ue) {
+           const ee = !this.Jd && this.picks === Ee && this.holdsOtherGamePack(Fe);
+           this.host.warn(`the texture pack of ${Fe} didn't load: ${ee?"the player's own shows":"the pack in play stays"}`, ue), ee && this.usePlayerPack(), Qe(), ie = {
+             error: ue
```

#### 32. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L448-L457` → after: `L267-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L267-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/246.js#L267-L285) · [Before (L448-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/246.js#L448-L457)

```diff
-         return !this.stopped
-       }
-       setEventWalker(xx) {
-         this.eventWalker = xx
-       }
-       writePendingInput() {
-         if (this.stopped) return !1;
-         const {
-           input: xx
-         } = this.rings;
+         if (null !== ie) return void(Ne() || this.isUsingCustomGameTexturePack(Fe) || !await this.retryAfterFailure(Fe, ie.error) || Ne() || await this.packForGame(ee, Me, void 0, fe));
+         if (Ne()) return void Qe();
+         null !== Ke && (0, ge.h)(Ke.pack) && (this.host.warn(`the texture pack of ${Fe} names files on other sites: the player's own shows`, null), Ke = null);
+         const Oe = null !== Ke && null !== this.playerPack && (0, ke.d)(Ke.pack, this.playerPack),
+           Re = null === Ke || Oe || await this.confirmed(Ke.pack, Fe) ? null : Ke.key;
+         Ne() ? Qe() : (null !== Re && (this.skippedKey = Re, Ke = null), null === Ke ? this.usePlayerPack() : (this.onGamePack = !0, this.change({
+           pack: Ke.pack,
+           gameSource: Ke.key
+         }, !0)))
+       }
+       endGamePack() {
+         this.picks++, this.usePlayerPack()
+       }
+       holdsOtherGamePack(ee) {
+         return this.onGamePack && "" !== this.state.gameSource && !this.isUsingCustomGameTexturePack(ee)
+       }
+ ... (3 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L459-L477` → after: `L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/246.js#L287) · [Before (L459-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/246.js#L459-L477)

```diff
-           const Hx = this.unsentUiPrefs;
-           Hx && xx.writeRecord(rx.jb.UiPrefs, 0, Hx.nametagCutDistance, 0, (0, rx.te)(Hx)) && (this.unsentUiPrefs = null);
-           const Ox = this.unsentEnvPrefs;
-           Ox && xx.writeRecord(rx.jb.EnvPrefs, (0, rx.Sd)(Ox), Ox.fogChunks, 0, 0) && (this.unsentEnvPrefs = null);
-           const Kx = this.unsentLookPrefs;
-           Kx && xx.writeRecord(rx.jb.Sensitivity, 0, Kx.mouse, Kx.touch, (0, ix.l)(Kx.fovPercent)) && (this.unsentLookPrefs = null);
-           let hx = 0;
-           for (const {
-               aux: rx,
-               payload: cx
-             }
-             of this.unsentOptions) {
-             if (!xx.writeOptions(rx, cx)) {
-               if (xx.cursor > 0) break;
-               this.optionsDropped++
-             }
- ... (3 more removed lines; see GitHub link above)
+           return await Pe(ee, Me)
```

#### 34. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L479` → after: `L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/246.js#L289) · [Before (L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/246.js#L479)

```diff
-           return this.crash(Tx, Hx), !1
+           return this.host.warn(`the texture pack prompt of ${Me} failed: the pack is skipped`, Be), !1
```

#### 35. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L483-L493` → after: `L292-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L292-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/246.js#L292-L299) · [Before (L483-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/246.js#L483-L493)

```diff
-       setHoldDraws(xx) {
-         this.drawsHeld = xx
-       }
-       setUiPrefs(xx) {
-         this.unsentUiPrefs = {
-           ...xx
-         }
-       }
-       setEnvPrefs(xx) {
-         this.unsentEnvPrefs = {
-           ...xx
+       async retryAfterFailure(ee, Me) {
+         var Pe;
+         const Be = null === (Pe = this.confirmGamePack) || void 0 === Pe ? void 0 : Pe.failed;
+         if (void 0 === Be) return !1;
+         try {
+           return await Be(ee, Me)
+         } catch (Me) {
+           return this.host.warn(`the texture pack failure prompt of ${ee} failed: the pack is skipped`, Me), !1
```

#### 36. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L496-L498` → after: `L302-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L302-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/246.js#L302-L311) · [Before (L496-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/246.js#L496-L498)

```diff
-       setLookPrefs(xx) {
-         this.unsentLookPrefs = {
-           ...xx
+       async readPlayerPack() {
+         let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+         if (null !== ee && this.ownAnnouncements.delete(ee)) return;
+         await this.ready;
+         const Me = this.ownChanges;
+         let Pe;
+         try {
+           Pe = await this.host.store.getItem(Ne.e, !0)
+         } catch (fe) {
+           return void this.host.warn("the stored texture pack didn't read again: the pack in play stays", fe)
```

#### 37. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L501-L595` → after: `L320-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L320-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/246.js#L320-L321) · [Before (L501-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/246.js#L501-L595)

```diff
-       queueOptions(xx, Hx) {
-         return !this.isStopped && (Hx.byteLength > rx.Wb.PayloadMaxBytes ? (this.optionsDropped++, !1) : (this.unsentOptions.push({
-           aux: xx,
-           payload: Hx
-         }), !0))
-       }
-       setChunkCap(xx) {
-         return this.callCore("setChunkCap", null, (Hx => Hx.ucx(xx)))
-       }
-       shedMemory(xx) {
-         const Hx = this.callCore("shedMemory", null, (Hx => Hx.Rcx(xx)));
-         return 0 === Hx ? null : Hx
-       }
-       releaseLeftGame() {
-         this.callCore("releaseLeftGame", void 0, (xx => {
-           xx.Dcx()
- ... (79 more removed lines; see GitHub link above)
+       joinedWithout() {
+         this.picks++
```

#### 38. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L597-L601` → after: `L323-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L323-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/246.js#L323-L324) · [Before (L597-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/246.js#L597-L601)

```diff
-       takeSunShadowWarnings() {
-         return this.callCore(Vx, [], (xx => {
-           var Hx, Ox;
-           return null !== (Hx = null === (Ox = xx.Vcx) || void 0 === Ox ? void 0 : Ox.call(xx)) && void 0 !== Hx ? Hx : []
-         }))
+       dispose() {
+         this.Jd = !0, this.listeners.clear()
```

#### 39. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L603-L606` → after: `L326-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L326-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/246.js#L326-L347) · [Before (L603-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/246.js#L603-L606)

```diff
-       sunShadowsHeld() {
-         return this.callCore(Vx, null, (xx => {
-           var Hx, Ox;
-           return null !== (Hx = null === (Ox = xx.qcx) || void 0 === Ox ? void 0 : Ox.call(xx)) && void 0 !== Hx ? Hx : null
+       async readStored() {
+         const {
+           store: ee,
+           warn: Me
+         } = this.host;
+         await Promise.all([!1 === this.host.oneShot ? void 0 : (0, Fe.g)(ee, !0, (ee => {
+           Me("the custom game's texture pack wasn't removed from storage", ee)
+         })).then((ee => {
+           this.takeOneShot(ee)
+         }), (ee => {
+           Me("the custom game's texture pack didn't read: the player's own shows", ee)
+         })), ee.getItem(Ne.e, !0).then((ee => {
+           this.takeStoredOwn(ee)
+         }), (ee => {
+           Me("the stored texture pack didn't read: the default pack shows", ee), this.takeStoredOwn(null)
+         }))]), this.update()
+ ... (6 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L609-L610` → after: `L350-L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L350-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/246.js#L350-L365) · [Before (L609-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/246.js#L609-L610)

```diff
-       callCore(xx, Hx, Ox) {
-         if (this.stopped) return Hx;
+       takeStoredOwn(ee) {
+         if (this.playerPicked || this.Jd) return;
+         if (this.ownChanges++, this.setOwn(Re(ee)), this.onGamePack) return;
+         const Me = {
+           pack: this.playerPack,
+           gameSource: null
+         };
+         0 === this.changes ? this.state = Me : this.change(Me, !1)
+       }
+       async update() {
+         const ee = this.playerPack,
+           Me = null === ee || void 0 === ee ? void 0 : ee.metaData.id;
+         if (!ee || !Me || !this.host.fetchLatest || Me === fe.b || Me === fe.o.CUSTOM) return;
+         const Pe = fe.r[Me];
+         if (void 0 === Pe || ee.metaData.version >= Pe) return;
+         let Be;
```

#### 41. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L612` → after: `L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/246.js#L367) · [Before (L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/246.js#L612)

```diff
-           return Ox(this.core)
+           Be = Re(await this.host.fetchLatest(Me))
```

#### 42. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L614` → after: `L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/246.js#L369) · [Before (L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/246.js#L614)

```diff
-           return this.crash(xx, rx), Hx
+           return void this.host.warn(`texture pack ${Me} didn't update to version ${Pe}`, Ee)
```

#### 43. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L616-L726` → after: `L371-L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L371-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/246.js#L371-L382) · [Before (L616-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/246.js#L616-L726)

```diff
-       }
-       readEvents(xx) {
-         this.netOffsets.length = 0;
-         const Hx = this.headerView(),
-           Ox = Hx[rx.ab.EventsPtr],
-           Kx = Hx[rx.ab.EventsLen];
-         if (this.envEvents.length = 0, this.graceEvents.length = 0, 0 === Kx) return Ux;
-         const hx = [],
-           cx = this.memory().buffer;
-         if (Ox % 4 !== 0 || Ox + Kx > cx.byteLength) return this.crash(Rx, `events of ${Kx} bytes at ${Ox} outside ${cx.byteLength} bytes of memory`), Ux;
-         const Jx = new DataView(cx, Ox, Kx),
-           tx = this.rings.net,
-           Sx = (Hx, Ox) => Hx + Ox <= xx ? tx.copyWritten(Hx, Ox) : null;
-         let Dx = 0;
-         for (; Dx < Kx;) {
-           const xx = Dx + rx.O,
- ... (95 more removed lines; see GitHub link above)
+         null === Be || this.Jd || this.playerPack !== ee || (this.ownChanges++, this.setOwn(Be), this.onGamePack || this.change({
+           pack: Be,
+           gameSource: null
+         }, !1), await this.storePlayerPack(Be) && this.announce())
+       }
+       announce() {
+         const ee = (0, Qe.c)();
+         null !== ee && this.ownAnnouncements.add(ee)
+       }
+       setOwn(ee) {
+         this.playerPack = ee;
+         for (const Pe of [...this.ownListeners]) try {
```

#### 44. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L729-L731` → after: `L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/246.js#L385) · [Before (L729-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/246.js#L729-L731)

```diff
-           this.crashOn(Mx, Hx)
-         } finally {
-           this.atSendsStop = !1
+           this.host.warn("a texture pack listener threw", Me)
```

#### 45. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L741-L754` → after: `L388-L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L388-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/246.js#L388-L392) · [Before (L741-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/246.js#L741-L754)

```diff
-       forEachWorkerOut(xx) {
-         this.forEachOut(Wx, "worker-out", rx.ab.WorkerOutPtr, rx.ab.WorkerOutLen, rx.rd, 4, ((Hx, Ox, Kx, hx) => {
-           const cx = 255 & Hx,
-             Jx = cx === rx.Fd.Init ? this.initOf(Kx, hx) : Kx;
-           null !== Jx && xx(cx, Hx >>> 8 & 16777215, Jx)
-         }))
-       }
-       initOf(xx, Hx) {
-         const Ox = this.memory().buffer;
-         if (xx.byteLength !== rx.bb) return this.crash(Wx, `worker-out Init record at ${Hx} is ${xx.byteLength} bytes, not a view`), null;
-         const Kx = new DataView(xx.buffer, xx.byteOffset, rx.bb),
-           hx = Kx.getUint32(0, !0),
-           cx = Kx.getUint32(4, !0);
-         return hx + cx > Ox.byteLength ? (this.crash(Wx, `worker-out Init record at ${Hx} names ${cx} bytes at ${hx} outside ${Ox.byteLength} bytes of memory`), null) : new Uint8Array(Ox, hx, cx)
+       usePlayerPack() {
+         this.onGamePack && this.change({
+           pack: this.playerPack,
+           gameSource: null
+         }, !1)
```

#### 46. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L756-L771` → after: `L394-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L394-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/246.js#L394-L398) · [Before (L756-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/246.js#L756-L771)

```diff
-       forEachOut(xx, Hx, Ox, Kx, hx, cx, Jx) {
-         if (!this.headerReadable()) return;
-         const tx = this.headerView(),
-           Sx = tx[Ox],
-           Dx = tx[Kx];
-         if (0 === Dx) return;
-         const ox = this.memory().buffer;
-         if (Sx % 4 !== 0 || Sx + Dx > ox.byteLength) return void this.crash(xx, `${Hx} of ${Dx} bytes at ${Sx} outside ${ox.byteLength} bytes of memory`);
-         const ix = new DataView(ox, Sx, Dx);
-         let Xx = 0;
-         for (; Xx < Dx;) {
-           const Ox = Xx + hx,
-             Kx = Ox <= Dx ? ix.getUint32(Xx + cx, !0) : -1;
-           if (Kx < 0 || Kx > Dx - Ox) return void this.crash(xx, `${Hx} record at ${Xx} overruns its ${Dx} bytes`);
-           if (Jx(ix.getUint32(Xx, !0), ix.getUint32(Xx + 4, !0), new Uint8Array(ox, Sx + Ox, Kx), Xx), this.stopped) return;
-           Xx = Ox + (0, rx.le)(Kx)
+       async storePlayerPack(ee) {
+         try {
+           return null === ee ? (await this.host.store.removeItem(Ne.e), !0) : await this.host.store.setItem(Ne.e, ee)
+         } catch (Me) {
+           return this.host.warn("the texture pack wasn't stored: it shows until the page reloads", Me), !1
```

#### 47. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L774-L789` → after: `L401-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L401-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/246.js#L401-L404) · [Before (L774-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/246.js#L774-L789)

```diff
-       forEachEvent(xx) {
-         if (this.stopped || null === this.lastHeader) return;
-         const Hx = this.headerView(),
-           Ox = Hx[rx.ab.EventsPtr],
-           Kx = Hx[rx.ab.EventsLen];
-         if (0 === Kx) return;
-         const hx = this.memory().buffer;
-         if (Ox % 4 !== 0 || Ox + Kx > hx.byteLength) return void this.crash(Rx, `events of ${Kx} bytes at ${Ox} outside ${hx.byteLength} bytes of memory`);
-         const cx = new DataView(hx, Ox, Kx);
-         let Jx = 0;
-         for (; Jx < Kx;) {
-           const Hx = Jx + rx.O,
-             Ox = Hx <= Kx ? cx.getUint32(Jx, !0) : -1,
-             hx = Ox >>> 16;
-           if (Ox < 0 || hx > Kx - Hx) return void this.crash(Rx, `event record at ${Jx} overruns its ${Kx} bytes`);
-           xx(65535 & Ox, cx, Hx, hx), Jx = Hx + (0, rx.le)(hx)
+       change(ee, Me) {
+         if (!this.Jd) {
+           this.changes++, this.onGamePack = Me, this.state = ee;
+           for (const ee of [...this.listeners.keys()]) this.deliver(ee)
```

#### 48. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L792-L849` → after: `L407-L415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L407-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/246.js#L407-L415) · [Before (L792-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/246.js#L792-L849)

```diff
-       crashOn(xx, Hx) {
-         Hx instanceof Kx.b ? this.crash(Rx, Hx.message) : this.crash(xx, Hx)
-       }
-       crash(xx, Hx) {
-         this.stopped || (this.stopped = !0, this.handlers.onCrash({
-           site: xx,
-           error: Hx,
-           header: this.lastHeader
-         }))
-       }
-       headerWord(xx) {
-         return this.headerReadable() ? this.headerView()[xx] : 0
-       }
-       headerReadable() {
-         return !this.stopped && (null !== this.lastHeader || this.atSendsStop)
-       }
- ... (42 more removed lines; see GitHub link above)
+       deliver(ee) {
+         if (!this.Jd && this.listeners.has(ee) && this.listeners.get(ee) !== this.state) {
+           this.listeners.set(ee, this.state);
+           try {
+             ee(this.state)
+           } catch (Me) {
+             this.host.warn("a texture pack listener threw", Me)
+           }
+         }
```

#### 49. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L852-L921` → after: `L418-L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L418-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/246.js#L418-L422) · [Before (L852-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/246.js#L852-L921)

```diff
- 
-     function cx() {
-       const xx = Kx;
-       if (null === xx) return (0, rx.d)();
-       const Hx = (0, rx.d)(!xx.scanned);
-       return xx.scanned = !0, Hx
-     }
-   },
-   38676: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       c: () => rx
-     });
-     const rx = {
-       webgpu: "rust_webgpu",
-       webgl: "rust_webgl2",
-       webgl1: "rust_webgl1"
- ... (54 more removed lines; see GitHub link above)
+     async function me(ee, Me, Pe) {
+       const Be = (0, Fe.e)(await Pe.fetchPack(Me));
+       if (null !== Be) return {
+         pack: Be,
+         key: Me
```

#### 50. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L924` → after: `L429-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L429-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/246.js#L429-L430) · [Before (L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/246.js#L924)

```diff
-         arrayBufferDetached: (0, Kx.X)(null === (Hx = (0, Kx.Q)(Ox, "detached")) || void 0 === Hx ? void 0 : Hx.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
+         pack: Ee,
+         key: fe
```

#### 51. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L930-L960` → after: `L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/246.js#L435) · [Before (L930-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/246.js#L930-L960)

```diff
-       let Hx = "[object Object]";
-       try {
-         Hx = String(xx)
-       } catch {}
-       if ("[object Object]" !== Hx) return Hx;
-       try {
-         var Ox, rx;
-         return null !== (Ox = null === (rx = JSON.stringify(xx)) || void 0 === rx ? void 0 : rx.slice(0, Dx)) && void 0 !== Ox ? Ox : Hx
-       } catch {
-         return Hx
-       }
-     }
-   },
-   38432: (xx, Hx, Ox) => {
-     xx.exports = Ox.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
-   },
- ... (15 more removed lines; see GitHub link above)
+       return null === ee || ee.metaData.id === fe.b
```

#### 52. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L963-L964` → after: `L438-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L438-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/246.js#L438-L440) · [Before (L963-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/246.js#L963-L964)

```diff
-     function hx(xx, Hx) {
-       return "unreachable" === xx && Hx > 0
+     function Re(ee) {
+       const Me = (0, Fe.e)(ee);
+       return Oe(Me) ? null : Me
```

#### 53. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L966-L982` → after: `L442-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L442-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/246.js#L442-L448) · [Before (L966-L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/246.js#L966-L982)

```diff
- 
-     function cx(xx, Hx, Ox) {
-       const rx = function(xx) {
-         return xx instanceof WebAssembly.RuntimeError ? /unreachable/i.test(xx.message) ? "unreachable" : /out of bounds/i.test(xx.message) ? "out_of_bounds" : "runtime_error" : (xx instanceof RangeError || xx instanceof Error && "InternalError" === xx.name) && /call stack|recurs … [truncated]
-       }(xx);
-       if ("unreachable" !== rx) return {
-         kind: rx,
-         panic: null,
-         refusedBytes: 0
-       };
-       const Kx = Hx(),
-         hx = Ox();
-       return {
-         kind: rx,
-         panic: hx > 0 ? null : Kx,
-         refusedBytes: hx
- ... (1 more removed lines; see GitHub link above)
+     async function ue(ee) {
+       let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ee.c;
+       if (null === ee.pack) return null;
+       const {
+         packAssets: Be
+       } = await Promise.all([Pe.e(248), Pe.e(56)]).then((() => Pe(66208)));
+       return Be(ee, Me)
```

#### 54. `bundles/bloxd.io/chunks/js/246.js` (Changed code · before: `L987` → after: `L452-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835R452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f87420983d72042bee1bf09087748be4f0717de8429d38b04e6b152d241e835) · [After (L452-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/246.js#L452-L457) · [Before (L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/246.js#L987)

```diff
-       return xx.replace(/\s*\n\s*/g, " / ").slice(0, Jx)
+       const Me = (0, Ne.v)();
+       return null === Me ? () => {} : (Me.onmessage = Me => {
+         ee.readPlayerPack((0, Qe.f)(Me.data))
+       }, () => {
+         Me.close()
+       })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/247.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/247.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f)

#### 1. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L4-L8` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/247.js#L4-L9) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/247.js#L4-L8)

```diff
-   38547: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       d: () => cx,
-       e: () => Kx,
-       g: () => hx
+   36315: (ee, Me, Pe) => {
+     Pe.r(Me), Pe.d(Me, {
+       packDisplayName: () => me,
+       packModelMessage: () => Oe,
+       packModelSummary: () => ue,
+       refusedPackModels: () => Re
```

#### 2. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L10-L75` → after: `L11-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L11-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/247.js#L11-L18) · [Before (L10-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/247.js#L10-L75)

```diff
-     var rx = Ox(1999);
-     class Kx extends Error {
-       constructor(xx) {
-         super("The game server didn't answer in time"), this.leg = xx, this.name = "SeatRequestTimedOut"
-       }
-     }
-     const hx = new class {
-       constructor() {
-         this.count = 0, this.answers = 0, this.waiting = new Set
-       }
-       get answered() {
-         return this.answers
-       }
-       answer() {
-         this.answers++
-       }
- ... (50 more removed lines; see GitHub link above)
+     var Be = Pe(36324),
+       fe = Pe(36331);
+     const Ee = "DRACO",
+       Ne = 0,
+       Qe = 1,
+       Fe = 0,
+       ge = 1,
+       Ue = 32768;
```

#### 3. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L78-L119` → after: `L21-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L21-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/247.js#L21-L93) · [Before (L78-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/247.js#L78-L119)

```diff
-       return 2 ** Math.floor(Math.log2(Math.max(1, xx / Kx)))
-     }
- 
-     function cx(xx) {
-       return (xx / Kx).toFixed(1)
-     }
-   },
-   38502: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       e: () => hx,
-       h: () => tx,
-       k: () => Jx,
-       m: () => cx,
-       q: () => Sx,
-       t: () => Dx,
-       w: () => ix
- ... (26 more removed lines; see GitHub link above)
+       const Me = new DataView(ee.buffer, ee.byteOffset, ee.byteLength);
+       let Pe = 0;
+       const Be = () => {
+           if (Pe >= ee.byteLength) throw new RangeError("past the stream");
+           return ee[Pe++]
+         },
+         fe = () => {
+           if (Pe + 4 > ee.byteLength) throw new RangeError("past the stream");
+           const Be = Me.getUint32(Pe, !0);
+           return Pe += 4, Be
+         },
+         Ke = () => {
+           let ee = 0;
+           for (let Me = 0; Me < 35; Me += 7) {
+             const Pe = Be();
+             if (ee += (127 & Pe) * 2 ** Me, 0 === (128 & Pe)) return ee
+ ... (57 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L124` → after: `L124-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L124-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/247.js#L124-L153) · [Before (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/247.js#L124)

```diff
-       return xx - Math.floor(xx / 6)
+       var Me;
+       return null !== (Me = ee.name) && void 0 !== Me ? Me : ee.fromFolderName || ee.id
+     }
+ 
+     function Oe(ee, Me, Pe) {
+       return `Texture pack "${ee}": model "${Me}" was not loaded because it ${Pe}. The default model is used instead.`
+     }
+ 
+     function Re(ee, Me, Pe) {
+       let {
+         strictDraco: Ee = !1
+       } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
+       const Ne = {};
+       for (const [Qe, Fe] of Object.entries(Me)) {
+         let Me;
+         if (Fe.startsWith("data:")) try {
+ ... (14 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/247.js` (Changed code · before: `L128-L700` → after: `L157-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879fR157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c8d33ebed70b48d9580e9e2cead5b33fa82349d4c4454f137724c246d6c9879f) · [After (L157-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/247.js#L157-L161) · [Before (L128-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/247.js#L128-L700)

```diff
-       const Ox = Math.max(xx, Hx);
-       let rx = 0;
-       for (let Kx = -Ox; Kx <= Ox; Kx++)
-         for (let hx = -Ox; hx <= Ox; hx++)
-           for (let cx = -Ox; cx <= Ox; cx++) Xx(xx, Hx, Kx, hx, cx) && rx++;
-       return rx
-     }
- 
-     function Xx(xx, Hx, Ox, rx, Kx) {
-       const hx = Ox * Ox + Kx * Kx;
-       return xx === Hx ? hx + rx * rx <= xx * xx : xx > Hx ? Math.abs(rx) <= Hx && hx + rx * rx <= xx * xx : hx <= xx * xx && hx + rx * rx <= Hx * Hx
-     }
-   },
-   38496: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       b: () => dx,
- ... (557 more removed lines; see GitHub link above)
+       const Pe = Object.keys(Me);
+       if (0 === Pe.length) return null;
+       if (1 === Pe.length) return Oe(ee, Pe[0], Me[Pe[0]]);
+       const Be = Pe.map((ee => `"${ee}" ${Me[ee]}`)).join("; ");
+       return `Texture pack "${ee}": ${Pe.length} models were not loaded (${Be}). The default models are used instead.`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/248.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/248.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6)

#### 1. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L4-L10` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/248.js#L4-L8) · [Before (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/248.js#L4-L10)

```diff
-   38275: (xx, Hx, Ox) => {
-     Ox.r(Hx), Ox.d(Hx, {
-       ITEM_FILES_WITHOUT_SPRITE: () => Jx,
-       ITEM_SPRITES: () => hx,
-       ITEM_SPRITES_WITHOUT_FILE: () => cx,
-       ITEM_SPRITE_RUNS: () => Kx,
-       MAX_SPRITE_ITEM_ID: () => rx
+   36324: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       d: () => Je,
+       e: () => we,
+       i: () => oe
```

#### 2. `bundles/bloxd.io/chunks/js/248.js` (Changed code · before: `L12-L16` → after: `L10-L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1bbd12d50a60368502adf259f2f0556e3ac954fc999b2ed162191d8dd8b0faa6) · [After (L10-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/248.js#L10-L531) · [Before (L12-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/248.js#L12-L16)

```diff
-     const rx = 10113,
-       Kx = "$######$################################################%=####################################################################################################################################################$########################################$#################### … [truncated]
-       hx = "unloaded|dirt|coarse_dirt|sand|clay|gravel|snow|log_maple|log_pine|log_plum|log_cedar|log_aspen|log_jungle|planks_maple|planks_aspen|planks_plum|planks_jungle|planks_pine|planks_cedar|stripped_maple_log|stripped_aspen_log|stripped_plum_log|stripped_jungle_log|stripped … [truncated]
-       cx = "############################################################################################################################################4+##&###############%####$##3########################0######&#####&####$%###############<#####$#&###%##########'*######G%#####-$ … [truncated]
-       Jx = "amethite_armour_2|astral_armour_2|beetroot_plant_stage0|beetroot_plant_stage1|beetroot_plant_stage2|berry_bush_stage0|book_page|camel_painting_option2|carrot_plant_stage0|carrot_plant_stage1|carrot_plant_stage2|crimson_trapdoor|cursemetal_armour_2|date_pudding_option2 … [truncated]
+     var Be = Pe(36331);
+     const fe = {
+         fileBytes: 4194304,
+         vertices: 65535,
+         indices: 196608,
+         accessorElements: 196608,
+         primitives: 64,
+         nodes: 128,
+         meshes: 64,
+         materials: 8,
+         images: 8,
+         imageSide: 1024
+       },
+       Ee = {
+         items: 1024,
+         perFile: 1024,
+ ... (506 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/249.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/249.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479)

#### 1. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L4-L7` → after: `L4-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/249.js#L4-L15) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/249.js#L4-L7)

```diff
-   43573: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       c: () => cx,
-       d: () => hx
+   36333: (ee, Me, Pe) => {
+     Pe.r(Me), Pe.d(Me, {
+       animatedBlockTextures: () => Fe,
+       armourAtlasUrl: () => Ne,
+       averageColors: () => ge,
+       blockAtlasUrls: () => Ee,
+       blockAtlasWidth: () => Be,
+       buildHash: () => Ke,
+       builtTextureIndexFingerprint: () => Ue,
+       imagesPerAtlas: () => fe,
+       outputHash: () => ke,
+       rotatedBlockTextures: () => Qe
```

#### 2. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L9-L109` → after: `L17-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L17-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/249.js#L17-L20) · [Before (L9-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/249.js#L9-L109)

```diff
-     var rx = Ox(2578),
-       Kx = Ox(1235);
- 
-     function hx(xx, Hx) {
-       return null !== xx.gameSource && (0, rx.n)(Hx, xx.gameSource)
-     }
- 
-     function cx(xx, Hx) {
-       if (null === xx.gameSource || "" === xx.gameSource || null === Hx) return !0;
-       const Ox = (0, Kx.l)(Hx) ? (0, Kx.t)(Hx) : null;
-       return null !== Ox && hx(xx, Ox)
-     }
-   },
-   43543: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       d: () => Jx
- ... (85 more removed lines; see GitHub link above)
+     const Be = 8,
+       fe = [256, 256, 256, 256, 256, 256, 130],
+       Ee = [Pe(36341), Pe(36349), Pe(36351), Pe(36357), Pe(36365), Pe(36372), Pe(36374)],
+       Ne = Pe(36383),
```

#### 3. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L111-L119` → after: `L22-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L22-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/249.js#L22-L305) · [Before (L111-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/249.js#L111-L119)

```diff
-         Glb: 1,
-         LifeformAtlas: 2,
-         ArmourAtlas: 3,
-         Cape: 4,
-         GroupAtlas: 5,
-         Particle: 6,
-         AttachmentImage: 7,
-         BlockImage: 8,
-         GreyscaleArmour: 9
+         "alloy_kiln_top[rot[1": Pe(36388),
+         "alloy_kiln_top[rot[2": Pe(36397),
+         "alloy_kiln_top[rot[3": Pe(36406),
+         "alloy_kiln_top[rot[4": Pe(36410),
+         "auto_bench_top[rot[1": Pe(36415),
+         "auto_bench_top[rot[2": Pe(36417),
+         "auto_bench_top[rot[3": Pe(36422),
+         "auto_bench_top[rot[4": Pe(36430),
+         "belt_tunnel_exit_top[rot[1": Pe(36433),
+         "belt_tunnel_exit_top[rot[2": Pe(36440),
+         "belt_tunnel_exit_top[rot[3": Pe(36442),
+         "belt_tunnel_exit_top[rot[4": Pe(36448),
+         "belt_tunnel_top[rot[1": Pe(36454),
+         "belt_tunnel_top[rot[2": Pe(36457),
+         "belt_tunnel_top[rot[3": Pe(36460),
+         "belt_tunnel_top[rot[4": Pe(36467),
+ ... (268 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L122-L123` → after: `L308-L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L308-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/249.js#L308-L537) · [Before (L122-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/249.js#L122-L123)

```diff
-         File: 0,
-         Item: 1
+         "Active Radar2": Pe(37932),
+         "Active Radar3": Pe(37937),
+         "Active Radar4": Pe(37945),
+         "Active Radar5": Pe(37953),
+         "Active Radar|meta|rot22": Pe(37932),
+         "Active Radar|meta|rot23": Pe(37937),
+         "Active Radar|meta|rot24": Pe(37945),
+         "Active Radar|meta|rot25": Pe(37953),
+         "Active Radar|meta|rot32": Pe(37932),
+         "Active Radar|meta|rot33": Pe(37937),
+         "Active Radar|meta|rot34": Pe(37945),
+         "Active Radar|meta|rot35": Pe(37953),
+         "Active Radar|meta|rot42": Pe(37932),
+         "Active Radar|meta|rot43": Pe(37937),
+         "Active Radar|meta|rot44": Pe(37945),
+         "Active Radar|meta|rot45": Pe(37953),
+ ... (214 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/249.js` (Changed code · before: `L125-L901` → after: `L539-L10950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479R539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-3942b52676d2e3ef6cbb666f88586b810a076c2f4a370c65863bd9f79d942479) · [After (L539-L10950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/249.js#L539-L10950) · [Before (L125-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/249.js#L125-L901)

```diff
-       ix = 0,
-       Xx = 1,
-       Ix = 2;
- 
-     function jx(xx) {
-       const Hx = (0, rx.k)();
-       Hx.catch((() => {}));
-       let Kx = null;
-       return {
-         glbUrl: xx,
-         lifeformAtlasUrl: async xx => (await Hx).lifeformAtlasUrl(xx),
-         armourAtlasUrl: async () => (await Ox.e(239).then((() => Ox(36166)))).armourAtlasUrl,
-         capeUrl: async xx => (await Hx).capeUrl(xx),
-         attachmentImageUrl: async xx => (await Hx).attachmentImageUrl(xx),
-         blockImageUrl: async xx => (await Hx).blockImageUrl(xx),
-         groupAtlasUrl: async xx => (await Hx).groupAtlasUrl(xx),
- ... (761 more removed lines; see GitHub link above)
+       ge = {
+         Unloaded: [
+           [244, 0, 255],
+           [0, 0, 0]
+         ],
+         Dirt: [
+           [133, 98, 77],
+           [139, 102, 80],
+           [127, 92, 74]
+         ],
+         "Messy Dirt": [
+           [123, 87, 59],
+           [129, 90, 62],
+           [118, 81, 57]
+         ],
+         "Grass Block": [
+ ... (10396 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/250.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/250.js` (26 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977)

#### 1. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/250.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/250.js#L4-L7)

```diff
-   38420: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       b: () => Jx,
-       e: () => cx
+   38333: (ee, Me, Pe) => {
+     Pe.r(Me), Pe.d(Me, {
+       WasmTextureWorker: () => ue
```

#### 2. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L9-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/250.js#L8-L11) · [Before (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/250.js#L9-L11)

```diff
-     var rx = Ox(4792);
-     let Kx = null,
-       hx = null;
+     var Be = Pe(659),
+       fe = Pe(4643),
+       Ee = Pe(38338),
+       Ne = Pe.n(Ee);
```

#### 3. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L14-L31` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/250.js#L14) · [Before (L14-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/250.js#L14-L31)

```diff
-       return hx ??= Ox.e(248).then((() => Ox(38275))).then((xx => {
-         let {
-           ITEM_SPRITES: Hx,
-           ITEM_SPRITES_WITHOUT_FILE: Ox,
-           ITEM_FILES_WITHOUT_SPRITE: hx
-         } = xx;
-         Kx = function(xx, Hx, Ox) {
-           const Kx = new Set,
-             hx = (0, rx.z)(Hx);
-           let cx = 0;
-           for (const [rx, Jx] of xx.entries()) rx === hx[cx] ? cx++ : Kx.add(Jx);
-           if ("" !== Ox)
-             for (const Jx of Ox.split(rx.s)) Kx.add(Jx);
-           return Kx
-         }(Hx.split(rx.s), Ox, hx)
-       }), (xx => {
- ... (2 more removed lines; see GitHub link above)
+       return Ne()('(()=>{var ee={d:(Me,Pe)=>{for(var Be in Pe)ee.o(Pe,Be)&&!ee.o(Me,Be)&&Object.defineProperty(Me,Be,{enumerable:!0,get:Pe[Be]})},o:(ee,Me)=>Object.prototype.hasOwnProperty.call(ee,Me),r:ee=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(e … [truncated]
```

#### 4. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L35-L52` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/250.js#L23) · [Before (L35-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/250.js#L35-L52)

```diff
-       var Hx, Ox;
-       return null !== (Hx = null === (Ox = Kx) || void 0 === Ox ? void 0 : Ox.has(xx)) && void 0 !== Hx && Hx
-     }
-   },
-   38403: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       b: () => Dx,
-       d: () => tx,
-       h: () => Jx,
-       l: () => Sx
-     });
-     var rx = Ox(2322);
-     let Kx = null,
-       hx = 0;
-     const cx = new Set;
- 
- ... (2 more removed lines; see GitHub link above)
+       return "" === ee ? [] : ee.split("\0")
```

#### 5. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L129` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/250.js#L27-L28) · [Before (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/250.js#L129)

```diff
-       return "object" !== typeof xx || null === xx || Array.isArray(xx) ? void 0 : xx
+       if ("" !== ee)
+         for (const Me of ee.split("\n")) console.error(Me)
```

#### 6. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L134-L138` → after: `L32-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L32-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/250.js#L32-L76) · [Before (L134-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/250.js#L134-L138)

```diff
-       return "string" === typeof xx ? (0, tx.u)(xx, Hx) : Hx
-     }
- 
-     function Tx(xx) {
-       return fx(xx.width, Dx)
+       return async function(ee, Me) {
+         const Pe = Object.keys(ee),
+           Be = [],
+           fe = new Map,
+           Ee = new Uint32Array(Pe.length);
+         for (const [Ne, Qe] of Pe.entries()) {
+           const {
+             url: Me
+           } = ee[Qe];
+           fe.has(Me) || (fe.set(Me, Be.length), Be.push(Me)), Ee[Ne] = fe.get(Me)
+         }
+         return {
+           sources: await Me(Be),
+           names: Pe.join("\0"),
+           sourceOfName: Ee
+         }
+ ... (29 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L142-L144` → after: `L80-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L80-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/250.js#L80-L81) · [Before (L142-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/250.js#L142-L144)

```diff
-       var Ox;
-       const rx = null !== (Ox = xx.applyTo) && void 0 !== Ox ? Ox : "both";
-       return "both" === rx || rx === Hx
+       const Pe = Ue.k.from(ee, Me ? Ue.i.Optional : Ue.i.Error);
+       return Pe.code !== Ue.i.Fetch && Pe.code !== Ue.i.Error && (0, ge.c)(Pe.message), Pe
```

#### 8. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L148-L149` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/250.js#L85) · [Before (L148-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/250.js#L148-L149)

```diff
-       const Hx = Tx(xx);
-       return "glow" === xx.style ? Hx * ox : Math.ceil(Hx / 2) + 1
+       return ee.message ? new Error(`the texture worker failed: ${ee.message}`) : new Ue.k(Ue.i.Load, "the texture worker failed to start")
```

#### 9. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L151-L214` → after: `L87-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L87-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/250.js#L87-L91) · [Before (L151-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/250.js#L151-L214)

```diff
- 
-     function zx(xx, Hx, Ox) {
-       var rx, cx;
-       const Dx = null !== (rx = Nx(xx.info)) && void 0 !== rx ? rx : {},
-         zx = "string" === typeof xx.name ? xx.name : "",
-         Wx = Dx.subtitle;
-       if (Array.isArray(Dx.content) && 0 === Dx.content.length && !(Array.isArray(Wx) && Wx.length > 0)) return null;
-       const Yx = "number" === typeof xx.hideNameSeed ? xx.hideNameSeed : null,
-         Fx = "" === zx || !0 === xx.mesh ? zx : (0, Kx.e)(zx, !Ox.canSeeRealPlayerNames, Yx);
-       if (!Fx && !Dx.content) return null;
-       const ux = "string" === typeof xx.colour ? xx.colour : "default",
-         dx = Object.hasOwn(hx.r, ux) ? hx.r[ux] : void 0,
-         Gx = Dx.content ? (0, tx.i)(Dx.content, tx.d.DEFAULT_FONT_SIZE, Ox, dx) : [{
-           kind: "text",
-           text: Fx,
-           size: tx.d.DEFAULT_FONT_SIZE,
- ... (48 more removed lines; see GitHub link above)
+     class ue {
+       constructor(ee) {
+         this.worker = ee, this.failure = void 0, this.abandonStep = null, ee.addEventListener("error", (ee => {
+           ee.preventDefault(), this.failure ??= Re(ee)
+         }))
```

#### 10. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L216-L244` → after: `L93-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L93-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/250.js#L93-L105) · [Before (L216-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/250.js#L216-L244)

```diff
-       const kx = Rx.height + Ux.height + Zx + gx,
-         yx = Rx.width + tx.d.HORIZONTAL_PADDING,
-         vx = Ux.width + tx.d.HORIZONTAL_PADDING,
-         xH = Math.max(yx, vx),
-         HH = (Cx - xH) / 2,
-         OH = Math.max(qx.height, Lx);
-       return {
-         width: Cx,
-         height: kx,
-         draw: xx => {
-           const Hx = [];
-           if (xx.fillStyle = sx, xx.fillRect(HH, OH, xH, Rx.height), (0, tx.r)(bx, (Cx - yx) / 2 + tx.d.HORIZONTAL_PADDING / 2, OH, Rx.height, xx, Ox, Hx), mx) {
-             const rx = OH + Rx.height;
-             xx.fillStyle = nx, xx.fillRect(HH, rx, xH, Ux.height), (0, tx.r)(mx, (Cx - vx) / 2 + tx.d.HORIZONTAL_PADDING / 2, rx, Ux.height, xx, Ox, Hx)
-           }
-           let rx = null;
- ... (13 more removed lines; see GitHub link above)
+       static async generateRequired(ee, Me, Pe, Ee) {
+         let Ne = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Ue.c,
+           ge = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
+         const ke = (0, Fe.j)();
+         if (null !== ke) throw Oe(new Ue.k(Ue.i.Load, ke), !1);
+         let ie;
+         const Re = new AbortController;
+         try {
+           ie = new ue(function() {
+             try {
+               return new Qe
+             } catch (ee) {
+               throw new Ue.k(Ue.i.Load, `the texture worker failed to start: ${(0,Ke.d)(ee)}`)
```

#### 11. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L246-L270` → after: `L107-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L107-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/250.js#L107-L157) · [Before (L246-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/250.js#L246-L270)

```diff
-           }
-           if (ex) {
-             const Hx = [];
-             ax(ex, "nametag") && Hx.push({
-               x: HH,
-               y: OH,
-               width: xH,
-               height: Rx.height + (mx ? Ux.height : 0)
-             }), rx && ax(ex, "healthbar") && Hx.push(rx), Hx.length > 0 && function(xx, Hx, Ox) {
-               const rx = Tx(Hx),
-                 Kx = rx / 2,
-                 hx = xx => xx.width > 0 && xx.height > 0,
-                 cx = Ox.map((xx => ({
-                   x: xx.x + Kx,
-                   y: xx.y + Kx,
-                   width: xx.width - rx,
- ... (9 more removed lines; see GitHub link above)
+           }());
+           const ke = (0, Fe.b)().catch((ee => {
+               throw new Ue.k(Ue.i.Load, function(ee) {
+                 return `the texture module didn't load (${(0,Ke.d)(ee)})`
+               }(ee))
+             })),
+             Oe = (async () => {
+               const Ee = function(ee, Me, Pe) {
+                 const Be = [],
+                   fe = new Map,
+                   Ee = ee => {
+                     let Me = fe.get(ee);
+                     return void 0 === Me && (Me = Be.length, Be.push(ee), fe.set(ee, Me)), Me
+                   },
+                   Ne = [],
+                   Qe = [],
+ ... (35 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L272-L289` → after: `L159-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L159-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/250.js#L159-L198) · [Before (L272-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/250.js#L272-L289)

```diff
-               };
-               if (xx.save(), xx.strokeStyle = Hx.colour, xx.lineWidth = rx, xx.lineJoin = "round", "glow" === Hx.style) xx.shadowColor = Hx.colour, xx.shadowBlur = rx * ox, Jx(cx), Jx(cx);
-               else if ("double" === Hx.style) {
-                 Jx(cx);
-                 const xx = rx + 2;
-                 Jx(cx.map((Hx => ({
-                   x: Hx.x + xx,
-                   y: Hx.y + xx,
-                   width: Hx.width - 2 * xx,
-                   height: Hx.height - 2 * xx
-                 }))))
-               } else Jx(cx);
-               xx.restore()
-             }(xx, ex, Hx)
-           }(0, tx.k)(Hx, xx);
-           for (let Kx = 0; Kx < px.length; Kx++) {
- ... (2 more removed lines; see GitHub link above)
+               }(ee, Me, Be.d.map(fe.g));
+               return {
+                 inputs: Ee,
+                 sources: await me(Pe, Re.signal)
+               }
+             })(),
+             [Ze, {
+               inputs: Se,
+               sources: re
+             }] = await Promise.all([ke, Oe]),
+             Ie = [Se.blocks.buffer, Se.numbers.buffer, Se.index.buffer, Se.armour.buffer, re.sourceOfName.buffer];
+           for (const ee of re.sources) Ie.push(ee.buffer);
+           const De = [],
+             {
+               assets: be,
+               layerCap: ve,
+ ... (24 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L291-L357` → after: `L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/250.js#L200) · [Before (L291-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/250.js#L291-L357)

```diff
-         }
-       }
-     }
-   },
-   38311: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       d: () => hx,
-       g: () => fx,
-       i: () => Xx,
-       k: () => Px,
-       n: () => ax,
-       r: () => Tx,
-       u: () => Sx,
-       w: () => ox
-     });
-     var rx = Ox(716),
- ... (51 more removed lines; see GitHub link above)
+         } catch (Se) {
```

#### 14. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L359-L364` → after: `L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/250.js#L202) · [Before (L359-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/250.js#L359-L364)

```diff
-           cx.push({
-             kind: "icon",
-             icon: String(Ix.icon),
-             size: Sx(null === (Xx = Dx(Ix.style)) || void 0 === Xx ? void 0 : Xx.fontSize, hx.DEFAULT_FONT_SIZE)
-           });
-           continue
+           throw Re.abort(), null === (Ze = ie) || void 0 === Ze || Ze.terminate(), Oe(Se, !1)
```

#### 15. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L402-L454` → after: `L205-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L205-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/250.js#L205-L231) · [Before (L402-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/250.js#L402-L454)

```diff
-       return cx
-     }
- 
-     function Ix(xx) {
-       return void 0 !== xx && "rank" !== xx.kind
-     }
- 
-     function jx(xx, Hx) {
-       const Ox = Ix(xx),
-         rx = Ix(Hx);
-       return void 0 === xx && !rx || !Ox && void 0 === Hx ? 0 : Ox !== rx ? .5 * hx.HORIZONTAL_PADDING : 0
-     }
- 
-     function Nx(xx) {
-       return "rank" === xx.kind ? hx.DEFAULT_FONT_SIZE : xx.size
-     }
- ... (37 more removed lines; see GitHub link above)
+       async generateOptional() {
+         let ee;
+         try {
+           ee = await this.request({
+             type: "optional"
+           }, [])
+         } catch (Me) {
+           throw Oe(Me, !0)
+         } finally {
+           this.terminate()
+         }
+         return de(ee.warnings),
+           function(ee) {
+             let {
+               blocks: Me,
+               counts: Pe,
+ ... (11 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L456-L467` → after: `L233-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L233-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/250.js#L233-L235) · [Before (L456-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/250.js#L456-L467)

```diff
-     }
- 
-     function ax(xx, Hx, Ox, rx, Kx, tx, Sx, Dx) {
-       var ox;
-       if ("icon" === xx.kind) {
-         const rx = tx.iconImage(xx.icon);
-         return rx && Sx.push({
-           image: rx,
-           x: Hx,
-           y: Ox + hx.VERTICAL_PADDING / 2,
-           size: xx.size
-         }), xx.size
+       terminate() {
+         var ee;
+         this.worker.terminate(), null === (ee = this.abandonStep) || void 0 === ee || ee.call(this)
```

#### 17. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L469-L488` → after: `L237-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L237-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/250.js#L237-L278) · [Before (L469-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/250.js#L469-L488)

```diff
-       if ("rank" === xx.kind) {
-         const Jx = null !== Dx && void 0 !== Dx ? Dx : Ax(xx, Kx, tx);
-         return function(xx, Hx, Ox, rx, Kx, Jx, tx) {
-           var Sx, Dx;
-           const {
-             rank: ox
-           } = xx;
-           Jx.fillStyle = ox.mainRGB, Jx.fillRect(Hx, Ox, rx, Kx);
-           const ix = tx.rankIcon(ox.icon);
-           if (!ix) return;
-           const Xx = cx / ix.height,
-             Ix = Hx + (rx - ix.width * Xx) / 2,
-             jx = Ox + (Kx - cx) / 2,
-             Nx = new Path2D(ix.path),
-             Ax = hx.TEXT_SHADOW_WIDTH,
-             fx = (null === (Sx = ox.nameTag) || void 0 === Sx ? void 0 : Sx.iconShadowRGB) || "black";
- ... (4 more removed lines; see GitHub link above)
+       request(ee, Me, Pe) {
+         return new Promise(((Be, fe) => {
+           if (void 0 !== this.failure) return void fe(this.failure);
+           let Ee = Ue.o.None,
+             Ne = 0,
+             Qe = null;
+           const Fe = () => {
+             var ee;
+             null === (ee = Qe) || void 0 === ee || ee.stop(), this.abandonStep = null, this.worker.onmessage = null, this.worker.onerror = null, this.worker.onmessageerror = null
+           };
+           this.abandonStep = () => {
+             Fe(), fe(new Error("the texture worker was terminated"))
+           }, this.worker.onmessage = Me => {
+             let {
+               data: ge
+             } = Me;
+ ... (26 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L504-L514` → after: `L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/250.js#L283) · [Before (L504-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/250.js#L504-L514)

```diff
-       for (const {
-           image: Ox,
-           x: rx,
-           y: Kx,
-           size: hx
-         }
-         of xx) Hx.imageSmoothingEnabled = !1, Hx.drawImage(Ox, rx, Kx, hx, hx)
-     }
- 
-     function zx(xx, Hx, Ox, rx, Kx, hx) {
-       xx.save(), xx.translate(Ox, rx), xx.scale(Kx, Kx), xx.fillStyle = hx, xx.fill(Hx), xx.restore()
+       return Me > 0 ? `${ee}, its module's memory ${Math.round(Me/2**20)} MiB` : ee
```

#### 19. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L517` → after: `L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/250.js#L286) · [Before (L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/250.js#L517)

```diff
-   38395: (xx, Hx, Ox) => {
+   38356: (ee, Me, Pe) => {
```

#### 20. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L521-L527` → after: `L291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/250.js#L291) · [Before (L521-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/250.js#L521-L527)

```diff
-       j: () => Lx,
-       n: () => wx,
-       r: () => Bx,
-       v: () => Zx,
-       z: () => KH,
-       B: () => Vx,
-       F: () => Ux
+       j: () => Ne
```

#### 21. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L529-L555` → after: `L293-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L293-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/250.js#L293-L294) · [Before (L529-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/250.js#L529-L555)

```diff
-     var rx = Ox(5566),
-       Kx = Ox(5591),
-       hx = Ox(35985),
-       cx = Ox(4787),
-       Jx = Ox(4778),
-       tx = Ox(1652),
-       Sx = Ox(38304),
-       Dx = Ox(99),
-       ox = Ox(1444),
-       ix = Ox(38324),
-       Xx = Ox(38403),
-       Ix = Ox(38412),
-       jx = Ox(9606),
-       Nx = Ox(9053),
-       Ax = Ox(9225),
-       fx = Ox(9332),
- ... (11 more removed lines; see GitHub link above)
+     const Be = 1024,
+       fe = 1024 * Be;
```

#### 22. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L558-L563` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/250.js#L297) · [Before (L558-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/250.js#L558-L563)

```diff
-       const [Hx, Ox, , , rx] = xx.icon;
-       return {
-         width: Hx,
-         height: Ox,
-         path: "string" === typeof rx ? rx : rx.join(" ")
-       }
+       return 2 ** Math.floor(Math.log2(Math.max(1, ee / fe)))
```

#### 23. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L577-L780` → after: `L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/250.js#L301) · [Before (L577-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/250.js#L577-L780)

```diff
-       return xx.split(",").map((xx => {
-         const [Hx, Ox = Hx] = xx.slice(2).split("-");
-         return [parseInt(Hx, 16), parseInt(Ox, 16)]
-       }))
-     }
-     const Qx = {
-         latin: Mx(Gx),
-         rest: Mx(bx)
-       },
-       mx = new RegExp(`[${Qx.rest.map((xx=>{let[Hx,Ox]=xx;return`\\u{${Hx.toString(16)}}-\\u{${Ox.toString(16)}}`})).join("")}]`, "u");
- 
-     function sx(xx) {
-       return Hx => {
-         console.warn(`[bloxd-wasm-client] the text font's ${xx} file did not load`, Hx)
-       }
-     }
- ... (188 more removed lines; see GitHub link above)
+       return (ee / fe).toFixed(1)
```

#### 24. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L783-L1060` → after: `L304-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L304-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/250.js#L304-L306) · [Before (L783-L1060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/250.js#L783-L1060)

```diff
-   38302: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       c: () => Nx,
-       g: () => Rx,
-       i: () => bx,
-       m: () => mx
-     });
-     var rx = Ox(38383),
-       Kx = Ox(38304),
-       hx = Ox(38309),
-       cx = Ox(38311);
- 
-     function Jx(xx, Hx, Ox) {
-       const rx = "object" === typeof xx && null !== xx ? xx : {},
-         Kx = function(xx, Hx, Ox) {
-           if (!Array.isArray(xx) || 0 === xx.length) return [];
- ... (262 more removed lines; see GitHub link above)
+   38338: ee => {
+     ee.exports = function(ee, Me, Pe, Be) {
+       var fe = self || window;
```

#### 25. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L1071-L1093` → after: `L309-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L309-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/250.js#L309-L320) · [Before (L1071-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/250.js#L1071-L1093)

```diff
-           Sx = px(Jx, tx, hx)
-         } finally {
-           hx.restore()
-         }
-         if (null === Sx || !(Sx.width > 0 && Sx.height > 0)) return [0, 0];
-         const Dx = Math.min(1, Ax / Sx.width, Ax / Sx.height),
-           ox = xx => rx ? function(xx) {
-             const Hx = 2 ** Math.ceil(Math.log2(xx));
-             return Math.min(Ex, Hx - xx > xx - Hx / 2 ? Hx / 2 : Hx)
-           }(xx) : Math.min(Ax, Math.ceil(xx * Dx)),
-           [ix, Xx] = [ox(Sx.width), ox(Sx.height)];
-         ! function(xx, Hx, Ox, rx, Kx) {
-           const hx = Math.max(xx.width, Ox),
-             cx = Math.max(xx.height, rx),
-             Jx = Kx || hx * cx > Math.max(ax * Ox * rx, Px),
-             [tx, Sx] = Jx ? [Ox, rx] : [hx, cx];
- ... (7 more removed lines; see GitHub link above)
+           var Ee;
+           try {
+             Ee = new fe.Blob([ee])
+           } catch (ge) {
+             (Ee = new(fe.BlobBuilder || fe.WebKitBlobBuilder || fe.MozBlobBuilder || fe.MSBlobBuilder)).append(ee), Ee = Ee.getBlob()
+           }
+           var Ne = fe.URL || fe.webkitURL,
+             Qe = Ne.createObjectURL(Ee),
+             Fe = new fe[Me](Qe, Pe);
+           return Ne.revokeObjectURL(Qe), Fe
+         } catch (ge) {
+           return new fe[Me]("data:application/javascript,".concat(encodeURIComponent(ee)), Pe)
```

#### 26. `bundles/bloxd.io/chunks/js/250.js` (Changed code · before: `L1097-L1103` → after: `L323-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977R323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5c8321e6e2b383f9665a39635433ae5a21b5ac50bac0fed711a1b907ef06c977) · [After (L323-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/250.js#L323-L324) · [Before (L1097-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/250.js#L1097-L1103)

```diff
-         ! function(xx, Hx) {
-           dx < Tx && (dx++, console.warn(`[bloxd-wasm-client] ${xx}`, Hx))
-         }("could not raster a text plane", hx);
-         try {
-           Hx.width = 1
-         } catch {}
-         return [0, 0]
+         if (!Be) throw Error("Inline worker is not supported");
+         return new fe[Me](Be, Pe)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/251.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/251.js` (27 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b)

#### 1. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L4-L12` → after: `L5-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L5-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/251.js#L5-L7) · [Before (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/251.js#L4-L12)

```diff
-   38380: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       d: () => Jx
-     });
-     var rx = Ox(1399);
- 
-     function Kx(xx) {
-       const Hx = /(\d*\.?\d+)px/.exec(xx);
-       return Hx ? Number(Hx[1]) : null
+   42444: (ee, Me, Pe) => {
+     function Be() {
+       return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
```

#### 2. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L16-L144` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/251.js#L11) · [Before (L16-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/251.js#L16-L144)

```diff
-       return xx.split(/[\s,]+/).pop()
-     }
-     let cx = !1;
-     const Jx = {
-       debug: !1,
-       align: "center",
-       vAlign: "middle",
-       fontSize: 14,
-       fontWeight: "",
-       fontStyle: "",
-       fontVariant: "",
-       font: "Arial",
-       lineHeight: null,
-       justify: !1,
-       drawText: function(xx, Hx, rx, Jx, tx, Sx) {
-         if (tx <= 0 || Sx <= 0 || this.fontSize <= 0) return {
- ... (113 more removed lines; see GitHub link above)
+       return ee instanceof Uint8Array && (!Be() || !Buffer.isBuffer(ee))
```

#### 3. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L165-L172` → after: `L14-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/251.js#L14-L15) · [Before (L165-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/251.js#L165-L172)

```diff
-     function Dx(xx, Hx, Ox) {
-       if ("string" !== typeof xx) return Hx;
-       try {
-         const Ox = JSON.parse(xx);
-         return Ox && "object" === typeof Ox ? Ox : Hx
-       } catch (rx) {
-         return void 0 !== Ox && console.error(`Couldn't parse ${Ox}`, rx), Hx
-       }
+     function Ee(ee) {
+       return ee instanceof ArrayBuffer
```

#### 4. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L176` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/251.js#L19) · [Before (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/251.js#L176)

```diff
-       return Dx(xx, null, "a leaderboard's rows")
+       return !!Be() && Buffer.isBuffer(ee)
```

#### 5. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L178-L183` → after: `L21-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L21-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/251.js#L21-L35) · [Before (L178-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/251.js#L178-L183)

```diff
- 
-     function ix(xx, Hx) {
-       var Ox, rx;
-       return null !== Hx && void 0 !== Hx ? Hx : {
-         status: null !== (Ox = xx.status) && void 0 !== Ox ? Ox : "loading",
-         entries: null !== (rx = xx.entries) && void 0 !== rx ? rx : []
+     var Qe = Pe(42453).e,
+       Fe = Pe(42457).d,
+       ge = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
+     Me.c = function(ee) {
+       if (!fe(ee) && !Ee(ee) && !Ne(ee)) throw new TypeError(ge);
+       var Me = !1,
+         Pe = !1;
+       fe(ee) ? Me = !0 : Ee(ee) && (Pe = !0, ee = new Uint8Array(ee));
+       var Be, Qe, Ue, Ke = new Fe(ee),
+         ke = Ke.maxCompressedLength();
+       if (Me ? (Be = new Uint8Array(ke), Ue = Ke.compressToBuffer(Be)) : Pe ? (Be = new ArrayBuffer(ke), Qe = new Uint8Array(Be), Ue = Ke.compressToBuffer(Qe)) : (Be = Buffer.alloc(ke), Ue = Ke.compressToBuffer(Be)), !Be.slice) {
+         var ie = new Uint8Array(Array.prototype.slice.call(Be, 0, Ue));
+         if (Me) return ie;
+         if (Pe) return ie.buffer;
+         throw new Error("Not implemented")
```

#### 6. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L188` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/251.js#L44) · [Before (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/251.js#L188)

```diff
-       return "number" === typeof xx && Number.isFinite(xx) && xx > 0 ? xx : Hx
+       return 506832829 * ee >>> Me
```

#### 7. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L192-L205` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/251.js#L48) · [Before (L192-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/251.js#L192-L205)

```diff
-       const Ox = Xx(xx.size, 1);
-       let rx = Xx(xx.width, Xx(2.5 * Ox, 2.5)),
-         Kx = Xx(xx.height, Xx(3.75 * Ox, 3.75));
-       Number.isFinite(hx * Kx / rx) && Number.isFinite(cx * rx / Kx) || (rx = 2.5, Kx = 3.75);
-       const Jx = Kx / rx,
-         tx = Math.max(1, Math.min(hx, Hx / Jx));
-       return {
-         width: rx,
-         height: Kx,
-         layoutWidth: Math.max(hx, cx / Jx),
-         layoutHeight: Math.max(cx, hx * Jx),
-         pixelWidth: Math.round(tx),
-         pixelHeight: Math.round(Math.max(1, Math.min(Hx, tx * Jx)))
-       }
+       return ee[Me] + (ee[Me + 1] << 8) + (ee[Me + 2] << 16) + (ee[Me + 3] << 24)
```

#### 8. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L208-L303` → after: `L51-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L51-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/251.js#L51-L52) · [Before (L208-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/251.js#L208-L303)

```diff
-     function jx(xx, Hx, Ox, cx, Dx, ox) {
-       xx.setTransform(1, 0, 0, 1, 0, 0), xx.fillStyle = Kx.H.defaultNameTagBackground, xx.fillRect(0, 0, Hx, Ox), xx.scale(Hx / cx.layoutWidth, Ox / cx.layoutHeight), xx.translate((cx.layoutWidth - hx) / 2, 0),
-         function(xx, Hx, Ox, hx) {
-           var cx, Dx, ox, ix;
-           const {
-             top: Xx,
-             around: Ix,
-             showPlayerText: jx,
-             localPlayerDbId: fx
-           } = Ox, {
-             whiteUiText: Tx,
-             grayUiText: ax,
-             yellowUiText: Px
-           } = Kx.H;
-           xx.textBaseline = "middle";
-           const zx = function(Hx, Ox, rx, Kx, hx, cx) {
- ... (80 more removed lines; see GitHub link above)
+     function Ee(ee, Me, Pe) {
+       return ee[Me] === ee[Pe] && ee[Me + 1] === ee[Pe + 1] && ee[Me + 2] === ee[Pe + 2] && ee[Me + 3] === ee[Pe + 3]
```

#### 9. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L306-L307` → after: `L55-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L55-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/251.js#L55-L60) · [Before (L306-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/251.js#L306-L307)

```diff
-     function Nx(xx, Hx) {
-       return Array.isArray(xx) ? xx.slice(0, Hx).filter((xx => xx && Number.isFinite(xx.rank) && Number.isFinite(xx.value))) : []
+     function Ne(ee, Me, Pe, Be, fe) {
+       return Pe <= 60 ? (Be[fe] = Pe - 1 << 2, fe += 1) : Pe < 256 ? (Be[fe] = 240, Be[fe + 1] = Pe - 1, fe += 2) : (Be[fe] = 244, Be[fe + 1] = Pe - 1 & 255, Be[fe + 2] = Pe - 1 >>> 8, fe += 3),
+         function(ee, Me, Pe, Be, fe) {
+           var Ee;
+           for (Ee = 0; Ee < fe; Ee++) Pe[Be + Ee] = ee[Me + Ee]
+         }(ee, Me, Be, fe, Pe), fe + Pe
```

#### 10. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L310-L317` → after: `L63-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/251.js#L63-L64) · [Before (L310-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/251.js#L310-L317)

```diff
-     function Ax(xx, Hx) {
-       const Ox = [];
-       let rx = !1;
-       return xx.forEach(((Kx, hx) => {
-         if (null !== Hx && Kx.value === Hx.value) return void Ox.push(Hx.rank);
-         const cx = hx > 0 && Kx.value === xx[hx - 1].value;
-         cx || (rx = 0 === hx && 1 !== Kx.rank), Ox.push(cx && !rx ? Ox[hx - 1] : Kx.rank)
-       })), Ox
+     function Qe(ee, Me, Pe, Be) {
+       return Be < 12 && Pe < 2048 ? (ee[Me] = 1 + (Be - 4 << 2) + (Pe >>> 8 << 5), ee[Me + 1] = 255 & Pe, Me + 2) : (ee[Me] = 2 + (Be - 1 << 2), ee[Me + 1] = 255 & Pe, ee[Me + 2] = Pe >>> 8, Me + 3)
```

#### 11. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L327-L328` → after: `L67-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L67-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/251.js#L67-L69) · [Before (L327-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/251.js#L327-L328)

```diff
-     function Kx(xx) {
-       return Array.from(xx).length
+     function Fe(ee, Me, Pe, Be) {
+       for (; Be >= 68;) Me = Qe(ee, Me, Pe, 64), Be -= 64;
+       return Be > 64 && (Me = Qe(ee, Me, Pe, 60), Be -= 60), Qe(ee, Me, Pe, Be)
```

#### 12. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L331-L346` → after: `L72-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L72-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/251.js#L72-L105) · [Before (L331-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/251.js#L331-L346)

```diff
-     function hx(xx) {
-       const Hx = [""];
-       let Ox = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-         Kx = "";
-       const hx = () => {
-         Hx.push(""), Ox = 0, Kx = ""
-       };
-       for (const cx of xx.replace(/\\n/g, "\n").split(/(\r?\n|[^\S\r\n]+)/))
-         if (/^\r?\n$/.test(cx)) hx();
-         else if (/^\s+$/.test(cx)) Kx += cx;
-       else if (cx.length > 0) {
-         const xx = Array.from(cx);
-         Ox > 0 && Ox + Kx.length + xx.length > rx && hx(), Hx[Hx.length - 1] += Kx, Ox += Kx.length, Kx = "";
-         for (const Kx of xx) Ox >= rx && hx(), Hx[Hx.length - 1] += Kx, Ox++
-       }
-       return Hx[Hx.length - 1] += Kx, Hx
+     function ge(ee, Me, Qe, ge, Ue) {
+       for (var Ke = 1; 1 << Ke <= Qe && Ke <= 14;) Ke += 1;
+       var ke = 32 - (Ke -= 1);
+       "undefined" === typeof Pe[Ke] && (Pe[Ke] = new Uint16Array(1 << Ke));
+       var ie, de = Pe[Ke];
+       for (ie = 0; ie < de.length; ie++) de[ie] = 0;
+       var me, Oe, Re, ue, Ze, Se, re, Ie, De, be, ve = Me + Qe,
+         ne = Me,
+         Ae = Me,
+         ae = !0;
+       if (Qe >= 15)
+         for (me = ve - 15, Re = Be(fe(ee, Me += 1), ke); ae;) {
+           Se = 32, ue = Me;
+           do {
+             if (Oe = Re, re = Se >>> 5, Se += 1, ue = (Me = ue) + re, Me > me) {
+               ae = !1;
+ ... (18 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L396-L411` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/251.js#L109) · [Before (L396-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/251.js#L396-L411)

```diff
-       return `team-${xx.iconName}`
-     }
-     const Yx = new Map;
-     for (const [Mx, Qx] of Object.entries(Px)) {
-       const xx = Wx(Qx),
-         Hx = ax.H[Mx];
-       Hx && Yx.set(Hx.toLowerCase(), {
-         icon: xx,
-         mainRGB: "transparent",
-         chatTag: [],
-         nameTag: {
-           iconRGB: "white",
-           iconShadowRGB: "black"
-         },
-         visible: !0
-       })
+       this.array = ee
```

#### 14. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L413-L414` → after: `L111-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L111-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/251.js#L111-L129) · [Before (L413-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/251.js#L413-L414)

```diff
-     let Fx = !1;
-     const ux = new Set;
+     Ue.prototype.maxCompressedLength = function() {
+       var ee = this.array.length;
+       return 32 + ee + Math.floor(ee / 6)
+     }, Ue.prototype.compressToBuffer = function(ee) {
+       var Me, Pe = this.array,
+         Be = Pe.length,
+         fe = 0,
+         Ee = 0;
+       for (Ee = function(ee, Me, Pe) {
+           do {
+             Me[Pe] = 127 & ee, (ee >>>= 7) > 0 && (Me[Pe] += 128), Pe += 1
+           } while (ee > 0);
+           return Pe
+         }(Be, ee, Ee); fe < Be;) Ee = ge(Pe, fe, Me = Math.min(Be - fe, 65536), ee, Ee), fe += Me;
+       return Ee
+     }, Me.d = Ue
+ ... (3 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L416-L420` → after: `L131-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L131-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/251.js#L131-L133) · [Before (L416-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/251.js#L416-L420)

```diff
-     function dx(xx) {
-       if (xx !== Fx) {
-         Fx = xx;
-         for (const xx of ux) xx()
-       }
+     function Be(ee, Me, Pe, Be, fe) {
+       var Ee;
+       for (Ee = 0; Ee < fe; Ee++) Pe[Be + Ee] = ee[Me + Ee]
```

#### 16. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L423` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/251.js#L136) · [Before (L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/251.js#L423)

```diff
-     function Gx(xx) {
+     function fe(ee, Me, Pe, Be) {
```

#### 17. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L425` → after: `L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/251.js#L138) · [Before (L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/251.js#L425)

```diff
-       return "string" === typeof xx && Fx && null !== (Hx = Yx.get(xx.toLowerCase())) && void 0 !== Hx ? Hx : null
+       for (fe = 0; fe < Be; fe++) ee[Me + fe] = ee[Me - Pe + fe]
```

#### 18. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L429-L430` → after: `L142-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L142-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/251.js#L142-L198) · [Before (L429-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/251.js#L429-L430)

```diff
-       return ux.add(xx), () => {
-         ux.delete(xx)
+       this.array = ee, this.pos = 0
+     }
+     Ee.prototype.readUncompressedLength = function() {
+       for (var ee, Me, Pe = 0, Be = 0; Be < 32 && this.pos < this.array.length;) {
+         if (ee = this.array[this.pos], this.pos += 1, (Me = 127 & ee) << Be >>> Be !== Me) return -1;
+         if (Pe |= Me << Be, ee < 128) return Pe;
+         Be += 7
+       }
+       return -1
+     }, Ee.prototype.uncompressToBuffer = function(ee) {
+       for (var Me, Ee, Ne, Qe, Fe = this.array, ge = Fe.length, Ue = this.pos, Ke = 0; Ue < Fe.length;)
+         if (Me = Fe[Ue], Ue += 1, 0 === (3 & Me)) {
+           if ((Ee = 1 + (Me >>> 2)) > 60) {
+             if (Ue + 3 >= ge) return !1;
+             Ne = Ee - 60, Ee = 1 + ((Ee = Fe[Ue] + (Fe[Ue + 1] << 8) + (Fe[Ue + 2] << 16) + (Fe[Ue + 3] << 24)) & Pe[Ne]), Ue += Ne
+           }
+ ... (41 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L434` → after: `L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/251.js#L202) · [Before (L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/251.js#L434)

```diff
-   38383: (xx, Hx, Ox) => {
+   42586: (ee, Me, Pe) => {
```

#### 20. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L436-L442` → after: `L204-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L204-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/251.js#L204-L205) · [Before (L436-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/251.js#L436-L442)

```diff
-       C: () => jx,
-       G: () => Nx,
-       I: () => Ax,
-       K: () => Tx,
-       b: () => Kx,
-       c: () => Xx,
-       g: () => cx,
+       d: () => Ee,
+       f: () => fe,
```

#### 21. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L445-L449` → after: `L208-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L208-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/251.js#L208-L209) · [Before (L445-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/251.js#L445-L449)

```diff
-       n: () => ix,
-       q: () => ax,
-       s: () => hx,
-       u: () => Dx,
-       y: () => ox
+       m: () => Ne,
+       p: () => de
```

#### 22. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L451-L487` → after: `L211-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L211-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/251.js#L211-L301) · [Before (L451-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/251.js#L451-L487)

```diff
-     var rx = Ox(2282);
-     const Kx = [{
-       numLines: 7,
-       charsPerLine: 16,
-       uiFontSize: 3.3,
-       ingameFontSize: 25
-     }, {
-       numLines: 5,
-       charsPerLine: 11,
-       uiFontSize: 4.6,
-       ingameFontSize: 36
-     }, {
-       numLines: 3,
-       charsPerLine: 7,
-       uiFontSize: 7.5,
-       ingameFontSize: 58
- ... (21 more removed lines; see GitHub link above)
+     var Be = Pe(42592);
+     const fe = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350],
+       Ee = [-1, 1, 2, 3, 4, 5, 6, 8],
+       Ne = ee => {
+         if (!ee || ee.byteLength < 2) throw new TypeError("AAC description must be at least 2 bytes long.");
+         const Me = new Be.b(ee),
+           Pe = Qe(Me),
+           {
+             frequencyIndex: fe,
+             sampleRate: Ne
+           } = Fe(Me),
+           ge = Me.readBits(4);
+         let Ue = null;
+         ge >= 1 && ge <= 7 && (Ue = Ee[ge]);
+         let Ke = Pe,
+           ke = !1,
+ ... (75 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L489-L499` → after: `L303-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L303-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/251.js#L303-L358) · [Before (L489-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/251.js#L489-L499)

```diff
-     }
- 
-     function ox(xx, Hx, Ox) {
-       const rx = Dx(xx, Hx),
-         {
-           numLines: hx,
-           charsPerLine: cx
-         } = Kx[Ox];
-       return {
-         numLines: Math.max(1, Math.floor(hx / Jx * rx.height)),
-         charsPerLine: Math.max(1, Math.floor(cx * rx.width))
+   },
+   42592: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       b: () => Be
+     });
+     class Be {
+       constructor(ee) {
+         this.bytes = ee, this.pos = 0
+       }
+       seekToByte(ee) {
+         this.pos = 8 * ee
+       }
+       readBit() {
+         const ee = Math.floor(this.pos / 8),
+           Me = this.bytes[ee] ?? 0,
+           Pe = 7 - (7 & this.pos),
+ ... (40 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L502-L528` → after: `L361-L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L361-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/251.js#L361-L422) · [Before (L502-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/251.js#L502-L528)

```diff
- 
-     function ix(xx, Hx, Ox, rx) {
-       const {
-         numLines: Kx,
-         charsPerLine: hx
-       } = ox(Ox, rx, Hx);
-       return Px(xx, Kx, hx, !1)
-     }
-     const Xx = 32e3;
- 
-     function Ix(xx) {
-       return xx.slice(0, Xx)
-     }
-     const jx = 512e3,
-       Nx = 64,
-       Ax = jx;
- ... (11 more removed lines; see GitHub link above)
+   },
+   42605: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       e: () => te,
+       i: () => Fe,
+       m: () => eM,
+       o: () => je,
+       q: () => ge,
+       t: () => xe,
+       w: () => dM,
+       A: () => Re,
+       B: () => ue,
+       E: () => se,
+       F: () => re,
+       H: () => ye,
+       J: () => ce,
+ ... (46 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L530-L533` → after: `L424-L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L424-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/251.js#L424-L433) · [Before (L530-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/251.js#L530-L533)

```diff
-       Wc: {
-         numLines: 1,
-         charsPerLine: 19,
-         uiFontSize: 1.95
+       ie = function*(ee, Me) {
+         let Pe = 0;
+         const Be = new DataView(ee.buffer, ee.byteOffset, ee.byteLength);
+         for (; Pe + Me <= ee.length;) {
+           let ee;
+           1 === Me ? ee = Be.getUint8(Pe) : 2 === Me ? ee = Be.getUint16(Pe, !1) : 3 === Me ? ee = (0, fe.vb)(Be, Pe, !1) : ((0, fe.N)(4 === Me), ee = Be.getUint32(Pe, !1)), Pe += Me, yield {
+             offset: Pe,
+             length: ee
+           }, Pe += ee
+         }
```

#### 26. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L535-L556` → after: `L435-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L435-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/251.js#L435-L512) · [Before (L535-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/251.js#L535-L556)

```diff
-       nameTag: {
-         numLines: 1,
-         charsPerLine: 13,
-         uiFontSize: 4.6
-       }
-     };
- 
-     function ax(xx, Hx) {
-       const {
-         numLines: Ox,
-         charsPerLine: rx
-       } = Tx[Hx];
-       return Px(xx, Ox, rx, !1)
-     }
- 
-     function Px(xx, Hx, Ox, rx, Kx) {
- ... (6 more removed lines; see GitHub link above)
+       de = ee => 31 & ee,
+       me = ee => {
+         const Me = [],
+           Pe = ee.length;
+         for (let Be = 0; Be < Pe; Be++) Be + 2 < Pe && 0 === ee[Be] && 0 === ee[Be + 1] && 3 === ee[Be + 2] ? (Me.push(0, 0), Be += 2) : Me.push(ee[Be]);
+         return new Uint8Array(Me)
+       },
+       Oe = new Uint8Array([0, 0, 0, 1]),
+       Re = ee => {
+         const Me = ee.reduce(((ee, Me) => ee + Oe.byteLength + Me.byteLength), 0),
+           Pe = new Uint8Array(Me);
+         let Be = 0;
+         for (const fe of ee) Pe.set(Oe, Be), Be += Oe.byteLength, Pe.set(fe, Be), Be += fe.byteLength;
+         return Pe
+       },
+       ue = (ee, Me) => {
+ ... (62 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/251.js` (Changed code · before: `L558` → after: `L514-L8303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242bR514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-59f02c1f0238add15e7a075edeaf4302a72f52c99d894a0a157b21372aaa242b) · [After (L514-L8303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/251.js#L514-L8303) · [Before (L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/251.js#L558)

```diff
-       return hx.join("\n")
+         Me.push(ee.pictureParameterSets.length);
+         for (const Pe of ee.pictureParameterSets) {
+           const ee = Pe.byteLength;
+           Me.push(ee >> 8), Me.push(255 & ee);
+           for (let Be = 0; Be < ee; Be++) Me.push(Pe[Be])
+         }
+         if ((100 === ee.avcProfileIndication || 110 === ee.avcProfileIndication || 122 === ee.avcProfileIndication || 144 === ee.avcProfileIndication) && null !== ee.chromaFormat) {
+           (0, fe.N)(null !== ee.bitDepthLumaMinus8), (0, fe.N)(null !== ee.bitDepthChromaMinus8), (0, fe.N)(null !== ee.sequenceParameterSetExt), Me.push(252 | 3 & ee.chromaFormat), Me.push(248 | 7 & ee.bitDepthLumaMinus8), Me.push(248 | 7 & ee.bitDepthChromaMinus8), Me.push(ee.s … [truncated]
+           for (const Pe of ee.sequenceParameterSetExt) {
+             const ee = Pe.byteLength;
+             Me.push(ee >> 8), Me.push(255 & ee);
+             for (let Be = 0; Be < ee; Be++) Me.push(Pe[Be])
+           }
+         }
+         return new Uint8Array(Me)
+       },
+ ... (7774 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/252.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/252.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f)

#### 1. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/252.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/252.js#L4-L7)

```diff
-   42140: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       c: () => rx,
-       f: () => Kx
+   43987: (ee, Me, Pe) => {
+     Pe.r(Me), Pe.d(Me, {
+       default: () => Ee
```

#### 2. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L9-L260` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/252.js#L8-L9) · [Before (L9-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/252.js#L9-L260)

```diff
-     const rx = "The world isn't loaded, so no blocks can be seen.",
-       Kx = "The world isn't loaded, so nothing in it can be seen."
-   },
-   41473: (xx, Hx, Ox) => {
-     function rx(xx) {
-       return !(!xx.lobbyLeaderboardInfo && !xx.lobbyManage)
-     }
-     Ox.d(Hx, {
-       e: () => rx
-     })
-   },
-   39157: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       d: () => Kx,
-       h: () => rx
-     });
- ... (236 more removed lines; see GitHub link above)
+     var Be = Pe(38338),
+       fe = Pe.n(Be);
```

#### 3. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L263-L264` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/252.js#L12) · [Before (L263-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/252.js#L263-L264)

```diff
-       var xx, Hx;
-       return null !== (xx = null === (Hx = (0, rx.g)()) || void 0 === Hx ? void 0 : Hx.itemBridgeSources) && void 0 !== xx ? xx : hx.c
+       return fe()('/*! For license information please see replayMoments.worker.86922ebe.worker.js.LICENSE.txt */\n(()=>{var ee={9:(ee,Me,Pe)=>{var Be=Pe(14),fe=Pe(28);ee.exports={Protocol:Be.Service,assemble:Be.assembleProtocol},fe.copyOwnProperties(Be,ee.exports)},14:(ee,Me,Pe)= … [truncated]
```

#### 4. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L562-L729` → after: `L15-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L15-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/252.js#L15-L19) · [Before (L562-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/252.js#L562-L729)

```diff
-   43328: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       b: () => Fx,
-       c: () => Yx,
-       f: () => ux,
-       j: () => Wx,
-       l: () => Px
-     });
-     var rx = Ox(41632),
-       Kx = Ox(1399),
-       hx = Ox(2336),
-       cx = Ox(2346),
-       Jx = Ox(4787),
-       tx = Ox(39159),
-       Sx = Ox(1602),
-       Dx = Ox(38598),
- ... (152 more removed lines; see GitHub link above)
+   38338: ee => {
+     ee.exports = function(ee, Me, Pe, Be) {
+       var fe = self || window;
+       try {
+         try {
```

#### 5. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L731-L738` → after: `L21-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L21-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/252.js#L21-L31) · [Before (L731-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/252.js#L731-L738)

```diff
-           let {
-             pos: Ox,
-             Lc: rx
-           } = xx;
-           null === (Hx = (0, Dx.g)()) || void 0 === Hx || Hx.send(Xx.c.OpenIronChest, (0, Xx.x)({
-             zx: Ox,
-             Lc: rx
-           }))
+           try {
+             Ee = new fe.Blob([ee])
+           } catch (ge) {
+             (Ee = new(fe.BlobBuilder || fe.WebKitBlobBuilder || fe.MozBlobBuilder || fe.MSBlobBuilder)).append(ee), Ee = Ee.getBlob()
+           }
+           var Ne = fe.URL || fe.webkitURL,
+             Qe = Ne.createObjectURL(Ee),
+             Fe = new fe[Me](Qe, Pe);
+           return Ne.revokeObjectURL(Qe), Fe
+         } catch (ge) {
+           return new fe[Me]("data:application/javascript,".concat(encodeURIComponent(ee)), Pe)
```

#### 6. `bundles/bloxd.io/chunks/js/252.js` (Changed code · before: `L816` → after: `L34-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2fR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d7699881ca2534cca8e12f194b1a2f89ca5209d87749d914a23c86406b573c2f) · [After (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/252.js#L34-L35) · [Before (L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/252.js#L816)

```diff
-         console.error("[bloxd-wasm-client] the game chunk's listener failed", Ox)
+         if (!Be) throw Error("Inline worker is not supported");
+         return new fe[Me](Be, Pe)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/253.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/253.js` (77 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db)

#### 1. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L4-L9` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/253.js#L4-L7) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/253.js#L4-L9)

```diff
-   54958: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       c: () => Nx,
-       e: () => Jx,
-       f: () => cx,
-       i: () => Sx
+   55180: (ee, Me, Pe) => {
+     Pe.r(Me), Pe.d(Me, {
+       loadGlbAsset: () => nM,
+       loadGlbTree: () => vM
```

#### 2. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L11-L13` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/253.js#L9-L11) · [Before (L11-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/253.js#L11-L13)

```diff
-     var rx = Ox(39549),
-       Kx = Ox(41099),
-       hx = Ox(41094);
+     var Be = Pe(40391),
+       fe = Pe(151),
+       Ee = Pe(1372);
```

#### 3. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L15-L33` → after: `L13-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/253.js#L13-L14) · [Before (L15-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/253.js#L15-L33)

```diff
-     function cx(xx, Hx, Ox, rx) {
-       const Kx = hx.t;
-       Hx.fill(0), xx.gravity.toArray(Hx, Kx.gravity), xx.colorDead.toArray(Hx, Kx.colorDead), Ox[Kx.ramp] = xx.useRampGradients ? 1 : 0;
-       const cx = xx.getColorGradients(),
-         Jx = ix(xx, cx, "colour", rx);
-       Ox[Kx.colorCount] = Jx;
-       for (let hx = 0; hx < Jx; hx++) {
-         var tx;
-         const xx = cx[Xx(cx, hx)];
-         Hx[Kx.colorPositions + hx] = xx.gradient, xx.color1.toArray(Hx, Kx.color1 + 4 * hx), (null !== (tx = xx.color2) && void 0 !== tx ? tx : xx.color1).toArray(Hx, Kx.color2 + 4 * hx)
-       }
-       const Sx = xx.getVelocityGradients(),
-         Dx = ix(xx, Sx, "sN", rx);
-       Ox[Kx.velocityCount] = Dx;
-       for (let hx = 0; hx < Dx; hx++) fx(Hx, Kx.sN + 4 * hx, Sx[Xx(Sx, hx)]);
-       const ox = xx.useRampGradients ? xx.getColorRemapGradients() : null,
- ... (3 more removed lines; see GitHub link above)
+     function Ne(ee) {
+       return (0, fe.isDiscordClient)() ? `https://${Ee.b.discordDomain}/${ee.href}` : ee.href
```

#### 4. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L37-L49` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/253.js#L25) · [Before (L37-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/253.js#L37-L49)

```diff
-       return {
-         key: [],
-         texels: new Uint8Array(4 * hx.m)
-       }
-     }
-     const tx = [];
- 
-     function Sx(xx, Hx) {
-       return Dx(xx, tx), !Ax(tx, Hx.key) && (Hx.key.length = 0, Hx.key.push(...tx), Hx.key.length > 0 && function(xx, Hx) {
-         for (let Ox = 0; Ox < hx.m; Ox++) Kx.j.GetCurrentGradient(Ox / hx.m, xx, ((xx, Hx, Ox) => {
-           rx.Color3.LerpToRef(xx.color, Hx.color, Ox, ox)
-         })), Hx[4 * Ox] = 255 * ox.r, Hx[4 * Ox + 1] = 255 * ox.g, Hx[4 * Ox + 2] = 255 * ox.b, Hx[4 * Ox + 3] = 255
-       }(xx.getRampGradients(), Hx.texels), !0)
+       return Ue()('(()=>{class ee extends Error{}function Me(Me,Pe){const Be=Me._malloc(Pe);if(0===Be)throw new ee(`Draco: the decoder\'s heap refused ${Pe} bytes`);return Be}function Pe(Pe,Be,fe,Ee){let Ne=null,Qe=null,Fe=null;try{Ne=new Pe.Decoder,Qe=new Pe.DecoderBuffer,Qe.Ini … [truncated]
```

#### 5. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L52-L58` → after: `L44-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L44-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/253.js#L44-L72) · [Before (L52-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/253.js#L52-L58)

```diff
-     function Dx(xx, Hx) {
-       Hx.length = 0;
-       const Ox = xx.useRampGradients ? xx.getRampGradients() : null;
-       if (null !== Ox && void 0 !== Ox && Ox.length) {
-         Hx.push(Ox.length);
-         for (const xx of Ox) Hx.push(xx.gradient, xx.color.r, xx.color.g, xx.color.b)
-       }
+     function be() {
+       if (!Re) return Promise.reject(new Error("Draco: configureDracoPool was not called"));
+       const {
+         scriptUrl: ee,
+         wasmBinaryUrl: Me
+       } = Re;
+       return ue ??= (0, Fe.C)(Me), ue.catch((() => {
+         ue = null
+       })), Ie.workersStarted++, Promise.all([ue, (0, de.l)()]).then((Me => {
+         let [Pe] = Me;
+         return new Promise(((Me, Be) => {
+           const fe = new Ke;
+           fe.onerror = ee => {
+             fe.onmessage = null, fe.onerror = null, fe.terminate(), Be(new Error("Draco: the decode worker failed to start" + (ee.message ? `: ${ee.message}` : " (its script did not load)")))
+           }, fe.onmessage = ee => {
+             let {
+ ... (13 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L62-L63` → after: `L75-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L75-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/253.js#L75-L78) · [Before (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/253.js#L62-L63)

```diff
-     function ix(xx, Hx, Ox, rx) {
-       return Hx ? Hx.length > hx.e ? (rx(`particleStops:${Ox}`, `GPU particles use the first 2 and last ${hx.e-2} of more than ${hx.e} ${Ox} gradient stops (${xx.name})`), hx.e) : Hx.length : 0
+     function ve(ee) {
+       const Me = Ze.indexOf(ee); - 1 !== Me && Ze.splice(Me, 1);
+       const Pe = Se.shift();
+       Pe && Ae(Pe)
```

#### 7. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L67-L73` → after: `L82-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L82-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/253.js#L82-L117) · [Before (L67-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/253.js#L67-L73)

```diff
-       return Hx < 2 || xx.length <= hx.e ? Hx : xx.length - hx.e + Hx
-     }
-     const Ix = new Float32Array(hx.p),
-       jx = new Uint32Array(Ix.buffer);
- 
-     function Nx(xx, Hx, Ox) {
-       return cx(xx, Ix, jx, Ox), Hx && Ax(jx, Hx) ? null : jx.slice()
+       ee.busy = !0, ee.releaseTimer && (clearTimeout(ee.releaseTimer), ee.releaseTimer = null);
+       ee.worker.then((Pe => {
+         const Be = re++;
+         Pe.onmessage = fe => {
+           let {
+             data: Ee
+           } = fe;
+           if (("decoded" === Ee.id || "decodeError" === Ee.id) && Ee.seq === Be) {
+             if (Pe.onmessage = null, Pe.onerror = null, "decoded" === Ee.id) return Ie.decodes++, Me.resolve({
+               indices: Ee.indices,
+               attributes: Ee.attributes,
+               totalVertices: Ee.totalVertices
+             }), void(() => {
+               const Me = Se.shift();
+               Me ? ne(ee, Me) : (ee.busy = !1, ee.releaseTimer = setTimeout((() => {
+                 const Me = Ze.indexOf(ee); - 1 !== Me && Ze.splice(Me, 1), ee.worker.then((ee => {
+ ... (20 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L76-L80` → after: `L120-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L120-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/253.js#L120-L136) · [Before (L76-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/253.js#L76-L80)

```diff
-     function Ax(xx, Hx) {
-       if (xx.length !== Hx.length) return !1;
-       for (let Ox = 0; Ox < xx.length; Ox++)
-         if (xx[Ox] !== Hx[Ox]) return !1;
-       return !0
+     function Ae(ee) {
+       const Me = Ze.find((ee => !ee.busy));
+       if (Me) ne(Me, ee);
+       else {
+         if (De ??= (0, ie.g)() ? 1 : function(ee, Me) {
+             const Pe = ee ? Math.max(1, Math.min(Math.floor(.5 * ee), 4)) : 1;
+             return Me ? Math.min(Pe, me) : Pe
+           }("object" === typeof navigator ? navigator.hardwareConcurrency : void 0, (0, ke.isMobile)()), Ze.length < De) {
+           const Me = {
+             worker: be(),
+             busy: !0,
+             releaseTimer: null
+           };
+           return Ze.push(Me), Ie.mostWorkers = Math.max(Ie.mostWorkers, Ze.length), void ne(Me, ee)
+         }
+         Se.push(ee)
+ ... (1 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L84-L108` → after: `L140-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L140-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/253.js#L140-L146) · [Before (L84-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/253.js#L84-L108)

```diff
-       var rx;
-       xx[Hx] = Ox.gradient, xx[Hx + 1] = Ox.factor1, xx[Hx + 2] = null !== (rx = Ox.factor2) && void 0 !== rx ? rx : Ox.factor1
-     }
-   },
-   43754: (xx, Hx, Ox) => {
-     function rx(xx, Hx, Ox) {
-       const rx = Hx * Hx * 4,
-         Kx = xx[0].layers,
-         hx = Kx * (xx.length - 1) + xx[xx.length - 1].layers,
-         cx = new Uint8Array(hx * rx);
-       xx.forEach(((Hx, Ox) => {
-         const hx = Ox + 1 < xx.length ? Math.min(Hx.layers, Kx) : Hx.layers;
-         cx.set(new Uint8Array(Hx.pixels.buffer, Hx.pixels.byteOffset, hx * rx), Ox * Kx * rx)
-       }));
-       const Jx = Math.max(1, Math.min(hx, Ox || hx));
-       if (Jx === hx) return [{
- ... (9 more removed lines; see GitHub link above)
+       return new Promise(((Be, fe) => {
+         Ae({
+           data: new Int8Array(ee.buffer, ee.byteOffset, ee.byteLength).slice(),
+           attributeIds: Me,
+           expected: Pe,
+           resolve: Be,
+           reject: fe
```

#### 10. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L110-L111` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/253.js#L148) · [Before (L110-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/253.js#L110-L111)

```diff
-       }
-       return tx
+       }))
```

#### 11. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L113-L117` → after: `L150-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L150-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/253.js#L150-L160) · [Before (L113-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/253.js#L113-L117)

```diff
-     Ox.d(Hx, {
-       b: () => rx,
-       c: () => hx
-     });
-     const Kx = new WeakMap;
+     var oe = Pe(39835),
+       we = Pe(39849),
+       Je = Pe(36331),
+       Xe = Pe(36324);
+     const le = {
+       index: -1,
+       magFilter: void 0,
+       minFilter: void 0,
+       wrapS: void 0,
+       wrapT: void 0
+     };
```

#### 12. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L119-L141` → after: `L162-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L162-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/253.js#L162-L338) · [Before (L119-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/253.js#L119-L141)

```diff
-     function hx(xx, Hx, Ox) {
-       var rx, hx;
-       const cx = null !== (rx = Kx.get(xx)) && void 0 !== rx ? rx : new Map;
-       Kx.set(xx, cx);
-       const Jx = null !== (hx = cx.get(Hx[0])) && void 0 !== hx ? hx : [];
-       cx.set(Hx[0], Jx);
-       const tx = Jx.find((xx => xx.urls.length === Hx.length && xx.urls.every(((xx, Ox) => xx === Hx[Ox]))));
-       if (tx) return tx.built;
-       const Sx = {
-         urls: [...Hx],
-         built: Ox()
-       };
-       return Jx.push(Sx), Sx.built.catch((() => {
-         Jx.splice(Jx.indexOf(Sx), 1)
-       })), Sx.built
-     }
- ... (7 more removed lines; see GitHub link above)
+     function Ge(ee) {
+       const Me = (0, Xe.i)(ee.byteLength);
+       if (Me) throw new Je.k(Me);
+       const {
+         json: Pe,
+         bin: Be
+       } = (0, Je.z)(ee), fe = (0, Xe.e)(Pe, Be);
+       if (fe) throw new Je.k(fe);
+       try {
+         return function(ee, Me) {
+           var Pe, Be, fe, Ee, Ne, Qe, Fe, ge, Ue, Ke, ke, ie, de, me, Oe;
+           const Re = new Map,
+             ue = Pe => {
+               let Be = Re.get(Pe);
+               if (!Be) {
+                 var fe;
+ ... (161 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L144-L181` → after: `L341-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L341-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/253.js#L341-L349) · [Before (L144-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/253.js#L144-L181)

```diff
-     Ox.d(Hx, {
-       b: () => rx
-     })
-   },
-   55006: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       createLiteRendererAsync: () => et,
-       liteBabylonBackend: () => Ex,
-       setPipelineFailureHook: () => JH
-     });
-     var rx = Ox(39549),
-       Kx = Ox(39886),
-       hx = Ox(40266),
-       cx = Ox(39610),
-       Jx = Ox(40274);
-     class tx extends Jx.c {
- ... (22 more removed lines; see GitHub link above)
+     async function Ve(ee, Me) {
+       var Pe, Be;
+       const fe = ee.draco;
+       if (!fe) throw new Je.j("not a Draco primitive");
+       let Ee;
+       try {
+         Ee = await Me(fe.bufferView.bytes, fe.attributeIds, fe.expected)
+       } catch (ge) {
+         throw new Je.j(`Draco decoding failed: ${ge instanceof Error?ge.message:String(ge)}`)
```

#### 14. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L183-L184` → after: `L351-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L351-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/253.js#L351-L359) · [Before (L183-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/253.js#L183-L184)

```diff
-       getClassName() {
-         return "LinesMesh"
+       const {
+         vertices: Ne,
+         indices: Qe,
+         components: Fe
+       } = fe.expected;
+       if (Ee.totalVertices !== Ne || (null !== (Pe = null === (Be = Ee.indices) || void 0 === Be ? void 0 : Be.length) && void 0 !== Pe ? Pe : 0) !== Qe || Ee.attributes.some((ee => ee.size !== Fe[ee.kind] || ee.data.length !== Ne * ee.size))) throw new Je.j("Draco decoding gave  … [truncated]
+       for (const Ue of Ee.attributes) {
+         const ee = fe.normalized[Ue.kind];
+         void 0 !== ee && (Ue.normalized = ee)
```

#### 15. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L187-L199` → after: `L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/253.js#L363) · [Before (L187-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/253.js#L187-L199)

```diff
-     const Sx = ["VERTEXCOLOR", "VERTEXALPHA", "INSTANCES", "THIN_INSTANCES", "INSTANCESCOLOR", "FOG", "LITE_FRONT_LAYER"],
-       Dx = xx => 1 << Sx.indexOf(xx),
-       ox = Dx("VERTEXCOLOR"),
-       ix = Dx("INSTANCES"),
-       Xx = Dx("THIN_INSTANCES"),
-       Ix = Dx("INSTANCESCOLOR"),
-       jx = Dx("FOG"),
-       Nx = Dx("LITE_FRONT_LAYER");
- 
-     function Ax(xx, Hx, Ox, rx) {
-       let Kx = 0;
-       return xx.isVerticesDataPresent("color") && (Kx |= ox), "none" !== Hx && (Kx |= ix), "thin" === Hx && (Kx |= Xx, xx.isVerticesDataPresent("instanceColor") && (Kx |= Ix)), rx.fogEnabled && xx.applyFog && 0 !== rx.fogMode && (Kx |= jx), Ox >= 1 && (Kx |= Nx), Kx
-     }
+     const ye = new WeakMap;
```

#### 16. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L202-L410` → after: `L366-L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L366-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/253.js#L366-L368) · [Before (L202-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/253.js#L202-L410)

```diff
-       xx.updateColor4("color", Hx.color, Hx.alpha)
-     }
-     var Tx = Ox(40197),
-       ax = Ox(39699);
-     var Px = Ox(39621),
-       zx = Ox(39576),
-       Wx = Ox(40179),
-       Yx = Ox(40192),
-       Fx = Ox(39600),
-       ux = Ox(39605),
-       dx = Ox(39612);
-     const Gx = zx.b.GLSL;
-     class bx {
-       constructor(xx, Hx) {
-         this.name = xx, this.oN = Hx, this.uniqueId = void 0, this.checkReadyOnlyOnce = !1, this._blockDirtyMechanism = !1, this.disposers = [], this.gL = {
-           addOnce: xx => {
- ... (193 more removed lines; see GitHub link above)
+       var Pe;
+       const Be = null !== (Pe = ye.get(ee)) && void 0 !== Pe ? Pe : Me(ee);
+       return ye.set(ee, Be), Be
```

#### 17. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L416-L426` → after: `L372-L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L372-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/253.js#L372-L376) · [Before (L416-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/253.js#L416-L426)

```diff
-       return Math.max(4, 4 * Math.ceil(xx / 4))
-     }
- 
-     function Zx(xx, Hx, Ox, rx) {
-       const Kx = xx.createBuffer({
-         label: rx,
-         size: Bx(Hx.byteLength),
-         usage: Ox,
-         mappedAtCreation: !0
-       });
-       return new Uint8Array(Kx.getMappedRange(), 0, Hx.byteLength).set(new Uint8Array(Hx.buffer, Hx.byteOffset, Hx.byteLength)), Kx.unmap(), Kx
+       const Me = ee.bufferView,
+         Pe = 5125 === ee.componentType ? Uint32Array : Uint16Array,
+         Be = Me.bytes.buffer,
+         fe = Me.bytes.byteOffset + (ee.byteOffset || 0);
+       return fe % Pe.BYTES_PER_ELEMENT !== 0 ? new Pe(Be.slice(fe, fe + ee.count * Pe.BYTES_PER_ELEMENT), 0) : new Pe(Be, fe, ee.count)
```

#### 18. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L430-L489` → after: `L380-L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L380-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/253.js#L380-L388) · [Before (L430-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/253.js#L430-L489)

```diff
-       return Math.floor(Math.log2(Math.max(xx, Hx))) + 1
-     }
- 
-     function Cx(xx, Hx, Ox, rx, Kx, hx) {
-       const cx = xx.createTexture({
-           label: hx,
-           size: {
-             width: Ox,
-             height: rx,
-             depthOrArrayLayers: Kx
-           },
-           format: "rgba8unorm",
-           mipLevelCount: gx(Ox, rx),
-           usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
-         }),
-         Jx = (Hx, Ox, rx, hx) => {
- ... (44 more removed lines; see GitHub link above)
+       if (ee.min && ee.max) return [new Float64Array(ee.min), new Float64Array(ee.max)];
+       const Pe = Me.find((ee => {
+           let {
+             kind: Me
+           } = ee;
+           return "position" === Me
+         })),
+         Be = Pe ? (0, we.i)(Pe, ee.count) : new Float32Array(0);
+       return (0, we.s)(Be.length / 3, ((ee, Me) => Be[3 * ee + Me]))
```

#### 19. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L497-L547` → after: `L392-L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L392-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/253.js#L392-L393) · [Before (L497-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/253.js#L497-L547)

```diff
-       if (xx.startsWith("data:")) {
-         const Hx = xx.search(/[;,]/);
-         return `data:${Hx>5?xx.slice(5,Hx):""} URL of ${xx.length} characters`
-       }
-       return xx.length > 80 ? `${xx.slice(0,80)}...` : xx
-     }
-     async function vx(xx) {
-       const Hx = await fetch(xx);
-       if (!Hx.ok) throw new Error(`${yx(xx)}: ${Hx.status} ${Hx.statusText}`);
-       return createImageBitmap(await Hx.blob(), kx)
-     }
-     async function xH(xx) {
-       const Hx = await vx(xx),
-         Ox = new OffscreenCanvas(Hx.width, Hx.height),
-         rx = Ox.getContext("2d", {
-           willReadFrequently: !0
- ... (35 more removed lines; see GitHub link above)
+       const Me = ee.attributes.map((ee => {
+           var Me, Pe;
```

#### 20. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L549-L550` → after: `L395-L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L395-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/253.js#L395-L400) · [Before (L549-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/253.js#L549-L550)

```diff
-             pixels: hx,
-             layers: cx
+             kind: Be,
+             accessor: fe
+           } = ee;
+           const {
+             bufferView: Ee,
+             numComponents: Ne
```

#### 21. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L553-L555` → after: `L415-L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L415-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/253.js#L415-L421) · [Before (L553-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/253.js#L553-L555)

```diff
-             texture: Cx(xx, hx, rx, rx, cx, `atlas-${Kx}-${yx(Hx.urls[0])}`),
-             layerWidth: rx,
-             layers: cx
+             kind: Be,
+             data: Ee.bytes,
+             offset: null !== (Pe = fe.byteOffset) && void 0 !== Pe ? Pe : 0,
+             stride: Qe,
+             components: Ne,
+             glType: fe.componentType,
+             isNormalized: fe.normalized
```

#### 22. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L557-L558` → after: `L423-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L423-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/253.js#L423-L427) · [Before (L557-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/253.js#L557-L558)

```diff
-         }))
-       }))
+         })),
+         Pe = ee.indices,
+         Be = Pe && Le(Pe, Ce),
+         fe = ee.position;
+       return new we.f(Me, Be, fe.count, ...We(fe, Me))
```

#### 23. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L560-L589` → after: `L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/253.js#L429) · [Before (L560-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/253.js#L560-L589)

```diff
-     const OH = new Map([
-         [0, "zero"],
-         [1, "one"],
-         [768, "src"],
-         [769, "one-minus-src"],
-         [770, "src-alpha"],
-         [771, "one-minus-src-alpha"],
-         [772, "dst-alpha"],
-         [773, "one-minus-dst-alpha"],
-         [774, "dst"],
-         [775, "one-minus-dst"],
-         [776, "src-alpha-saturated"]
-       ]),
-       rH = new Map([
-         [1, [770, 1, "add"]],
-         [2, [770, 771, "add"]],
- ... (14 more removed lines; see GitHub link above)
+     const Te = [Int8Array, Uint8Array, Int16Array, Uint16Array, Int32Array, Uint32Array, Float32Array];
```

#### 24. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L591-L594` → after: `L431-L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L431-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/253.js#L431-L451) · [Before (L591-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/253.js#L591-L594)

```diff
-     function KH(xx) {
-       for (const Hx of (0, wx.h)(xx))
-         if (!rH.has((0, wx.g)(Hx))) return !1;
-       return !0
+     function xe(ee, Me) {
+       const Pe = Me.attributes.map((ee => {
+         let {
+           kind: Me,
+           data: Pe,
+           size: Be,
+           byteOffset: fe,
+           byteStride: Ee,
+           normalized: Ne
+         } = ee;
+         return {
+           kind: Me,
+           data: Pe,
+           offset: fe,
+           stride: Ee,
+           components: Be,
+ ... (5 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L598-L605` → after: `L455-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L455-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/253.js#L455-L456) · [Before (L598-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/253.js#L598-L605)

```diff
-       const Hx = rH.get(xx);
-       if (!Hx) return null;
-       const [Ox, rx, Kx] = Hx;
-       return {
-         srcFactor: OH.get(Ox),
-         dstFactor: OH.get(rx),
-         operation: Kx
-       }
+       const Me = ee.lastIndexOf("/");
+       return Me < 0 ? ee : ee.substring(Me + 1)
```

#### 26. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L610` → after: `L460-L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L460-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/253.js#L460-L461) · [Before (L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/253.js#L610)

```diff
-       cH = xx
+       const Me = ee.lastIndexOf("/");
+       return Me < 0 ? "" : ee.substring(0, Me + 1)
```

#### 27. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L615` → after: `L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/253.js#L465) · [Before (L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/253.js#L615)

```diff
-       return tH.has(xx)
+       return ee.name || `node${ee.index}`
```

#### 28. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L618-L735` → after: `L487-L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L487-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/253.js#L487-L490) · [Before (L618-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/253.js#L618-L735)

```diff
-     function DH(xx, Hx, Ox, rx) {
-       let Kx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
-       var hx;
-       SH(xx) || (null === (hx = cH) || void 0 === hx || hx(Hx, Ox, rx, Kx))
-     }
-     class oH {
-       constructor(xx) {
-         this.resources = xx, this.matrixKey = {
-           ji: 0
-         }, this.attributesKey = {
-           ji: 0
-         }, this.inputs = Object.create(null);
-         for (let Hx = 0; Hx < 4; Hx++) this.inputs[`world${Hx}`] = new IH(this.matrixKey, 16 * Hx, 64, 4)
-       }
-       release() {
-         this.resources.liveUploads.delete(this), this.resources.bufferDeleted(this.matrixKey), this.resources.bufferDeleted(this.attributesKey)
- ... (102 more removed lines; see GitHub link above)
+     function se(ee) {
+       var Me, Pe, Be, fe;
+       const Ee = null !== (Me = ee.minFilter) && void 0 !== Me ? Me : 9987;
+       return 9729 === (null !== (Pe = ee.magFilter) && void 0 !== Pe ? Pe : 9729) ? null !== (Be = ce[Ee]) && void 0 !== Be ? Be : 3 : null !== (fe = je[Ee]) && void 0 !== fe ? fe : 4
```

#### 29. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L1627-L1630` → after: `L493-L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L493-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/253.js#L493-L494) · [Before (L1627-L1630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/253.js#L1627-L1630)

```diff
-       xi: "material.anim.x",
-       stride: "material.anim.y",
-       count: "material.anim.z",
-       perTexture: xx => `animDataPerTex[${xx}]`
+       33071: 0,
+       33648: 2
```

#### 30. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L1639-L7944` → after: `L498-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L498-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/253.js#L498-L512) · [Before (L1639-L7944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/253.js#L1639-L7944)

```diff
-       const Hx = (Hx, Ox) => {
-         const rx = Hx > 0 ? `fragmentInputs.texAtlasIndex - ${xx.atlasLayers.toFixed(1)} * ${Hx.toFixed(1)}` : "fragmentInputs.texAtlasIndex";
-         return `${Ox?"textureSampleLevel":"textureSample"}(textureAtlas${Hx}, atlasSampler, fragmentInputs.vMainUV1, i32(round(${rx}))${Ox?", atlasLod":""})`
-       };
-       if (1 === xx.atlasCount) return `baseColor = ${Hx(0,!1)};`;
-       let Ox = `\n\tlet atlasTexelUV = fragmentInputs.vMainUV1 * ${(0,BH.vb)(xx.Mxx)};\n\tlet atlasDdx = dpdx(atlasTexelUV);\n\tlet atlasDdy = dpdy(atlasTexelUV);\n\tlet atlasLod = 0.5 * log2(max(max(dot(atlasDdx, atlasDdx), dot(atlasDdy, atlasDdy)), 1e-10));\n`;
-       for (let rx = 0; rx < xx.atlasCount; rx++) {
-         const Kx = xx.atlasLayers * (rx + 1) - .5;
-         Ox += `${rx>0?" else ":"\n\t"}if (fragmentInputs.texAtlasIndex < ${(0,BH.vb)(Kx)}) {\n\t\tbaseColor = ${Hx(rx,!0)};\n\t}`
-       }
-       return Ox
-     }
- 
-     function yr(xx) {
-       return `terrain-${xx.texture}${"atlas"===xx.texture?xx.atlasCount:""}${xx.animated?"-anim":""}${xx.alphaTest?"-test":""}${xx.lighting?"-lit":""}-dir${xx.dirLightCount}${xx.packed?"-packed":""}${Qr(xx)?`-sp${xx.packVariant}`:""}${xx.liquid?"-liquid":""}${xx.resting?"-rest":" … [truncated]
-     }
- ... (6290 more removed lines; see GitHub link above)
+       var Me;
+       return null !== (Me = he[null !== ee && void 0 !== ee ? ee : 10497]) && void 0 !== Me ? Me : 1
+     }
+ 
+     function eM(ee) {
+       return 9728 === ee.minFilter || 9729 === ee.minFilter
+     }
+ 
+     function MM(ee) {
+       var Me, Pe, Be;
+       const fe = Float64Array.from(null !== (Me = ee.scale) && void 0 !== Me ? Me : [1, 1, 1]);
+       return ee.hasCamera && (fe[0] = -1), {
+         translation: Float64Array.from(null !== (Pe = ee.translation) && void 0 !== Pe ? Pe : [0, 0, 0]),
+         rotation: Float64Array.from(null !== (Be = ee.rotation) && void 0 !== Be ? Be : [0, 0, 0, 1]),
+         scale: fe
```

#### 31. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L7954-L7955` → after: `L516-L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L516-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/253.js#L516-L523) · [Before (L7954-L7955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/253.js#L7954-L7955)

```diff
-     function ut(xx, Hx, Ox, rx) {
-       xx.drawOffset(Hx, rx + zt), Hx[rx + Wt] = xx.drawTime(), Ox[rx + Yt] = xx.ring.drawStart(), Ox[rx + Ft] = xx.ring.drawCount()
+     function PM(ee, Me) {
+       let {
+         translation: Pe,
+         rotation: Be,
+         scale: fe
+       } = ee;
+       const Ee = new Float32Array(16);
+       return (0, oe.d)(fe, 0, Be, 0, Pe, 0, Ee), Me && (0, oe.r)(Ee, Me, 0, Ee), Ee
```

#### 32. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L7961-L8021` → after: `L527-L552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L527-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/253.js#L527-L552) · [Before (L7961-L8021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/253.js#L7961-L8021)

```diff
-         this.device = xx, this.system = Hx, this.frameIndex = Ox, this.bindings = rx, this.ring = void 0, this.uniforms = void 0, this.uniformBits = null, this.rampTexels = (0, Gt.e)(), this.ramp = null, this.rampView = null, this.bindGroup = null, this.boundView = null, this.bou … [truncated]
-           this.device.queue.writeBuffer(this.ring, xx * Pt.i * 4, this.system.ring.records, xx * Pt.i, (Hx - xx) * Pt.i)
-         };
-         const {
-           name: Kx
-         } = Hx;
-         this.ring = xx.createBuffer({
-           label: `particles-${Kx}`,
-           size: Hx.ring.records.byteLength,
-           usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST
-         }), this.uniforms = xx.createBuffer({
-           label: `particles-uniforms-${Kx}`,
-           size: 4 * Pt.p,
-           usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
-         })
-       }
- ... (45 more removed lines; see GitHub link above)
+         this.model = ee, this.decode = Me, this.fileInfo = Pe, this.uniqueRootUrl = Be, this.primitives = void 0, this.parents = new Map, this.uses = new Map, this.own = new Map;
+         const fe = new Set,
+           Ee = (Me, Pe) => {
+             const Be = ee.nodes[Me];
+             if (this.parents.has(Be)) throw new Je.j(`/nodes/${Me}: Invalid recursive node hierarchy`);
+             this.parents.set(Be, Pe);
+             const Ne = null === Be.mesh ? [] : ee.meshes[Be.mesh].primitives,
+               Qe = Ne.map((ee => {
+                 const Me = Ne.length > 1;
+                 return {
+                   name: Me ? `${ze(Be)}_primitive${ee.index}` : ze(Be),
+                   node: Be,
+                   primitive: ee,
+                   part: Me,
+                   geometry: null
+                 }
+ ... (10 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L8024-L8026` → after: `L555-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L555-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/253.js#L555-L563) · [Before (L8024-L8026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/253.js#L8024-L8026)

```diff
-       destroy() {
-         var xx;
-         this.ring.destroy(), this.uniforms.destroy(), null === (xx = this.ramp) || void 0 === xx || xx.destroy()
+       decodeGeometries() {
+         const ee = new Map;
+         return Promise.all(this.primitives.map((async Me => {
+           const {
+             primitive: Pe
+           } = Me, Be = Pe.draco;
+           let fe = Be ? ee.get(Be.bufferView.index) : Promise.resolve(Ye(Pe));
+           fe || (fe = Ve(Pe, this.decode).then((ee => xe(Pe, ee))), ee.set(Be.bufferView.index, fe)), Me.geometry = await fe
+         })))
```

#### 34. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L8028-L8040` → after: `L565-L567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L565-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/253.js#L565-L567) · [Before (L8028-L8040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/253.js#L8028-L8040)

```diff
-     }
-     class Mt {
-       constructor(xx, Hx) {
-         this.device = xx, this.resources = Hx, this.renderable = void 0, this.systems = new Map, this.draws = [], this.bindings = void 0, this.frameLayout = void 0, this.pipelineLayout = void 0, this.module = void 0, this.pipelines = new Map, this.frameData = new Float32Array(409 … [truncated]
-           order: 251,
-           isTransparent: !0,
-           _worldCenter: [0, 0, 0],
-           bind: (xx, Hx) => (this.bindTarget(Hx), {
-             renderable: this.renderable,
-             pipeline: GH(this.device, Hx),
-             draw: xx => Hx === this.preparedTarget ? this.draw(xx) : 0
-           })
-         }
+       parentOf(ee) {
+         var Me;
+         return null !== (Me = this.parents.get(ee)) && void 0 !== Me ? Me : null
```

#### 35. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L8042-L8047` → after: `L569-L574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L569-L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/253.js#L569-L574) · [Before (L8042-L8047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/253.js#L8042-L8047)

```diff
-       rebind(xx) {
-         this.device = xx, this.build(), this.pipelines.clear(), this.target = null, this.targetPipelines = null, this.preparedTarget = null, this.draws.length = 0;
-         for (const [Hx, Ox] of this.systems) {
-           const rx = new bt(xx, Hx, Ox.frameIndex, this.bindings),
-             Kx = Hx.ring.drawCount();
-           Kx > 0 && rx.upload(0, Kx), this.systems.set(Hx, rx)
+       meshesUnder(ee) {
+         const Me = this.model.nodes.filter((ee => this.uses.has(ee)));
+         for (const Be of Me) {
+           const Me = this.uses.get(Be),
+             Pe = Me.find((Me => Me.name === ee));
+           if (Pe) return 1 === Me.length ? this.subtree(Be) : this.own.get(Be).includes(Pe) ? [Pe] : []
```

#### 36. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L8050-L8132` → after: `L579-L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L579-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/253.js#L579-L580) · [Before (L8050-L8132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/253.js#L8050-L8132)

```diff
-       build() {
-         const {
-           device: xx
-         } = this, Hx = xx.createBindGroupLayout({
-           label: "particles-system",
-           entries: [{
-             binding: 0,
-             visibility: GPUShaderStage.VERTEX | GPUShaderStage.FRAGMENT,
-             buffer: {
-               type: "uniform"
-             }
-           }, {
-             binding: 1,
-             visibility: GPUShaderStage.VERTEX,
-             buffer: {
-               type: "read-only-storage"
- ... (67 more removed lines; see GitHub link above)
+       subtree(ee) {
+         return [...this.own.get(ee), ...ee.children.flatMap((ee => this.subtree(this.model.nodes[ee])))]
```

#### 37. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L8134-L8138` → after: `L582-L588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L582-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/253.js#L582-L588) · [Before (L8134-L8138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/253.js#L8134-L8138)

```diff
-       reset() {
-         for (const xx of this.systems.keys()) xx.reset()
-       }
-       describePendingWork() {
-         return (0, Tt.e)(this.systems.keys(), "Lite")
+       worldMatrix(ee, Me, Pe) {
+         let Be = PM(MM(Me ? pe : {}), null);
+         const fe = [];
+         for (let Ne = ee.part ? ee.node : this.parentOf(ee.node); Ne; Ne = this.parentOf(Ne)) fe.unshift(Ne);
+         for (const Ne of fe) Be = PM(MM(Ne), Be);
+         const Ee = MM(ee.part ? {} : ee.node);
+         return void 0 !== Pe && Ee.scale.fill(Pe), PM(Ee, Be)
```

#### 38. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L8140-L8142` → after: `L590-L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L590-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/253.js#L590-L595) · [Before (L8140-L8142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/253.js#L8140-L8142)

```diff
-       RV(xx, Hx) {
-         const Ox = new Tt.b(xx, Hx, this);
-         return this.systems.set(Ox, new bt(this.device, Ox, this.allocateFrameIndex(), this.bindings)), Ox
+       floats(ee) {
+         const {
+           vertexAttributes: Me,
+           vertexCount: Pe
+         } = ee.geometry;
+         return new Map(Me.map((ee => [ee.kind, (0, we.i)(ee, Pe)])))
```

#### 39. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L8144-L8145` → after: `L597-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L597-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/253.js#L597-L603) · [Before (L8144-L8145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/253.js#L8144-L8145)

```diff
-       wHx(xx, Hx) {
-         for (const Ox of this.systems.keys()) Ox.wHx(xx, Hx)
+       imageUrl(ee) {
+         return function(ee, Me, Pe) {
+           let {
+             name: Be
+           } = Me;
+           return `data:${ee}${Be}#image${Pe}`
+         }(this.uniqueRootUrl, this.fileInfo, ee)
```

#### 40. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L8147-L8158` → after: `L605-L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L605-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/253.js#L605-L694) · [Before (L8147-L8158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/253.js#L8147-L8158)

```diff
-       canDraw(xx) {
-         const Hx = this.systems.get(xx),
-           Ox = xx.texture ? this.resources.boundTexture(xx.texture) : null;
-         if (!Hx || !Ox || !this.targetPipelines) return !1;
-         if (Hx.texture = Ox, Hx.pipelines.length = 0, !KH(xx.blendMode)) return this.warnOnce(`blend:${xx.blendMode}`, `particle blend mode ${xx.blendMode} is not drawn (${xx.name})`), !0;
-         const rx = (0, wx.h)(xx.blendMode);
-         for (const Kx of rx) {
-           const xx = this.pipelineFor(Kx);
-           if (!1 === xx) return Hx.pipelines.length = 0, !0;
-           xx && Hx.pipelines.push(xx)
-         }
-         return Hx.pipelines.length === rx.length
+       textureDesc(ee, Me) {
+         var Pe;
+         let {
+           texture: Be,
+           transform: fe
+         } = ee;
+         const {
+           sampler: Ee,
+           image: Ne
+         } = this.model.textures[Be], {
+           bufferView: Qe,
+           mimeType: Fe,
+           name: ge
+         } = this.model.images[Ne], Ue = fe && {
+           ...fe.offset ? {
+             uOffset: fe.offset[0],
+ ... (74 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L8160-L8161` → after: `L696-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L696-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/253.js#L696-L715) · [Before (L8160-L8161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/253.js#L8160-L8161)

```diff
-       disposeStopped(xx) {
-         xx.dispose()
+     }
+     var EM = Pe(39965),
+       NM = Pe(39822),
+       QM = Pe(40378);
+ 
+     function FM(ee) {
+       if (null === ee || void 0 === ee || !ee.min || !ee.max) return null;
+       const [Me, Pe, Be] = ee.min, [fe, Ee, Ne] = ee.max, {
+         BoundingInfo: Qe,
+         qd: Fe
+       } = (0, EM.d)();
+       return new Qe(new Fe(Me, Pe, Be), new Fe(fe, Ee, Ne))
+     }
+ 
+     function gM(ee) {
+       (0, NM.g)(ee) || (ee.geometry && ee.geometry.useBoundingInfoFromGeometry ? ee._updateBoundingInfo() : ee.refreshBoundingInfo(!0, !0))
+ ... (4 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L8163-L8165` → after: `L717-L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L717-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/253.js#L717-L719) · [Before (L8163-L8165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/253.js#L8163-L8165)

```diff
-       remove(xx) {
-         const Hx = this.systems.get(xx);
-         Hx && (this.systems.delete(xx), Hx.destroy(), this.freeFrameIndices.push(Hx.frameIndex))
+       viewBytes(ee) {
+         let Me = this.viewData.get(ee.index);
+         return Me || (Me = this.bufferData.then((() => ee.bytes)), this.viewData.set(ee.index, Me)), Me
```

#### 43. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L8167-L8179` → after: `L721-L723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L721-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/253.js#L721-L723) · [Before (L8167-L8179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/253.js#L8167-L8179)

```diff
-       prepare(xx) {
-         const Hx = xx.animationRatio || 1;
-         bH(this.renderable._worldCenter, xx, FH), this.preparedTarget = this.target, this.draws.length = 0;
-         let Ox = 0;
-         for (const rx of this.systems.values()) {
-           const xx = rx.system;
-           if (!xx.animateIfActive(Hx)) continue;
-           if (xx.ring.takeUploads(rx.upload), !xx.hasLiveParticles() || 0 === rx.pipelines.length) continue;
-           rx.writeUniforms(this.warnOnce), rx.bind();
-           const Kx = 64 * rx.frameIndex;
-           rx.count = xx.ring.drawCount(), ut(xx, this.frameData, this.frameBits, Kx), Ox = Math.max(Ox, Kx + 64), this.draws.push(rx)
-         }
-         Ox > 0 && this.device.queue.writeBuffer(this.frameBuffer, 0, this.frameData, 0, Ox)
+       viewBuffer(ee) {
+         let Me = this.viewBuffers.get(ee.index);
+         return Me || (Me = this.viewBytes(ee).then((ee => new((0, EM.d)().jU)(this.PO.xd(), ee, !1))), this.viewBuffers.set(ee.index, Me)), Me
```

#### 44. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L8181-L8186` → after: `L725-L733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L725-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/253.js#L725-L733) · [Before (L8181-L8186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/253.js#L8181-L8186)

```diff
-       draw(xx) {
-         let Hx = 0,
-           Ox = null;
-         for (const rx of this.draws) {
-           xx.setBindGroup(1, rx.bindGroup), xx.setBindGroup(2, this.frameBindGroup, [256 * rx.frameIndex]);
-           for (const Kx of rx.pipelines) Kx !== Ox && (xx.setPipeline(Kx), Ox = Kx), xx.draw(4, rx.count), Hx++
+       vertexBuffer(ee, Me) {
+         const {
+           kind: Pe,
+           data: Be
+         } = Me, fe = `${ee.index}:${Pe}`;
+         let Ee = this.vertexBuffers.get(fe);
+         if (!Ee) {
+           const Ne = ee.bufferView;
+           Ee = Ne ? this.viewBuffer(Ne).then((ee => this.layoutVertexBuffer(ee, Me))) : Promise.resolve(Be).then((ee => new((0, EM.d)().VertexBuffer)(this.PO.xd(), ee, Pe, !1))), this.vertexBuffers.set(fe, Ee)
```

#### 45. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L8190-L8194` → after: `L737-L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L737-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/253.js#L737-L747) · [Before (L8190-L8194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/253.js#L8190-L8194)

```diff
-       bindTarget(xx) {
-         this.target = xx;
-         const Hx = `${xx._colorFormat}|${xx._depthStencilFormat}|${xx._depthCompare}|${xx._sampleCount}`;
-         let Ox = this.pipelines.get(Hx);
-         Ox || (Ox = new Map, this.pipelines.set(Hx, Ox)), this.targetPipelines = Ox
+       layoutVertexBuffer(ee, Me) {
+         let {
+           kind: Pe,
+           offset: Be,
+           stride: fe,
+           components: Ee,
+           glType: Ne,
+           isNormalized: Qe
+         } = Me;
+         const Fe = this.PO.xd();
+         return new((0, EM.d)().VertexBuffer)(Fe, ee, Pe, !1, void 0, fe, void 0, Be, Ee, Ne, Qe, !0, void 0, !0)
```

#### 46. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L8196-L8213` → after: `L749-L752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L749-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/253.js#L749-L752) · [Before (L8196-L8213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/253.js#L8196-L8213)

```diff
-       pipelineFor(xx) {
-         var Hx;
-         const Ox = this.targetPipelines,
-           rx = Ox.get(xx);
-         if (void 0 !== rx) return rx;
-         Ox.set(xx, null);
-         const Kx = this.target,
-           hx = xx === wx.e,
-           cx = null !== (Hx = Kx._depthCompare) && void 0 !== Hx ? Hx : YH,
-           {
-             device: Jx
-           } = this;
-         return Jx.createRenderPipelineAsync({
-           label: `particles-${xx}`,
-           layout: this.pipelineLayout,
-           vertex: {
- ... (2 more removed lines; see GitHub link above)
+       load(ee, Me, Pe) {
+         const Be = (0, NM.g)(Pe),
+           fe = ee => {
+             Be || (Pe._delayInfo = Pe._delayInfo || [], -1 === Pe._delayInfo.indexOf(ee) && Pe._delayInfo.push(ee))
```

#### 47. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L8215-L8219` → after: `L754-L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L754-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/253.js#L754-L763) · [Before (L8215-L8219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/253.js#L8215-L8219)

```diff
-           fragment: fH({
-             module: this.module,
-             entryPoint: "mainFragment",
-             constants: {
-               MULTIPLY_PASS: hx ? 1 : 0
+           Ee = Me.draco;
+         if (Ee) {
+           for (const ee in Ee.attributeIds) fe(ee);
+           let Ne = this.dracoGeometry.get(Ee.bufferView.index);
+           return Ne || (Ne = this.viewBytes(Ee.bufferView).then((async () => {
+             let fe;
+             try {
+               fe = await Ve(Me, this.decode)
+             } catch (Fe) {
+               throw new Je.j(`${ee}: ${Fe instanceof Error?Fe.message:String(Fe)}`)
```

#### 48. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L8221-L8246` → after: `L765-L772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L765-L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/253.js#L765-L772) · [Before (L8221-L8246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/253.js#L8221-L8246)

```diff
-           }, Kx, hH((0, wx.g)(xx))),
-           primitive: {
-             topology: "triangle-strip",
-             cullMode: "none"
-           },
-           depthStencil: Kx._depthStencilFormat ? {
-             format: Kx._depthStencilFormat,
-             depthCompare: cx,
-             depthWriteEnabled: !1
-           } : void 0,
-           multisample: {
-             count: Kx._sampleCount
-           }
-         }).then((Hx => {
-           Ox.set(xx, Hx)
-         }), (Hx => {
- ... (10 more removed lines; see GitHub link above)
+             const Ee = xe(Me, fe);
+             if (Be) return Ee;
+             const Ne = FM(Me.position),
+               Qe = new((0, EM.d)().MirroredGeometry)(Pe.name, this.PO);
+             Ne && (Qe._boundingInfo = Ne, Qe.useBoundingInfoFromGeometry = !0), Ee.indexData && Qe.setIndices(Ee.indexData);
+             for (const ee of Ee.vertexAttributes) Qe.setVerticesBuffer(this.layoutVertexBuffer(ee.data, ee), Ee.vertexCount);
+             return Qe.link(Ee), Qe
+           })), this.dracoGeometry.set(Ee.bufferView.index, Ne)), Ne
```

#### 49. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L8248-L8255` → after: `L774-L794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L774-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/253.js#L774-L794) · [Before (L8248-L8255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/253.js#L8248-L8255)

```diff
-         return Hx
-       }
-       createFrameBuffer() {
-         return this.device.createBuffer({
-           label: "particles-frames",
-           size: this.frameData.byteLength,
-           usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST
-         })
+         const Ne = [],
+           Qe = Ye(Me);
+         if (Be) return Pe.isUnIndexed = !Qe.indexData, Pe.hasVertexAlpha = (0, QM.e)(Me), Promise.resolve(Qe);
+         const Fe = new((0, EM.d)().MirroredGeometry)(Pe.name, this.PO),
+           {
+             indexData: ge
+           } = Qe;
+         ge ? Ne.push(this.viewBytes(Me.indices.bufferView).then((() => {
+           Fe.setIndices(ge)
+         }))) : Pe.isUnIndexed = !0;
+         for (const [Ue, {
+             kind: Ke,
+             accessor: ke
+           }] of Me.attributes.entries()) fe(Ke), Ne.push(this.vertexBuffer(ke, Qe.vertexAttributes[Ue]).then((ee => {
+           if ("position" === ee.getKind()) {
+             const ee = FM(ke);
+ ... (5 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L8257-L8268` → after: `L796-L815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L796-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/253.js#L796-L815) · [Before (L8257-L8268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/253.js#L8257-L8268)

```diff
-       createFrameBindGroup() {
-         return this.device.createBindGroup({
-           label: "particles-frames",
-           layout: this.frameLayout,
-           entries: [{
-             binding: 0,
-             resource: {
-               buffer: this.frameBuffer,
-               size: 32
-             }
-           }]
-         })
+     }
+     var KM, kM = Pe(39765),
+       iM = Pe(39545),
+       dM = Pe(40388),
+       mM = Pe(39659),
+       OM = Pe(39738),
+       RM = Pe(2595),
+       uM = Pe(39702);
+ 
+     function ZM(ee, Me) {
+       ee.metadata = ee.metadata || {};
+       const Pe = ee._internalMetadata = ee._internalMetadata || {},
+         Be = Pe.bC = Pe.bC || {};
+       (Be.pointers = Be.pointers || []).push(Me)
+     }
+ 
+ ... (4 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L8272-L8275` → after: `L823-L833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L823-L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/253.js#L823-L833) · [Before (L8272-L8275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/253.js#L8272-L8275)

```diff
-       constructor(xx, Hx, Ox, rx, Kx) {
-         this.lite = xx, this.canvas = Hx, this.info = Ox, this.resources = Kx, this.hhx = !1, this.needPOTTextures = !1, this.Cxx = !0, this.renderWidth = void 0, this.renderHeight = void 0, this.performanceMonitor = {
-           reset: () => {
-             this.lastFrameTime = null
+       constructor(ee, Me) {
+         if (this.PO = ee, this.meshes = [], this.transformNodes = [], this.geometries = [], this.materials = [], this.textures = [], this.rootNodes = [], this.release = null, Me) {
+           const Me = ee.xd(),
+             Pe = ee.zW.add((() => {
+               this.dispose()
+             })),
+             Be = Me.Td.add((() => {
+               for (const ee of [...this.geometries, ...this.meshes, ...this.textures]) ee._rebuild()
+             }));
+           this.release = () => {
+             ee.zW.remove(Pe), Me.Td.remove(Be)
```

#### 52. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L8282-L8292` → after: `L837-L838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L837-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/253.js#L837-L838) · [Before (L8282-L8292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/253.js#L8282-L8292)

```diff
-       getCaps() {
-         return this.caps
-       }
-       detach() {
-         this.lite = null
-       }
-       rebind(xx) {
-         this.lite = xx, (0, Rx.o)(xx, this.renderWidth, this.renderHeight)
-       }
-       getRenderWidth() {
-         return this.renderWidth
+       getNodes() {
+         return [...this.meshes, ...this.transformNodes]
```

#### 53. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L8294-L8319` → after: `L840-L847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L840-L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/253.js#L840-L847) · [Before (L8294-L8319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/253.js#L8294-L8319)

```diff
-       getRenderHeight() {
-         return this.renderHeight
-       }
-       getHardwareScalingLevel() {
-         return 1
-       }
-       setSize(xx, Hx) {
-         if (this.renderWidth === xx && this.renderHeight === Hx) return !1;
-         const Ox = this.renderWidth,
-           rx = this.renderHeight;
-         this.renderWidth = xx, this.renderHeight = Hx;
-         const Kx = this.lite;
-         if (null === Kx) return !0;
-         try {
-           (0, Rx.o)(Kx, xx, Hx)
-         } catch (hx) {
- ... (10 more removed lines; see GitHub link above)
+       addAllToScene() {
+         if (this.release) {
+           this.release(), this.release = null;
+           for (const ee of this.meshes) this.PO.JEe(ee);
+           for (const ee of this.materials) this.PO.addMaterial(ee);
+           for (const ee of this.geometries) this.PO.addGeometry(ee);
+           for (const ee of this.transformNodes) this.PO.addTransformNode(ee);
+           for (const ee of this.textures) this.PO.addTexture(ee)
```

#### 54. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L8327-L8341` → after: `L850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/253.js#L850) · [Before (L8327-L8341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/253.js#L8327-L8341)

```diff
-       getInfo() {
-         return this.info
-       }
-       hG() {
-         const xx = performance.now();
-         this.deltaTime = null === this.lastFrameTime ? 0 : xx - this.lastFrameTime, this.lastFrameTime = xx
-       }
-       getDeltaTime() {
-         return this.deltaTime
-       }
-       createCanvas(xx, Hx) {
-         const Ox = document.createElement("canvas");
-         return Ox.width = xx, Ox.height = Hx, Ox
-       }
-       vxx(xx, Hx) {
+       dispose() {
```

#### 55. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L8343-L8346` → after: `L852-L856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L852-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/253.js#L852-L856) · [Before (L8343-L8346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/253.js#L8343-L8346)

```diff
-         return null !== (Ox = this.resources.vxx.get(xx)) && void 0 !== Ox ? Ox : new iH(this.resources, xx, Hx)
-       }
-       atlasArrays(xx) {
-         return this.resources.atlasArrays(xx)
+         for (const Me of [this.meshes, this.materials, this.geometries, this.transformNodes, this.textures]) {
+           for (const ee of Me.slice()) ee.dispose();
+           Me.length = 0
+         }
+         null === (ee = this.release) || void 0 === ee || ee.call(this), this.release = null
```

#### 56. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L8350-L8351` → after: `L860-L872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L860-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/253.js#L860-L872) · [Before (L8350-L8351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/253.js#L8350-L8351)

```diff
-       constructor() {
-         this.fov = .8, this.nearPlane = 1, this.farPlane = 1e3, this.children = [], this.worldMatrix = new Float32Array(16), this.worldMatrixVersion = 0, this._viewCache = new Float32Array(16), this._projCache = new Float32Array(16), this._vpCache = new Float32Array(16)
+       constructor(ee, Me, Pe, Be, fe, Ee, Ne) {
+         this.asset = ee, this.PO = Me, this.tree = Pe, this.geometryData = fe, this.materials = Ee, this.lite = Ne, this.container = void 0, this.root = null, this.nodeObjects = new Map, this.nodePrimitives = new Map, this.materialData = new Map, this.container = Be ? Pe : null
+       }
+       create(ee) {
+         if (this.lite) return ee();
+         const Me = this.PO;
+         Me._blockEntityCollection = !!this.container;
+         try {
+           const Me = ee();
+           return this.container && (Me._parentContainer = this.container), Me
+         } finally {
+           Me._blockEntityCollection = !1
+         }
```

#### 57. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L8353-L8357` → after: `L874-L875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L874-L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/253.js#L874-L875) · [Before (L8353-L8357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/253.js#L8353-L8357)

```diff
-       copyFromView(xx) {
-         this.fov = xx.fov, this.nearPlane = xx.near, this.farPlane = xx.far;
-         const Hx = xx.worldMatrix;
-         for (let Ox = 0; Ox < 16; Ox++)
-           if (this.worldMatrix[Ox] !== Hx[Ox]) return this.worldMatrix.set(Hx), void this.worldMatrixVersion++
+       node(ee, Me) {
+         return this.create((() => this.lite ? Me ? (0, dM.i)(this.lite, ee) : (0, dM.q)(this.lite, ee) : Me ? new((0, EM.d)().Mesh)(ee, this.PO) : new((0, EM.d)().TransformNode)(ee, this.PO)))
```

#### 58. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L8359-L8362` → after: `L877-L889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L877-L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/253.js#L877-L889) · [Before (L8359-L8362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/253.js#L8359-L8362)

```diff
-     }
-     class st {
-       constructor(xx, Hx, Ox, rx) {
-         this.canvas = Hx, this.options = Ox, this.Rrx = void 0, this.backendName = "WebGPU (Lite)", this.AHx = void 0, this.modelMeshes = void 0, this.particles = void 0, this.resources = void 0, this.camera = new mt, this.lastFrameTime = 0, this.engine = void 0, this.oN = void 0 … [truncated]
+       async load() {
+         var ee;
+         this.asset.model.json.nodes && this.createRoot();
+         const Me = this.lite ? null : this.PO,
+           Pe = null !== (ee = null === Me || void 0 === Me ? void 0 : Me.blockMaterialDirtyMechanism) && void 0 !== ee && ee;
+         let Be;
+         Me && (Me.blockMaterialDirtyMechanism = !0);
+         try {
+           Be = this.loadScene()
+         } finally {
+           null === Me || void 0 === Me || Me._forceBlockMaterialDirtyMechanism(Pe)
+         }
+         await Be;
```

#### 59. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L8364-L8373` → after: `L891-L902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L891-L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/253.js#L891-L902) · [Before (L8364-L8373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/253.js#L8364-L8373)

```diff
-           resources: Kx,
-           meshes: hx
-         } = xx;
-         this.resources = Kx, this.particles = xx.particles, this.Rrx = new Qt(xx.engine, Hx, rx, xx.device.limits, Kx), (0, dx.E)({
-           UJ: xx => {
-             Qx(xx) && Kx.textureSlot(xx)
-           },
-           loaded: xx => Qx(xx) ? Kx.textureLoaded(xx) : null,
-           canvasUpdated: (xx, Hx, Ox) => {
-             Qx(xx) && Kx.canvasUpdated(xx, Hx, Ox)
+           root: fe,
+           tree: Ee
+         } = this;
+         fe && (fe.qD(!0), Ee.meshes.push(fe), Ee.rootNodes.push(fe));
+         for (const Qe of this.asset.model.nodes) {
+           const ee = this.nodeObjects.get(Qe.index);
+           ee && ["TransformNode", "LiteNode"].includes(ee.getClassName()) && Ee.transformNodes.push(ee);
+           for (const Me of null !== (Ne = this.nodePrimitives.get(Qe.index)) && void 0 !== Ne ? Ne : []) {
+             var Ne;
+             Ee.meshes.push(Me);
+             const ee = Me.geometry;
+             ee && !Ee.geometries.includes(ee) && Ee.geometries.push(ee)
```

#### 60. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L8375-L8381` → after: `L904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/253.js#L904) · [Before (L8375-L8381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/253.js#L8375-L8381)

```diff
-         }), this.AHx = hx.AHx, this.modelMeshes = hx.modelMeshes
-       }
-       get gpuDevice() {
-         return this.device
-       }
-       get deviceLost() {
-         return this.refusals.deviceLost
+         }
```

#### 61. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L8383-L8384` → after: `L906-L908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L906-L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/253.js#L906-L908) · [Before (L8383-L8384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/253.js#L8383-L8384)

```diff
-       get terrain() {
-         return this.liteTerrain
+       createRoot() {
+         const ee = this.node("__root__", !0);
+         this.root = ee, ee.qD(!1), this.PO.useRightHandedSystem || rM(pe, ee)
```

#### 62. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L8386-L8392` → after: `L910-L915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L910-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/253.js#L910-L915) · [Before (L8386-L8392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/253.js#L8386-L8392)

```diff
-       install(xx) {
-         this.engine = xx.engine, this.oN = xx.oN, this.sceneTask = xx.sceneTask, this.device = xx.device, this.liteTerrain = xx.terrain, this.meshes = xx.meshes, this.sunShadow = xx.sunShadow;
-         const Hx = new Lx(xx.device.lost);
-         this.refusals = Hx, Hx.deviceLost.then((() => {
-           var Hx;
-           Hx = xx.device, tH.add(Hx)
-         })), xx.oN.camera = this.camera
+       loadScene() {
+         const ee = [];
+         for (const Me of this.asset.model.rootNodes) ee.push(this.loadNode(this.asset.model.nodes[Me], (ee => {
+           ee.parent = this.root
+         })));
+         return ee.push(Promise.resolve()), Promise.all(ee).then((() => {}))
```

#### 63. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L8394-L8431` → after: `L917-L939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L917-L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/253.js#L917-L939) · [Before (L8394-L8431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/253.js#L8394-L8431)

```diff
-       async rebuild() {
-         var xx, Hx, Ox, rx, Kx;
-         const hx = await pt();
-         this.halted = !0, this.liteTerrain.retire(), null === (xx = this.sunShadow) || void 0 === xx || xx.dispose(), this.Rrx.detach();
-         try {
-           (0, Ux.c)(this.engine)
-         } catch (Dx) {
-           console.warn("Lite: disposing the lost device's engine threw", Dx)
-         }
-         const cx = {
-             width: this.Rrx.renderWidth,
-             height: this.Rrx.renderHeight
-           },
-           Jx = await Et(this.canvas, this.options, cx, hx),
-           tx = aH(Jx),
-           Sx = Rt(tx);
- ... (22 more removed lines; see GitHub link above)
+       loadNode(ee, Me) {
+         const Pe = `/nodes/${ee.index}`,
+           Be = [],
+           fe = fe => {
+             if (ZM(fe, Pe), rM(ee, fe), ee.hasCamera && !this.PO.useRightHandedSystem) {
+               const {
+                 uK: ee
+               } = fe;
+               ee.set(-1, ee.y, ee.z)
+             }
+             for (const Me of ee.children) Be.push(this.loadNode(this.asset.model.nodes[Me], (ee => {
+               ee.parent = fe
+             })));
+             (Pe => {
+               SM(Pe, ee.extras), Me(Pe)
+             })(fe)
+ ... (7 more added lines; see GitHub link above)
```

#### 64. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L8433-L8438` → after: `L941-L944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L941-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/253.js#L941-L944) · [Before (L8433-L8438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/253.js#L8433-L8438)

```diff
-       }
-       whenTerrainDrawn() {
-         return new Promise(((xx, Hx) => {
-           this.firstTerrain = {
-             drawn: xx,
-             failed: Hx
+         return Promise.all(Be).then((() => {
+           for (const Pe of null !== (Me = this.nodePrimitives.get(ee.index)) && void 0 !== Me ? Me : []) {
+             var Me;
+             gM(Pe)
```

#### 65. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L8442-L8447` → after: `L949-L967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L949-L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/253.js#L949-L967) · [Before (L8442-L8447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/253.js#L8442-L8447)

```diff
-       get castsEntitySunShadows() {
-         var xx, Hx;
-         return null !== (xx = null === (Hx = this.sunShadow) || void 0 === Hx ? void 0 : Hx.tracesEntities) && void 0 !== xx && xx
-       }
-       get sampleCount() {
-         return this.engine.msaaSamples
+       loadMesh(ee, Me, Pe, Be) {
+         const fe = [],
+           Ee = ze(Me);
+         if (1 === Pe.primitives.length) {
+           const Be = Pe.primitives[0];
+           fe.push(this.loadPrimitive(`${ee}/primitives/${Be.index}`, Ee, Be, (ee => {
+             this.nodeObjects.set(Me.index, ee), this.nodePrimitives.set(Me.index, [ee])
+           })))
+         } else {
+           const Be = this.node(Ee, !1);
+           this.nodeObjects.set(Me.index, Be);
+           const Ne = [];
+           this.nodePrimitives.set(Me.index, Ne);
+           for (const Me of Pe.primitives) fe.push(this.loadPrimitive(`${ee}/primitives/${Me.index}`, `${Ee}_primitive${Me.index}`, Me, (ee => {
+             ee.parent = Be, Ne.push(ee)
+           })))
+ ... (3 more added lines; see GitHub link above)
```

#### 66. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L8449-L8453` → after: `L969-L983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L969-L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/253.js#L969-L983) · [Before (L8449-L8453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/253.js#L8449-L8453)

```diff
-       attach(xx) {
-         this.yo = xx, this.modelMeshes.attach(xx.model, xx.sceneMirror);
-         const Hx = xx.oN;
-         this.setClearColour(Hx.clearColor.r, Hx.clearColor.g, Hx.clearColor.b), Hx.draw = () => {
-           this.drawFrame(xx, Hx)
+       loadPrimitive(ee, Me, Pe, Be) {
+         const fe = [],
+           Ee = this.node(Me, !0);
+         if (Ee.sideOrientation = this.PO.useRightHandedSystem ? mM.e.CounterClockWiseSideOrientation : mM.e.ClockWiseSideOrientation, fe.push(this.geometryData.load(ee, Pe, Ee).then((ee => {
+             if ((0, NM.g)(Ee)) {
+               var Me, Pe;
+               const Be = ee;
+               Ee.replaceModel(Be, Int32Array.of(0, null !== (Me = null === (Pe = Be.indexData) || void 0 === Pe ? void 0 : Pe.length) && void 0 !== Me ? Me : Be.vertexCount, 0, Be.vertexCount))
+             } else this.create((() => (ee.applyToMesh(Ee), ee)))
+           }))), this.materials) {
+           const ee = 0 === Pe.mode ? mM.e.PointListDrawMode : mM.e.TriangleFillMode,
+             Me = null === Pe.material ? null : this.asset.model.materials[Pe.material];
+           fe.push(this.loadMaterial(Me, ee, (ee => {
+             Ee.material = ee
+           })))
```

#### 67. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L8456-L8457` → after: `L987-L991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L987-L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/253.js#L987-L991) · [Before (L8456-L8457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/253.js#L8456-L8457)

```diff
-       get Bo() {
-         return !this.refusals.lost && !this.halted
+       loadMaterial(ee, Me, Pe) {
+         var Be;
+         const fe = `${null!==(Be=null===ee||void 0===ee?void 0:ee.index)&&void 0!==Be?Be:"default"}:${Me}`;
+         let Ee = this.materialData.get(fe);
+         return Ee || (Ee = this.createMaterial(ee, Me), this.materialData.set(fe, Ee)), Pe(Ee.material), Ee.promise
```

#### 68. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L8459-L8464` → after: `L993-L1019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L993-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/253.js#L993-L1019) · [Before (L8459-L8464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/253.js#L8459-L8464)

```diff
-       render(xx) {
-         if (this.Bo) {
-           try {
-             this.Rrx.hG(), xx.oN.render()
-           } catch (Hx) {
-             throw this.refusals.frameFailed(Hx), this.firstTerrain && this.trialFrames > 0 && (this.halted = !0, this.firstTerrain.failed(Hx), this.firstTerrain = null), Hx
+       createMaterial(ee, Me) {
+         const Pe = ee ? ee.name || `material${ee.index}` : "__GLTFLoader._default",
+           {
+             style: Be,
+             unlit: fe
+           } = this.materials;
+         let Ee;
+         const Ne = this.create((() => {
+           const Ne = (0, uM.c)({
+             name: Pe,
+             PO: this.PO,
+             sets: {
+               ...(0, QM.d)(this.asset, ee, Be, fe),
+               fillMode: Me
+             },
+             unrendered: !0
+ ... (11 more added lines; see GitHub link above)
```

#### 69. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L8466` → after: `L1021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR1021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/253.js#L1021) · [Before (L8466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/253.js#L8466)

```diff
-           this.refusals.frameDrawn(), this.trialFrames > 0 && this.trialFrames--
+           SM(Ne, ee.extras), ZM(Ne, Me)
```

#### 70. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L8468-L8494` → after: `L1023-L1025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR1023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L1023-L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/253.js#L1023-L1025) · [Before (L8468-L8494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/253.js#L8468-L8494)

```diff
-       }
-       lastFrameDrawCalls() {
-         return this.engine.drawCallCount
-       }
-       describePendingWork() {
-         var xx, Hx, Ox, rx;
-         const Kx = [...this.particles.describePendingWork(), ...null !== (xx = null === (Hx = this.sunShadow) || void 0 === Hx ? void 0 : Hx.describePendingWork()) && void 0 !== xx ? xx : []],
-           hx = this.meshes.pipelinesCompiling + this.terrain.pipelinesCompiling + (null !== (Ox = this.terrain.sceneDepth) && void 0 !== Ox && Ox.compiling ? 1 : 0) + (null !== (rx = this.terrain.shadowMask) && void 0 !== rx && rx.compiling ? 1 : 0);
-         hx > 0 && Kx.push(`${hx} Lite pipelines compiling`);
-         const cx = this.terrain.buffersAwaitingVerdict;
-         cx > 0 && Kx.push(`${cx} Lite terrain buffers awaiting their out-of-memory verdict`);
-         const Jx = this.resources.texturesLoading;
-         return Jx > 0 && Kx.push(`${Jx} Lite textures loading`), Kx
-       }
-       prepareTexture(xx) {
-         return null !== this.resources.boundTexture(xx) || this.resources.textureFailed(xx)
- ... (11 more removed lines; see GitHub link above)
+         return this.tree.materials.push(Ne), {
+           material: Ne,
+           promise: Qe
```

#### 71. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L8504-L8510` → after: `L1030-L1031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR1030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L1030-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/253.js#L1030-L1031) · [Before (L8504-L8510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/253.js#L8504-L8510)

```diff
-     function nt(xx) {
-       const Hx = {};
-       for (const Ox in xx.limits) {
-         const rx = xx.limits[Ox];
-         "number" === typeof rx && (Hx[Ox] = rx)
-       }
-       return Hx
+     function bM() {
+       kM.e.dracoDecodes = Ie.decodes, kM.e.dracoWorkersStarted = Ie.workersStarted, kM.e.dracoMostWorkers = Ie.mostWorkers
```

#### 72. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L8512-L8524` → after: `L1033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR1033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/253.js#L1033) · [Before (L8512-L8524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/253.js#L8512-L8524)

```diff
-     const lt = "WebGPU device lost while Lite was starting";
-     async function et(xx, Hx) {
-       const Ox = await pt(),
-         rx = Ox.info,
-         Kx = {
-           vendor: (null === rx || void 0 === rx ? void 0 : rx.vendor) || "unknown vendor",
-           renderer: (null === rx || void 0 === rx ? void 0 : rx.architecture) || "unknown renderer",
-           version: (null === rx || void 0 === rx ? void 0 : rx.description) || "unknown version"
-         };
-       xx.style.background = "black";
-       const hx = await Et(xx, Hx, Hx.bufferSize, Ox),
-         cx = aH(hx),
-         Jx = Rt(cx);
+     async function vM(ee, Me, Pe, fe, Ee) {
```

#### 73. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L8526-L8539` → after: `L1035-L1044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR1035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L1035-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/253.js#L1035-L1044) · [Before (L8526-L8539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/253.js#L8526-L8539)

```diff
-         const Ox = new st(await Ut(hx, cx, Hx, null), xx, Hx, Kx),
-           rx = Jx();
-         if (null !== rx) {
-           const {
-             reason: xx,
-             message: Hx
-           } = rx;
-           throw Object.assign(new Error(`${lt} (${xx}): ${Hx}`), {
-             fallbackReason: lt
-           })
-         }
-         return Ox
-       } catch (tx) {
-         throw cx.destroy(), null === Jx() ? tx : (0, HJ.c)(tx, "device")
+         return await async function(ee, Me, Pe, fe, Ee, Ne) {
+           var Qe;
+           let Fe;
+           const ge = null === (Qe = (0, RM.h)()) || void 0 === Qe ? void 0 : Qe.SK,
+             Ue = null !== ge && void 0 !== ge && ge.km && Me === ge.oW() ? ge : null,
+             Ke = Ee && !Ue;
+           return await fM(ee, Me, Pe, fe, Be.e, (ee => (Fe = new IM(Me, Ke), new DM(ee, Me, Fe, Ke, new UM(Me, fe), Ne, Ue).load())), !Ee), Fe
+         }(ee, Me, Pe, ae, fe, Ee)
+       } finally {
+         bM()
```

#### 74. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L8552-L8558` → after: `L1049-L1051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR1049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L1049-L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/253.js#L1049-L1051) · [Before (L8552-L8558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/253.js#L8552-L8558)

```diff
-         Kx = await (0, Rx.f)(xx, {
-           msaaSamples: Hx.AKx ? 4 : 1,
-           requiredLimits: nt(rx),
-           alphaMode: "premultiplied"
-         })
-       } catch (cx) {
-         throw (0, HJ.c)(cx, "#47" === (null === (hx = cx) || void 0 === hx ? void 0 : hx.message) ? "no_adapter" : "device")
+         return await fM(ee, Me, Pe, ae, Be.e, (ee => fe(ee, new UM(Me, ae))))
+       } finally {
+         bM()
```

#### 75. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L8570-L8582` → after: `L1054-L1068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR1054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L1054-L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/253.js#L1054-L1068) · [Before (L8570-L8582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/253.js#L8570-L8582)

```diff
-     async function Ut(xx, Hx, Ox, rx) {
-       var Kx, hx;
-       let {
-         sceneDepth: cx,
-         sunShadow: Jx
-       } = Ox;
-       const tx = (0, qx.d)(xx),
-         Sx = null !== (Kx = null === rx || void 0 === rx ? void 0 : rx.resources) && void 0 !== Kx ? Kx : new yc(xx, Hx),
-         Dx = new xt(Hx),
-         ox = new sc(Hx, Sx, (xx => function(xx, Hx) {
-           for (const rx of PH(xx)) {
-             var Ox;
-             if (rx._targetSignature === Hx) return null !== (Ox = rx._sceneBG) && void 0 !== Ox ? Ox : null
+     KM = Qe, Re || (Re = {
+       scriptUrl: new URL(KM.scriptUrl, location.href).href,
+       wasmBinaryUrl: new URL(KM.wasmBinaryUrl, location.href).href
+     })
+   },
+   38338: ee => {
+     ee.exports = function(ee, Me, Pe, Be) {
+       var fe = self || window;
+       try {
+         try {
+           var Ee;
+           try {
+             Ee = new fe.Blob([ee])
+           } catch (ge) {
+             (Ee = new(fe.BlobBuilder || fe.WebKitBlobBuilder || fe.MozBlobBuilder || fe.MSBlobBuilder)).append(ee), Ee = Ee.getBlob()
```

#### 76. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L8584-L8606` → after: `L1070-L1079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR1070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L1070-L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/253.js#L1070-L1079) · [Before (L8584-L8606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/253.js#L8584-L8606)

```diff
-           return null
-         }(tx, xx)), null === rx || void 0 === rx ? void 0 : rx.AHx, null === rx || void 0 === rx ? void 0 : rx.modelMeshes),
-         ix = null !== (hx = null === rx || void 0 === rx ? void 0 : rx.particles) && void 0 !== hx ? hx : new Mt(Hx, Sx);
-       for (const jx of function(xx, Hx, Ox) {
-           return [Hx.opaqueRenderable, xx.opaqueRenderable, xx.skyLastRenderable, Ox.renderable, Hx.transparentRenderable, xx.transparentRenderable, xx.frontRenderable]
-         }(ox, Dx, ix)) TH(tx, jx);
-       const Xx = function(xx) {
-         for (const Hx of PH(xx))
-           if ("oN" === Hx.name) return Hx;
-         throw new Error("Lite: the scene has no render task named scene")
-       }(tx);
-       cx && Dx.installSceneDepth(Xx, xx);
-       const Ix = Jx ? new ft(Hx, Jx.entities) : null;
-       return Dx.sunShadow = Ix, Ix && null !== Jx && void 0 !== Jx && Jx.entities && (Dx.shadowMask = new mJ(Hx, Xx, xx, Dx)), ox.sunShadow = Ix, await (0, qx.e)(tx), {
-         engine: xx,
-         oN: tx,
- ... (7 more removed lines; see GitHub link above)
+           var Ne = fe.URL || fe.webkitURL,
+             Qe = Ne.createObjectURL(Ee),
+             Fe = new fe[Me](Qe, Pe);
+           return Ne.revokeObjectURL(Qe), Fe
+         } catch (ge) {
+           return new fe[Me]("data:application/javascript,".concat(encodeURIComponent(ee)), Pe)
+         }
+       } catch (ge) {
+         if (!Be) throw Error("Inline worker is not supported");
+         return new fe[Me](Be, Pe)
```

#### 77. `bundles/bloxd.io/chunks/js/253.js` (Changed code · before: `L8610-L8700` → after: `L1083-L1087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184dbR1083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-fd2b2a6b21d07de638b150c2eab2a332f47d6d45624b6054900a94d155f184db) · [After (L1083-L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/253.js#L1083-L1087) · [Before (L8610-L8700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/253.js#L8610-L8700)

```diff
-   38629: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       A: () => Xx,
-       D: () => Ix,
-       d: () => Kx,
-       g: () => rx,
-       h: () => ix,
-       j: () => Dx,
-       m: () => Nx,
-       q: () => hx,
-       r: () => Jx,
-       t: () => tx,
-       x: () => cx,
-       z: () => jx
-     });
-     const rx = 3,
- ... (75 more removed lines; see GitHub link above)
+   55191: (ee, Me, Pe) => {
+     ee.exports = Pe.p + "static/media/draco_decoder_gltf_v2_1.1207caa8c6e38dc2aa04.wasm"
+   },
+   55186: (ee, Me, Pe) => {
+     ee.exports = Pe.p + "static/media/draco_wasm_wrapper_gltf_v2_1.8b33994b6159ad3fc976.js"
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/254.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/254.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6)

#### 1. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L4-L16` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/254.js#L4-L6) · [Before (L4-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/254.js#L4-L16)

```diff
-   38668: (xx, Hx, Ox) => {
-     function rx(xx) {
-       return "fetch" === xx || "timeout" === xx || "integrity" === xx ? "download" : "browser"
-     }
-     Ox.d(Hx, {
-       e: () => Kx,
-       g: () => tx,
-       h: () => Dx,
-       k: () => Jx,
-       n: () => cx,
-       o: () => Sx,
-       p: () => rx,
-       s: () => hx
+   55193: (ee, Me, Pe) => {
+     Pe.r(Me), Pe.d(Me, {
+       default: () => Ee
```

#### 2. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L18-L79` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/254.js#L8-L9) · [Before (L18-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/254.js#L18-L79)

```diff
-     const Kx = "https://discord.gg/playbloxd";
- 
-     function hx(xx, Hx) {
-       return "download" === xx ? {
-         icon: "wifi",
-         title: "wasmScreens:downloadFailedTitle",
-         help: "wasmScreens:downloadFailedHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:tryAgain",
-         cancel: "general:back"
-       } : "memory" === xx || "noContext" === xx || "graphicsLost" === xx ? {
-         icon: "face-dizzy",
-         title: `wasmUnsupported:${xx}Title`,
-         help: `wasmUnsupported:${xx}Help${Hx?"App":""}`,
-         helpValues: {},
- ... (46 more removed lines; see GitHub link above)
+     var Be = Pe(38338),
+       fe = Pe.n(Be);
```

#### 3. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L82-L90` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/254.js#L12) · [Before (L82-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/254.js#L82-L90)

```diff
-       return {
-         icon: "face-dizzy",
-         title: "wasmScreens:turnstilePageTitle",
-         help: "wasmScreens:turnstilePageHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:ok",
-         cancel: null
-       }
+       return fe()('/*! For license information please see 1zrnn8.procGen.worker.f145697f.worker.js.LICENSE.txt */\n(()=>{var ee={58:ee=>{const Me="object"===typeof performance&&performance&&"function"===typeof performance.now?performance:Date,Pe=()=>Me.now(),Be=ee=>ee===1/0||(ee= … [truncated]
```

#### 4. `bundles/bloxd.io/chunks/js/254.js` (Changed code · before: `L92-L103` → after: `L14-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-32f19d726daafa1bb725b398de75a3129e09e63dcf5a547cdafe2fee4f7b56b6) · [After (L14-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/254.js#L14-L35) · [Before (L92-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/254.js#L92-L103)

```diff
- 
-     function Dx(xx, Hx, Ox) {
-       return {
-         icon: "wifi",
-         title: "wasmScreens:disconnectedTitle",
-         help: Ox ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
-         helpValues: {
-           reason: xx.reason
-         },
-         discordLink: null === xx.name,
-         confirm: Hx ? "general:reconnect" : xx.requiresRefresh ? "general:reload" : "general:ok",
-         cancel: null
+   },
+   38338: ee => {
+     ee.exports = function(ee, Me, Pe, Be) {
+       var fe = self || window;
+       try {
+         try {
+           var Ee;
+           try {
+             Ee = new fe.Blob([ee])
+           } catch (ge) {
+             (Ee = new(fe.BlobBuilder || fe.WebKitBlobBuilder || fe.MozBlobBuilder || fe.MSBlobBuilder)).append(ee), Ee = Ee.getBlob()
+           }
+           var Ne = fe.URL || fe.webkitURL,
+             Qe = Ne.createObjectURL(Ee),
+             Fe = new fe[Me](Qe, Pe);
+           return Ne.revokeObjectURL(Qe), Fe
+ ... (6 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/255.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/255.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c)

#### 1. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/255.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/255.js#L4)

```diff
-   38691: (xx, Hx, Ox) => {
+   55209: (ee, Me, Pe) => {
```

#### 2. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/255.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/255.js#L6)

```diff
-       CreateCustomLobby: () => bx
+       default: () => Ee
```

#### 3. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L8-L34` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/255.js#L8-L9) · [Before (L8-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/255.js#L8-L34)

```diff
-     Ox(38699);
-     var rx = Ox(5712),
-       Kx = Ox(64),
-       hx = Ox(2027),
-       cx = Ox(1271),
-       Jx = Ox.n(cx),
-       tx = Ox(4623),
-       Sx = Ox(1294),
-       Dx = Ox(1373),
-       ox = Ox(5676),
-       ix = Ox(1778),
-       Xx = Ox(38701),
-       Ix = Ox(1360),
-       jx = Ox(1622),
-       Nx = Ox(1844),
-       Ax = Ox(17),
- ... (11 more removed lines; see GitHub link above)
+     var Be = Pe(38338),
+       fe = Pe.n(Be);
```

#### 4. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L36-L503` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/255.js#L11-L12) · [Before (L36-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/255.js#L36-L503)

```diff
-     function bx(xx) {
-       var Hx, Ox, cx, bx;
-       let {
-         gameNameWithVariation: Mx,
-         close: Qx,
-         initialDefaultGamemode: mx
-       } = xx;
-       const {
-         t: sx
-       } = (0, Ix.D)(), nx = (0, Nx.useNavigatePreserveSearch)(), [lx, ex] = (0, Kx.useState)("Enter"), [px, Ex] = (0, Kx.useState)(""), Rx = Kx.useRef(null), Ux = null === (Hx = Px.e[Mx]) || void 0 === Hx ? void 0 : Hx.showWorldsInsteadOfCustomLobbies, qx = Ux ? 1 : null === (Ox  … [truncated]
-       mx || (mx = "classic_creative" === Mx || "classic_creativeFlat" === Mx ? "creative" : "classic" === Mx ? "peaceful" : "survival");
-       const wx = {
-         baseOptions: {
-           gameNameWithVariation: Ux ? "classic" : Mx,
-           name: "",
-           visibility: "unlisted"
- ... (452 more removed lines; see GitHub link above)
+     function Ee() {
+       return fe()('(()=>{var ee={19:(ee,Me,Pe)=>{ee.exports=Pe.p+"static/media/bloxd_wasm_bg.b9879a362853ff1babb3.wasm"},26:(ee,Me,Pe)=>{ee.exports=Pe.p+"static/media/bloxd_wasm_textures_bg.8525c5462c6e511efbc4.wasm"},10:(ee,Me,Pe)=>{ee.exports=Pe.p+"static/media/zstdDecodeWorker … [truncated]
```

#### 5. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L506-L592` → after: `L15-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L15-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/255.js#L15-L24) · [Before (L506-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/255.js#L506-L592)

```diff
-   38701: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       c: () => Dx,
-       d: () => ix
-     });
-     var rx = Ox(64),
-       Kx = Ox(1662),
-       hx = Ox(1360),
-       cx = Ox(1636),
-       Jx = Ox(5064),
-       tx = Ox(6107),
-       Sx = Ox(1484);
- 
-     function Dx(xx) {
-       let {
-         loading: Hx,
- ... (71 more removed lines; see GitHub link above)
+   38338: ee => {
+     ee.exports = function(ee, Me, Pe, Be) {
+       var fe = self || window;
+       try {
+         try {
+           var Ee;
+           try {
+             Ee = new fe.Blob([ee])
+           } catch (ge) {
+             (Ee = new(fe.BlobBuilder || fe.WebKitBlobBuilder || fe.MozBlobBuilder || fe.MSBlobBuilder)).append(ee), Ee = Ee.getBlob()
```

#### 6. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L594-L702` → after: `L26-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L26-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/255.js#L26-L36) · [Before (L594-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/255.js#L594-L702)

```diff
-         })]
-       })
-     }
- 
-     function ix(xx) {
-       let {
-         ownedSchematics: Hx,
-         currentWorldSchematicId: Ox,
-         onClose: rx
-       } = xx;
-       Kx.NotificationProvider.showCustomPopup({
-         body: xx => (0, Sx.jsx)(ox, {
-           ownedSchematics: Hx,
-           currentWorldSchematicId: Ox,
-           onClose: xx
-         }),
- ... (93 more removed lines; see GitHub link above)
+           var Ne = fe.URL || fe.webkitURL,
+             Qe = Ne.createObjectURL(Ee),
+             Fe = new fe[Me](Qe, Pe);
+           return Ne.revokeObjectURL(Qe), Fe
+         } catch (ge) {
+           return new fe[Me]("data:application/javascript,".concat(encodeURIComponent(ee)), Pe)
+         }
+       } catch (ge) {
+         if (!Be) throw Error("Inline worker is not supported");
+         return new fe[Me](Be, Pe)
+       }
```

#### 7. `bundles/bloxd.io/chunks/js/255.js` (Changed code · before: `L704-L705` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4cR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-59526f3021b981a26be8d13060171598d327284a01cd0318979be0ab344caf4c) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/255.js#L38) · [Before (L704-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/255.js#L704-L705)

```diff
-   },
-   38699: () => {}
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/256.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/256.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f)

#### 1. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L4` → after: `L4-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L4-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/256.js#L4-L35) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/256.js#L4)

```diff
-   38701: (xx, Hx, Ox) => {
+   38433: (ee, Me, Pe) => {
+     function Be(ee, Me, Pe) {
+       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(ee, Me).getContext("2d", Pe);
+       const Be = document.createElement("canvas");
+       return Be.width = ee, Be.height = Me, Be.getContext("2d", Pe)
+     }
+ 
+     function fe(ee, Me) {
+       return ee.getContext("2d", Me)
+     }
+     Pe.d(Me, {
+       d: () => fe,
+       f: () => Be
+     })
+   },
+   38688: (ee, Me, Pe) => {
+ ... (16 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L7` → after: `L38-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L38-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/256.js#L38-L83) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/256.js#L7)

```diff
-       d: () => ix
+       f: () => Ne,
+       g: () => fe,
+       i: () => Ee,
+       l: () => Ue,
+       n: () => ge,
+       r: () => Fe,
+       t: () => Qe
+     });
+     Pe(4057);
+     Pe(38688);
+ 
+     function Be(ee) {}
+ 
+     function fe(ee) {}
+ 
+     function Ee(ee) {}
+ ... (30 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L9-L15` → after: `L85-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L85-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/256.js#L85-L183) · [Before (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/256.js#L9-L15)

```diff
-     var rx = Ox(64),
-       Kx = Ox(1662),
-       hx = Ox(1360),
-       cx = Ox(1636),
-       Jx = Ox(5064),
-       tx = Ox(6107),
-       Sx = Ox(1484);
+     var Be = Pe(5944),
+       fe = Pe(38676),
+       Ee = (Pe(38680), Pe(11));
+     class Ne {
+       constructor(ee, Me) {
+         this.memory = ee, this.access = Me, this.cursor = 0, this.dropped = 0, this.buffer = null, this.ptr = 0, this.TK = 0, this.u32 = new Ee.j(0), this.f32 = new Ee.e(0), this.u8 = new Ee.d(0), this.dataView = new Ee.i(new ArrayBuffer(0)), this.refresh()
+       }
+       refresh() {
+         this.ptr = this.access.ptr(), this.TK = this.access.TK(), this.buffer = (0, Ee.L)(this.memory()), this.u32 = new Ee.j(this.buffer, this.ptr, this.TK >>> 2), this.f32 = new Ee.e(this.buffer, this.ptr, this.TK >>> 2), this.u8 = new Ee.d(this.buffer, this.ptr, this.TK), this … [truncated]
+       }
+       ensureViews() {
+         (0, Ee.L)(this.memory()) !== this.buffer && this.refresh()
+       }
+       get view() {
+         return this.ensureViews(), this.dataView
+       }
+ ... (83 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L18-L51` → after: `L186-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L186-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/256.js#L186-L264) · [Before (L18-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/256.js#L18-L51)

```diff
-       let {
-         loading: Hx,
-         schematics: Ox,
-         onSchematicPicked: rx,
-         selectedSchematicIdList: Kx = [],
-         disableAutoExport: tx
-       } = xx;
-       const {
-         t: Dx
-       } = (0, hx.D)();
-       return (0, Sx.jsxs)("div", {
-         className: "SchematicList",
-         children: [Hx && (0, Sx.jsx)(cx.c, {}), !Hx && 0 === Ox.length && (0, Sx.jsx)("div", {
-           className: "NoSchematicsText",
-           children: Dx("worldBuilder:noSavedSchematic")
-         }), !Hx && Ox.map((xx => (0, Sx.jsx)(Jx.f, {
- ... (18 more removed lines; see GitHub link above)
+       if (0 === ee) return Qe;
+       const Me = new Ee.d(Be.Nb);
+       for (let Pe = 0; Pe < Be.Nb; Pe++) Me[Pe] = ee >>> 8 * Pe & 255;
+       return Me
+     }
+     class ge {
+       constructor(ee, Me) {
+         this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new Ne(Me, {
+           ptr: () => ee.Bk(),
+           TK: () => ee.rNe(),
+           reserve: Me => ee.qNe(Me)
+         }), this.net = new Ne(Me, {
+           ptr: () => ee.JNe(),
+           TK: () => ee.wNe(),
+           reserve: Me => ee.zNe(Me)
+         }), this.worker = new Ne(Me, {
+ ... (63 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L55-L59` → after: `L269-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L269-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/256.js#L269-L284) · [Before (L55-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/256.js#L55-L59)

```diff
-       let {
-         ownedSchematics: Hx,
-         currentWorldSchematicId: Ox,
-         onClose: Kx
-       } = xx;
+       return Je.has(ee.site) ? ee.error instanceof WebAssembly.RuntimeError || (0, fe.m)(ee.error) : !Le.has(ee.site) && ee.error instanceof Error
+     }
+     const We = "events",
+       Ye = [],
+       Te = "debugLog",
+       xe = "terrainTextures",
+       He = "sunShadowTextures",
+       qe = "joinWarm",
+       ze = {
+         Home: 0,
+         Play: 1,
+         Joined: 2
+       },
+       pe = new TextDecoder;
+ 
+     function ce(ee, Me) {
```

#### 6. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L61-L80` → after: `L286-L717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L286-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/256.js#L286-L717) · [Before (L61-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/256.js#L61-L80)

```diff
-         t: cx
-       } = (0, hx.D)(), [Jx, ox] = (0, rx.useState)(null);
-       return (0, Sx.jsxs)("div", {
-         className: "SchematicListWindow",
-         children: [null === Jx && (0, Sx.jsxs)(Sx.Fragment, {
-           children: [(0, Sx.jsx)("h1", {
-             className: "SchematicPopupTitle",
-             children: cx("worldBuilder:schematicList")
-           }), (0, Sx.jsx)("h2", {
-             className: "SchematicPopupSubtitle",
-             children: cx("worldBuilder:clickSchematicForOptions")
-           }), (0, Sx.jsx)("div", {
-             className: "SchematicPopupSchematicListContainer",
-             children: (0, Sx.jsx)(Dx, {
-               loading: !1,
-               schematics: Hx,
- ... (4 more removed lines; see GitHub link above)
+         site: Pe,
+         error: fe,
+         header: Ee
+       } = ee, Ne = Ee ? (0, Be.Xd)(Ee.lastError) : "noFrame", Qe = `CORE-${Pe===Re?Ne:Pe}`, Fe = null === fe || void 0 === fe ? "" : ` ${(0,Ke.k)(fe)}`, ge = {
+         site: Pe,
+         wasmBuild: Me.wasm,
+         clientVersion: Me.client
+       };
+       return Ee && (ge.status = String(Ee.status), ge.lastError = Ne, ge.lastErrorCode = String(Ee.lastError), ge.lastErrorDetail = String(Ee.lastErrorDetail), ge.errorCount = String(Ee.errorCount), ge.frameIndex = String(Ee.frameIndex), ge.tickIndex = String(Ee.tickIndex)), {
+         code: Qe,
+         message: `core ${Pe}, last error ${Ne};${Fe}`,
+         details: ge
+       }
+     }
+     class je {
+       constructor(ee, Me, Pe) {
+ ... (416 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L92-L93` → after: `L720-L831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L720-L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/256.js#L720-L831) · [Before (L92-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/256.js#L92-L93)

```diff
-         })]
-       })
+           Ue = ee + (0, Be.ne)(Fe)
+         }
+         return Ee
+       }
+       takeSends(ee) {
+         this.atSendsStop = !0;
+         try {
+           ee()
+         } catch (Me) {
+           this.crashOn(we, Me)
+         } finally {
+           this.atSendsStop = !1
+         }
+         return !this.stopped
+       }
+       forEachNetOut(ee) {
+ ... (96 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L97-L111` → after: `L843-L857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L843-L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/256.js#L843-L857) · [Before (L97-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/256.js#L97-L111)

```diff
-       let {
-         ownedSchematics: Hx,
-         currentWorldSchematicId: Ox,
-         onClose: rx
-       } = xx;
-       Kx.NotificationProvider.showCustomPopup({
-         body: xx => (0, Sx.jsx)(ox, {
-           ownedSchematics: Hx,
-           currentWorldSchematicId: Ox,
-           onClose: xx
-         }),
-         middleScreenPopupClassName: "SchematicPopup",
-         onClose: rx,
-         unlockPointerKey: "schematicListPopup"
-       })
+       fe = {
+         scanned: !1
+       };
+       try {
+         return ee()
+       } finally {
+         fe = null
+       }
+     }
+ 
+     function Ne() {
+       const ee = fe;
+       if (null === ee) return (0, Be.h)();
+       const Me = (0, Be.h)(!ee.scanned);
+       return ee.scanned = !0, Me
```

#### 9. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L114-L116` → after: `L860-L862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L860-L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/256.js#L860-L862) · [Before (L114-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/256.js#L114-L116)

```diff
-   55105: (xx, Hx, Ox) => {
-     Ox.r(Hx), Ox.d(Hx, {
-       runClientGameMessage: () => Gx
+   38781: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       e: () => Be
```

#### 10. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L118-L131` → after: `L864-L873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L864-L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/256.js#L864-L873) · [Before (L118-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/256.js#L118-L131)

```diff
-     var rx = Ox(2722),
-       Kx = Ox(2760),
-       hx = Ox(1602),
-       cx = Ox(38701),
-       Jx = Ox(6155),
-       tx = Ox(1271),
-       Sx = Ox.n(tx),
-       Dx = Ox(64),
-       ox = Ox(1662),
-       ix = Ox(1778),
-       Xx = Ox(409),
-       Ix = Ox(1360),
-       jx = Ox(1641),
-       Nx = Ox(1484);
+     const Be = {
+       webgpu: "rust_webgpu",
+       webgl: "rust_webgl2",
+       webgl1: "rust_webgl1"
+     }
+   },
+   38550: (ee, Me, Pe) => {
+     function Be() {
+       return Pe(38553)
+     }
```

#### 11. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L133-L194` → after: `L875-L876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L875-L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/256.js#L875-L876) · [Before (L133-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/256.js#L133-L194)

```diff
-     function Ax(xx) {
-       let {
-         onFilePicked: Hx
-       } = xx;
-       const {
-         t: Ox
-       } = (0, Ix.D)(), [rx, Kx] = (0, Dx.useState)(null), {
-         getRootProps: hx,
-         getInputProps: cx,
-         isDragActive: tx
-       } = (0, Jx.b)({
-         onDrop: xx => {
-           xx.length > 0 && Kx(xx[0])
-         },
-         useFsAccessApi: !1
-       }), ox = rx && rx.size > 1024 * Xx.dd;
- ... (46 more removed lines; see GitHub link above)
+     function fe() {
+       return Pe(38562)
```

#### 12. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L198-L238` → after: `L880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/256.js#L880) · [Before (L198-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/256.js#L198-L238)

```diff
-       let {
-         ownedSchematics: Hx,
-         onClose: Ox,
-         onChosenPreset: rx,
-         onChosenFile: Kx
-       } = xx;
-       const {
-         t: hx
-       } = (0, Ix.D)();
-       return (0, Nx.jsxs)(Nx.Fragment, {
-         children: [(0, Nx.jsx)("h1", {
-           className: "SchematicPopupTitle",
-           children: hx("worldBuilder:loadSchematic")
-         }), (0, Nx.jsx)("h2", {
-           className: "SchematicPopupSubtitle",
-           children: hx("worldBuilder:chooseOneOfYourSchematics")
- ... (25 more removed lines; see GitHub link above)
+       return ["pl", "ru", "tr", "uk", "vi"].includes(ee)
```

#### 13. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L240-L243` → after: `L882-L897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L882-L897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/256.js#L882-L897) · [Before (L240-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/256.js#L240-L243)

```diff
-     var Tx = Ox(6107),
-       ax = Ox(2027),
-       Px = Ox(5416),
-       zx = Ox(1399);
+     Pe.d(Me, {
+       d: () => Ee,
+       f: () => Be,
+       j: () => fe
+     })
+   },
+   38361: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       e: () => Qe,
+       f: () => ge,
+       i: () => Ne,
+       k: () => Ke
+     });
+     var Be = Pe(38350),
+       fe = Pe(11);
+     const Ee = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;
```

#### 14. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L247-L305` → after: `L907-L912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L907-L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/256.js#L907-L912) · [Before (L247-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/256.js#L247-L305)

```diff
-       let {
-         ownedSchematics: Ox,
-         onClose: rx,
-         onChosenEdit: Kx,
-         onChosenNew: hx,
-         onChosenDownload: Jx
-       } = xx;
-       const {
-         t: tx
-       } = (0, Ix.D)(), [Sx, ox] = (0, Dx.useState)("choose"), [Xx, jx] = (0, Dx.useState)(null), [Ax, fx] = (0, Dx.useState)(null);
-       return (0, Nx.jsxs)(Nx.Fragment, {
-         children: [(0, Nx.jsx)("h1", {
-           className: "SchematicPopupTitle",
-           children: tx("worldBuilder:saveSchematic")
-         }), "choose" === Sx && (0, Nx.jsxs)(Nx.Fragment, {
-           children: [(0, Nx.jsx)("h2", {
- ... (43 more removed lines; see GitHub link above)
+       const Ne = ee instanceof Error ? ee.name : "thrown",
+         Qe = (ee instanceof Error && null !== (fe = ee.stack) && void 0 !== fe ? fe : "").split("\n").filter((ee => Ee.test(ee))).slice(0, 8).map((ee => ee.trim())),
+         Fe = null === Me ? "wasm memory unknown" : `wasm memory ${Math.round(Me/2**20)} MB`,
+         ge = null === Pe.panic ? "" : `, panic: ${(0,Be.g)(Pe.panic)}`,
+         Ue = `${Ne}: ${ee instanceof Error?ee.message:String(ee)}`;
+       return `${(0,Be.k)(Pe.kind,Pe.refusedBytes)} ${Ue} (${Fe})${ge}${Qe.length>0?` | ${Qe.join(" < ")}`:""}`
```

#### 15. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L309-L322` → after: `L917-L921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L917-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/256.js#L917-L921) · [Before (L309-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/256.js#L309-L322)

```diff
-       let {
-         type: Hx,
-         prepopName: Ox,
-         ownedSchematics: rx,
-         onSubmit: Kx,
-         onBack: hx
-       } = xx;
-       const {
-         t: cx
-       } = (0, Ix.D)(), [Jx, tx] = (0, Dx.useState)(""), [ox, Xx] = (0, Dx.useState)(""), [jx, Ax] = (0, Dx.useState)(null), [fx, Tx] = (0, Dx.useState)(!0), Wx = xx => {
-         var Kx;
-         xx = null !== (Kx = xx) && void 0 !== Kx ? Kx : Jx;
-         const hx = (0, zx.ub)(xx, "new" === Hx || "existing" === Hx && xx !== Ox);
-         return hx ? (Ax(cx(hx.translationKey, hx.params)), !1) : "new" === Hx && rx.find((Hx => Hx.name === xx)) ? (Ax(cx("worldBuilder:schematicAlreadyExists")), !1) : (Ax(null), !0)
+       var Me;
+       let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
+       if (!(ee instanceof Error) || !Fe.test(ee.message)) return {};
+       if (!("detached" in Pe)) return {
+         arrayBufferDetached: "absent"
```

#### 16. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L324-L389` → after: `L923-L940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L923-L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/256.js#L923-L940) · [Before (L324-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/256.js#L324-L389)

```diff
-       return (0, Nx.jsxs)("div", {
-         className: "SaveSchematicWindow",
-         children: [(0, Nx.jsx)("h2", {
-           className: "SchematicPopupSubtitle",
-           children: cx("general:name")
-         }), (0, Nx.jsx)(ax.b, {
-           className: Sx()("SaveSchematicName", {
-             Error: jx
-           }),
-           forcedText: Ox,
-           onValueChange: xx => {
-             tx(xx), Wx(xx)
-           },
-           placeholderText: cx("worldBuilder:schematicNamePlaceholder"),
-           maxLength: zx.mb
-         }), (0, Nx.jsx)("h2", {
- ... (50 more removed lines; see GitHub link above)
+       return {
+         arrayBufferDetached: (0, fe.Z)(null === (Me = (0, fe.R)(Pe, "detached")) || void 0 === Me ? void 0 : Me.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
+       }
+     }
+     const Ue = 500;
+ 
+     function Ke(ee) {
+       let Me = "[object Object]";
+       try {
+         Me = String(ee)
+       } catch {}
+       if ("[object Object]" !== Me) return Me;
+       try {
+         var Pe, Be;
+         return null !== (Pe = null === (Be = JSON.stringify(ee)) || void 0 === Be ? void 0 : Be.slice(0, Ue)) && void 0 !== Pe ? Pe : Me
+       } catch {
+ ... (2 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L391-L393` → after: `L942-L957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L942-L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/256.js#L942-L957) · [Before (L391-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/256.js#L391-L393)

```diff
-     var Fx = Ox(1373),
-       ux = Ox(2082),
-       dx = Ox(1294);
+   },
+   38553: (ee, Me, Pe) => {
+     ee.exports = Pe.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
+   },
+   38562: (ee, Me, Pe) => {
+     ee.exports = Pe.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
+   },
+   38350: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       c: () => Be,
+       e: () => Ee,
+       g: () => Fe,
+       h: () => Ne,
+       k: () => fe
+     });
+     const Be = /^alloc_failed (\d+) bytes$/;
```

#### 18. `bundles/bloxd.io/chunks/js/256.js` (Changed code · before: `L396-L540` → after: `L960-L981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18fR960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-29cb64b304de05426b0cca22f23dd8ff055aab607ede49ebf45e359ee6fca18f) · [After (L960-L981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/256.js#L960-L981) · [Before (L396-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/256.js#L396-L540)

```diff
-       if ("devDownloadJson" !== xx) ! function(xx, Hx) {
-         const Ox = Fx.clientSideServerUrls.getHttpUrlFromWebSocketUrl((0, hx.c)().websocketUrl);
-         let Jx = !1;
-         const tx = async (xx, Hx) => {
-           if (Jx) return;
-           Jx = !0;
-           const {
-             gameNameWithVariation: rx,
-             lobbyName: cx
-           } = (0, hx.c)(), tx = {
-             gameNameWithVariation: rx,
-             lobbyName: cx
-           };
-           return await (0, dx.postJsonWithMetricsCookiesAndJsonResponse)(`${Ox}/schematic/${xx}`, Kx.C[xx].toBuffer({
-             ...tx,
-             ...Hx
- ... (129 more removed lines; see GitHub link above)
+       return Ee(ee, Me) ? `trap=alloc_failed ${Me} bytes` : `trap=${ee}`
+     }
+ 
+     function Ee(ee, Me) {
+       return "unreachable" === ee && Me > 0
+     }
+ 
+     function Ne(ee, Me, Pe) {
+       const Be = function(ee) {
+         return ee instanceof WebAssembly.RuntimeError ? /unreachable/i.test(ee.message) ? "unreachable" : /out of bounds/i.test(ee.message) ? "out_of_bounds" : "runtime_error" : (ee instanceof RangeError || ee instanceof Error && "InternalError" === ee.name) && /call stack|recurs … [truncated]
+       }(ee);
+       if ("unreachable" !== Be) return {
+         kind: Be,
+         panic: null,
+         refusedBytes: 0
+       };
+ ... (6 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/257.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/257.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558)

#### 1. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/257.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/257.js#L2)

```diff
- export const ids = [61, 257];
+ export const ids = [257];
```

#### 2. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L4-L101` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/257.js#L4) · [Before (L4-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/257.js#L4-L101)

```diff
-   41021: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       b: () => Kx,
-       c: () => hx
-     });
-     const rx = new WeakMap;
- 
-     function Kx(xx, Hx) {
-       return rx.set(xx, Hx), xx
-     }
- 
-     function hx(xx) {
-       var Hx;
-       return null !== (Hx = rx.get(xx)) && void 0 !== Hx ? Hx : null
-     }
-   },
- ... (82 more removed lines; see GitHub link above)
+   38405: (ee, Me, Pe) => {
```

#### 3. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L103-L10274` → after: `L6-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/257.js#L6-L10) · [Before (L103-L10274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/257.js#L103-L10274)

```diff
-       default: () => uJ
-     });
-     const rx = "island";
-     var Kx = Ox(40883);
- 
-     function hx(xx, Hx, Ox) {
-       const hx = "local" === Hx,
-         Jx = xx.background,
-         tx = Hx => Jx ? (0, Kx.e)(Hx[0] - xx.mapOrigin[0], Hx[2] - xx.mapOrigin[2], Jx.bounds) : [50, 50],
-         Sx = (xx.insideDungeon ? [] : xx.landmarks).map((xx => {
-           var Hx, rx;
-           return {
-             id: xx.id,
-             name: Ox(xx.visited && xx.nameKey ? null !== (Hx = xx.mapLabelKey) && void 0 !== Hx ? Hx : xx.nameKey : "skyblockGame:mapUnknown"),
-             icon: xx.visited && null !== (rx = xx.icon) && void 0 !== rx ? rx : "unknown",
-             visited: xx.visited,
- ... (10156 more removed lines; see GitHub link above)
+       ITEM_FILES_WITHOUT_SPRITE: () => Qe,
+       ITEM_SPRITES: () => Ee,
+       ITEM_SPRITES_WITHOUT_FILE: () => Ne,
+       ITEM_SPRITE_RUNS: () => fe,
+       MAX_SPRITE_ITEM_ID: () => Be
```

#### 4. `bundles/bloxd.io/chunks/js/257.js` (Changed code · before: `L10276-L10353` → after: `L12-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-cf29d4855fa00450885d5394c376db51e201b4a42cc41bd32f6581a3c6da5558) · [After (L12-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/257.js#L12-L16) · [Before (L10276-L10353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/257.js#L10276-L10353)

```diff
-     const rx = "skyblockSkills",
-       Kx = "skills_test_gym"
-   },
-   40937: (xx, Hx, Ox) => {
-     var rx = {
-       "./combat_1.png": 40940,
-       "./dungeon_crumbling_crypt.png": 40943,
-       "./dungeon_frozen_hollow.png": 40949,
-       "./dungeon_wildwood_grove.png": 40952,
-       "./dungeons.png": 40958,
-       "./farming_1.png": 40961,
-       "./fishing_1.png": 40963,
-       "./hub.png": 40966,
-       "./island.png": 40971,
-       "./mining_1.png": 40973,
-       "./mining_1_bridge.png": 40976,
- ... (62 more removed lines; see GitHub link above)
+     const Be = 10117,
+       fe = "$######$################################################%=####################################################################################################################################################$########################################$#################### … [truncated]
+       Ee = "unloaded|dirt|coarse_dirt|sand|clay|gravel|snow|log_maple|log_pine|log_plum|log_cedar|log_aspen|log_jungle|planks_maple|planks_aspen|planks_plum|planks_jungle|planks_pine|planks_cedar|stripped_maple_log|stripped_aspen_log|stripped_plum_log|stripped_jungle_log|stripped … [truncated]
+       Ne = "############################################################################################################################################4+##&###############%####$##3########################0######&#####&####$%###############<#####$#&###%##########'*######G%#####-$ … [truncated]
+       Qe = "amethite_armour_2|astral_armour_2|beetroot_plant_stage0|beetroot_plant_stage1|beetroot_plant_stage2|berry_bush_stage0|book_page|camel_painting_option2|carrot_plant_stage0|carrot_plant_stage1|carrot_plant_stage2|crimson_trapdoor|cursemetal_armour_2|date_pudding_option2 … [truncated]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/258.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/258.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d)

#### 1. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L4-L29` → after: `L4-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L4-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/258.js#L4-L298) · [Before (L4-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/258.js#L4-L29)

```diff
-   38720: (xx, Hx, Ox) => {
-     Ox.r(Hx), Ox.d(Hx, {
-       default: () => Yx
-     });
-     var rx = Ox(1271),
-       Kx = Ox.n(rx),
-       hx = Ox(1857),
-       cx = Ox(1263),
-       Jx = Ox(941),
-       tx = Ox(1360),
-       Sx = Ox(1778),
-       Dx = Ox(1844),
-       ox = Ox(5152),
-       ix = Ox(1641),
-       Xx = Ox(5064),
-       Ix = Ox(3850),
- ... (10 more removed lines; see GitHub link above)
+   43789: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       d: () => Ne,
+       h: () => Ee
+     });
+     var Be = Pe(2535),
+       fe = Pe(1211);
+ 
+     function Ee(ee, Me) {
+       return null !== ee.gameSource && (0, Be.l)(Me, ee.gameSource)
+     }
+ 
+     function Ne(ee, Me) {
+       if (null === ee.gameSource || "" === ee.gameSource || null === Me) return !0;
+       const Pe = (0, fe.m)(Me) ? (0, fe.s)(Me) : null;
+       return null !== Pe && Ee(ee, Pe)
+ ... (279 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L35-L37` → after: `L304-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L304-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/258.js#L304-L306) · [Before (L35-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/258.js#L35-L37)

```diff
-         game: Hx,
-         disabled: Ox,
-         showPlaceholder: rx
+         kind: Me,
+         index: Pe,
+         word: Be
```

#### 3. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L39-L49` → after: `L308-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L308-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/258.js#L308-L326) · [Before (L39-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/258.js#L39-L49)

```diff
-       return null !== Hx ? (0, jx.jsx)(Xx.f, {
-         source: Ax(Hx),
-         gameWidth: "100%",
-         useLongRatio: !0,
-         disabled: Ox,
-         entrySource: "customGamePlace"
-       }) : rx ? (0, jx.jsx)(Xx.d, {
-         gameWidth: "100%",
-         useLongRatio: !0
-       }) : null
-     }
+       return `${Me}:${Pe}:${Be}`
+     }
+ 
+     function ue(ee, Me) {
+       if (null === ee) throw new Ee.c("fetch", `no URL for image ${Re(Me)}`, {
+         cause: null
+       });
+       return ee
+     }
+ 
+     function Ze(ee, Me, Pe) {
+       var Be, fe, Ee;
+       const Ne = new Uint8Array(16),
+         Qe = new DataView(Ne.buffer);
+       return Qe.setUint8(0, ee.kind), Qe.setUint8(1, ee.index), Qe.setUint8(2, Me), Qe.setUint32(4, ee.word, !0), Qe.setUint32(8, null !== (Be = null === Pe || void 0 === Pe ? void 0 : Pe.id) && void 0 !== Be ? Be : 0, !0), Qe.setUint16(12, Math.min(null !== (fe = null === Pe ||  … [truncated]
+     }
+ ... (3 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L53-L96` → after: `L330-L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L330-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/258.js#L330-L541) · [Before (L53-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/258.js#L53-L96)

```diff
-       let {
-         category: Ox,
-         title: rx,
-         tintColour: Kx,
-         layout: hx,
-         gameCount: cx,
-         games: Jx,
-         landscape: tx = !1
-       } = xx;
-       const {
-         followsLeader: Sx
-       } = (0, Ix.g)(), ox = null !== (Hx = null === Jx || void 0 === Jx ? void 0 : Jx.slice(0, cx)) && void 0 !== Hx ? Hx : [], Xx = {
-         "--custom-game-place-tint": Kx
-       }, Ax = hx.bigTiles ? "calc(var(--custom-game-place-tile-width) * 2 + var(--custom-game-place-inner-gap))" : "var(--custom-game-place-tile-width)", Tx = hx.bigTiles ? 1 : Nx;
-       return (0, jx.jsxs)("div", {
-         className: "CustomGamePlacePanel AnimFadeIn",
- ... (28 more removed lines; see GitHub link above)
+       const Pe = new DataView(ee.buffer, ee.byteOffset, ee.byteLength);
+       if (ee.byteLength < 20 || Pe.getUint32(0, !0) !== Se || Pe.getUint32(16, !0) !== re) return [];
+       let Be, fe = 20 + Pe.getUint32(12, !0);
+       try {
+         Be = JSON.parse((new TextDecoder).decode(ee.subarray(20, fe)))
+       } catch {
+         return []
+       }
+       for (; fe + 8 <= ee.byteLength && Pe.getUint32(fe + 4, !0) !== Ie;) fe += 8 + Pe.getUint32(fe, !0);
+       const Ee = null !== (Me = Be.images) && void 0 !== Me ? Me : [];
+       if (0 === Ee.length || fe + 8 > ee.byteLength) return Ee.map((() => null));
+       const Ne = ee.subarray(fe + 8, Math.min(ee.byteLength, fe + 8 + Pe.getUint32(fe, !0)));
+       return Ee.map((ee => {
+         var Me, Pe, fe;
+         const Ee = void 0 === ee.bufferView || null === (Me = Be.bufferViews) || void 0 === Me ? void 0 : Me[ee.bufferView];
+         if (!Ee || 0 !== (null !== (Pe = Ee.buffer) && void 0 !== Pe ? Pe : 0) || void 0 === Ee.byteLength) return null;
+ ... (196 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L99-L159` → after: `L544-L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L544-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/258.js#L544-L629) · [Before (L99-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/258.js#L99-L159)

```diff
-     const ax = {
-       parkourPlace: xx => (0, jx.jsxs)("div", {
-         className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape AnimFadeIn",
-         children: [(0, jx.jsxs)("div", {
-           className: "CustomGamePlaceUpper",
-           children: [(0, jx.jsxs)("div", {
-             className: "CustomGamePlaceMain",
-             children: [(0, jx.jsxs)("div", {
-               className: "CustomGamePlaceRow",
-               children: [xx(0), xx(2)]
-             }), xx(1)]
-           }), xx(4)]
-         }), (0, jx.jsxs)("div", {
-           className: "CustomGamePlaceRow",
-           children: [xx(3), xx(5)]
-         })]
- ... (45 more removed lines; see GitHub link above)
+     async function ge() {
+       return await (0, Ee.i)(void 0, !0), (0, Be.o)((0, Qe.l)())
+     }
+   },
+   38421: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       b: () => Oe,
+       c: () => Ue,
+       f: () => ie,
+       h: () => Ke,
+       l: () => Re,
+       o: () => de,
+       p: () => me,
+       q: () => ke
+     });
+     const Be = 30,
+ ... (70 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L163-L176` → after: `L633-L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L633-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/258.js#L633-L634) · [Before (L163-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/258.js#L163-L176)

```diff
-       const {
-         t: Hx
-       } = (0, tx.D)(), Ox = (0, hx.C)(), rx = (0, Wx.i)(), ix = (0, ox.b)({
-         refresh: !0
-       }), Xx = Ox.customGamePlace;
-       if (!(0, cx.m)(Xx)) return (0, jx.jsx)(Dx.NavigatePreserveSearch, {
-         to: "/"
-       });
-       const Ix = Jx.e[Xx],
-         Nx = cx.c[Xx],
-         Ax = null !== (xx = null === ix || void 0 === ix ? void 0 : ix[Xx]) && void 0 !== xx ? xx : null,
-         fx = zx[Xx],
-         ax = Nx.map(((xx, Ox) => {
-           var rx;
+       const Me = (0, Ne.J)(),
+         Pe = function(ee, Me) {
```

#### 7. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L178-L184` → after: `L636-L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L636-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/258.js#L636-L638) · [Before (L178-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/258.js#L178-L184)

```diff
-             id: xx.id,
-             category: xx.category,
-             title: Hx(xx.displayTranslationKey),
-             tintColour: xx.tintColour,
-             layout: fx[Ox],
-             gameCount: xx.maxGames,
-             games: null !== (rx = null === Ax || void 0 === Ax ? void 0 : Ax[xx.id]) && void 0 !== rx ? rx : null
+             sampleCount: ee.antiAliasing ? 4 : 1,
+             n: (0, Ne.y)(ee.pixelScale, Me),
+             pixelated: (0, Ne.v)(ee.pixelSmoothing)
```

#### 8. `bundles/bloxd.io/chunks/js/258.js` (Changed code · before: `L186-L214` → after: `L640-L900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828dR640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a60cf9a03b0642a70d829f2c3e84e2f6a9e3a728e2737bfeb8f2e04299b4828d) · [After (L640-L900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/258.js#L640-L900) · [Before (L186-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/258.js#L186-L214)

```diff
-         }));
-       return (0, jx.jsxs)("div", {
-         className: Kx()("CustomGamePlaceContainer", "AnimFadeIn", {
-           HolidayPlace: "holidayPlace" === Xx
-         }),
-         children: [(0, jx.jsx)("div", {
-           className: "BackgroundImage",
-           style: {
-             backgroundImage: `url(/textures/games/${Xx}/${Ix.largePicture}.png)`
-           }
-         }), (0, jx.jsx)("h1", {
-           className: "VisuallyHidden",
-           children: Hx(Ix.title)
-         }), (0, jx.jsx)("div", {
-           className: "CustomGamePlaceHeaderContainer",
-           children: (0, jx.jsx)(Sx.e, {
- ... (13 more removed lines; see GitHub link above)
+         }(fe.d.get("clientEscMenuOptions"), Me);
+       return Pe.sampleCount > 1 && (0, Fe.b)() && (Pe.sampleCount = 1), Pe.n = null !== (ee = (0, Fe.o)()) && void 0 !== ee ? ee : Pe.n, Be.h.includes((0, Ue.getSoftwareRenderer)()) && (Pe.sampleCount = 1, Pe.n = Math.max(Pe.n, (0, Ne.y)(Ke.n.pixelScale, Me))), Pe
+     }
+     let ie = null,
+       de = null;
+     const me = new Set;
+     let Oe = null;
+ 
+     function Re() {
+       for (const ee of me) ee()
+     }
+ 
+     function ue() {
+       if (null === ie) {
+         const ee = document.createElement("div");
+         ee.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", ee.setAttribute("aria-hidden", "true"), document.body.append(ee), de = ee, ie = new Ne.e(ee, Re)
+ ... (245 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/259.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/259.js` (44 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b)

#### 1. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/259.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/259.js#L2)

```diff
- export const ids = [259, 615];
+ export const ids = [259];
```

#### 2. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/259.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/259.js#L4-L6)

```diff
-   54636: (xx, Hx, Ox) => {
-     Ox.r(Hx), Ox.d(Hx, {
-       CharacterCustomisationUI: () => jH
+   42422: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       d: () => Be,
+       h: () => fe
```

#### 3. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L8-L50` → after: `L9-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L9-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/259.js#L9-L14) · [Before (L8-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/259.js#L8-L50)

```diff
-     var rx = Ox(64),
-       Kx = Ox(3253),
-       hx = Ox(5041),
-       cx = Ox(5023),
-       Jx = Ox(1289),
-       tx = Ox(1294),
-       Sx = Ox(1271),
-       Dx = Ox.n(Sx),
-       ox = Ox(1419),
-       ix = Ox(716),
-       Xx = Ox(701),
-       Ix = Ox(1360),
-       jx = Ox(3316),
-       Nx = Ox(1898),
-       Ax = Ox(3807),
-       fx = Ox(39052),
- ... (27 more removed lines; see GitHub link above)
+     const Be = "The world isn't loaded, so no blocks can be seen.",
+       fe = "The world isn't loaded, so nothing in it can be seen."
+   },
+   41683: (ee, Me, Pe) => {
+     function Be(ee) {
+       return !(!ee.lobbyLeaderboardInfo && !ee.lobbyManage)
```

#### 4. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L52-L115` → after: `L16-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L16-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/259.js#L16-L30) · [Before (L52-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/259.js#L52-L115)

```diff
-     class Mx extends ux.b {
-       constructor() {
-         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new bx;
-         super("saved outfits", (async Hx => {
-           const Ox = xx.isFor(Hx.whamm),
-             rx = new Map(xx.slots),
-             Kx = await dx.b.getSavedOutfits(Hx);
-           return Ox ? xx.overlay(Kx, rx) : Kx
-         })), this.unsaved = xx, this.started = !1, this.sending = !1
-       }
-       ensureLoaded() {
-         if (this.started) {
-           if (!this.getState().failed) return
-         } else this.started = !0, this.watchAccount();
-         this.refresh()
-       }
- ... (48 more removed lines; see GitHub link above)
+     Pe.d(Me, {
+       e: () => Be
+     })
+   },
+   39265: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       b: () => fe,
+       e: () => Be
+     });
+     const Be = 3,
+       fe = {
+         recording: !1,
+         clipping: !1,
+         hasClipBuffer: !1,
+         seconds: 0
```

#### 5. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L117-L135` → after: `L32-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L32-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/259.js#L32-L38) · [Before (L117-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/259.js#L117-L135)

```diff
-     }
-     const Qx = new Mx;
-     var mx = Ox(54638),
-       sx = Ox(1892),
-       nx = Ox(3312),
-       lx = Ox(4374),
-       ex = Ox(4568),
-       px = Ox(3273),
-       Ex = Ox(1641);
-     Ox(36041), Ox(4577);
-     Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI, Math.PI;
-     Ox(5292);
-     var Rx = Ox(3260),
-       Ux = Ox(4594),
-       qx = Ox(4598),
-       Lx = Ox(1672),
- ... (3 more removed lines; see GitHub link above)
+   },
+   39273: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       b: () => Ee,
+       c: () => fe
+     });
+     let Be = () => null;
```

#### 6. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L138-L235` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/259.js#L41) · [Before (L138-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/259.js#L138-L235)

```diff
-       let {
-         wornOutfit: Hx,
-         onApply: Ox,
-         onOverwrite: Kx,
-         onDelete: hx
-       } = xx;
-       const {
-         t: cx
-       } = (0, Ix.D)(), {
-         accountId: tx,
-         data: Sx
-       } = (0, ux.h)(Qx, !1), {
-         userContext: ox
-       } = (0, Jx.b)();
- 
-       function ix(xx) {
- ... (82 more removed lines; see GitHub link above)
+       Be = ee
```

#### 7. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L240-L245` → after: `L44-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L44-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/259.js#L44-L45) · [Before (L240-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/259.js#L240-L245)

```diff
-     function kx() {
-       (0, Wx.p)({
-         mode: "self",
-         source: "characterCustomisation",
-         openItem: "superRank"
-       })
+     function Ee(ee, Me) {
+       return Be(ee, Me)
```

#### 8. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L249-L330` → after: `L64-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L64-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/259.js#L64-L66) · [Before (L249-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/259.js#L249-L330)

```diff
-       let {
-         sH: Hx,
-         nH: Ox,
-         missingRanks: rx,
-         playerRanks: Kx,
-         canBuy: hx,
-         closePopup: cx
-       } = xx;
-       const {
-         t: Jx
-       } = (0, Ix.D)(), tx = (0, Yx.o)(Date.now()), Sx = Xx.o.find((xx => Kx.includes(xx.rank))), Dx = Jx((void 0 === Sx ? tx : (0, Yx.l)(Sx.id)).nameKey), {
-         title: ox,
-         subtitle: jx,
-         textOpts: Nx,
-         soldRankUnlocks: Ax
-       } = function(xx, Hx, Ox, rx) {
- ... (66 more removed lines; see GitHub link above)
+       var Me, Pe;
+       const Be = (0, Ee.e)();
+       return Be ? null === (Me = (0, fe.b)(Be.api, ee[0], ee[1], ee[2])) || void 0 === Me || null === (Pe = Me.persisted) || void 0 === Pe ? void 0 : Pe.shared : void 0
```

#### 9. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L334` → after: `L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/259.js#L70) · [Before (L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/259.js#L334)

```diff
-       return sx.r.find((Hx => (0, sx.h)(Hx) === xx))
+       return `${ee[0]},${ee[1]},${ee[2]}`
```

#### 10. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L337-L341` → after: `L76-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L76-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/259.js#L76-L77) · [Before (L337-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/259.js#L337-L341)

```diff
-     function rH(xx, Hx, Ox) {
-       var rx;
-       if (!xH(xx, Hx, Ox)) return null;
-       const Kx = (0, jx.f)(xx, Hx).cosmeticPack;
-       return sx.v.includes(Kx) ? Kx : null !== (rx = (0, nx.f)(xx, Hx).find((xx => sx.v.includes(xx)))) && void 0 !== rx ? rx : null
+     function me() {
+       return de
```

#### 11. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L344-L372` → after: `L80-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L80-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/259.js#L80-L91) · [Before (L344-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/259.js#L344-L372)

```diff
-     function KH(xx, Hx, Ox) {
-       const rx = function(xx, Hx) {
-           for (const [rx, Kx] of Object.entries(Nx.d)) {
-             var Ox;
-             if (!(0, fx.d)(Kx.cosmetics, xx) || !HH(Kx.cosmetics, Hx)) continue;
-             const hx = null !== (Ox = OH(rx)) && void 0 !== Ox ? Ox : Kx.cosmeticPack;
-             if (Object.entries(Kx.cosmetics).every((xx => {
-                 let [Ox, rx] = xx;
-                 return !xH(Ox, rx, Hx) || (0, nx.b)(hx, Ox, rx)
-               })) && sx.v.includes(hx)) return hx
-           }
-           return null
-         }(Hx, Ox),
-         Kx = null === rx ? [] : [{
-           kind: "characters",
-           pack: rx
- ... (13 more removed lines; see GitHub link above)
+     function Oe(ee) {
+       const Me = null !== ie && ie.key === Ke(ee.pos) ? ie.type : null;
+       if (null === Me) return ee;
+       let Pe = null;
+       if ("Iron" === Me) {
+         const {
+           cachedPasskey: Me,
+           ...Be
+         } = Re(ee.pos);
+         Pe = {
+           iQ: null !== Me && void 0 !== Me ? Me : [0, 0, 0, 0],
+           ...Be
```

#### 12. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L375` → after: `L94-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L94-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/259.js#L94-L98) · [Before (L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/259.js#L375)

```diff
-       return Kx
+       return {
+         ...ee,
+         type: Me,
+         ironChest: Pe
+       }
```

#### 13. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L397-L405` → after: `L102-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L102-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/259.js#L102-L162) · [Before (L397-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/259.js#L397-L405)

```diff
-       let {
-         gets: Hx
-       } = xx;
-       const {
-         t: Ox
-       } = (0, Ix.D)();
-       return (0, Bx.jsx)("div", {
-         className: "CharCustomisationGetTriedOn",
-         children: Hx.map((xx => {
+       const Me = Ue(ee),
+         Pe = null === Me || void 0 === Me ? void 0 : Me.ownerDbId,
+         Be = function(ee) {
+           var Me;
+           let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ue(ee);
+           const Be = Ke(ee),
+             fe = ke.get(Be);
+           return fe ? fe.lastOpened < (null !== (Me = null === Pe || void 0 === Pe ? void 0 : Pe.passkeyLastUpdated) && void 0 !== Me ? Me : 0) ? (ke.delete(Be), null) : [...fe.iQ] : null
+         }(ee, Me);
+       return void 0 === Pe ? {
+         cachedPasskey: Be
+       } : {
+         ownerDbId: Pe,
+         cachedPasskey: Be
+       }
+     }(0, ge.j)(Ne.b, (ee => {
+ ... (45 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L407-L408` → after: `L164-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L164-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/259.js#L164-L167) · [Before (L407-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/259.js#L407-L408)

```diff
-             kind: Hx,
-             pack: rx
+             pos: Pe,
+             text: Be,
+             LN: fe,
+             textSize: Ne
```

#### 15. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L410-L425` → after: `L169-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L169-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/259.js#L169-L215) · [Before (L410-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/259.js#L410-L425)

```diff
-           return (0, Bx.jsxs)(zx.l, {
-             className: "CharCustomisationGetPiece",
-             onClick: () => {
-               (0, lx.h)(rx, "triedOnGet")
-             },
-             children: [(0, Bx.jsx)(Ex.e, {
-               name: "store"
-             }), "characters" === Hx ? Ox("homePage:getPack", {
-               name: (0, hH.j)(rx)
-             }) : Ox(cH[Hx])]
-           }, Hx + rx)
-         }))
-       })
-     }
-     var tH = Ox(3800),
-       SH = Ox(3804);
+           null === (Me = (0, Ee.e)()) || void 0 === Me || Me.send(Qe.c.UpdateBoard, (0, Qe.Q)({
+             VN: Pe,
+             yN: Be,
+             LN: fe,
+             CN: Ne
+           }))
+         },
+         writeBook(ee) {
+           var Me;
+           let {
+             pages: Pe,
+             title: Be,
+             published: fe
+           } = ee;
+           null === (Me = (0, Ee.e)()) || void 0 === Me || Me.send(Qe.c.UpdateBook, (0, Qe.S)({
+             wN: Pe,
+ ... (31 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L427-L428` → after: `L217-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L217-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/259.js#L217-L220) · [Before (L427-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/259.js#L427-L428)

```diff
-     function DH(xx, Hx, Ox) {
-       return null !== xx && !(0, tH.g)(SH.b, Hx, Ox, xx.collected, xx.ownedPacks)
+     function Ne() {
+       var ee;
+       const Me = null === (ee = (0, Ee.e)()) || void 0 === ee ? void 0 : ee.api.localId;
+       return void 0 === Me || Me === Be.Tc ? null : String(Me)
```

#### 17. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L432-L438` → after: `L224-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L224-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/259.js#L224-L234) · [Before (L432-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/259.js#L432-L438)

```diff
-       let {
-         locked: Hx,
-         children: Ox
-       } = xx;
-       return Hx ? (0, Bx.jsx)(iH, {
-         children: Ox
-       }) : Ox
+       const Me = (0, Ee.e)();
+       if (null !== Me) return ee(Me);
+       let Pe = null;
+       const Be = (0, fe.o)((() => {
+         const Me = (0, Ee.e)();
+         null !== Me && null === Pe && (Be(), Pe = ee(Me))
+       }));
+       return () => {
+         var ee;
+         Be(), null === (ee = Pe) || void 0 === ee || ee()
+       }
```

#### 18. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L441-L456` → after: `L237-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L237-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/259.js#L237-L251) · [Before (L441-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/259.js#L441-L456)

```diff
-     function iH(xx) {
-       var Hx;
-       let {
-         children: Ox
-       } = xx;
-       const {
-         t: rx
-       } = (0, Ix.D)(), {
-         userContext: Kx
-       } = (0, Jx.b)(), hx = null !== (Hx = Kx.dailyDrop) && void 0 !== Hx && Hx.hidden ? rx("dailyDrop:lockedFromHidden") : rx("dailyDrop:lockedFrom");
-       return (0, Bx.jsx)(Lx.e, {
-         tooltipInner: (0, Bx.jsx)(Bx.Fragment, {
-           children: hx
-         }),
-         children: Ox
-       })
+     function Fe(ee, Me, Pe) {
+       return {
+         current: () => {
+           const Pe = (0, Ee.e)();
+           return null === Pe ? Me : ee(Pe)()
+         },
+         watch: Me => Qe((Be => {
+           const fe = ee(Be);
+           let Ee = fe();
+           return Me(Ee), Pe((() => {
+             const ee = fe();
+             ee !== Ee && (Ee = ee, Me(ee))
+           }))
+         }))
+       }
```

#### 19. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L459-L490` → after: `L262-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L262-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/259.js#L262-L264) · [Before (L459-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/259.js#L459-L490)

```diff
-     function XH(xx) {
-       let {
-         pack: Hx,
-         ownedPacks: Ox,
-         showStoreLink: rx = !1,
-         children: Kx
-       } = xx;
-       const {
-         t: hx
-       } = (0, Ix.D)(), cx = sx.d[Hx].purchasable && !Ox.includes(Hx) && sx.v.includes(Hx), Jx = lx.i[Hx];
-       return (0, Bx.jsxs)("div", {
-         className: Dx()("CosmeticPackGroup", {
-           CosmeticPackGroupLocked: cx
-         }),
-         children: [Jx && (0, Bx.jsx)(Jx, {}), (0, Bx.jsxs)("div", {
-           className: "CosmeticPackGroupLabel",
- ... (16 more removed lines; see GitHub link above)
+     function Ne() {
+       var ee, Me;
+       return null !== (ee = null === (Me = (0, Be.e)()) || void 0 === Me ? void 0 : Me.itemBridgeSources) && void 0 !== ee ? ee : Ee.c
```

#### 20. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L494-L514` → after: `L268-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L268-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/259.js#L268-L273) · [Before (L494-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/259.js#L494-L514)

```diff
-       let {
-         equippedEmoteIds: Hx,
-         ownedPacks: Ox,
-         canBuy: rx,
-         onUpdateLoadout: Kx,
-         onEmoteSelected: hx,
-         onEquipPreviewSkin: cx
-       } = xx;
-       const {
-         t: Jx
-       } = (0, Ix.D)(), tx = new Set(Hx), Sx = new Map, ix = Object.keys(jx.d.emote).sort(((xx, Hx) => {
-         var Ox, rx, Kx, hx;
-         return (null !== (Ox = null === (rx = (0, jx.f)("emote", xx)) || void 0 === rx ? void 0 : rx.clientIdx) && void 0 !== Ox ? Ox : 0) - (null !== (Kx = null === (hx = (0, jx.f)("emote", Hx)) || void 0 === hx ? void 0 : hx.clientIdx) && void 0 !== Kx ? Kx : 0)
-       })).filter((xx => {
-         const Hx = (0, jx.i)("emote", xx),
-           Kx = (0, nx.E)("emote", xx, Ox);
- ... (5 more removed lines; see GitHub link above)
+       return {
+         current: () => Ne().states[ee].current(),
+         watch: Me => (0, fe.j)((Pe => {
+           const Be = Pe.itemBridgeSources.states[ee];
+           return Me(Be.current()), Be.watch(Me)
+         }))
```

#### 21. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L631-L636` → after: `L277-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L277-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/259.js#L277-L279) · [Before (L631-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/259.js#L631-L636)

```diff
-       function fH() {
-         null !== NH.current && (clearTimeout(NH.current), NH.current = null);
-         const xx = AH.current;
-         null !== xx && (AH.current = null, (0, vx.d)(ux, [
-           ["emote", xx]
-         ]))
+     function Fe(ee) {
+       return {
+         watch: Me => (0, fe.j)((Pe => Pe.itemBridgeSources.events[ee].watch(Me)))
```

#### 22. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L638-L655` → after: `L281-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L281-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/259.js#L281-L312) · [Before (L638-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/259.js#L638-L655)

```diff
- 
-       function TH(xx, Hx, Ox) {
-         var rx, Kx, hx;
-         tH.current = {
-           ...tH.current,
-           [xx]: Hx
-         }, Gx(), Ox && ((0, vx.d)(ux, [
-           [xx, Hx]
-         ]), rH(null));
-         const cx = (0, jx.f)(xx, Hx);
-         if (null !== cx && void 0 !== cx && cx.colourGroup && null !== (rx = sx.d[cx.cosmeticPack].colourGroups) && void 0 !== rx && null !== (Kx = rx[cx.colourGroup]) && void 0 !== Kx && Kx.showSwatchSelector) {
-           const Ox = (0, jx.e)(Hx);
-           Ox && Vx((Hx => ({
-             ...Hx,
-             [`${cx.cosmeticPack}_${xx}_${cx.colourGroup}`]: parseInt(Ox[1])
-           })))
- ... (2 more removed lines; see GitHub link above)
+     }
+     const ge = {
+       states: {
+         inventory: Qe("inventory"),
+         hotbar: Qe("hotbar"),
+         crafting: Qe("crafting"),
+         heldItemAim: Qe("heldItemAim")
+       },
+       events: {
+         hotbarSlotRequested: Fe("hotbarSlotRequested"),
+         hotbarScrolled: Fe("hotbarScrolled"),
+         numberKeyPressed: Fe("numberKeyPressed"),
+         inventoryDropRequested: Fe("inventoryDropRequested"),
+         chestToggled: Fe("chestToggled"),
+         chestRefreshed: Fe("chestRefreshed"),
+         inventorySynced: Fe("inventorySynced"),
+ ... (16 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L658-L664` → after: `L323-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L323-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/259.js#L323-L326) · [Before (L658-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/259.js#L658-L664)

```diff
-       function aH(xx) {
-         lx((Hx => {
-           const Ox = {
-             ...Hx
-           };
-           return delete Ox[xx], Ox
-         }))
+     function Ee(ee) {
+       return {
+         current: () => ee,
+         watch: () => () => {}
```

#### 24. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L667-L740` → after: `L330-L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L330-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/259.js#L330-L460) · [Before (L667-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/259.js#L667-L740)

```diff
-       function PH(xx, Hx) {
-         let {
-           undoable: Ox
-         } = Hx;
-         Object.keys(Mx).length > 0 && lx({});
-         const rx = function(xx, Hx, Ox, rx) {
-           return Object.entries(xx).filter((xx => {
-             let [Kx, hx] = xx;
-             return Hx[Kx] !== hx && !xH(Kx, hx, Ox) && !rx(Kx, hx)
-           }))
-         }(xx, tH.current, zH, ((xx, Hx) => DH(WH, xx, Hx)));
-         Ox ? rx.length > 0 && rH({
-           kind: "worn",
-           outfit: (0, fx.m)(tH.current)
-         }) : rH(null);
-         for (const [Kx, hx] of rx) TH(Kx, hx, !1);
- ... (58 more removed lines; see GitHub link above)
+     function Ne() {}
+     const Qe = Object.freeze([0, 0, 0]),
+       Fe = {
+         states: {
+           health: Ee({
+             health: null,
+             maxHealth: null,
+             shield: null,
+             maxShield: null
+           }),
+           inventory: Ee({
+             player: [],
+             chestOrCreative: [],
+             chest: null,
+             creative: !1,
+             selectedSlot: 0,
+ ... (115 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L742-L751` → after: `L462-L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L462-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/259.js#L462-L559) · [Before (L742-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/259.js#L742-L751)

```diff
-           return new Set([...Ox].filter((xx => rx.has(xx))))
-         }(Tx, zH),
-         sH = new Map;
-       for (const [rx, Kx] of MH) {
-         const xx = [],
-           Hx = new Map;
-         for (const rx of Kx) {
-           var nH, lH;
-           const Ox = null !== (nH = null === (lH = (0, jx.f)(Tx, rx)) || void 0 === lH ? void 0 : lH.colourGroup) && void 0 !== nH ? nH : null;
-           Hx.has(Ox) || (Hx.set(Ox, []), xx.push(Ox)), Hx.get(Ox).push(rx)
+         },
+         commands: {
+           selectHotbarSlot: Ne,
+           removeInventoryItem: () => !1,
+           swapInventorySlots: () => !1,
+           moveInventoryItem: () => !1,
+           quickMoveInventoryItem: () => null,
+           closeChest: Ne,
+           setInventoryOpen: Ne,
+           changeIronChestPasskey: Ne,
+           dragReplayCamera: Ne,
+           applyTemporaryThirdPerson: Ne,
+           holdEmoteWheel: Ne,
+           recordFlyingMiddleText: Ne,
+           focusCrafting: Ne,
+           craftRecipe: () => ({
+ ... (82 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L1085-L1087` → after: `L563-L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L563-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/259.js#L563-L569) · [Before (L1085-L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/259.js#L1085-L1087)

```diff
-   54638: (xx, Hx, Ox) => {
-     Ox.r(Hx), Ox.d(Hx, {
-       CharacterPreview: () => Xx
+   43587: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       d: () => ve,
+       g: () => be,
+       j: () => ne,
+       k: () => De,
+       l: () => re
```

#### 27. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L1089-L1095` → after: `L571-L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L571-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/259.js#L571-L583) · [Before (L1089-L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/259.js#L1089-L1095)

```diff
-     var rx = Ox(64),
-       Kx = Ox(4104),
-       hx = Ox(1419),
-       cx = Ox(3807),
-       Jx = Ox(36041),
-       tx = Ox(5200),
-       Sx = Ox(1484);
+     var Be = Pe(41829),
+       fe = Pe(1394),
+       Ee = Pe(2293),
+       Ne = Pe(2300),
+       Qe = Pe(4737),
+       Fe = Pe(39273),
+       ge = Pe(1551),
+       Ue = Pe(38712),
+       Ke = Pe(5964),
+       ke = Pe(3501),
+       ie = Pe(43593),
+       de = Pe(43599),
+       me = Pe(43625);
```

#### 28. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L1097-L1123` → after: `L585-L591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L585-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/259.js#L585-L591) · [Before (L1097-L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/259.js#L1097-L1123)

```diff
-     const ox = [],
-       ix = .6 * Math.PI,
-       Xx = (0, rx.memo)((0, rx.forwardRef)((function(xx, Hx) {
-         let {
-           onReady: Ox,
-           onDrawn: Xx,
-           onSetupFailed: Ix,
-           owner: jx = "other",
-           framing: Nx = "player",
-           forcedCosmetics: Ax,
-           Ic: fx,
-           emotePlaySeq: Tx,
-           turntableFromYaw: ax = null,
-           nametag: Px
-         } = xx;
-         const zx = (0, rx.useRef)(null),
- ... (11 more removed lines; see GitHub link above)
+ 
+     function Re(ee) {
+       const Me = new Map,
+         Pe = Pe => {
+           if ("string" !== typeof Pe) return;
+           let Be = Me.get(Pe);
+           return void 0 === Be && (Be = ee(Pe), void 0 !== Be && Me.set(Pe, Be)), Be
```

#### 29. `bundles/bloxd.io/chunks/js/259.js` (Changed code · before: `L1125-L1160` → after: `L593-L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1bR593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bb9fe9c3ffabf42a3f3fa8d6160855b69f98f5e3cb5a9c94a57cd3273544ee1b) · [After (L593-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/259.js#L593-L632) · [Before (L1125-L1160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/259.js#L1125-L1160)

```diff
-         const ux = (0, rx.useRef)(null),
-           dx = (0, rx.useRef)({}),
-           Gx = (0, rx.useRef)({}),
-           [bx, Mx] = (0, rx.useState)(!1),
-           Qx = (0, rx.useRef)(Ox);
-         Qx.current = Ox;
-         const mx = (0, rx.useRef)(Xx);
-         mx.current = Xx;
-         const sx = (0, rx.useRef)(Ix);
-         sx.current = Ix;
-         const nx = (0, rx.useRef)(null),
-           lx = (0, rx.useRef)(!1),
-           ex = (0, rx.useRef)(Px);
-         ex.current = Px;
-         const px = (0, rx.useRef)(!0),
-           Ex = (0, rx.useRef)(!1),
- ... (20 more removed lines; see GitHub link above)
+       return new Proxy({}, {
+         get: (ee, Me) => Pe(Me),
+         has: (ee, Me) => void 0 !== Pe(Me)
+       })
+     }
+ 
+     function ue(ee) {
+       const Me = (0, Qe.e)(ee);
+       return void 0 !== Me && (0, Qe.h)(Me) === ee
+     }
+ 
+     function Ze(ee) {
+       var Me;
+       const Pe = null === (Me = (0, Ue.e)()) || void 0 === Me ? void 0 : Me.tables;
+       if (void 0 === Pe || !ue(ee)) return;
+       const Be = {
+ ... (24 more added lines; see GitHub link above)
```
