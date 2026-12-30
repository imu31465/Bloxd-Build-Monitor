# Changed — Bundle Modifications Report (Part 006 / 092)

- **Updated at**: `2026-12-31T00:15 JST`
- **Part**: `6 / 92` (**303** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 005](part-005.md) · [Part 007 →](part-007.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/107.js` (vzkonn.8dead62b → f61kqq.249dffbe · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/107.js` (59 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0)

#### 18. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L422-L438` → after: `L173-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L173-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/107.js#L173-L177) · [Before (L422-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/107.js#L422-L438)

```diff
-         name: ph,
-         desc: Jh,
-         fontStyle: null !== (ih = Yh.customAttributes) && void 0 !== ih && ih.author ? "italic" : "normal"
-       }
-     }
- 
-     function Ch(hh, bh, Bh, xh) {
-       const Vh = oh(hh, Bh),
-         kh = oh(hh, xh);
-       if (!Vh) return !1;
-       const Oh = bh[Vh.name].armourReduction,
-         vh = bh[kh.name].armourReduction;
-       if (vh === Oh) {
-         var Zh, Rh, nh, Wh;
-         const hh = null !== (Zh = null === (Rh = Vh.attributes.customAttributes) || void 0 === Rh ? void 0 : Rh.enchantmentTier) && void 0 !== Zh ? Zh : "Tier 0",
-           bh = null !== (nh = null === (Wh = kh.attributes.customAttributes) || void 0 === Wh ? void 0 : Wh.enchantmentTier) && void 0 !== nh ? nh : "Tier 0";
- ... (1 more removed lines; see GitHub link above)
+         code: mm,
+         holder: xm,
+         key: Qm,
+         ...arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
+         native: new RegExp(`^function (get )?${Qm}\\(\\) \\{\\s*\\[native code\\]\\s*\\}$`)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L443-L453` → after: `L181-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L181-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/107.js#L181-L182) · [Before (L443-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/107.js#L443-L453)

```diff
-     function ih(hh) {
-       let bh;
-       if ("number" === typeof hh) {
-         const Bh = document.querySelector(`[data-inven-idx="${hh}"]`);
-         if (!Bh) return null;
-         bh = Bh.getBoundingClientRect()
-       } else bh = hh.getBoundingClientRect();
-       return {
-         x: bh.left + bh.width / 2,
-         y: bh.top + bh.height / 2
-       }
+     function ux() {
+       return Vx
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L455-L471` → after: `L184-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L184-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/107.js#L184-L185) · [Before (L455-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/107.js#L455-L471)

```diff
-   },
-   39615: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       c: () => Th,
-       g: () => Hh,
-       j: () => th
-     });
-     var xh = Bh(1546),
-       Vh = Bh(52),
-       kh = Bh(39618),
-       Oh = Bh(1738),
-       vh = Bh(7498),
-       Zh = Bh(3311),
-       Rh = Bh(87),
-       nh = Bh(2706),
-       oh = Bh(1937),
- ... (1 more removed lines; see GitHub link above)
+     const Px = Vx?.Instance.prototype,
+       tx = Vx?.Memory.prototype;
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L473-L509` → after: `L187-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L187-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/107.js#L187-L188) · [Before (L473-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/107.js#L473-L509)

```diff
-     function Th(hh) {
-       let {
-         show: bh,
-         onClose: Bh
-       } = hh;
-       const {
-         requestedGameNameWithVariation: Vh,
-         lobbyName: kh,
-         shownLobbyName: Oh
-       } = (0, nh.m)("connectedGame"), Th = (0, Zh.b)(Vh, kh, !1);
-       return Rh.featureFlags.canUseInviteLinks && (0, Wh.jsx)(vh.c, {
-         className: "InviteLinkBoxBackgroundScreen",
-         show: bh,
-         close: Bh,
-         padShowsHud: !0,
-         togglePointerLock: !1,
- ... (21 more removed lines; see GitHub link above)
+     function Jx() {
+       return tx
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L512-L517` → after: `L197-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L197-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/107.js#L197-L201) · [Before (L512-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/107.js#L512-L517)

```diff
-     function Hh() {
-       var hh;
-       const bh = null !== (hh = th(Rh.featureFlags.canUseInviteLinks)) && void 0 !== hh ? hh : "Loading Link...";
-       return Rh.featureFlags.canUseInviteLinks && (0, Wh.jsx)(kh.e, {
-         text: bh
-       })
+     function kx(mm, xm) {
+       for (let Qm = mm; void 0 !== Qm && null !== Qm; Qm = Fx(Qm)) {
+         const mm = gx(Qm, xm);
+         if (mm) return mm
+       }
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L521-L532` → after: `L259-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L259-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/107.js#L259-L264) · [Before (L521-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/107.js#L521-L532)

```diff
-       const [bh, Bh] = (0, Vh.useState)(null);
-       return (0, Vh.useEffect)((() => {
-         if (!hh) return;
-         let bh = !0;
-         return (0, Oh.u)().then((hh => {
-           bh && Bh(hh)
-         })).catch((hh => {
-           console.error("Failed to get invite link:", hh)
-         })), () => {
-           bh = !1
-         }
-       }), [hh]), bh
+       let xm;
+       try {
+         const Qm = ex(globalThis, mm);
+         xm = "function" === typeof Qm ? Qm.prototype : void 0
+       } catch {}
+       return () => xm
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L554-L626` → after: `L267-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L267-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/107.js#L267-L268) · [Before (L554-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/107.js#L554-L626)

```diff
-     function Xh(hh) {
-       let {
-         tabs: bh,
-         value: Bh,
-         onChange: xh,
-         ariaLabel: Xh,
-         reselectable: Kh,
-         rowRef: mh,
-         swipeable: wh = !1,
-         dropdown: lh = !1
-       } = hh;
-       const Ch = (0, kh.useRef)(null),
-         ih = null !== mh && void 0 !== mh ? mh : Ch,
-         {
-           tabs: Yh,
-           body: Qh,
- ... (57 more removed lines; see GitHub link above)
+     function Tx(mm, xm, Qm) {
+       return Qm.map((Qm => Dx(mm, xm, Qm)))
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L628-L660` → after: `L270-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L270-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/107.js#L270-L278) · [Before (L628-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/107.js#L628-L660)

```diff
-   },
-   39554: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       d: () => Hh,
-       h: () => th
-     });
-     var xh = Bh(1326),
-       Vh = Bh.n(xh),
-       kh = Bh(52),
-       Oh = Bh(39551),
-       vh = Bh(39557),
-       Zh = Bh(39569),
-       Rh = Bh(39573),
-       nh = Bh(1384),
-       oh = Bh(1114),
-       Wh = Bh(5869),
- ... (17 more removed lines; see GitHub link above)
+     const rx = Dx("rx", Sx("HTMLCanvasElement"), "getContext"),
+       dx = ["createShader", "shaderSource", "compileShader", "createProgram", "linkProgram", "useProgram", "drawArrays", "drawElements", "depthFunc", "depthMask", "enable", "disable", "blendFuncSeparate", "colorMask"],
+       sx = {
+         webgpu: [...Tx("gd", Sx("GPUDevice"), ["createShaderModule", "createRenderPipeline", "createCommandEncoder"]), ...Tx("gq", Sx("GPUQueue"), ["submit", "writeBuffer"]), ...Tx("ge", Sx("GPUCommandEncoder"), ["beginRenderPass", "finish"]), ...Tx("gp", Sx("GPURenderPassEncoder … [truncated]
+         webgl: [...Tx("g2", Sx("WebGL2RenderingContext"), [...dx, "drawArraysInstanced", "drawElementsInstanced"]), rx],
+         webgl1: [...Tx("g1", Sx("WebGLRenderingContext"), dx), rx]
+       };
+     let Gx = [];
+     const fx = new WeakMap;
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L662-L727` → after: `L280-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L280-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/107.js#L280-L286) · [Before (L662-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/107.js#L662-L727)

```diff
-     function th(hh) {
-       let {
-         tabs: bh,
-         value: Bh,
-         onChange: xh,
-         ariaLabel: Hh,
-         reselectable: th = !1,
-         swipeable: fh = !1,
-         tabsRef: Xh,
-         tallTabs: Kh = !1,
-         children: mh
-       } = hh;
-       const wh = (0, oh.k)(nh.i),
-         {
-           pageTabs: lh
-         } = (0, kh.useContext)(Oh.f);
- ... (50 more removed lines; see GitHub link above)
+     function hx(mm, xm) {
+       const Qm = Nm();
+       try {
+         hm(yx, fx, [mm, xm])
+       } finally {
+         wm(Qm)
+       }
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L749-L777` → after: `L290-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L290-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/107.js#L290-L296) · [Before (L749-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/107.js#L749-L777)

```diff
-       let {
-         className: bh,
-         labelClassName: Bh,
-         quiet: xh,
-         titled: Vh,
-         analyticsClick: kh
-       } = hh;
-       const {
-         t: Oh
-       } = (0, oh.D)(), Zh = Oh("settingsMenu:exitGame");
-       return (0, Hh.jsx)(Th.R, {
-         quiet: xh,
-         className: bh,
-         analyticsClick: kh,
-         title: Vh ? Zh : void 0,
-         touchPressOn: "pointerup",
- ... (13 more removed lines; see GitHub link above)
+       try {
+         const xm = yQ(mm),
+           Qm = hm(Kx, fx, [xm]);
+         return mQ(Qm, mm) ? Nx(mm, !0) : `${Nx(mm,!1)}${mx(Qm??xm)}`
+       } catch {
+         return `${Nx(mm,!1)}${mx(void 0)}`
+       }
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L779` → after: `L298-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L298-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/107.js#L298-L299) · [Before (L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/107.js#L779)

```diff
-     const fh = (0, xh.memo)((function(hh) {
+ 
+     function Nx(mm, xm) {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L781` → after: `L301-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L301-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/107.js#L301-L302) · [Before (L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/107.js#L781)

```diff
-         place: bh
+         code: Qm,
+         key: am
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L783-L823` → after: `L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/107.js#L304) · [Before (L783-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/107.js#L783-L823)

```diff
-       const {
-         gameState: Bh
-       } = (0, Oh.m)(["gameState"]), xh = (0, nh.I)((0, Rh.d)((0, Zh.n)()));
-       return "inGame" !== Bh || "page" !== (null === xh || void 0 === xh ? void 0 : xh.kind) ? null : (0, Hh.jsx)(th, {
-         quiet: !0,
-         className: kh()("MenuPageLeave", {
-           MenuPageLeaveInBar: "bar" === bh,
-           MenuPageLeaveOnTabs: "tabs" === bh
-         }),
-         labelClassName: "MenuPageLeaveLabel",
-         titled: "bar" === bh,
-         analyticsClick: {
-           id: "menu.leave_lobby",
-           value: (0, nh.q)(xh)
-         }
-       })
- ... (25 more removed lines; see GitHub link above)
+       return `wh:${Qm}${xm?"-dbg":""}:${am}`
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L828` → after: `L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/107.js#L308) · [Before (L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/107.js#L828)

```diff
-       return mh(hh + oh)
+       return Object.values(sx).flatMap((xm => xm.map((xm => Nx(xm, mm)))))
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L830-L831` → after: `L310-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L310-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/107.js#L310-L312) · [Before (L830-L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/107.js#L830-L831)

```diff
-     let Th = 0,
-       Hh = 0;
+     const Ix = new Set(wx(!0)),
+       Ex = new Set([...wx(!1), ...Ix]),
+       Bx = Nx(rx, !1);
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L834-L838` → after: `L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/107.js#L315) · [Before (L834-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/107.js#L834-L838)

```diff
-       (0, xh.useEffect)((() => {
-         if (hh) return Kh(Th + 1, Hh), () => {
-           Kh(Th - 1, Hh)
-         }
-       }), [hh])
+       Gx = sx[mm]
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L842-L850` → after: `L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/107.js#L319) · [Before (L842-L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/107.js#L842-L850)

```diff
-       (0, xh.useEffect)((() => {
-         if (hh) return kh.d.set({
-           isChatFoldedByPostMatch: !0
-         }), () => {
-           kh.d.set({
-             isChatFoldedByPostMatch: !1
-           })
-         }
-       }), [hh])
+       return hm(cx, Ex, [mm])
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L854-L868` → after: `L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/107.js#L323) · [Before (L854-L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/107.js#L854-L868)

```diff
-       (0, xh.useEffect)((() => {
-         if (hh) return Kh(Th, Hh + 1), () => {
-           Kh(Th, Hh - 1)
-         }
-       }), [hh])
-     }
- 
-     function Kh(hh, bh) {
-       Th = hh, Hh = bh, kh.d.set({
-         isUiHiddenByPostMatch: hh > 0
-       });
-       const Bh = hh + bh > 0;
-       Bh !== Oh && (Oh = Bh, vh.forEach((hh => {
-         hh(Bh)
-       })))
+       return new Set(ox.filter((xm => xm.tier === mm)).map((mm => `wh:${mm.code}`)))
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L872-L882` → after: `L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/107.js#L331) · [Before (L872-L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/107.js#L872-L882)

```diff
-       const [bh, Bh] = (0, xh.useState)(null);
-       return (0, xh.useEffect)((() => {
-         const bh = hh - performance.now();
-         if (bh <= 0) return void Bh(hh);
-         const xh = window.setTimeout((() => {
-           Bh(hh)
-         }), bh);
-         return () => {
-           window.clearTimeout(xh)
-         }
-       }), [hh]), bh === hh || performance.now() >= hh
+       return hm(cx, qx, [mm])
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L896-L941` → after: `L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/107.js#L335) · [Before (L896-L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/107.js#L896-L941)

```diff
-       const bh = Math.floor(hh / 3600),
-         Bh = Math.floor(hh % 3600 / 60),
-         xh = Math.floor(hh % 60),
-         Vh = `${Bh.toString().padStart(2,"0")}:${xh.toString().padStart(2,"0")}`;
-       return bh > 0 ? `${bh}:${Vh}` : Vh
-     }
-     const Rh = (0, xh.memo)((function(hh) {
-       let {
-         className: bh
-       } = hh;
-       const {
-         recording: Bh,
-         seconds: xh
-       } = (0, Oh.m)("replayRecorder");
-       return Bh ? (0, vh.jsxs)("div", {
-         className: kh()("RecordingIndicator", bh),
- ... (30 more removed lines; see GitHub link above)
+       return hm(cx, jx, [mm])
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L945-L958` → after: `L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/107.js#L339) · [Before (L945-L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/107.js#L945-L958)

```diff
-       Oh(kh, hh, Vh.d.cantOpen.text)
-     }
-   },
-   39988: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       c: () => kh
-     });
-     var xh = Bh(2706),
-       Vh = Bh(7089);
- 
-     function kh() {
-       const hh = (0, Vh.i)(),
-         bh = (0, xh.j)("replay", (hh => null !== hh));
-       return hh || bh
+       return Ox(mm) || hm(cx, ix, [mm])
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L976-L1004` → after: `L343-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L343-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/107.js#L343-L348) · [Before (L976-L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/107.js#L976-L1004)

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
+       const xm = Nm();
+       try {
+         return Ox(mm) || Wx && Cx(mm)
+       } finally {
+         wm(xm)
+       }
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L1017` → after: `L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/107.js#L351) · [Before (L1017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/107.js#L1017)

```diff
-     function Zh(hh) {
+     function Hx(mm, xm) {
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L1019-L1022` → after: `L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/107.js#L353) · [Before (L1019-L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/107.js#L1019-L1022)

```diff
-         tier: bh,
-         state: Bh,
-         progress: xh,
-         size: Zh = "large"
+         isGetter: Qm
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L1024-L1075` → after: `L355-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L355-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/107.js#L355-L356) · [Before (L1024-L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/107.js#L1024-L1075)

```diff
-       const Rh = Vh()("SeasonPassTierNode", {
-         SeasonPassTierNodeSmall: "small" === Zh,
-         SeasonPassTierNodeLarge: "large" === Zh,
-         SeasonPassTierNodeReached: "reached" === Bh,
-         SeasonPassTierNodeEarning: "earning" === Bh
-       });
-       if ("earning" !== Bh || "large" === Zh) return (0, kh.jsx)("span", {
-         className: Rh,
-         children: (0, kh.jsx)("span", {
-           className: "SeasonPassTierNodeNumber",
-           children: bh
-         })
-       });
-       const nh = Math.max(0, Math.min(1, xh));
-       return (0, kh.jsxs)("span", {
-         className: Rh,
- ... (36 more removed lines; see GitHub link above)
+       const am = gx(mm, Qm ? "get" : "value");
+       return void 0 === am ? void 0 : am.value
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L1096` → after: `L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/107.js#L359) · [Before (L1096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/107.js#L1096)

```diff
-     function fh(hh) {
+     function mQ(mm, xm) {
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L1098-L1102` → after: `L361-L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L361-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/107.js#L361-L362) · [Before (L1098-L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/107.js#L1098-L1102)

```diff
-         folderName: bh,
-         onTexturePackUpdated: Vh,
-         disabled: fh = !1,
-         maxFileSizeMb: Xh,
-         packOwner: Kh
+         isConstructor: Qm,
+         native: am
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L1104-L1247` → after: `L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/107.js#L364) · [Before (L1104-L1247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/107.js#L1104-L1247)

```diff
-       const {
-         t: mh
-       } = (0, Zh.D)(), [wh, lh] = (0, xh.useState)(!1), [Ch, ih] = (0, xh.useState)(null), [Yh, Qh] = (0, xh.useState)([]), Lh = (0, xh.useRef)(null);
-       async function ph(hh) {
-         lh(!0), Qh([]), Lh.current = null;
-         try {
-           const {
-             texturePackJson: bh,
-             warnings: xh
-           } = await (0, Rh.r)(hh);
-           if ("customGame" === Kh && (0, nh.i)(bh)) return void ih(mh(nh.c));
-           if (void 0 !== Xh) {
-             const hh = JSON.stringify(bh).length / 1048576;
-             if (hh > Xh) return void ih(mh("customTexturePack:packTooBig", {
-               size: hh.toFixed(1),
-               max: Xh
- ... (128 more removed lines; see GitHub link above)
+       return "function" === typeof mm && (!(!Qm && hm(vx, mm, ["prototype"])) && null !== hm(Yx, am, [hm(nx, mm, [])]))
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L1250-L1282` → after: `L367-L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L367-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/107.js#L367-L370) · [Before (L1250-L1282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/107.js#L1250-L1282)

```diff
-     function nh(hh) {
-       let {
-         disabled: bh,
-         openFolderPicker: Bh,
-         onFiles: Oh
-       } = hh;
-       const {
-         t: nh
-       } = (0, kh.D)(), oh = (0, xh.useRef)(null);
-       return (0, Zh.jsxs)("div", {
-         className: "PackPickButtons",
-         "data-pad-mouse-only": !0,
-         children: [(0, Zh.jsx)("input", {
-           ref: oh,
-           type: "file",
-           accept: ".zip,application/zip",
- ... (17 more removed lines; see GitHub link above)
+     function xQ(mm, xm) {
+       return mQ(mm, Dx("", (() => {}), xm, arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? {
+         isConstructor: !0
+       } : {}))
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L1284-L1301` → after: `L372-L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L372-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/107.js#L372-L380) · [Before (L1284-L1301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/107.js#L1284-L1301)

```diff
-   },
-   8594: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       c: () => th,
-       g: () => fh
-     });
-     var xh = Bh(6658),
-       Vh = Bh(3065),
-       kh = Bh(52),
-       Oh = Bh(1326),
-       vh = Bh.n(Oh),
-       Zh = Bh(1546),
-       Rh = Bh(1937),
-       nh = Bh(6654),
-       oh = Bh(1804),
-       Wh = Bh(8599),
- ... (2 more removed lines; see GitHub link above)
+     let QQ = null,
+       aQ = null;
+     const XQ = {
+       __proto__: null
+     };
+     let OQ = 0,
+       nQ = null;
+     const gQ = 24,
+       YQ = 2e4;
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L1304-L1330` → after: `L383-L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L383-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/107.js#L383-L386) · [Before (L1304-L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/107.js#L1304-L1330)

```diff
-       var hh;
-       const [, bh] = (0, kh.useReducer)((hh => hh + 1), 0);
- 
-       function Bh(hh) {
-         nh.c.setFromJson(hh, "player");
-         const Bh = nh.c.saveTexturePack(),
-           xh = nh.c.toJson();
-         Bh.then((hh => {
-           hh && (0, Th.d)(xh)
-         })), bh()
-       }
-       async function Oh(hh) {
-         if (nh.c.getId() !== hh.metaData.id) {
-           if (nh.c.getId() === Vh.n.CUSTOM && nh.c.getFromFolderName()) {
-             const hh = oh.NotificationProvider.showPromptPopup({
-               title: "settingsMenu:loseChangesTitle",
- ... (11 more removed lines; see GitHub link above)
+       try {
+         return globalThis.WebAssembly === Vx
+       } catch {
+         return !1
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L1356-L1385` → after: `L391-L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L391-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/107.js#L391-L407) · [Before (L1356-L1385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/107.js#L1356-L1385)

```diff
-       let {
-         id: bh,
-         isSelected: Bh,
-         setSelected: Oh,
-         disabled: nh = !1
-       } = hh;
-       const [oh, Wh] = (0, kh.useState)(!0), [Th, th] = (0, kh.useState)(""), [fh, Xh] = (0, kh.useState)(""), [Kh, mh] = (0, kh.useState)(""), wh = (0, kh.useRef)({});
-       return (0, kh.useEffect)((() => {
-         (0, xh.o)(bh).then((hh => {
-           var bh;
-           hh && (wh.current = hh, Wh(!1), th(wh.current.metaData.name), Xh(wh.current.metaData.author), mh(null !== (bh = wh.current.metaData.previewImage) && void 0 !== bh ? bh : ""))
-         })).catch((hh => {
-           console.warn(`Failed to fetch texture pack ${bh}`, hh)
-         }))
-       }), [bh]), (0, Hh.jsxs)(Zh.c, {
-         level: 3,
- ... (14 more removed lines; see GitHub link above)
+       try {
+         return function(mm) {
+           const {
+             holder: xm,
+             key: Qm,
+             onNamespace: am,
+             inSecureContext: Xm
+           } = mm, Om = xm(), nm = kx(Om, Qm);
+           if (!nm) return !(Xm && !0 === globalThis.isSecureContext);
+           const gm = Hx(nm, mm);
+           if (!mQ(gm, mm)) return !1;
+           if (am) {
+             const xm = globalThis.WebAssembly;
+             if (xm !== Om && null !== xm && ("object" === typeof xm || "function" === typeof xm)) {
+               const am = ex(xm, Qm);
+               return am === gm || void 0 === am || mQ(am, mm)
+ ... (1 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L1387-L1413` → after: `L409-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L409-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/107.js#L409-L413) · [Before (L1387-L1413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/107.js#L1387-L1413)

```diff
-         }), oh && (0, Hh.jsx)("div", {
-           className: "TexturePackName",
-           children: (0, Hh.jsx)(Rh.c, {})
-         }), !oh && Th && (0, Hh.jsx)("div", {
-           className: "TexturePackName",
-           children: Th
-         }), !oh && fh && (0, Hh.jsx)("div", {
-           className: "TexturePackAuthor",
-           children: fh
-         })]
-       })
-     }
-   },
-   8606: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       b: () => vh,
- ... (11 more removed lines; see GitHub link above)
+           return !0
+         }(mm)
+       } catch {
+         return !1
+       }
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L1417` → after: `L417-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L417-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/107.js#L417-L423) · [Before (L1417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/107.js#L1417)

```diff
-       return null === hh.file ? null : hh.line > 0 ? `${hh.file}:${hh.line}` : hh.file
+       const xm = `wh:${mm.code}`;
+       if ("punished" === mm.tier) return xm;
+       try {
+         return `${xm}${mx(yQ(mm))}`
+       } catch {
+         return `${xm}${mx(void 0)}`
+       }
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L1421-L1424` → after: `L427-L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L427-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/107.js#L427-L429) · [Before (L1421-L1424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/107.js#L1421-L1424)

```diff
-       const bh = new Map(hh.map((hh => [Zh(hh).join("."), hh])));
-       if (0 === bh.size) return [];
-       const Bh = nh([...bh.values()]);
-       return 0 === Bh[0].length ? [] : Bh
+       const xm = kx(mm.holder(), mm.key),
+         Qm = void 0 === xm ? void 0 : Hx(xm, mm);
+       return mm.onNamespace && !vQ() && mQ(Qm, mm) ? ex(globalThis.WebAssembly, mm.key) : Qm
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L1428` → after: `L433-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L433-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/107.js#L433-L440) · [Before (L1428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/107.js#L1428)

```diff
-       return Vh.map((bh => bh(hh)))
+       if (Cx(mm)) return 5;
+       const xm = function(mm) {
+         const xm = hm(pm, Rm, [mm]);
+         return null === xm ? mm : xm[1]
+       }(mm);
+       return zx(xm) ? 4 : Lx(mm) ? 3 : lx(xm) ? function(mm) {
+         return hm(cx, Ix, [mm])
+       }(xm) ? -1 : xm === Bx ? 0 : 1 : 2
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L1432-L1441` → after: `L443-L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L443-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/107.js#L443-L470) · [Before (L1432-L1441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/107.js#L1432-L1441)

```diff
-     function nh(hh) {
-       const bh = Vh.map((bh => new Set(hh.map(bh)))),
-         Bh = bh.reduce(((hh, bh) => hh * bh.size), 1),
-         xh = bh.every(((hh, bh) => 1 === hh.size || hh.size === Rh[bh]));
-       if (Bh === hh.length && xh) return [Vh.filter(((hh, Bh) => 1 === bh[Bh].size)).map((bh => bh(hh[0])))];
-       let kh = null;
-       for (let Oh = 0; Oh < Vh.length; Oh++) {
-         if (1 === bh[Oh].size) continue;
-         const Bh = oh(hh, Vh[Oh]).flatMap(nh);
-         (null === kh || Bh.length < kh.length) && (kh = Bh)
+     function FQ() {
+       const mm = function() {
+         const mm = Um();
+         return km === Pm || km === tm ? (hm = fm, Gm = dm) : hm = nm, mm
+       }();
+       try {
+         if (null === QQ || !Cx(QQ)) {
+           const mm = function() {
+             if (void 0 === Vx) return null;
+             let mm = vQ() ? null : "wh:wa";
+             const xm = xm => {
+               null !== xm && (null === mm || eQ(xm) > eQ(mm)) && (mm = xm)
+             };
+             for (let Qm = 0; Qm < ox.length; Qm++) {
+               const mm = ox[Qm];
+               void 0 === mm || cQ(mm) || xm(KQ(mm))
+ ... (12 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L1447-L2571` → after: `L475-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L475-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/107.js#L475-L479) · [Before (L1447-L2571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/107.js#L1447-L2571)

```diff
-       const Bh = new Map;
-       for (const Vh of hh) {
-         var xh;
-         const hh = bh(Vh);
-         Bh.set(hh, [...null !== (xh = Bh.get(hh)) && void 0 !== xh ? xh : [], Vh])
-       }
-       return [...Bh.values()]
-     }
-   },
-   39618: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       e: () => Zh
-     });
-     var xh = Bh(5993),
-       Vh = Bh(1467),
-       kh = Bh(6017),
- ... (1109 more removed lines; see GitHub link above)
+       if ("load" === xm) return void(aQ ??= Qx(mm, xm));
+       const Qm = Qx(mm, xm);
+       for (let am = 0; am < OQ; am++)
+         if (XQ[am] === Qm) return;
+       OQ < gQ && (XQ[OQ++] = Qm)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L2575-L2825` → after: `L483-L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L483-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/107.js#L483-L490) · [Before (L2575-L2825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/107.js#L2575-L2825)

```diff
-       const [hh, bh] = (0, xh.useState)(nh);
-       return (0, xh.useEffect)((() => {
-         const hh = () => {
-           bh(nh())
-         };
-         return hh(), Wh(hh)
-       }), []), hh
-     }
-   },
-   39634: (hh, bh, Bh) => {
-     function xh(hh, bh) {
-       return bh || "hotbar" !== hh
-     }
- 
-     function Vh(hh, bh) {
-       const Bh = hh.hudInfoPosition;
- ... (235 more removed lines; see GitHub link above)
+       let mm = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+       if (null !== aQ) return aQ;
+       if (mm && FQ(), null !== QQ) return QQ;
+       if (void 0 === Vx) return "wn:unsupported";
+       const xm = (0, am.p)();
+       return null === xm ? function(mm) {
+         if (0 === OQ) return null;
+         if (mm || null === nQ) {
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L2827-L3075` → after: `L492-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L492-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/107.js#L492-L495) · [Before (L2827-L3075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/107.js#L2827-L3075)

```diff
-           for (; Bh < Th;) {
-             let Vh;
-             try {
-               Vh = await hh()
-             } catch (xh) {
-               if (0 === Bh) throw xh;
-               return {
-                 outcome: "failed",
-                 error: xh,
-                 blanks: Bh
-               }
-             }
-             if (!await bh(Vh)) return {
-               outcome: "saved",
-               blob: Vh,
-               blanks: Bh
- ... (233 more removed lines; see GitHub link above)
+           try {
+             mm = (bx() / YQ | 0) % OQ
+           } catch {}
+           nQ = XQ[mm] ?? XQ[0]
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L3078-L3552` → after: `L498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/107.js#L498) · [Before (L3078-L3552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/107.js#L3078-L3552)

```diff
-       }
-   },
-   13616: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       d: () => Zh
-     });
-     var xh = Bh(19),
-       Vh = Bh(3046),
-       kh = Bh(1804),
-       Oh = Bh(1851),
-       vh = Bh(7191);
-     const Zh = async () => {
-       if ((0, Oh.i)()) {
-         if (!0 !== await kh.NotificationProvider.showPromptPopup({
-             title: "controller:menusLeaveGameTitle",
-             confirmText: "controller:menusLeaveGameLeave",
- ... (459 more removed lines; see GitHub link above)
+       }(mm) : `wn:${xm}`
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/107.js` (Changed code · before: `L3554-L3569` → after: `L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0R500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c5005d54b70f63ef08d607efc671228eb7f609d3bdbb1434fa2b3a2378178ac0) · [After (L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/107.js#L500) · [Before (L3554-L3569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/107.js#L3554-L3569)

```diff
-     Bh.d(bh, {
-       c: () => kh,
-       f: () => Vh,
-       h: () => Oh,
-       i: () => xh
-     })
-   },
-   39803: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       c: () => xh,
-       f: () => Vh
-     });
-     const xh = "bedwarsQuickBuy",
-       Vh = ["damage", "protection", "generator"]
-   },
-   39702: () => {}
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/108.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/108.js` (45 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/108.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/108.js#L2)

```diff
- export const ids = [108];
+ export const ids = [108, 288, 289];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L4-L28` → after: `L4-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L4-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/108.js#L4-L124) · [Before (L4-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/108.js#L4-L28)

```diff
-   11075: (hh, bh, Bh) => {
-     Bh.r(bh), Bh.d(bh, {
-       AdinPlaySdkAdaptor: () => Ih
-     });
-     var xh = Bh(1746),
-       Vh = Bh(109),
-       kh = Bh(1436),
-       Oh = Bh(892),
-       vh = Bh(6229),
-       Zh = Bh(6237);
- 
-     function Rh(hh) {
-       let bh = 0;
-       hh("addEventListener", 2, ((hh, Bh) => {
-         if (!Bh) return void console.warn("TCF CMP couldn't report a consent event, so our consent defaults stand");
-         !1 === hh.gdprApplies && (0, vh.noteNoGdprChoiceComing)();
- ... (9 more removed lines; see GitHub link above)
+   39735: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => Ym,
+       h: () => nm,
+       l: () => gm,
+       o: () => Om
+     });
+     var am = Qm(135),
+       Xm = Qm(39737);
+ 
+     function Om(mm) {
+       return Object.entries(mm).sort(((mm, xm) => xm[1] - mm[1]))
+     }
+ 
+     function nm(mm, xm) {
+       var Qm, am;
+ ... (105 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L30-L31` → after: `L126-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L126-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/108.js#L126-L127) · [Before (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/108.js#L30-L31)

```diff
-           Vh === bh && (0, vh.updateAnalyticsConsent)(Bh && !0 === (null === (xh = hh.nonIabVendorConsents) || void 0 === xh ? void 0 : xh[5]))
-         })) : console.warn("TCF CMP reported a choice but its __tcfapi is gone, so our consent defaults stand")
+           return void 0 !== mm.animation || void 0 !== (0, nm.b)(null !== (xm = mm.texture) && void 0 !== xm ? xm : mm.modelGlb)
+         }))) && void 0 !== am && am
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L39-L42` → after: `L132-L3161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L132-L3161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/108.js#L132-L3161) · [Before (L39-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/108.js#L39-L42)

```diff
-       const bh = Array.isArray(hh) ? hh.flat(2)[0] : void 0;
-       if ("string" !== typeof bh) return "";
-       const Bh = bh.trim().toLowerCase().replace(/^[a-z]+:\/\//, "").split(/[/?#:]/)[0].replace(/^www\./, "");
-       return nh.u.test(Bh) ? Bh : ""
+       var xm, Qm;
+       const am = null === mm || void 0 === mm || null === (xm = mm.attributes) || void 0 === xm || null === (Qm = xm.customAttributes) || void 0 === Qm ? void 0 : Qm.enchantmentTier,
+         Xm = "string" === typeof am ? /^Tier ([1-5])$/.exec(am) : null;
+       return null === Xm ? 0 : Number(Xm[1])
+     }
+   },
+   39743: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => bm,
+       e: () => km,
+       g: () => Am,
+       h: () => ym,
+       i: () => em,
+       j: () => Zm,
+       l: () => Vm,
+       o: () => um,
+ ... (3014 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L46` → after: `L3172-L3176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR3172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L3172-L3176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/108.js#L3172-L3176) · [Before (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/108.js#L46)

```diff
-       return "number" === typeof hh && Number.isSafeInteger(hh) && hh >= 0 ? hh : 0
+       am = mm
+     }
+ 
+     function Om() {
+       return am
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L50-L53` → after: `L3242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR3242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L3242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/108.js#L3242) · [Before (L50-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/108.js#L50-L53)

```diff
-       var bh, Bh, xh;
-       const Vh = "string" === typeof hh ? hh : "",
-         kh = "" === Vh ? null : null !== (bh = null === (Bh = document.getElementById(Vh)) || void 0 === Bh ? void 0 : Bh.closest(`[${oh.g}]`)) && void 0 !== bh ? bh : null,
-         Oh = null !== (xh = null === kh || void 0 === kh ? void 0 : kh.getAttribute(oh.g)) && void 0 !== xh ? xh : "";
+       var xm;
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L55-L56` → after: `L3244-L3245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR3244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L3244-L3245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/108.js#L3244-L3245) · [Before (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/108.js#L55-L56)

```diff
-         placement: nh.v.test(Oh) ? Oh : "",
-         adUnit: ((null === kh || void 0 === kh ? void 0 : kh.id) || Vh).replace(/[^A-Za-z0-9_.-]/g, "_").slice(0, nh.yb)
+         ...Xm.c.store,
+         yaw: Xm.c.store.yaw + (null !== (xm = am.d[mm].previewYaw) && void 0 !== xm ? xm : 0)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L60-L61` → after: `L3255-L3258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR3255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L3255-L3258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/108.js#L3255-L3258) · [Before (L60-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/108.js#L60-L61)

```diff
-       constructor() {
-         this.counts = new Map
+       constructor(mm) {
+         this.opened = null, this.view = null, this.size = null, this.closed = !1, nm(mm, (mm => {
+           this.closed ? mm.close() : (this.opened = mm, null !== this.size && mm.resize(this.size.width, this.size.height), null !== this.view && mm.show(this.view))
+         }))
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L63-L69` → after: `L3260-L3262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR3260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L3260-L3262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/108.js#L3260-L3262) · [Before (L63-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/108.js#L63-L69)

```diff
-       add(hh) {
-         const bh = JSON.stringify(hh),
-           Bh = this.counts.get(bh);
-         void 0 === Bh ? (this.counts.set(bh, {
-           count: hh,
-           ads: 1
-         }), this.counts.size >= 20 && this.send()) : Bh.ads = Math.min(Bh.ads + 1, nh.wb)
+       show(mm) {
+         var xm;
+         this.view = mm, null === (xm = this.opened) || void 0 === xm || xm.show(mm)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L71-L81` → after: `L3264-L3273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR3264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L3264-L3273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/108.js#L3264-L3273) · [Before (L71-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/108.js#L71-L81)

```diff
-       send() {
-         for (const {
-             count: hh,
-             ads: bh
-           }
-           of this.counts.values())(0, Wh.reportClientAnalyticsEvent)({
-           type: "adAdvertiser",
-           ...hh,
-           count: bh
-         });
-         this.counts.clear()
+       resize(mm, xm) {
+         var Qm;
+         this.size = {
+           width: mm,
+           height: xm
+         }, null === (Qm = this.opened) || void 0 === Qm || Qm.resize(mm, xm)
+       }
+       close() {
+         var mm;
+         this.closed = !0, null === (mm = this.opened) || void 0 === mm || mm.close(), this.opened = null
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L85-L86` → after: `L3277-L3285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR3277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L3277-L3285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/108.js#L3277-L3285) · [Before (L85-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/108.js#L85-L86)

```diff
-       constructor() {
-         this.domains = new WeakMap
+       constructor(mm) {
+         this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(mm).then((mm => mm.ready)), nm(mm, (mm => {
+           if (this.closed) mm.close();
+           else {
+             this.opened = mm, null !== this.size && mm.resize(...this.size);
+             for (const [xm, Qm] of this.cosmetics) mm.setCosmetic(xm, Qm);
+             null !== this.armour && mm.setArmour(this.armour), this.still && mm.setStill(!0), this.sceneShown && mm.showScene(!0), this.parked && mm.setParked(!0)
+           }
+         }))
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L88-L89` → after: `L3287-L3294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR3287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L3287-L3294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/108.js#L3287-L3294) · [Before (L88-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/108.js#L88-L89)

```diff
-       requested(hh) {
-         const bh = null === hh || void 0 === hh ? void 0 : hh.slot;
+       get dev() {
+         return this.opened.dev
+       }
+       isReady() {
+         var mm, xm;
+         return null !== (mm = null === (xm = this.opened) || void 0 === xm ? void 0 : xm.isReady()) && void 0 !== mm && mm
+       }
+       setCosmetic(mm, xm) {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L91` → after: `L3296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR3296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L3296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/108.js#L3296) · [Before (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/108.js#L91)

```diff
-         "object" === typeof bh && null !== bh && this.domains.set(bh, Th(null === (Bh = bh.getTargeting) || void 0 === Bh ? void 0 : Bh.call(bh, "hb_adomain")))
+         this.cosmetics.set(mm, xm), null === (Qm = this.opened) || void 0 === Qm || Qm.setCosmetic(mm, xm)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L93` → after: `L3298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR3298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L3298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/108.js#L3298) · [Before (L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/108.js#L93)

```diff
-       rendered(hh) {
+       setNametag(mm) {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L95-L97` → after: `L3300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR3300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L3300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/108.js#L3300) · [Before (L95-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/108.js#L95-L97)

```diff
-         if ("object" !== typeof hh || null === hh) return "";
-         const Bh = this.domains.get(hh);
-         return this.domains.delete(hh), null !== Bh && void 0 !== Bh ? Bh : Th(null === (bh = hh.getTargeting) || void 0 === bh ? void 0 : bh.call(hh, "hb_adomain"))
+         null === (xm = this.opened) || void 0 === xm || xm.setNametag(mm)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L99-L107` → after: `L3302-L3362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR3302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L3302-L3362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/108.js#L3302-L3362) · [Before (L99-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/108.js#L99-L107)

```diff
-     }
- 
-     function Kh(hh, bh) {
-       return Bh => {
-         try {
-           bh(Bh)
-         } catch (xh) {
-           console.error(`AD: couldn't count ${hh}`, xh)
-         }
+       playEmote(mm) {
+         var xm;
+         null === (xm = this.opened) || void 0 === xm || xm.playEmote(mm)
+       }
+       setArmour(mm) {
+         var xm;
+         this.armour = mm, null === (xm = this.opened) || void 0 === xm || xm.setArmour(mm)
+       }
+       showScene(mm) {
+         var xm;
+         this.sceneShown = mm, null === (xm = this.opened) || void 0 === xm || xm.showScene(mm)
+       }
+       setParked(mm) {
+         var xm;
+         this.parked = mm, null === (xm = this.opened) || void 0 === xm || xm.setParked(mm)
+       }
+ ... (45 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L110-L203` → after: `L3365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR3365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L3365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/108.js#L3365) · [Before (L110-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/108.js#L110-L203)

```diff
- 
-     function mh() {
-       let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
-       const bh = new fh,
-         Bh = new Xh;
-       let xh = !1;
-       const Vh = Kh("a GPT request", (hh => {
-           Bh.requested(hh)
-         })),
-         kh = Kh("a GPT render", (hh => {
-           xh || function(hh, bh, Bh) {
-             var xh, Vh;
-             !1 === (null === Bh || void 0 === Bh ? void 0 : Bh.isEmpty) && hh.add({
-               ...th(null === (xh = Bh.slot) || void 0 === xh || null === (Vh = xh.getSlotElementId) || void 0 === Vh ? void 0 : Vh.call(xh)),
-               source: "gpt",
-               advertiserDomain: bh.rendered(Bh.slot),
- ... (78 more removed lines; see GitHub link above)
+     const cm = new class {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L205-L239` → after: `L3367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR3367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L3367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/108.js#L3367) · [Before (L205-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/108.js#L205-L239)

```diff
-         super(), this.name = "adinplay", this.bannerAutoRefresh = "disableable", this.noAdCountries = ph, this.stopKeepingCleared = () => {}, this.reportsUnseenVideoAd = !0
-       }
-       static async setup() {
-         return (0, Oh.canonicaliseZonesWhenIdle)(ph), (0, vh.setUpGtag)({
-             tcfCmp: !0
-           }), Yh(), await (0, kh.c)("https://api.adinplay.com/libs/aiptag/pub/RBN/bloxd.io/tag.min.js"),
-           function() {
-             if (window.__tcfapi) return void Rh(window.__tcfapi);
-             let hh = 0;
-             const bh = window.setInterval((() => {
-               hh++;
-               const Bh = window.__tcfapi;
-               Bh ? (window.clearInterval(bh), Rh(Bh)) : hh >= 150 && window.clearInterval(bh)
-             }), 200)
-           }(), mh(), "bloxd" === Qh.siteUsed && (0, Vh.h)() && "1" === Lh.currentUrl.getSearchParam("hash") && Bh.e(346).then((() => Bh(44371))).then((hh => {
-             let {
- ... (19 more removed lines; see GitHub link above)
+         this.host = null, this.makeDefault = null
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L241-L246` → after: `L3369-L3370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR3369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L3369-L3370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/108.js#L3369-L3370) · [Before (L241-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/108.js#L241-L246)

```diff
-       playVideoAd(hh, bh) {
-         this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer ? (console.log("AD: Requesting AdInPlay video ad" + (bh ? ` (alias: ${bh})` : "")), window.aiptag.cmd.player.push((function() {
-           window.aiptag.adplayer.startPreRoll({
-             alias: bh
-           })
-         })), window.adStartSoPause(hh)) : (hh(), console.error("AIP ad lib not loaded, no ad playing"))
+       setHost(mm) {
+         this.host = mm
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L248-L249` → after: `L3372-L3373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR3372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L3372-L3373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/108.js#L3372-L3373) · [Before (L248-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/108.js#L248-L249)

```diff
-       whenVideoAdShows(hh) {
-         return (0, wh.c)(hh)
+       setDefaultHost(mm) {
+         this.makeDefault = mm
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L251-L253` → after: `L3375-L3376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR3375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L3375-L3376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/108.js#L3375-L3376) · [Before (L251-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/108.js#L251-L253)

```diff
-       isVideoAdLayerShowing() {
-         const hh = document.getElementById(wh.h);
-         return null !== hh && hh.childElementCount > 0 && "none" !== getComputedStyle(hh).display
+       hostNow() {
+         return this.current()
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L255-L271` → after: `L3378-L3381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR3378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L3378-L3381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/108.js#L3378-L3381) · [Before (L255-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/108.js#L255-L271)

```diff
-       clearUnseenVideoAd() {
-         const hh = document.getElementById(wh.h);
-         if (null === hh) return;
-         const bh = () => {
-           null !== hh.firstChild && hh.replaceChildren(), "none" !== hh.style.display && (hh.style.display = "none")
-         };
-         bh(), this.stopKeepingCleared();
-         const Bh = new MutationObserver(bh);
-         Bh.observe(hh, {
-           childList: !0,
-           attributeFilter: ["style"]
-         });
-         const xh = setTimeout((() => {
-           this.stopKeepingCleared()
-         }), dh);
-         this.stopKeepingCleared = () => {
- ... (1 more removed lines; see GitHub link above)
+       current() {
+         if (null === this.host) {
+           if (null === this.makeDefault) throw new Error("no preview host");
+           this.host = this.makeDefault()
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L274-L275` → after: `L3385-L3386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR3385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L3385-L3386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/108.js#L3385-L3386) · [Before (L274-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/108.js#L274-L275)

```diff
-       willRequestBanner() {
-         return "undefined" !== typeof window.aiptag.adplayer
+       openMob(mm) {
+         return new gm(this.current().openMob(mm))
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L277-L288` → after: `L3388-L3389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR3388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L3388-L3389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/108.js#L3388-L3389) · [Before (L277-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/108.js#L277-L288)

```diff
-       renderBanner(hh) {
-         if (!this.willRequestBanner()) return void console.log("AD: User has adblock, not requesting new banners");
-         const {
-           divId: bh,
-           alias: Bh
-         } = hh;
-         window.aiptag.cmd.display.push((function() {
-           window.aipDisplayTag.display({
-             adUnitName: bh,
-             alias: Bh
-           })
-         })), console.log("AD: Requested aip banner", document.getElementById(hh.divId), Bh ? `(alias: ${Bh})` : "")
+       openPet(mm) {
+         return new gm(this.current().openPet(mm))
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L290-L293` → after: `L3391-L3392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR3391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L3391-L3392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/108.js#L3391-L3392) · [Before (L290-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/108.js#L290-L293)

```diff
-       clearBanner(hh) {
-         "undefined" !== typeof window.aiptag.adplayer ? (window.aiptag.cmd.display.push((function() {
-           window.aipDisplayTag.destroy(hh.divId)
-         })), console.log(`AD: Clearing aip banner ad ${hh.divId}`)) : console.log("AD: User has adblock, not requesting new banners")
+       openMobLineup(mm) {
+         return new gm(this.current().openMobLineup(mm))
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L295-L298` → after: `L3394-L3395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR3394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L3394-L3395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/108.js#L3394-L3395) · [Before (L295-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/108.js#L295-L298)

```diff
-       setBannerAutoRefreshEnabled(hh, bh) {
-         window.aiptag.cmd.display.push((function() {
-           window.aipDisplayTag.setAutoRefresh(hh.divId, bh)
-         }))
+       client() {
+         return this.current().client
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L300-L305` → after: `L3397-L3398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR3397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L3397-L3398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/108.js#L3397-L3398) · [Before (L300-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/108.js#L300-L305)

```diff
-       newPageSession() {
-         console.log("AD: Requesting new page session"), window.aiptag.cmd.display.push((function() {
-           window.__VM.push((function(hh, bh) {
-             bh.Instances.pageManager.newPageSession(!1)
-           }))
-         }))
+       openCharacter(mm, xm) {
+         return new Ym(this.current().openCharacter(mm, xm))
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L309` → after: `L3402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR3402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L3402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/108.js#L3402) · [Before (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/108.js#L309)

```diff
-   8152: (hh, bh, Bh) => {
+   39832: (mm, xm, Qm) => {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L311` → after: `L3404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR3404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L3404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/108.js#L3404) · [Before (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/108.js#L311)

```diff
-       c: () => mh,
+       b: () => am.e,
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L313-L316` → after: `L3406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR3406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L3406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/108.js#L3406) · [Before (L313-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/108.js#L313-L316)

```diff
-       h: () => Vh,
-       i: () => Wh,
-       k: () => kh,
-       n: () => fh
+       f: () => am.i
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L318-L330` → after: `L3408-L3430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR3408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L3408-L3430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/108.js#L3408-L3430) · [Before (L318-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/108.js#L318-L330)

```diff
-     var xh = Bh(8155);
-     const Vh = "preroll",
-       kh = "data-preroll-waiting",
-       Oh = 1e4,
-       vh = /click the play icon/i,
-       Zh = 200;
-     let Rh = 0,
-       nh = null;
- 
-     function oh() {
-       return {
-         waiting: Rh > 0,
-         newest: nh
+     var am = Qm(39837);
+     class Xm {
+       constructor() {
+         this.client = "wasm"
+       }
+       open(mm) {
+         return Qm.e(235).then((() => Qm(13729))).then((mm => mm.loadWasmPreviews())).then((() => {
+           const xm = am.i.hostNow();
+           if (xm === this) throw new Error("the wasm client's previews set no host");
+           return mm(xm)
+         }))
+       }
+       openMob(mm) {
+         return this.open((xm => xm.openMob(mm)))
+       }
+       openPet(mm) {
+ ... (7 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L334-L341` → after: `L3434-L3435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR3434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L3434-L3435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/108.js#L3434-L3435) · [Before (L334-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/108.js#L334-L341)

```diff
-     function Wh() {
-       const hh = document.getElementById(Vh);
-       return null === hh ? null : Th(hh).filter(Hh).map((hh => ({
-         width: hh.clientWidth,
-         height: hh.clientHeight,
-         state: hh.ended ? "ended" : th(hh) ? "playing" : "paused",
-         playedS: hh.currentTime
-       })))
+     function Om(mm) {
+       return am.i.openMobLineup(mm)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L345-L351` → after: `L3447-L3453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR3447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L3447-L3453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/108.js#L3447-L3453) · [Before (L345-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/108.js#L345-L351)

```diff
-       const bh = [...hh.querySelectorAll("video")];
-       for (const Bh of hh.querySelectorAll("iframe")) {
-         let hh = null;
-         try {
-           hh = Bh.contentDocument
-         } catch {}
-         null !== hh && bh.push(...Th(hh))
+       var xm;
+       return null === mm ? null : null !== (xm = am.get(mm)) && void 0 !== xm ? xm : null
+     }
+ 
+     function Om(mm, xm) {
+       return am.set(mm, xm), () => {
+         am.get(mm) === xm && am.delete(mm)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L356-L357` → after: `L3513-L3539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR3513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L3513-L3539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/108.js#L3513-L3539) · [Before (L356-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/108.js#L356-L357)

```diff
-     function Hh(hh) {
-       return hh.clientWidth > 1 && hh.clientHeight > 1
+     function gm() {
+       return (0, Om.isMobile)() && "function" === typeof navigator.vibrate
+     }
+     const Ym = new class {
+       constructor(mm) {
+         this.deps = mm, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
+       }
+       play(mm, xm) {
+         var Qm;
+         if (!this.deps.enabled()) return;
+         const am = nm[mm],
+           Xm = null !== xm && void 0 !== xm ? xm : am.pattern;
+         if (null === Xm) return void console.warn("No vibration pattern for", mm);
+         const Om = this.deps.now();
+         Om - this.lastAnyAt < 40 && am.priority < this.playingPriority || Om - (null !== (Qm = this.lastAt.get(mm)) && void 0 !== Qm ? Qm : -1 / 0) < am.minGapMs || Om < this.playingUntil && am.priority < this.playingPriority || (this.lastAt.set(mm, Om), this.lastAnyAt = Om, this … [truncated]
+       }
+ ... (11 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L360-L361` → after: `L3542-L3543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR3542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L3542-L3543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/108.js#L3542-L3543) · [Before (L360-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/108.js#L360-L361)

```diff
-     function th(hh) {
-       return !hh.paused && hh.currentTime > 0
+     function Xm(mm, xm) {
+       return nm(Om(mm), Om(xm))
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L368-L455` → after: `L3547-L3554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR3547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L3547-L3554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/108.js#L3547-L3554) · [Before (L368-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/108.js#L368-L455)

```diff
-       let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Oh,
-         Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : fh;
-       const oh = document.getElementById(Vh);
-       if (null === oh) return hh(!0), () => {};
-       const Wh = {
-         opened: null,
-         shown: null
-       };
-       nh = Wh;
-       let mh = !1;
-       const wh = hh => {
-         mh || (mh = !0, Wh.opened = {
-           why: hh,
-           at: performance.now()
-         }, clearTimeout(ch), Rh--, 0 === Rh && oh.removeAttribute(kh))
-       };
- ... (72 more removed lines; see GitHub link above)
+       var xm, Qm, am, Xm, Om;
+       return {
+         textureOverrides: null !== (xm = mm.textureOverrides) && void 0 !== xm ? xm : {},
+         modelOverrides: null !== (Qm = mm.modelOverrides) && void 0 !== Qm ? Qm : {},
+         skyBoxes: null !== (am = mm.skyBoxes) && void 0 !== am ? am : {},
+         customCss: null !== (Xm = mm.customCss) && void 0 !== Xm ? Xm : {
+           fontFaces: [],
+           classStyles: {}
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L457-L471` → after: `L3556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR3556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L3556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/108.js#L3556) · [Before (L457-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/108.js#L457-L471)

```diff
-         Fh = [window, ...window.visualViewport ? [window.visualViewport] : []];
-       for (const xh of Fh) xh.addEventListener("resize", gh);
-       window.addEventListener("orientationchange", gh);
-       const sh = Date.now(),
-         qh = sh + bh + Kh,
-         zh = () => {
-           const bh = Nh + Xh - Date.now();
-           bh > 0 && Date.now() < qh ? ch = setTimeout(zh, Math.min(bh, qh - Date.now())) : (console.warn(`AD: no ad video played in #preroll within ${(Date.now()-sh)/1e3}s, letting it take clicks`), wh("bound"), hh(!1))
-         };
-       let ch = setTimeout(zh, bh);
-       const Dh = setTimeout((() => {
-         Ch("ended")
-       }), Math.max(bh, Bh));
-       return () => {
-         Ch("ended")
+         animations: null !== (Om = mm.animations) && void 0 !== Om ? Om : {}
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L474-L475` → after: `L3559-L3567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR3559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L3559-L3567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/108.js#L3559-L3567) · [Before (L474-L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/108.js#L474-L475)

```diff
-   },
-   8155: (hh, bh, Bh) => {
+ 
+     function nm(mm, xm) {
+       if (mm === xm) return !0;
+       if ("object" !== typeof mm || "object" !== typeof xm || null === mm || null === xm || Array.isArray(mm) !== Array.isArray(xm)) return !1;
+       const Qm = mm,
+         am = xm,
+         Xm = Object.keys(Qm);
+       return Xm.length === Object.keys(am).length && Xm.every((mm => Object.prototype.hasOwnProperty.call(am, mm) && nm(Qm[mm], am[mm])))
+     }
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L478-L479` → after: `L3570-L3576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR3570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L3570-L3576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/108.js#L3570-L3576) · [Before (L478-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/108.js#L478-L479)

```diff
-       h: () => kh,
-       l: () => xh
+       g: () => am
+     })
+   },
+   8774: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => nm,
+       e: () => gm
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L481-L482` → after: `L3578-L3580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR3578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L3578-L3580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/108.js#L3578-L3580) · [Before (L481-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/108.js#L481-L482)

```diff
-     const xh = .05,
-       Vh = .25;
+     var am = Qm(3154),
+       Xm = Qm(8780);
+     let Om = null;
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L484-L486` → after: `L3582-L3585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR3582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L3582-L3585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/108.js#L3582-L3585) · [Before (L484-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/108.js#L484-L486)

```diff
-     function kh(hh, bh) {
-       const Bh = Number.parseFloat(bh.getComputedStyle(hh).opacity);
-       return Number.isNaN(Bh) ? 1 : Bh
+     function nm(mm) {
+       Om = {
+         pack: mm.metaData.id === am.e ? null : mm
+       }
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L489-L493` → after: `L3588-L3594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR3588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L3588-L3594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/108.js#L3588-L3594) · [Before (L489-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/108.js#L489-L493)

```diff
-     function Oh(hh, bh, Bh) {
-       let xh = 1,
-         Vh = hh;
-       for (; null !== Vh;) xh *= kh(Vh, Bh), Vh = Vh === bh ? null : Vh.parentElement;
-       return xh
+     function gm(mm) {
+       return !(null === Om || !(0, Xm.g)(Om.pack, mm)) && (Om = null, !0)
+     }
+   },
+   13551: (mm, xm, Qm) => {
+     function am(mm, xm) {
+       return !mm.hidden && (xm || !mm.isRewardedAd)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L497-L504` → after: `L3598-L3606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR3598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L3598-L3606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/108.js#L3598-L3606) · [Before (L497-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/108.js#L497-L504)

```diff
-       const bh = hh.ownerDocument.defaultView;
-       if (null === bh) return !1;
-       const Bh = bh.innerWidth * bh.innerHeight * Vh;
-       for (const Vh of hh.querySelectorAll("iframe")) {
-         var kh;
-         if (!(Vh.clientWidth * Vh.clientHeight < Bh || !1 === (null === (kh = Vh.checkVisibility) || void 0 === kh ? void 0 : kh.call(Vh, {
-             visibilityProperty: !0
-           }))) && Oh(Vh, hh, bh) >= xh) return !0
+       return "object" === typeof mm ? mm.option : mm
+     }
+ 
+     function Om(mm, xm) {
+       var Qm;
+       if ("dropdown" === (null === (Qm = mm.userInput) || void 0 === Qm ? void 0 : Qm.type) && "object" === typeof mm.userInput.dropdownOptions[0]) {
+         for (const Qm of mm.userInput.dropdownOptions)
+           if (Xm(Qm) === xm) return "object" === typeof Qm ? Qm.cost : mm.cost;
+         console.error("Didn't find matching option for dropdown item. Item:", mm, "input:", xm)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L506` → after: `L3608-L3614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR3608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L3608-L3614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/108.js#L3608-L3614) · [Before (L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/108.js#L506)

```diff
-       return !1
+       return mm.cost
+     }
+ 
+     function nm(mm, xm, Qm) {
+       var am;
+       const Xm = null !== (am = Qm.excludedPlayers) && void 0 !== am ? am : [xm];
+       return mm.filter((mm => !Xm.includes(mm)))
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/108.js` (Changed code · before: `L508` → after: `L3616-L3631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84dR3616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-c326865a1a4c61d15ac4269ca462d5f83e718fb1ba1d69e55dd4db638968a84d) · [After (L3616-L3631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/108.js#L3616-L3631) · [Before (L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/108.js#L508)

```diff
-   }
+     Qm.d(xm, {
+       e: () => Om,
+       h: () => Xm,
+       k: () => nm,
+       n: () => am
+     })
+   },
+   39788: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       c: () => am,
+       e: () => Xm
+     });
+     const am = "bedwarsQuickBuy",
+       Xm = ["damage", "protection", "generator"]
+   },
+   39685: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/109.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/109.js` (48 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80)

#### 1. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L4-L9` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/109.js#L4-L6) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/109.js#L4-L9)

```diff
-   8235: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       c: () => nh,
-       g: () => Rh,
-       i: () => Hh,
-       m: () => oh
+   11253: (mm, xm, Qm) => {
+     Qm.r(xm), Qm.d(xm, {
+       AdinPlaySdkAdaptor: () => sm
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L11-L31` → after: `L8-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/109.js#L8-L13) · [Before (L11-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/109.js#L11-L31)

```diff
-     var xh = Bh(7420),
-       Vh = Bh(8204),
-       kh = Bh(5002);
-     const Oh = [{
-         id: "shop",
-         key: ".TouchInventoryKey.ShopKey",
-         x: "--touch-shop-onscreen-x",
-         y: "--touch-shop-onscreen-y",
-         on: "--touch-shop-onscreen-on"
-       }, {
-         id: "bag",
-         key: ".TouchInventoryKey.BagKey",
-         x: "--touch-bag-onscreen-x",
-         y: "--touch-bag-onscreen-y",
-         on: null
-       }],
- ... (5 more removed lines; see GitHub link above)
+     var am = Qm(1741),
+       Xm = Qm(118),
+       Om = Qm(1438),
+       nm = Qm(906),
+       gm = Qm(6423),
+       Ym = Qm(6432);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L34-L50` → after: `L16-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L16-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/109.js#L16-L22) · [Before (L34-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/109.js#L34-L50)

```diff
-       var bh, Bh;
-       return null !== (bh = null === (Bh = Zh(hh)) || void 0 === Bh ? void 0 : Bh.id) && void 0 !== bh ? bh : null
-     }
- 
-     function nh(hh) {
-       const bh = hh.getBoundingClientRect(),
-         Bh = function(hh) {
-           var bh;
-           const Bh = Zh(hh),
-             xh = null === (bh = hh.parentElement) || void 0 === bh ? void 0 : bh.style;
-           return Bh && xh ? {
-             x: parseFloat(xh.getPropertyValue(Bh.x)) || 0,
-             y: parseFloat(xh.getPropertyValue(Bh.y)) || 0
-           } : {
-             x: 0,
-             y: 0
- ... (1 more removed lines; see GitHub link above)
+       let xm = 0;
+       mm("addEventListener", 2, ((mm, Qm) => {
+         if (!Qm) return void console.warn("TCF CMP couldn't report a consent event, so our consent defaults stand");
+         !1 === mm.gdprApplies && (0, gm.noteNoGdprChoiceComing)();
+         const am = function(mm) {
+           const xm = "useractioncomplete" === mm.eventStatus || "tcloaded" === mm.eventStatus && !!mm.tcString;
+           return mm.gdprApplies && xm ? Ym.c.every((xm => !0 === mm.purpose.consents[xm])) : null
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L52-L97` → after: `L24-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L24-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/109.js#L24-L28) · [Before (L52-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/109.js#L52-L97)

```diff
-       return {
-         left: bh.left - Bh.x,
-         top: bh.top - Bh.y,
-         right: bh.right - Bh.x,
-         bottom: bh.bottom - Bh.y,
-         width: bh.width,
-         height: bh.height,
-         move: Bh
-       }
-     }
- 
-     function oh(hh, bh) {
-       return hh.classList.contains((0, kh.N)(bh))
-     }
- 
-     function Wh(hh, bh) {
- ... (30 more removed lines; see GitHub link above)
+         if (null === am) return;
+         const Xm = ++xm;
+         if (!am) return void(0, gm.updateAnalyticsConsent)(!1);
+         const Om = window.__tcfapi;
+         Om ? Om("getNonIABVendorConsents", 2, ((mm, Qm) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L99-L185` → after: `L30-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L30-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/109.js#L30-L32) · [Before (L99-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/109.js#L99-L185)

```diff
-           const xh = Zh.querySelector(bh.key),
-             Vh = xh ? nh(xh) : null;
-           return {
-             vars: bh,
-             was: null !== (Bh = null === Vh || void 0 === Vh ? void 0 : Vh.move) && void 0 !== Bh ? Bh : {
-               x: 0,
-               y: 0
-             },
-             box: Vh && Vh.width > 0 && Vh.height > 0 ? Vh : null,
-             placed: Wh(hh.documentElement, bh.id),
-             ownMove: oh(hh.documentElement, bh.id)
-           }
-         })),
-         [Kh, mh] = Xh,
-         wh = Kh.box && mh.box && !Kh.ownMove && !mh.ownMove && (Kh.placed || mh.placed) && Kh.box.left < mh.box.right && mh.box.left < Kh.box.right ? (0, Vh.I)([Kh.box, mh.box]) : null;
-       for (const {
- ... (71 more removed lines; see GitHub link above)
+           Xm === xm && (0, gm.updateAnalyticsConsent)(Qm && !0 === (null === (am = mm.nonIabVendorConsents) || void 0 === am ? void 0 : am[5]))
+         })) : console.warn("TCF CMP reported a choice but its __tcfapi is gone, so our consent defaults stand")
+       }))
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L189-L196` → after: `L39-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L39-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/109.js#L39-L42) · [Before (L189-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/109.js#L189-L196)

```diff
-       let {
-         start: bh,
-         end: Bh,
-         width: xh,
-         zoneRight: kh
-       } = hh;
-       const Oh = Math.max(0, Math.floor(Bh - bh - xh));
-       return null === kh ? 0 : Math.min(Oh, Math.max(0, Math.ceil(kh + Vh - bh)))
+       const xm = Array.isArray(mm) ? mm.flat(2)[0] : void 0;
+       if ("string" !== typeof xm) return "";
+       const Qm = xm.trim().toLowerCase().replace(/^[a-z]+:\/\//, "").split(/[/?#:]/)[0].replace(/^www\./, "");
+       return Km.m.test(Qm) ? Qm : ""
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L200-L205` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/109.js#L46) · [Before (L200-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/109.js#L200-L205)

```diff
-       var bh;
-       const Bh = hh.querySelector(".JoystickZone"),
-         xh = null === Bh || void 0 === Bh ? void 0 : Bh.getBoundingClientRect();
-       if (!Bh || !xh || 0 === xh.width) return null;
-       const Vh = null === (bh = Bh.parentElement) || void 0 === bh ? void 0 : bh.getBoundingClientRect();
-       return Vh && Vh.width > 0 ? Math.min(xh.right, Vh.left + Vh.width * Wh) : xh.right
+       return "number" === typeof mm && Number.isSafeInteger(mm) && mm >= 0 ? mm : 0
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L210-L219` → after: `L50-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L50-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/109.js#L50-L56) · [Before (L210-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/109.js#L210-L219)

```diff
-       return Array.from(hh.children).filter((hh => !hh.classList.contains("HotBarRow")))
-     }
- 
-     function Hh(hh, bh, Bh, xh) {
-       let Vh = hh;
-       for (let kh = 0; kh < bh.length; kh++) {
-         const hh = Bh(Vh),
-           kh = bh.filter((bh => bh.left < hh.right && bh.right > hh.left && bh.top < hh.bottom && bh.bottom > hh.top));
-         if (0 === kh.length) break;
-         Vh = xh(Math.min(...kh.map((hh => hh.top))))
+       var xm, Qm, am;
+       const Xm = "string" === typeof mm ? mm : "",
+         Om = "" === Xm ? null : null !== (xm = null === (Qm = document.getElementById(Xm)) || void 0 === Qm ? void 0 : Qm.closest(`[${ym.d}]`)) && void 0 !== xm ? xm : null,
+         nm = null !== (am = null === Om || void 0 === Om ? void 0 : Om.getAttribute(ym.d)) && void 0 !== am ? am : "";
+       return {
+         placement: Km.o.test(nm) ? nm : "",
+         adUnit: ((null === Om || void 0 === Om ? void 0 : Om.id) || Xm).replace(/[^A-Za-z0-9_.-]/g, "_").slice(0, Km.wb)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L237-L249` → after: `L59-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L59-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/109.js#L59-L61) · [Before (L237-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/109.js#L237-L249)

```diff
-     const fh = "[data-over-keys]",
-       Xh = 8;
- 
-     function Kh(hh, bh, Bh) {
-       const xh = (hh.top + hh.bottom) / 2;
-       let Vh = hh.bottom;
-       for (let Oh = 0; Oh <= bh.length; Oh++) {
-         const Bh = Vh - (hh.bottom - hh.top),
-           kh = bh.filter((bh => bh.left < hh.right && bh.right > hh.left && bh.top < Vh + Xh && bh.bottom > Bh));
-         if (0 === kh.length) break;
-         const Oh = kh.reduce(((hh, bh) => bh.top < hh.top ? bh : hh));
-         if (Oh.top < xh && Oh.bottom < hh.bottom) return 0;
-         Vh = Oh.top - Xh
+     class Dm {
+       constructor() {
+         this.counts = new Map
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L251-L269` → after: `L63-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L63-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/109.js#L63-L69) · [Before (L251-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/109.js#L251-L269)

```diff
-       const kh = Math.ceil(hh.bottom - Vh);
-       return hh.top - kh < Bh ? 0 : kh
-     }
- 
-     function mh(hh) {
-       const bh = hh.querySelector(".BottomMiddleElements"),
-         Bh = bh ? Array.from(bh.querySelectorAll(fh)) : [];
-       if (0 === Bh.length || hh.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
-       const Vh = Array.from(hh.querySelectorAll(".HotBarContainer.Touch .TouchInventoryKey")).map(xh.d).filter((hh => null !== hh));
-       for (const xh of Bh) {
-         const hh = xh.getBoundingClientRect(),
-           bh = parseFloat(xh.style.getPropertyValue("--over-keys-lift")) || 0,
-           Bh = hh.width > 0 ? Kh({
-             left: hh.left,
-             top: hh.top + bh,
-             right: hh.right,
- ... (3 more removed lines; see GitHub link above)
+       add(mm) {
+         const xm = JSON.stringify(mm),
+           Qm = this.counts.get(xm);
+         void 0 === Qm ? (this.counts.set(xm, {
+           count: mm,
+           ads: 1
+         }), this.counts.size >= 20 && this.send()) : Qm.ads = Math.min(Qm.ads + 1, Km.vb)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L271-L349` → after: `L71-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L71-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/109.js#L71-L74) · [Before (L271-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/109.js#L271-L349)

```diff
-     }
- 
-     function wh(hh, bh) {
-       var Bh;
-       const xh = null === (Bh = hh.querySelector(":scope > .AuraBarWrapper")) || void 0 === Bh ? void 0 : Bh.getBoundingClientRect();
-       return (xh && xh.height > 0 ? xh.top : bh) - kh
-     }
-     const lh = ".BottomScreenMessage, [data-passing-over-row]";
- 
-     function Ch(hh, bh, Bh, xh, Vh) {
-       const kh = hh => hh.map((hh => hh.getBoundingClientRect())),
-         Oh = Rh({
-           ...Bh,
-           obstacles: kh(Bh.obstacles.filter((hh => !hh.matches(lh))))
-         }),
-         vh = bh.ownerDocument.defaultView,
- ... (63 more removed lines; see GitHub link above)
+       send() {
+         for (const {
+             count: mm,
+             ads: xm
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L351-L367` → after: `L76-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L76-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/109.js#L76-L79) · [Before (L351-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/109.js#L351-L367)

```diff
-         }(Hh, Wh),
-         mh = Zh.get(th),
-         wh = {
-           shift: 0,
-           rise: null
-         };
-       let lh = 0;
-       if (Kh) {
-         var Ch;
-         const bh = Xh.getBoundingClientRect(),
-           Bh = Kh.right - Kh.left,
-           kh = Kh.bottom - Kh.top;
-         wh.shift = (0, xh.L)({
-           start: bh.left,
-           end: bh.right,
-           width: Bh,
- ... (1 more removed lines; see GitHub link above)
+           of this.counts.values())(0, em.reportClientAnalyticsEvent)({
+           type: "adAdvertiser",
+           ...mm,
+           count: xm
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L369-L384` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/109.js#L81) · [Before (L369-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/109.js#L369-L384)

```diff
-         const Zh = fh.getBoundingClientRect().top,
-           Rh = (0, xh.l)(th, Zh),
-           oh = (0, xh.y)(th).filter((hh => !hh.classList.contains("BottomScreenMessage"))),
-           Th = bh.left + wh.shift;
-         if (wh.rise = (0, xh.o)(vh, th, {
-             left: Th,
-             right: Th + Bh,
-             height: kh,
-             rowTop: Zh,
-             besideBottom: Rh,
-             obstacles: oh
-           }, `${Math.round(bh.left)}+${wh.shift}:${Math.round(Bh)}x${Math.round(kh)}`, (null !== (Ch = null === mh || void 0 === mh ? void 0 : mh.shift) && void 0 !== Ch ? Ch : 0) === wh.shift), (0, Oh.m)(Wh, "shop") || (0, Oh.m)(Wh, "bag")) {
-           const bh = nh * (0, Vh.$)(hh),
-             Bh = null !== wh.rise ? Zh - wh.rise : Zh - xh.f - (Hh.classList.contains("NoAuraBar") ? 0 : bh);
-           lh = Math.round(Zh - xh.f - bh - Bh)
-         }
+         this.counts.clear()
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L392-L495` → after: `L84-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L84-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/109.js#L84-L86) · [Before (L392-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/109.js#L392-L495)

```diff
-   },
-   8199: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       b: () => Lh,
-       c: () => Ch
-     });
-     var xh = Bh(8204),
-       Vh = Bh(8208),
-       kh = Bh(1384),
-       Oh = Bh(8231),
-       vh = Bh(8235);
-     const Zh = 6;
-     var Rh = Bh(8244);
-     const nh = 8,
-       oh = 10,
-       Wh = 6.5;
- ... (88 more removed lines; see GitHub link above)
+     class um {
+       constructor() {
+         this.domains = new WeakMap
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L497-L515` → after: `L88-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L88-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/109.js#L88-L89) · [Before (L497-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/109.js#L497-L515)

```diff
-     }
- 
-     function fh(hh, bh) {
-       return null === bh ? null : Math.min(bh, Math.max(0, Math.floor(hh.rowTop - hh.height)))
-     }
- 
-     function Xh(hh, bh, Bh, xh) {
-       var Vh;
-       const kh = bh.right - Math.max(hh.width, mh);
-       return Kh(hh, bh, Bh, xh, null !== (Vh = hh.keyFaces) && void 0 !== Vh ? Vh : [], Oh.f, (Bh => ({
-         left: kh,
-         top: Bh - Math.max(hh.height, mh),
-         right: bh.right,
-         bottom: Bh
-       })))
-     }
- ... (3 more removed lines; see GitHub link above)
+       requested(mm) {
+         const xm = null === mm || void 0 === mm ? void 0 : mm.slot;
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L517-L637` → after: `L91-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L91-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/109.js#L91-L97) · [Before (L517-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/109.js#L517-L637)

```diff
-         const Oh = Bh - kh;
-         return null !== (Vh = xh({
-           ...bh,
-           besideBottom: Oh,
-           judge: !0
-         })) && void 0 !== Vh ? Vh : Math.ceil(hh.rowTop - Oh)
-       }))
-     }
-     const mh = 36,
-       wh = new WeakMap,
-       lh = new WeakMap;
- 
-     function Ch(hh) {
-       let {
-         inGame: bh = !0
-       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
- ... (105 more removed lines; see GitHub link above)
+         "object" === typeof xm && null !== xm && this.domains.set(xm, Fm(null === (Qm = xm.getTargeting) || void 0 === Qm ? void 0 : Qm.call(xm, "hb_adomain")))
+       }
+       rendered(mm) {
+         var xm;
+         if ("object" !== typeof mm || null === mm) return "";
+         const Qm = this.domains.get(mm);
+         return this.domains.delete(mm), null !== Qm && void 0 !== Qm ? Qm : Fm(null === (xm = mm.getTargeting) || void 0 === xm ? void 0 : xm.call(mm, "hb_adomain"))
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L644-L652` → after: `L102-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L102-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/109.js#L102-L107) · [Before (L644-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/109.js#L644-L652)

```diff
-       var Bh;
-       const xh = `${bh.x},${bh.y}`;
-       if ((null !== (Bh = oh.get(hh)) && void 0 !== Bh ? Bh : "0,0") !== xh) {
-         oh.set(hh, xh);
-         for (const [Bh, Vh] of [
-             [Wh[0], 0 === bh.x ? "" : `${bh.x}px`],
-             [Wh[1], 0 === bh.y ? "" : `${bh.y}px`],
-             [Wh[2], "0,0" === xh ? "" : "1"]
-           ]) "" === Vh ? hh.style.removeProperty(Bh) : hh.style.setProperty(Bh, Vh)
+       return Qm => {
+         try {
+           xm(Qm)
+         } catch (am) {
+           console.error(`AD: couldn't count ${mm}`, am)
+         }
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L670-L715` → after: `L111-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L111-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/109.js#L111-L140) · [Before (L670-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/109.js#L670-L715)

```diff
-     function lh(hh) {
-       var bh;
-       const Bh = hh.documentElement.classList,
-         Zh = hh.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
-         oh = null === Zh || void 0 === Zh ? void 0 : Zh.closest(".BottomMiddleElements"),
-         Wh = null !== oh && void 0 !== oh ? oh : hh.querySelector(".BottomMiddleElements"),
-         th = hh.defaultView,
-         Kh = (0, kh.m)(hh.documentElement, "shop"),
-         mh = (0, Vh.r)(Bh) && !Kh;
-       if (!Zh || !oh || !th || !Bh.contains("TouchHotbar") || Kh || !mh && (!Bh.contains("TouchHotbarKeysAbove") || !0 !== (null === (bh = th.matchMedia) || void 0 === bh ? void 0 : bh.call(th, Oh.g).matches)) || "hidden" === getComputedStyle(Zh).visibility) return void(Wh && Th( … [truncated]
-         x: 0,
-         y: 0
-       }));
-       if (Zh.closest(".InventoryOpen") || hh.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
-       const wh = function(hh, bh) {
-         const Bh = hh.querySelector(".JoystickZone .Joystick"),
- ... (30 more removed lines; see GitHub link above)
+     function tm() {
+       let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window;
+       const xm = new Dm,
+         Qm = new um;
+       let am = !1;
+       const Xm = Pm("a GPT request", (mm => {
+           Qm.requested(mm)
+         })),
+         Om = Pm("a GPT render", (mm => {
+           am || function(mm, xm, Qm) {
+             var am, Xm;
+             !1 === (null === Qm || void 0 === Qm ? void 0 : Qm.isEmpty) && mm.add({
+               ...Vm(null === (am = Qm.slot) || void 0 === am || null === (Xm = am.getSlotElementId) || void 0 === Xm ? void 0 : Xm.call(am)),
+               source: "gpt",
+               advertiserDomain: xm.rendered(Qm.slot),
+               gptAdvertiserId: bm(Qm.advertiserId),
+ ... (14 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L717-L719` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/109.js#L142) · [Before (L717-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/109.js#L717-L719)

```diff
-         }(Bh, Rh) : null;
-         if (nh) return nh;
-         if ("drawn" === Zh) {
+         }("googletag.cmd", (() => {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L721-L886` → after: `L144-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L144-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/109.js#L144-L158) · [Before (L721-L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/109.js#L721-L886)

```diff
-           const hh = (null !== (oh = Bh.querySelector(".JoystickBase")) && void 0 !== oh ? oh : Bh).getBoundingClientRect();
-           return hh.width > 0 ? (0, xh.f)(hh) : null
-         }
-         const Wh = parseFloat(Bh.style.width);
-         if (!(Wh > 0)) return null;
-         const Th = Rh.left + .15 * bh.innerWidth,
-           Hh = Rh.top + .5 * bh.innerHeight;
-         return {
-           left: Th,
-           top: Hh,
-           right: Th + Wh,
-           bottom: Hh + Wh
-         }
-       }(hh, th);
-       if ("hold" === wh) return;
-       Th(oh, {
- ... (150 more removed lines; see GitHub link above)
+           return null === (xm = mm.googletag) || void 0 === xm ? void 0 : xm.cmd
+         }), Pm("GPT's events: no listeners", (() => {
+           var xm, Qm, am, nm;
+           const gm = null === (xm = mm.googletag) || void 0 === xm || null === (Qm = xm.pubads) || void 0 === Qm ? void 0 : Qm.call(xm);
+           null === gm || void 0 === gm || null === (am = gm.addEventListener) || void 0 === am || am.call(gm, "slotRequested", Xm), null === gm || void 0 === gm || null === (nm = gm.addEventListener) || void 0 === nm || nm.call(gm, "slotRenderEnded", Om)
+         }))),
+         gm = setInterval((() => {
+           xm.send()
+         }), 3e5),
+         Ym = (0, em.onFlushingClientAnalyticsEvents)((() => {
+           xm.send()
+         }));
+       return () => {
+         am || (am = !0, nm(), clearInterval(gm), Ym(), xm.send())
+       }
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L890-L941` → after: `L166-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L166-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/109.js#L166-L196) · [Before (L890-L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/109.js#L890-L941)

```diff
-       const hh = (0, Oh.k)(((hh, bh) => `${hh}:${(0,vh.i)(hh,bh)?"portrait":"landscape"}`)),
-         {
-           left: bh,
-           right: Bh
-         } = (0, Vh.m)(["notchSize"]).notchSize,
-         nh = (0, Rh.m)(),
-         [Wh, Th] = (0, xh.useState)((() => Kh(nh))),
-         Hh = (0, xh.useCallback)((() => {
-           kh.d.heldHudSize() || Th(Kh(nh))
-         }), [nh]);
-       return (0, xh.useLayoutEffect)(Hh, [Hh, hh, bh, Bh]), (0, Zh.h)(oh.i, Hh), (0, xh.useEffect)((() => kh.d.onRelease(Hh)), [Hh]), Wh
-     }
-   },
-   8208: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       c: () => Wh,
- ... (36 more removed lines; see GitHub link above)
+       const mm = document.getElementById(Jm.g);
+       if (null === mm) return () => {};
+       let xm = !1,
+         Qm = null;
+       const am = () => {
+           if (xm) return;
+           ! function(mm) {
+             const xm = mm.ownerDocument.defaultView;
+             if (null === xm) return;
+             const Qm = (mm, am) => {
+               const Xm = am * (0, Am.d)(mm, xm),
+                 Om = Xm < Am.h;
+               Om !== mm.hasAttribute(km) && (Om ? mm.setAttribute(km, "") : mm.removeAttribute(km));
+               for (const xm of mm.children) Qm(xm, Xm)
+             };
+             Qm(mm, 1)
+ ... (15 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L944-L989` → after: `L199-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L199-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/109.js#L199-L219) · [Before (L944-L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/109.js#L944-L989)

```diff
-     const Th = `.TouchInventoryKey, .TouchSprintKey, ${Oh.e}`;
- 
-     function Hh(hh, bh) {
-       const Bh = bh.map((bh => {
-         const Bh = hh.ownerDocument.createElement("div");
-         return Bh.className = `TouchSlotProbe TouchSlot${bh}`, {
-           slot: bh,
-           probe: Bh
-         }
-       }));
-       hh.append(...Bh.map((hh => {
-         let {
-           probe: bh
-         } = hh;
-         return bh
-       })));
- ... (30 more removed lines; see GitHub link above)
+     var Sm = Qm(822),
+       Tm = Qm(102);
+     const rm = ["CN", "VN", "IN", "PK", "ID", "EG", "BD", "SV", "DZ", "EC", "VE", "UA", "MA", "LK", "NG", "BO", "KE", "TN", "RU", "NP", "IQ", "MM", "HN", "UY", "JO", "PY", "PS", "ET", "GH", "JM", "CM", "AS", "SY", "BY", "AO", "MN", "GY", "LB", "MV", "BW", "UG"],
+       dm = Jm.l;
+     class sm extends am.e {
+       constructor() {
+         super(), this.name = "adinplay", this.bannerAutoRefresh = "disableable", this.noAdCountries = rm, this.stopKeepingCleared = () => {}, this.reportsUnseenVideoAd = !0
+       }
+       static async setup() {
+         return (0, nm.canonicaliseZonesWhenIdle)(rm), (0, gm.setUpGtag)({
+             tcfCmp: !0
+           }), om(), await (0, Om.d)("https://api.adinplay.com/libs/aiptag/pub/RBN/bloxd.io/tag.min.js"),
+           function() {
+             if (window.__tcfapi) return void cm(window.__tcfapi);
+             let mm = 0;
+             const xm = window.setInterval((() => {
+ ... (5 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L991-L992` → after: `L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/109.js#L221) · [Before (L991-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/109.js#L991-L992)

```diff
-               slot: bh,
-               face: Bh
+               startVenatusHashedEmailId: xm
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L994-L1001` → after: `L223-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L223-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/109.js#L223-L226) · [Before (L994-L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/109.js#L994-L1001)

```diff
-             return null === Bh ? bh : Oh.shift()
-           }))
-         }(xh, [...Vh, ...Oh].filter((hh => null !== hh)))
-       } finally {
-         for (const {
-             probe: hh
-           }
-           of Bh) hh.remove()
+             xm()
+           })).catch((mm => {
+             console.error("AD: Failed to load the hashed email ID:", mm)
+           })), new sm
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L1003-L1058` → after: `L228-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L228-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/109.js#L228-L239) · [Before (L1003-L1058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/109.js#L1003-L1058)

```diff
-     }
- 
-     function th(hh, bh) {
-       const [Bh, kh] = (0, xh.useState)((() => (0, vh.k)(hh)));
-       return (0, xh.useLayoutEffect)((() => {
-         var Bh;
-         const xh = bh.current;
-         if (!xh) return;
-         const Zh = (0, vh.k)(hh),
-           nh = () => {
-             const hh = Hh(xh, Zh);
-             kh((bh => {
-               const Bh = null !== hh && void 0 !== hh ? hh : bh.length === Zh.length ? bh : Zh;
-               return Bh.join() === bh.join() ? bh : Bh
-             }))
-           };
- ... (40 more removed lines; see GitHub link above)
+       playRewarded(mm, xm) {
+         if (this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer) {
+           console.log("AD: Requesting AdInPlay preroll ad for rewarded placement");
+           const Qm = "video_reward";
+           window.aiptag.cmd.player.push((function() {
+             window.aiptag.adplayer.startPreRoll({
+               alias: Qm
+             })
+           })), window.adStartSoPause(mm, {
+             onFailCb: xm
+           })
+         } else console.log("AD: AIP ad lib not loaded, no rewarded ad playing"), xm()
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L1060-L1078` → after: `L241-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L241-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/109.js#L241-L246) · [Before (L1060-L1078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/109.js#L1060-L1078)

```diff
-     }
- 
-     function kh(hh) {
-       return 0 === hh.length ? null : hh.reduce(((hh, bh) => ({
-         left: Math.min(hh.left, bh.left),
-         top: Math.min(hh.top, bh.top),
-         right: Math.max(hh.right, bh.right),
-         bottom: Math.max(hh.bottom, bh.bottom)
-       })))
-     }
- 
-     function Oh(hh, bh) {
-       const Bh = Math.max(0, (bh - (hh.right - hh.left)) / 2),
-         xh = Math.max(0, (bh - (hh.bottom - hh.top)) / 2);
-       return {
-         left: hh.left - Bh,
- ... (3 more removed lines; see GitHub link above)
+       playVideoAd(mm, xm) {
+         this.stopKeepingCleared(), "undefined" !== typeof window.aiptag.adplayer ? (console.log("AD: Requesting AdInPlay video ad" + (xm ? ` (alias: ${xm})` : "")), window.aiptag.cmd.player.push((function() {
+           window.aiptag.adplayer.startPreRoll({
+             alias: xm
+           })
+         })), window.adStartSoPause(mm)) : (mm(), console.error("AIP ad lib not loaded, no ad playing"))
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L1080-L1087` → after: `L248-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L248-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/109.js#L248-L249) · [Before (L1080-L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/109.js#L1080-L1087)

```diff
-     }
- 
-     function vh(hh, bh) {
-       return {
-         left: hh.left - bh,
-         top: hh.top - bh,
-         right: hh.right + bh,
-         bottom: hh.bottom + bh
+       whenVideoAdShows(mm) {
+         return (0, Jm.b)(mm)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L1089-L1111` → after: `L251-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L251-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/109.js#L251-L253) · [Before (L1089-L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/109.js#L1089-L1111)

```diff
-     }
- 
-     function Zh(hh) {
-       return Array.from(hh).flatMap((hh => {
-         const bh = hh.getBoundingClientRect();
-         return bh.width > 0 && bh.height > 0 ? [xh(bh)] : []
-       }))
-     }
- 
-     function Rh(hh, bh) {
-       return bh.x >= hh.left && bh.x <= hh.right && bh.y >= hh.top && bh.y <= hh.bottom
-     }
- 
-     function nh(hh, bh, Bh) {
-       let xh = null,
-         kh = 1 / 0;
- ... (7 more removed lines; see GitHub link above)
+       isVideoAdLayerShowing() {
+         const mm = document.getElementById(Jm.g);
+         return null !== mm && mm.childElementCount > 0 && "none" !== getComputedStyle(mm).display
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L1113-L1117` → after: `L255-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L255-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/109.js#L255-L271) · [Before (L1113-L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/109.js#L1113-L1117)

```diff
-       if (null !== xh) return xh;
-       let vh = 1 / 0;
-       for (const {
-           id: Zh,
-           box: nh
+       clearUnseenVideoAd() {
+         const mm = document.getElementById(Jm.g);
+         if (null === mm) return;
+         const xm = () => {
+           null !== mm.firstChild && mm.replaceChildren(), "none" !== mm.style.display && (mm.style.display = "none")
+         };
+         xm(), this.stopKeepingCleared();
+         const Qm = new MutationObserver(xm);
+         Qm.observe(mm, {
+           childList: !0,
+           attributeFilter: ["style"]
+         });
+         const am = setTimeout((() => {
+           this.stopKeepingCleared()
+         }), dm);
+         this.stopKeepingCleared = () => {
+ ... (1 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L1125-L1133` → after: `L274-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L274-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/109.js#L274-L275) · [Before (L1125-L1133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/109.js#L1125-L1133)

```diff
-       return xh
-     }
- 
-     function oh(hh, bh, Bh) {
-       return {
-         left: Bh.left,
-         top: Bh.top,
-         right: hh - Bh.right,
-         bottom: bh - Bh.bottom
+       willRequestBanner() {
+         return "undefined" !== typeof window.aiptag.adplayer
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L1135-L1141` → after: `L277-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L277-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/109.js#L277-L288) · [Before (L1135-L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/109.js#L1135-L1141)

```diff
-     }
- 
-     function Wh(hh, bh, Bh, xh) {
-       const Vh = (hh, bh, Bh) => Math.max(Math.min(bh, 0), Math.min(Math.max(Bh, 0), hh));
-       return {
-         x: Vh(bh, xh.left - hh.left, xh.right - hh.right),
-         y: Vh(Bh, xh.top - hh.top, xh.bottom - hh.bottom)
+       renderBanner(mm) {
+         if (!this.willRequestBanner()) return void console.log("AD: User has adblock, not requesting new banners");
+         const {
+           divId: xm,
+           alias: Qm
+         } = mm;
+         window.aiptag.cmd.display.push((function() {
+           window.aipDisplayTag.display({
+             adUnitName: xm,
+             alias: Qm
+           })
+         })), console.log("AD: Requested aip banner", document.getElementById(mm.divId), Qm ? `(alias: ${Qm})` : "")
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L1143-L1151` → after: `L290-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L290-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/109.js#L290-L293) · [Before (L1143-L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/109.js#L1143-L1151)

```diff
-     }
- 
-     function Th(hh, bh, Bh, xh, Vh) {
-       const kh = hh.dx * xh + bh,
-         Oh = hh.dy * Vh + Bh,
-         vh = hh => Math.max(-1, Math.min(1, hh));
-       return {
-         dx: vh(kh / xh),
-         dy: vh(Oh / Vh)
+       clearBanner(mm) {
+         "undefined" !== typeof window.aiptag.adplayer ? (window.aiptag.cmd.display.push((function() {
+           window.aipDisplayTag.destroy(mm.divId)
+         })), console.log(`AD: Clearing aip banner ad ${mm.divId}`)) : console.log("AD: User has adblock, not requesting new banners")
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L1153-L1167` → after: `L295-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L295-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/109.js#L295-L305) · [Before (L1153-L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/109.js#L1153-L1167)

```diff
-     }
- 
-     function Hh(hh, bh, Bh, xh) {
-       return bh <= 0 || Bh <= 0 ? 1 : Math.max(.05, Math.min(1, hh / bh, xh / Bh))
-     }
- 
-     function th(hh, bh, Bh) {
-       return Math.min(hh.right, bh.right) - Math.max(hh.left, bh.left) > Bh && Math.min(hh.bottom, bh.bottom) - Math.max(hh.top, bh.top) > Bh
-     }
- 
-     function fh(hh, bh) {
-       const Bh = (hh, bh, Bh, xh) => bh - hh > xh - Bh ? Bh - hh > bh - xh ? xh - bh : Bh - hh : hh < Bh ? Bh - hh : bh > xh ? xh - bh : 0;
-       return {
-         x: Bh(hh.left, hh.right, bh.left, bh.right),
-         y: Bh(hh.top, hh.bottom, bh.top, bh.bottom)
+       setBannerAutoRefreshEnabled(mm, xm) {
+         window.aiptag.cmd.display.push((function() {
+           window.aipDisplayTag.setAutoRefresh(mm.divId, xm)
+         }))
+       }
+       newPageSession() {
+         console.log("AD: Requesting new page session"), window.aiptag.cmd.display.push((function() {
+           window.__VM.push((function(mm, xm) {
+             xm.Instances.pageManager.newPageSession(!1)
+           }))
+         }))
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L1180` → after: `L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/109.js#L309) · [Before (L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/109.js#L1180)

```diff
-   8226: (hh, bh, Bh) => {
+   8293: (mm, xm, Qm) => {
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L1182-L1184` → after: `L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/109.js#L311) · [Before (L1182-L1184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/109.js#L1182-L1184)

```diff
-       B: () => Xh,
-       E: () => fh,
-       I: () => th,
+       b: () => tm,
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L1189-L1194` → after: `L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/109.js#L316) · [Before (L1189-L1194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/109.js#L1189-L1194)

```diff
-       m: () => Kh,
-       n: () => Hh,
-       o: () => Yh,
-       s: () => dh,
-       w: () => ph,
-       y: () => Th
+       l: () => Dm
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L1196-L1286` → after: `L318-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L318-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/109.js#L318-L325) · [Before (L1196-L1286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/109.js#L1196-L1286)

```diff
-     var xh = Bh(8204),
-       Vh = Bh(4924);
-     const kh = {
-         sprint: "joystick",
-         quickChat: "chat",
-         jump: "cluster",
-         crouch: "cluster",
-         attack: "cluster",
-         use: "cluster",
-         extra: "cluster",
-         game: "cluster",
-         zoom: "cluster",
-         drop: "cluster",
-         inventory: "hotbar",
-         shop: "inventory",
-         bag: "inventory",
- ... (75 more removed lines; see GitHub link above)
+     var am = Qm(8298);
+     const Xm = "preroll",
+       Om = "data-preroll-waiting",
+       nm = 1e4,
+       gm = /click the play icon/i,
+       Ym = 200;
+     let cm = 0,
+       Km = null;
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L1288-L1296` → after: `L327-L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L327-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/109.js#L327-L331) · [Before (L1288-L1296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/109.js#L1288-L1296)

```diff
-     function ph(hh, bh, Bh, xh) {
-       const Vh = Bh(function(hh, bh) {
-           return "attack" !== hh || bh ? Qh[hh].label : "hudLayout:attackContext"
-         }(hh, bh)),
-         kh = xh[hh];
-       return kh ? Bh("hudLayout:slotWithKey", {
-         slot: Vh,
-         key: kh
-       }) : Vh
+     function ym() {
+       return {
+         waiting: cm > 0,
+         newest: Km
+       }
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L1299-L1300` → after: `L334-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L334-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/109.js#L334-L341) · [Before (L1299-L1300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/109.js#L1299-L1300)

```diff
-     function dh(hh, bh, Bh, xh) {
-       return hh.map((hh => ph(hh, bh, Bh, xh))).join(", ")
+     function em() {
+       const mm = document.getElementById(Xm);
+       return null === mm ? null : Fm(mm).filter(bm).map((mm => ({
+         width: mm.clientWidth,
+         height: mm.clientHeight,
+         state: mm.ended ? "ended" : Vm(mm) ? "playing" : "paused",
+         playedS: mm.currentTime
+       })))
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L1329` → after: `L345-L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L345-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/109.js#L345-L353) · [Before (L1329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/109.js#L1329)

```diff
-       return hh ? ["X"] : ["P", "X"]
+       const xm = [...mm.querySelectorAll("video")];
+       for (const Qm of mm.querySelectorAll("iframe")) {
+         let mm = null;
+         try {
+           mm = Qm.contentDocument
+         } catch {}
+         null !== mm && xm.push(...Fm(mm))
+       }
+       return xm
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L1341-L1366` → after: `L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/109.js#L357) · [Before (L1341-L1366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/109.js#L1341-L1366)

```diff
-       const bh = hh.querySelector(".InGameUi .TouchComponentsButtons");
-       if (!bh) return Oh;
-       const Bh = {},
-         Vh = {};
-       for (const Oh of xh) {
-         const hh = bh.querySelector(`.TouchSlot${Oh} > .TouchKey`);
-         if (hh) {
-           var kh, vh;
-           Bh[Oh] = hh.cloneNode(!0);
-           const bh = (null !== (kh = null === (vh = hh.querySelector(".TouchKeyLabel")) || void 0 === vh ? void 0 : vh.textContent) && void 0 !== kh ? kh : "").split(/\s+/).filter((hh => !/[\d\xd7]/.test(hh))).join(" ");
-           bh && (Vh[Oh] = bh)
-         }
-       }
-       const Zh = bh => {
-           const Bh = hh.querySelector(`.InGameUi ${bh}`);
-           return null !== Bh && !Bh.classList.contains("Hidden")
- ... (10 more removed lines; see GitHub link above)
+       return mm.clientWidth > 1 && mm.clientHeight > 1
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L1369-L1373` → after: `L360-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L360-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/109.js#L360-L361) · [Before (L1369-L1373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/109.js#L1369-L1373)

```diff
-     function Zh(hh, bh) {
-       const {
-         faces: Bh
-       } = hh;
-       return null === Bh || xh.some((hh => Vh[hh] === bh && void 0 !== Bh[hh]))
+     function Vm(mm) {
+       return !mm.paused && mm.currentTime > 0
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L1376-L1380` → after: `L367-L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L367-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/109.js#L367-L471) · [Before (L1376-L1380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/109.js#L1376-L1380)

```diff
-     function Rh(hh, bh) {
-       const Bh = {};
-       for (const xh of [...kh(bh), "G"]) {
-         const bh = hh.names[xh];
-         bh && (Bh[Vh[xh]] = bh)
+     function tm(mm) {
+       let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nm,
+         Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Dm;
+       const ym = document.getElementById(Xm);
+       if (null === ym) return mm(!0), () => {};
+       const em = {
+         opened: null,
+         shown: null
+       };
+       Km = em;
+       let tm = !1;
+       const Jm = mm => {
+         tm || (tm = !0, em.opened = {
+           why: mm,
+           at: performance.now()
+         }, clearTimeout(pm), cm--, 0 === cm && ym.removeAttribute(Om))
+ ... (89 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L1398` → after: `L475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/109.js#L475) · [Before (L1398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/109.js#L1398)

```diff
-   8222: (hh, bh, Bh) => {
+   8298: (mm, xm, Qm) => {
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L1401` → after: `L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/109.js#L479) · [Before (L1401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/109.js#L1401)

```diff
-       g: () => nh
+       h: () => am
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L1403-L1417` → after: `L481-L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L481-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/109.js#L481-L487) · [Before (L1403-L1417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/109.js#L1403-L1417)

```diff
-     var xh = Bh(8204),
-       Vh = Bh(8226),
-       kh = Bh(4924),
-       Oh = Bh(4992);
-     const vh = 2,
-       Zh = new Set(["effects"]),
-       Rh = (hh, bh, Bh, xh) => {
-         const vh = (0, Vh.n)(bh, xh).includes(hh) ? hh : (0, Vh.n)(hh, xh).includes(bh) ? bh : null;
-         if (null === vh || "joystick" === vh || "chat" === vh) return !1;
-         const Zh = vh === hh ? bh : hh;
-         if ((0, kh.O)(vh)) return (0, Oh.z)(Zh, Bh.hudElements[Zh], xh);
-         if ("hotbar" !== vh || !(0, Vh.y)(Zh)) return !0;
-         if ((0, kh.J)(Bh.hudElements[Zh]) || (0, kh.J)(Bh.hudElements.inventory)) return !1;
-         return !(Bh.hudLocked.includes(Zh) || Bh.hudLocked.includes("inventory")) || (0, kh.I)(Bh.hudElements.hotbar)
-       };
+     const am = .05,
+       Xm = .25;
+ 
+     function Om(mm, xm) {
+       const Qm = Number.parseFloat(xm.getComputedStyle(mm).opacity);
+       return Number.isNaN(Qm) ? 1 : Qm
+     }
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L1420-L1442` → after: `L490-L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L490-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/109.js#L490-L493) · [Before (L1420-L1442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/109.js#L1420-L1442)

```diff
-       let Oh = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       const nh = hh => (0, Vh.I)(hh, Oh).some((hh => (0, kh.w)(Bh.hudElements, hh)));
-       if (nh(hh) || Zh.has(hh)) return [];
-       const oh = hh => {
-           var bh, xh;
-           return "shop" === hh && 1 !== (null !== (bh = null === (xh = Bh.hudElements.bag) || void 0 === xh ? void 0 : xh[2]) && void 0 !== bh ? bh : 1) || (0, Vh.I)(hh, Oh).some((hh => void 0 !== Bh.hudElements[hh]))
-         },
-         Wh = Vh.m.get(hh),
-         Th = bh.filter((bh => {
-           let {
-             id: Bh
-           } = bh;
-           return Wh ? Wh.has(Bh) && !nh(Bh) : Bh === hh
-         })),
-         Hh = new Set;
-       for (const Vh of bh) Vh.id === hh || null !== Wh && void 0 !== Wh && Wh.has(Vh.id) || Hh.has(Vh.id) || nh(Vh.id) || Zh.has(Vh.id) || Th.some((hh => {
- ... (7 more removed lines; see GitHub link above)
+       let am = 1,
+         Xm = mm;
+       for (; null !== Xm;) am *= Om(Xm, Qm), Xm = Xm === xm ? null : Xm.parentElement;
+       return am
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/109.js` (Changed code · before: `L1444-L1454` → after: `L495-L506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80R495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-08bb2587f4b3733b49949f2dc73b96cd9e3114c66964a317c2b7d8a927863e80) · [After (L495-L506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/109.js#L495-L506) · [Before (L1444-L1454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/109.js#L1444-L1454)

```diff
-   },
-   8162: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       d: () => xh
-     });
-     const xh = {
-       minTarget: 44,
-       minFrequent: 60,
-       minGap: 8,
-       minText: 11,
-       reachPx: 360
+ 
+     function gm(mm) {
+       const xm = mm.ownerDocument.defaultView;
+       if (null === xm) return !1;
+       const Qm = xm.innerWidth * xm.innerHeight * Xm;
+       for (const Xm of mm.querySelectorAll("iframe")) {
+         var Om;
+         if (!(Xm.clientWidth * Xm.clientHeight < Qm || !1 === (null === (Om = Xm.checkVisibility) || void 0 === Om ? void 0 : Om.call(Xm, {
+             visibilityProperty: !0
+           }))) && nm(Xm, mm, xm) >= am) return !0
+       }
+       return !1
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/110.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/110.js` (31 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae)

#### 1. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/110.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/110.js#L2)

```diff
- export const ids = [110, 134];
+ export const ids = [110];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L4-L119` → after: `L4-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L4-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/110.js#L4-L40) · [Before (L4-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/110.js#L4-L119)

```diff
-     8293: (hh, bh, Bh) => {
-         Bh.r(bh), Bh.d(bh, {
-           default: () => vv
-         });
-         var xh = Bh(52),
-           Vh = Bh(1326),
-           kh = Bh.n(Vh),
-           Oh = Bh(1981),
-           vh = Bh(1986),
-           Zh = Bh(19),
-           Rh = Bh(66),
-           nh = Bh(8299),
-           oh = Bh(8310),
-           Wh = Bh(8314),
-           Th = Bh(5993),
-           Hh = Bh(1364);
- ... (100 more removed lines; see GitHub link above)
+   8383: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => Km,
+       h: () => cm,
+       j: () => bm,
+       k: () => ym
+     });
+     var am = Qm(7577),
+       Xm = Qm(8356),
+       Om = Qm(5222);
+     const nm = [{
+         id: "shop",
+         key: ".TouchInventoryKey.ShopKey",
+         x: "--touch-shop-onscreen-x",
+         y: "--touch-shop-onscreen-y",
+         on: "--touch-shop-onscreen-on"
+ ... (21 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L121-L169` → after: `L42-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L42-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/110.js#L42-L49) · [Before (L121-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/110.js#L121-L169)

```diff
-           const Vh = hh.slice(bh),
-             kh = /^#(?:ifdef|ifndef|else|endif|define)\b/.exec(Vh);
-           if (kh) return kh[0].length;
-           const Oh = /^[\w-]+\.(?:png|md|wgsl|json|zip)\b/.exec(Vh);
-           if (Oh) return Oh[0].length;
-           lh.lastIndex = 0;
-           const vh = lh.exec(Vh);
-           if (vh) return vh[0].length + Qh(Vh, vh[0].length);
-           const Zh = /^!?([A-Za-z_]\w*)/.exec(Vh);
-           if (!Zh) return 0;
-           const Rh = Zh[1],
-             nh = /^(?:bloxd[A-Z0-9]|Bloxd[A-Z]|BLOXD_)/.test(Rh);
-           let oh = Zh[0].length;
-           if ((nh || /^[a-z]/.test(Rh)) && "*" === Vh[oh] && !/\w/.test(null !== (xh = Vh[oh + 1]) && void 0 !== xh ? xh : "")) return oh + 1;
-           const Wh = /^<[\w<>, ]*>/.exec(Vh.slice(oh)),
-             Th = oh + (Wh && Bh.has(Rh) ? Wh[0].length : 0),
- ... (33 more removed lines; see GitHub link above)
+           const Qm = Ym(mm),
+             am = null === (xm = mm.parentElement) || void 0 === xm ? void 0 : xm.style;
+           return Qm && am ? {
+             x: parseFloat(am.getPropertyValue(Qm.x)) || 0,
+             y: parseFloat(am.getPropertyValue(Qm.y)) || 0
+           } : {
+             x: 0,
+             y: 0
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L171-L173` → after: `L51-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L51-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/110.js#L51-L100) · [Before (L171-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/110.js#L171-L173)

```diff
-           return Oh(), vh(), Bh.join("\n\n")
-         }
-         nh.b.registerLanguage("javascript", oh.d), nh.b.registerLanguage("typescript", Wh.b), nh.b.registerLanguage("wgsl", (function(hh) {
+         }(mm);
+       return {
+         left: xm.left - Qm.x,
+         top: xm.top - Qm.y,
+         right: xm.right - Qm.x,
+         bottom: xm.bottom - Qm.y,
+         width: xm.width,
+         height: xm.height,
+         move: Qm
+       }
+     }
+ 
+     function ym(mm, xm) {
+       return mm.classList.contains((0, Om.M)(xm))
+     }
+ 
+ ... (34 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L175-L179` → after: `L102-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L102-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/110.js#L102-L105) · [Before (L175-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/110.js#L175-L179)

```diff
-             name: "WGSL",
-             keywords: {
-               keyword: "alias break case const const_assert continue continuing default discard else fn for if let loop override return struct switch var while private function",
-               type: "bool f16 f32 i32 u32 array atomic ptr",
-               literal: ["true", "false"]
+             vars: xm,
+             was: null !== (Qm = null === Xm || void 0 === Xm ? void 0 : Xm.move) && void 0 !== Qm ? Qm : {
+               x: 0,
+               y: 0
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L181-L193` → after: `L107-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L107-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/110.js#L107-L109) · [Before (L181-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/110.js#L181-L193)

```diff
-             contains: [hh.C_LINE_COMMENT_MODE, hh.C_BLOCK_COMMENT_MODE, {
-               scope: "meta",
-               match: /^\s*#(?:ifdef|ifndef|else|endif|define)\b.*$/
-             }, {
-               scope: "type",
-               match: new RegExp(`\\b(?:${wh}|Bloxd\\w*)\\b`)
-             }, {
-               scope: "number",
-               match: /\b(?:0[xX][0-9a-fA-F]+|\d+\.?\d*(?:[eE][+-]?\d+)?|\.\d+(?:[eE][+-]?\d+)?)[fhiu]?\b/
-             }, {
-               scope: "title.function",
-               match: /\b(?!(?:if|for|while|switch|return|loop)\b)[A-Za-z_]\w*(?=\s*(?:<[\w<>, ]*>)?\()/
-             }]
+             box: Xm && Xm.width > 0 && Xm.height > 0 ? Xm : null,
+             placed: em(mm.documentElement, xm.id),
+             ownMove: ym(mm.documentElement, xm.id)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L195-L202` → after: `L111-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L111-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/110.js#L111-L128) · [Before (L195-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/110.js#L195-L202)

```diff
-         }));
-         const ph = {
-             js: "javascript",
-             ts: "typescript",
-             javascript: "javascript",
-             typescript: "typescript",
-             wgsl: "wgsl"
-           },
+         })),
+         [Pm, tm] = um,
+         Jm = Pm.box && tm.box && !Pm.ownMove && !tm.ownMove && (Pm.placed || tm.placed) && Pm.box.left < tm.box.right && tm.box.left < Pm.box.right ? (0, Xm.I)([Pm.box, tm.box]) : null;
+       for (const {
+           vars: am,
+           was: nm,
+           box: gm,
+           placed: Km
+         }
+         of um) {
+         let mm = {
+           x: 0,
+           y: 0
+         };
+         if (Km && !gm) continue;
+         const xm = null !== Jm && void 0 !== Jm ? Jm : Km ? gm : null;
+ ... (2 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L204-L276` → after: `L130-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L130-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/110.js#L130-L131) · [Before (L204-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/110.js#L204-L276)

```diff
-             javascript: "JavaScript",
-             typescript: "TypeScript",
-             wgsl: "WGSL"
-           },
-           Ih = 24;
- 
-         function Jh(hh) {
-           let {
-             code: bh,
-             lang: Bh,
-             compact: Vh = !1
-           } = hh;
-           const Oh = (0, xh.useMemo)((() => function(hh, bh) {
-               const Bh = ph[bh];
-               return Bh ? nh.b.highlight(hh, {
-                 language: Bh
- ... (57 more removed lines; see GitHub link above)
+             x: Fm(Qm.x),
+             y: Fm(Qm.y)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L323-L357` → after: `L134-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L134-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/110.js#L134-L231) · [Before (L323-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/110.js#L323-L357)

```diff
-         const Ph = /^(?:fn|struct|const)\s+([A-Za-z_]\w*)/;
- 
-         function rh(hh) {
-           return /^fn\b/.test(hh) ? "fn" : /^struct\b/.test(hh) ? "struct" : "const"
-         }
-         const Uh = /^fn (bloxd\w+)\(/;
- 
-         function Ah(hh) {
-           return hh.replace(/^\/\/ ?/, "")
-         }
- 
-         function Mh(hh) {
-           const bh = hh.replace(/\r\n/g, "\n").split("\n"),
-             Bh = {
-               intro: [],
-               declarations: [],
- ... (19 more removed lines; see GitHub link above)
+         mm.x === nm.x && mm.y === nm.y || (0 === mm.x && 0 === mm.y ? (Ym.style.removeProperty(am.x), Ym.style.removeProperty(am.y), am.on && Ym.style.removeProperty(am.on)) : (Ym.style.setProperty(am.x, `${mm.x}px`), Ym.style.setProperty(am.y, `${mm.y}px`), am.on && Ym.style.set … [truncated]
+       }
+     }
+     const Vm = new WeakMap
+   },
+   8381: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       C: () => Ym,
+       G: () => tm,
+       H: () => Vm,
+       J: () => Fm,
+       N: () => cm,
+       Q: () => bm,
+       R: () => km,
+       U: () => om,
+       Y: () => Km,
+ ... (82 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L359-L417` → after: `L233-L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L233-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/110.js#L233-L344) · [Before (L359-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/110.js#L359-L417)

```diff
-           for (; vh < bh.length;) {
-             const hh = bh[vh];
-             if (hh.startsWith("//")) {
-               var Rh;
-               const hh = vh,
-                 kh = [];
-               for (; vh < bh.length && bh[vh].startsWith("//");) kh.push(Ah(bh[vh])), vh++;
-               if (kh.every((hh => Uh.test(hh)))) {
-                 kh.forEach(((bh, Bh) => {
-                   Zh("hook", Uh.exec(bh)[1], [bh], hh + Bh, hh + Bh)
-                 }));
-                 continue
-               }
-               const Oh = null !== (Rh = bh[vh]) && void 0 !== Rh ? Rh : "";
-               "" === Oh.trim() || Oh.startsWith("#") ? 0 === Bh.declarations.length && 0 === xh.length && "" === Oh.trim() ? Bh.intro.push(kh) : xh.push(kh) : Vh = kh;
-               continue
- ... (43 more removed lines; see GitHub link above)
+         for (const am of mm) Qm(am, 0);
+         return xm
+       }(Fm(mm).flatMap((mm => mm.classList.contains("AuraBarWrapper") ? [] : mm.classList.contains("BottomScreenStatBarList") ? Array.from(mm.children) : [mm]))).filter((mm => !mm.matches(Dm)))
+     }
+     const Dm = "[data-over-keys]",
+       um = 8;
+ 
+     function Pm(mm, xm, Qm) {
+       const am = (mm.top + mm.bottom) / 2;
+       let Xm = mm.bottom;
+       for (let nm = 0; nm <= xm.length; nm++) {
+         const Qm = Xm - (mm.bottom - mm.top),
+           Om = xm.filter((xm => xm.left < mm.right && xm.right > mm.left && xm.top < Xm + um && xm.bottom > Qm));
+         if (0 === Om.length) break;
+         const nm = Om.reduce(((mm, xm) => xm.top < mm.top ? xm : mm));
+         if (nm.top < am && nm.bottom < mm.bottom) return 0;
+ ... (96 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L419-L432` → after: `L346-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L346-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/110.js#L346-L349) · [Before (L419-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/110.js#L419-L432)

```diff
-             title: null !== (bh = null === (Bh = /^# (.+)$/m.exec(Vh)) || void 0 === Bh || null === (xh = Bh[1]) || void 0 === xh ? void 0 : xh.trim()) && void 0 !== bh ? bh : "",
-             intro: Vh.replace(/^# .+\n/m, "").trim(),
-             groups: kh.map((hh => {
-               var bh;
-               const Bh = hh.indexOf("\n"),
-                 xh = hh.slice(3, -1 === Bh ? void 0 : Bh).trim();
-               let Vh = -1 === Bh ? "" : hh.slice(Bh + 1);
-               const kh = /^\s*<!-- (?:from (\S+)|(end)) -->\n?/.exec(Vh);
-               return kh && (Vh = Vh.slice(kh[0].length)), {
-                 heading: xh,
-                 from: kh ? null !== (bh = kh[1]) && void 0 !== bh ? bh : "end" : null,
-                 prose: Vh.trim()
-               }
-             }))
+             left: Math.min(...am.map((mm => mm.left))),
+             top: Math.min(...am.map((mm => mm.top))),
+             right: Math.max(...am.map((mm => mm.right))),
+             bottom: Math.max(...am.map((mm => mm.bottom)))
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L434-L436` → after: `L351-L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L351-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/110.js#L351-L546) · [Before (L434-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/110.js#L434-L436)

```diff
-         }
- 
-         function hb(hh) {
+         }(bm, em),
+         tm = Ym.get(Vm),
+         Jm = {
+           shift: 0,
+           rise: null
+         };
+       let Am = 0;
+       if (Pm) {
+         var Zm;
+         const xm = um.getBoundingClientRect(),
+           Qm = Pm.right - Pm.left,
+           Om = Pm.bottom - Pm.top;
+         Jm.shift = (0, am.Y)({
+           start: xm.left,
+           end: xm.right,
+           width: Qm,
+ ... (180 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L438-L468` → after: `L548-L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L548-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/110.js#L548-L565) · [Before (L438-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/110.js#L438-L468)

```diff
-           const {
-             guide: Bh,
-             declarations: xh,
-             functionNames: Vh
-           } = hh, kh = hh => hh.map((hh => Lh(hh, Vh))), Oh = new Map;
-           let vh = -1;
-           for (const Wh of Bh.groups) {
-             if (null === Wh.from || "end" === Wh.from) continue;
-             const hh = xh.findIndex((hh => hh.names.includes(Wh.from)));
-             if (-1 === hh) throw new Error(`"${Bh.title}" starts its group "${Wh.heading}" at ${Wh.from}, which it doesn't show`);
-             if (hh <= vh) throw new Error(`"${Bh.title}"'s group "${Wh.heading}" starts before the group above it`);
-             Oh.set(Wh.heading, hh), vh = hh
-           }
-           if (xh.length > 0 && (0 === Oh.size || 0 !== Math.min(...Oh.values()))) throw new Error(`"${Bh.title}" has no group for ${xh[0].names[0]}`);
-           const Zh = [...Oh.values()].sort(((hh, bh) => hh - bh)),
-             Rh = [];
- ... (15 more removed lines; see GitHub link above)
+           return !(!mm.contains("TouchHotbar") || !mm.contains("TouchHotbarBagOnly")) && (nm.q.some((xm => mm.contains(xm))) || mm.contains("HudMove-shop") && !0 === (null === xm || void 0 === xm || null === (Qm = xm.matchMedia) || void 0 === Qm ? void 0 : Qm.call(xm, Om.g).match … [truncated]
+         }(Xm, mm.defaultView)) return om(em, bm, {
+         shift: 0,
+         rise: null,
+         overSlots: !1
+       });
+       if (!(0, nm.C)(Xm) || cm && (null === (xm = mm.defaultView) || void 0 === xm || null === (Qm = xm.matchMedia) || void 0 === Qm || !Qm.call(xm, Om.e).matches)) return !1;
+       const Dm = Km.getBoundingClientRect(),
+         um = function(mm) {
+           const xm = mm.querySelector(".BagKey"),
+             Qm = xm.offsetHeight;
+           if (0 === Qm) return null;
+           const am = mm.getBoundingClientRect(),
+             Xm = Math.max(0, xm.getBoundingClientRect().height - Qm);
+           return {
+             right: am.right,
+ ... (2 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L470-L474` → after: `L567-L588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L567-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/110.js#L567-L588) · [Before (L470-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/110.js#L470-L474)

```diff
-           const oh = [Bh.intro, ...kh(null !== (bh = hh.intro) && void 0 !== bh ? bh : [])];
-           return [`# ${Bh.title}`, oh.filter(Boolean).join("\n\n"), ...Rh].join("\n\n") + "\n"
-         }
- 
-         function bb(hh, bh, Bh) {
+         }(ym);
+       if (0 === Dm.width || null === um) return !1;
+       const Pm = Fm.getBoundingClientRect(),
+         tm = ym.getBoundingClientRect().top,
+         Zm = (0, nm.H)(em),
+         km = Vm({
+           slotsLeft: Pm.left,
+           slotsRight: Pm.right,
+           width: Dm.width,
+           height: Dm.height,
+           roomWidth: Km.offsetWidth || Dm.width,
+           roomHeight: Km.offsetHeight || Dm.height,
+           zoneRight: (0, nm.x)(mm),
+           rowTop: tm,
+           obstacles: [],
+           endRight: um.right,
+ ... (6 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L476-L493` → after: `L590-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L590-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/110.js#L590-L715) · [Before (L476-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/110.js#L476-L493)

```diff
-           const kh = null !== (xh = null === (Vh = Bh.source) || void 0 === Vh ? void 0 : Vh.call(Bh, hh)) && void 0 !== xh ? xh : Eh(hh),
-             Oh = [hh.doc, ...bh].filter((hh => hh.length > 0)).map((hh => Lh(hh, Bh.functionNames)));
-           return [`### ${hh.names.join(", ")}`, `\`\`\`wgsl\n${kh}\n\`\`\``, ...Oh].join("\n\n")
-         }
-         const Bb = new WeakMap;
- 
-         function xb(hh) {
-           let bh = Bb.get(hh);
-           if (!bh) {
-             bh = {
-               intro: [],
-               cards: []
-             };
-             for (const Bh of hh.blocks) "heading" === Bh.kind && 3 === Bh.level ? bh.cards.push({
-               heading: Bh,
-               blocks: []
- ... (2 more removed lines; see GitHub link above)
+           return (0, nm.y)(Am, em, {
+             ...mm,
+             rowTop: tm,
+             obstacles: Zm
+           }, `end ${Math.round(um.bottom-mm.besideBottom)}:${Math.round(mm.right-mm.left)}x${Math.round(mm.height)}`, !(null !== (xm = mm.judge) && void 0 !== xm && xm) && !(null !== (Qm = null === bm || void 0 === bm ? void 0 : bm.overSlots) && void 0 !== Qm && Qm))
+         }));
+       return om(em, bm, km)
+     }
+ 
+     function om(mm, xm, Qm) {
+       var am;
+       Jm.set(mm, Qm), (null === xm || void 0 === xm ? void 0 : xm.overSlots) !== Qm.overSlots && mm.classList.toggle("ShopOverSlots", Qm.overSlots);
+       return (0, nm.R)(mm, xm, Qm, {
+         shift: "--touch-shop-above-shift",
+         riseClass: "ShopAboveUp",
+         rise: "--touch-shop-above-rise"
+ ... (110 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L495-L1021` → after: `L717-L809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L717-L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/110.js#L717-L809) · [Before (L495-L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/110.js#L495-L1021)

```diff
-           return bh
-         }
- 
-         function Vb(hh, bh, Bh) {
-           return hh.toLowerCase().includes(Bh) || bh.some((hh => (0, Sh.l)(hh).toLowerCase().includes(Bh)))
-         }
- 
-         function kb(hh, bh) {
-           const {
-             cards: Bh
-           } = xb(hh);
-           return !bh || hh.heading.text.toLowerCase().includes(bh) ? Bh : Bh.filter((hh => Vb(hh.heading.text, hh.blocks, bh)))
-         }
-         const Ob = "shaders",
-           vb = "shaders";
-         let Zb = null;
- ... (511 more removed lines; see GitHub link above)
+         }(Qm, cm) : null;
+         if (Km) return Km;
+         if ("drawn" === Ym) {
+           var ym;
+           const mm = (null !== (ym = Qm.querySelector(".JoystickBase")) && void 0 !== ym ? ym : Qm).getBoundingClientRect();
+           return mm.width > 0 ? (0, am.d)(mm) : null
+         }
+         const em = parseFloat(Qm.style.width);
+         if (!(em > 0)) return null;
+         const Fm = cm.left + .15 * xm.innerWidth,
+           bm = cm.top + .5 * xm.innerHeight;
+         return {
+           left: Fm,
+           top: bm,
+           right: Fm + em,
+           bottom: bm + em
+ ... (77 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L1023-L1025` → after: `L811-L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L811-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/110.js#L811-L812) · [Before (L1023-L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/110.js#L1023-L1025)

```diff
-             title: "Systems",
-             section: "codeApi",
-             pageIds: ["meshEntities", "qte", "dialogueVoices"]
+             x: 0,
+             y: xm.bottom - mm.top
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L1027-L1029` → after: `L814-L815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L814-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/110.js#L814-L815) · [Before (L1027-L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/110.js#L1027-L1029)

```diff
-             title: "Assets",
-             section: "codeApi",
-             pageIds: ["particles", "sounds", "icons", "skins", "blockNames", "itemNames"]
+             x: xm.left - mm.right,
+             y: 0
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L1031-L1055` → after: `L817-L820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L817-L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/110.js#L817-L820) · [Before (L1031-L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/110.js#L1031-L1055)

```diff
-             title: "Shaders",
-             section: "shaders",
-             pageIds: ib.filter((hh => "shaders" === hh.section)).map((hh => hh.id))
-           }];
- 
-         function Qb(hh) {
-           return ib.find((bh => bh.id === hh))
-         }
-         const Lb = new Map;
- 
-         function pb(hh) {
-           let bh = Lb.get(hh.id);
-           return bh || (bh = (0, Sh.z)(hh.markdown, "changelog" === hh.layout ? 3 : 2), Lb.set(hh.id, bh)), bh
-         }
- 
-         function db(hh, bh) {
- ... (9 more removed lines; see GitHub link above)
+             x: xm.right - mm.left,
+             y: 0
+           }])).sort(((mm, xm) => Math.abs(mm.x) + Math.abs(mm.y) - (Math.abs(xm.x) + Math.abs(xm.y)))),
+           Fm = mm => {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L1057-L1276` → after: `L822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/110.js#L822) · [Before (L1057-L1276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/110.js#L1057-L1276)

```diff
-             if (hh.sourceAnchor === Vh) return {
-               page: hh,
-               anchor: ""
-             };
-             if (db(hh, Vh)) return {
-               page: hh,
-               anchor: Vh
-             }
-           }
-           return {
-             page: xh,
-             anchor: Vh
-           }
-         }
-         const Jb = {
-           Examples: {
- ... (204 more removed lines; see GitHub link above)
+             return xm.left >= Qm.left && xm.top >= Qm.top && xm.right <= Qm.right && xm.bottom <= Qm.bottom
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L1278-L1402` → after: `L824-L961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L824-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/110.js#L824-L961) · [Before (L1278-L1402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/110.js#L1278-L1402)

```diff
-           Eb = new Map;
- 
-         function ub() {
-           let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "codeApi",
-             bh = Eb.get(hh);
-           if (!bh) {
-             bh = new Map;
-             const Bh = (hh, Bh) => {
-               bh.has(hh) || bh.set(hh, Bh)
-             };
-             for (const bh of ib)
-               if (bh.section === hh)
-                 for (const hh of pb(bh).sections)
-                   if (tb(bh.layout)) Bh(hh.heading.text, {
-                     pageId: bh.id,
-                     anchor: hh.heading.anchor
- ... (109 more removed lines; see GitHub link above)
+           bm = null !== (nm = null !== (gm = null !== (Ym = em.find((mm => ym(cm, mm) && Fm(mm) && ym(Xm, mm) && ym(Om, mm)))) && void 0 !== Ym ? Ym : em.find((mm => ym(cm, mm) && Fm(mm) && ym(Xm, mm)))) && void 0 !== gm ? gm : em.find(Fm)) && void 0 !== nm ? nm : em[0];
+         return {
+           x: Math.round(bm.x),
+           y: Math.round(bm.y)
+         }
+       }(Zm, (Jm ? [(sm = Jm, {
+         box: sm,
+         gap: Xm.e
+       })] : []).concat((0, am.s)(mm.querySelectorAll(Dm)).map(Km)), dm, Sm, rm.concat((0, am.s)(mm.querySelectorAll(um)))))
+     }
+   },
+   8401: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       d: () => em,
+       f: () => Fm,
+       j: () => bm,
+ ... (122 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L1404` → after: `L963-L964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L963-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/110.js#L963-L964) · [Before (L1404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/110.js#L1404)

```diff
-             text: bh
+             slot: xm,
+             probe: Qm
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L1406-L1422` → after: `L966-L968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L966-L968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/110.js#L966-L968) · [Before (L1406-L1422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/110.js#L1406-L1422)

```diff
-           const Bh = [];
-           let Vh = 0;
-           for (const xh of bh.matchAll(Sh.j)) {
-             xh.index > Vh && Bh.push(...nB(bh.slice(Vh, xh.index)));
-             const [, hh, kh, Oh, vh, Zh] = xh;
-             hh ? Bh.push((0, Hh.jsx)(WB, {
-               code: (0, Sh.q)(hh, kh)
-             })) : Oh ? Bh.push((0, Hh.jsx)("strong", {
-               children: (0, Hh.jsx)(TB, {
-                 text: Oh
-               })
-             })) : Bh.push((0, Hh.jsx)(oB, {
-               href: Zh,
-               children: (0, Hh.jsx)(TB, {
-                 text: vh
-               })
- ... (1 more removed lines; see GitHub link above)
+           return {
+             slot: xm,
+             face: Km(Qm)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L1424-L1437` → after: `L970-L981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L970-L981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/110.js#L970-L981) · [Before (L1424-L1437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/110.js#L1424-L1437)

```diff
-           return Vh < bh.length && Bh.push(...nB(bh.slice(Vh))), (0, Hh.jsx)(Hh.Fragment, {
-             children: Bh.map(((hh, bh) => (0, Hh.jsx)(xh.Fragment, {
-               children: hh
-             }, bh)))
-           })
-         }
-         const HB = /("[^"]*"|'[^']*'|`[^`]*`)|([A-Za-z_$][\w$]*)|(\d+(?:\.\d+)?)|(\s+)|([^\w\s"'`$]+)/g,
-           tB = new Set(["string", "number", "boolean", "null", "undefined", "void", "any", "unknown", "never", "object", "true", "false", "keyof", "typeof", "in", "extends", "readonly"]);
- 
-         function fB(hh) {
-           let {
-             type: bh
-           } = hh;
-           const Bh = Ab(),
+         }));
+         if (am.every((mm => {
+             let {
+               face: xm
+             } = mm;
+             return null === xm
+           }))) return null;
+         const Xm = [...mm.querySelectorAll(":scope > .TouchKeyHit")].filter((mm => mm.classList.contains("BoostKey") || !xm.some((xm => mm.classList.contains(`TouchSlot${xm}`))))).map(em),
+           nm = [...mm.ownerDocument.querySelectorAll(Fm)].map(ym);
+         return function(mm, xm) {
+           const Qm = [...xm],
+             am = [],
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L1439-L1502` → after: `L983-L985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L983-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/110.js#L983-L985) · [Before (L1439-L1502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/110.js#L1439-L1502)

```diff
-           for (const xh of bh.trim().matchAll(HB)) {
-             const [hh, bh, kh, Oh, vh] = xh;
-             bh ? Vh.push((0, Hh.jsx)("span", {
-               className: "DocsTypeString",
-               children: hh
-             })) : kh && Bh.has(kh) ? Vh.push((0, Hh.jsx)(wB, {
-               name: kh,
-               definition: Bh.get(kh)
-             })) : kh ? Vh.push((0, Hh.jsx)("span", {
-               className: tB.has(kh) ? "DocsTypeKeyword" : "DocsTypeName",
-               children: hh
-             })) : Oh ? Vh.push((0, Hh.jsx)("span", {
-               className: "DocsTypeNumber",
-               children: hh
-             })) : vh ? Vh.push(" ") : Vh.push((0, Hh.jsx)("span", {
-               className: "DocsTypePunctuation",
- ... (48 more removed lines; see GitHub link above)
+           for (const {
+               face: gm,
+               slot: cm
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L1504-L1658` → after: `L987-L999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L987-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/110.js#L987-L999) · [Before (L1504-L1658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/110.js#L1504-L1658)

```diff
-           }), [oh]), (0, xh.useEffect)((() => () => {
-             clearTimeout(Xh.current)
-           }), []), (0, xh.useLayoutEffect)((() => {
-             if (!oh || !vh.current || !Zh.current) return void th(null);
-             const hh = vh.current.getBoundingClientRect(),
-               bh = Zh.current.offsetHeight,
-               Bh = Math.min(XB, window.innerWidth - 32),
-               xh = Math.min(Math.max(16, hh.left), window.innerWidth - Bh - 16),
-               Vh = hh.bottom + KB + bh < window.innerHeight;
-             th({
-               left: xh,
-               top: Vh ? hh.bottom + KB : Math.max(16, hh.top - KB - bh)
-             })
-           }), [oh]), (0, Hh.jsxs)(Hh.Fragment, {
-             children: [(0, Hh.jsx)("button", {
-               type: "button",
- ... (139 more removed lines; see GitHub link above)
+             of mm) null !== gm && (Qm.some((mm => (0, Om.k)(gm, mm, Ym.b))) ? Xm.push(cm) : (am.push(cm), Qm.push(gm)));
+           const nm = [...am, ...Xm];
+           return mm.map((mm => {
+             let {
+               slot: xm,
+               face: Qm
+             } = mm;
+             return null === Qm ? xm : nm.shift()
+           }))
+         }(am, [...Xm, ...nm].filter((mm => null !== mm)))
+       } finally {
+         for (const {
+             probe: mm
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L1660-L1838` → after: `L1001-L1017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR1001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L1001-L1017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/110.js#L1001-L1017) · [Before (L1660-L1838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/110.js#L1660-L1838)

```diff
-         };
-         var pB = Bh(429),
-           dB = Bh(2613);
- 
-         function IB(hh) {
-           return hh.startsWith("fa-")
-         }
-         const JB = {
-             text: "Text",
-             icon: "Icon",
-             progressBar: "Progress bar",
-             keyBinding: "Key binding",
-             other: "Other"
-           },
-           SB = {
-             text: "Text",
- ... (163 more removed lines; see GitHub link above)
+           of Qm) mm.remove()
+       }
+     }
+ 
+     function Vm(mm, xm) {
+       const [Qm, Om] = (0, am.useState)((() => (0, gm.i)(mm)));
+       return (0, am.useLayoutEffect)((() => {
+         var Qm;
+         const am = xm.current;
+         if (!am) return;
+         const Ym = (0, gm.i)(mm),
+           Km = () => {
+             const mm = bm(am, Ym);
+             Om((xm => {
+               const Qm = null !== mm && void 0 !== mm ? mm : xm.length === Ym.length ? xm : Ym;
+               return Qm.join() === xm.join() ? xm : Qm
+ ... (1 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L1840-L1876` → after: `L1019-L1252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR1019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L1019-L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/110.js#L1019-L1252) · [Before (L1840-L1876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/110.js#L1840-L1876)

```diff
-           return function(hh) {
-             const bh = Object.keys(hh);
-             return "string" === typeof hh.str && 1 === bh.length ? hh.str : hh
-           }(xh(FB(hh), 0))
-         }
- 
-         function zB(hh, bh) {
-           const Bh = aB(hh),
-             xh = gB[Bh].find((hh => hh.path.join(".") === bh.join("."))),
-             Vh = null !== xh && void 0 !== xh && xh.isRequired && "other" !== Bh ? sB(SB[Bh], bh) : void 0;
-           return qB(hh, bh, Vh)
-         }
- 
-         function cB(hh) {
-           switch (aB(hh)) {
-             case "text":
- ... (21 more removed lines; see GitHub link above)
+         Km(), window.addEventListener("resize", Km);
+         const ym = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(Km);
+         null === ym || void 0 === ym || ym.observe(null !== (Qm = am.closest(".BottomRightElements")) && void 0 !== Qm ? Qm : am);
+         const em = [(0, Xm.n)(nm.g, Km), (0, Xm.n)(cm.e, Km), (0, Xm.n)(nm.x, Km)];
+         return () => {
+           window.removeEventListener("resize", Km), null === ym || void 0 === ym || ym.disconnect();
+           for (const mm of em) mm()
+         }
+       }), [mm, xm]), Qm.length === (0, gm.i)(mm).length ? Qm : (0, gm.i)(mm)
+     }
+   },
+   8356: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       B: () => bm,
+       C: () => ym,
+       F: () => Dm,
+ ... (218 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L1891-L2117` → after: `L1255-L1428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR1255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L1255-L1428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/110.js#L1255-L1428) · [Before (L1891-L2117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/110.js#L1891-L2117)

```diff
- 
-         function yB(hh) {
-           let bh = "";
-           for (let Vh = 0; Vh < hh.length; Vh++) {
-             const kh = hh[Vh];
-             if ("\\" === kh) {
-               var Bh;
-               const xh = null !== (Bh = hh[Vh + 1]) && void 0 !== Bh ? Bh : "";
-               bh += "'" === xh ? "'" : kh + xh, Vh++
-             } else if ('"' === kh) bh += '\\"';
-             else {
-               var xh;
-               bh += null !== (xh = GB[kh]) && void 0 !== xh ? xh : kh
-             }
-           }
-           return `"${bh}"`
- ... (211 more removed lines; see GitHub link above)
+         return mm.flatMap((mm => {
+           const nm = xm[mm];
+           if ("inventory" !== mm || !nm || nm.right - nm.left <= Qm.right - Qm.left && nm.bottom - nm.top <= Qm.bottom - Qm.top) return [mm];
+           const [gm, Ym] = [Om("shop"), Om("bag")];
+           return gm && Ym && !(0, am.k)(gm, Ym, 0) ? ["shop", "bag"].filter(Xm) : [mm]
+         }))
+       },
+       Pm = new Map([
+         ["cluster", ym],
+         ["inventory", em]
+       ]),
+       tm = function(mm) {
+         let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         return {
+           id: mm,
+           label: `hudLayout:${mm}`,
+ ... (158 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L2119-L2122` → after: `L1430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR1430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/110.js#L1430) · [Before (L2119-L2122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/110.js#L2119-L2122)

```diff
-             level: bh,
-             text: Bh,
-             anchor: xh,
-             className: Vh
+             id: Qm
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/110.js` (Changed code · before: `L2124-L8421` → after: `L1432-L1459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42aeR1432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-7c117c2713e011ad87c21007a17fbd2148c5bc31c03e3f6692d96745417f42ae) · [After (L1432-L1459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/110.js#L1432-L1459) · [Before (L2124-L8421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/110.js#L2124-L8421)

```diff
-           const Oh = `h${Math.min(bh,6)}`;
-           return (0, Hh.jsxs)(Oh, {
-                 id: xh,
-                 className: kh()("DocsHeading", Vh),
-                 children: [(0, Hh.jsx)(TB, {
-                       text: Bh
-                     }), (0, Hh.jsx)("a", {
-                         className: "DocsHeadingAnchor",
-                         href: `#${xh}`,
-                         "aria-label": `Link to ${Bh.replace(/`/g,"")}`,children:"#"})]})}function bx(hh){let{items:bh,ordered:Bh}=hh;const xh=Bh?"ol":"ul";return(0,Hh.jsx)(xh,{className:"DocsList",children:bh.map(((hh,bh)=>(0,Hh.jsxs)("li",{children:[(0,Hh.jsx)(TB,{text:hh.text}) … [truncated]
-                           1,
-                           2
-                         })\ s * ([ ^ `]+?)\s*\1$/);return bh?bh[2]:null}function Tx(hh){return"paragraph"===hh.kind&&""===hh.text.trim()}function Hx(hh){const bh={name:hh.heading.text,description:[],params:[],returns:null};let Bh="description";for(const Vh of hh.blocks)if(!Tx(Vh) … [truncated]
-                               name: hh.trim()
-                             }))))): "table" === hh.kind && null !== (bh = hh.header[0]) && void 0 !== bh && bh.startsWith("Song") ? hh.rows.map((hh => {
-                               let [bh, Bh] = hh;
- ... (6282 more removed lines; see GitHub link above)
+           return em ? em.has(Qm) && !Km(Qm) : Qm === mm
+         })),
+         bm = new Set;
+       for (const Xm of xm) Xm.id === mm || null !== em && void 0 !== em && em.has(Xm.id) || bm.has(Xm.id) || Km(Xm.id) || Ym.has(Xm.id) || Fm.some((mm => {
+         let {
+           id: xm,
+           box: Om
+         } = mm;
+         return !cm(xm, Xm.id, Qm, nm) && (ym(xm) || ym(Xm.id)) && (0, am.k)(Om, Xm.box, gm)
+       })) && bm.add(Xm.id);
+       return [...bm]
+     }
+   },
+   8308: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       b: () => am
+ ... (12 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/111.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/111.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/111.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/111.js#L2)

```diff
- export const ids = [111];
+ export const ids = [111, 135];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L4-L480` → after: `L4-L1103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L4-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/111.js#L4-L1103) · [Before (L4-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/111.js#L4-L480)

```diff
-   42923: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       e: () => Vh,
-       i: () => xh
-     });
-     const xh = 3,
-       Vh = {
-         recording: !1,
-         clipping: !1,
-         hasClipBuffer: !1,
-         seconds: 0
-       }
-   },
-   42925: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       c: () => kh,
- ... (461 more removed lines; see GitHub link above)
+     8433: (mm, xm, Qm) => {
+         Qm.r(xm), Qm.d(xm, {
+           default: () => Kg
+         });
+         var am = Qm(54),
+           Xm = Qm(1349),
+           Om = Qm.n(Xm),
+           nm = Qm(2012),
+           gm = Qm(2014),
+           Ym = Qm(16),
+           cm = Qm(63),
+           Km = Qm(8440),
+           ym = Qm(8450),
+           em = Qm(8453),
+           Fm = Qm(5129),
+           bm = Qm(1375);
+ ... (1084 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L482-L495` → after: `L1105-L1889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R1105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L1105-L1889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/111.js#L1105-L1889) · [Before (L482-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/111.js#L482-L495)

```diff
-           Vh !== bh && (bh = Vh, hh(xh.j.UiCapture, xh.z.Keyboard, 0, 0, Vh ? xh.z.Keyboard : 0))
-         },
-         Vh = hh => {
-           Bh(hh.target)
-         },
-         kh = hh => {
-           Bh(hh.relatedTarget)
-         },
-         vh = () => {
-           Bh(document.activeElement)
-         },
-         Zh = {
-           capture: !0,
-           passive: !0
+           if (null === (xm = Qm.at(-1)) || void 0 === xm || !xm.trimEnd().endsWith("*/")) return {
+             lines: Qm,
+             doc: ""
+           };
+           const am = Qm.findLastIndex((mm => mm.startsWith("/**")));
+           return -1 === am ? {
+             lines: Qm,
+             doc: ""
+           } : {
+             lines: Ix(Qm.slice(0, am)),
+             doc: Qm.slice(am).join("\n")
+           }
+         }
+ 
+         function Bx(mm) {
+           var xm;
+ ... (769 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/111.js` (Changed code · before: `L497-L523` → after: `L1891-L8423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4R1891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-fd72c163da4b0567d3602fef4b2b356ec072b5e767133c411b6a0df18b7122a4) · [After (L1891-L8423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/111.js#L1891-L8423) · [Before (L497-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/111.js#L497-L523)

```diff
-       return document.addEventListener("focusin", Vh, Zh), document.addEventListener("focusout", kh, Zh), document.addEventListener("keydown", vh, Zh), Bh(document.activeElement), () => {
-         document.removeEventListener("focusin", Vh, Zh), document.removeEventListener("focusout", kh, Zh), document.removeEventListener("keydown", vh, Zh)
-       }
-     }
-     const Zh = new Map;
- 
-     function Rh(hh, bh) {
-       var Bh;
-       let xh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
-       Zh.set(xh, (null !== (Bh = Zh.get(xh)) && void 0 !== Bh ? Bh : 0) & ~hh | bh & hh);
-       let kh = 0;
-       for (const Vh of Zh.values()) kh |= Vh;
-       return (0, Vh.E)(hh, kh & hh)
-     }
-   },
-   10422: (hh, bh, Bh) => {
- ... (11 more removed lines; see GitHub link above)
+ 
+         function jQ(mm) {
+           let xm = "";
+           for (let Xm = 0; Xm < mm.length; Xm++) {
+             const Om = mm[Xm];
+             if ("\\" === Om) {
+               var Qm;
+               const am = null !== (Qm = mm[Xm + 1]) && void 0 !== Qm ? Qm : "";
+               xm += "'" === am ? "'" : Om + am, Xm++
+             } else if ('"' === Om) xm += '\\"';
+             else {
+               var am;
+               xm += null !== (am = WQ[Om]) && void 0 !== am ? am : Om
+             }
+           }
+           return `"${xm}"`
+ ... (6517 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/112.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/112.js` (36 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295)

#### 1. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/112.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/112.js#L2)

```diff
- export const ids = [90, 112, 282];
+ export const ids = [112];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L4-L22012` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/112.js#L4) · [Before (L4-L22012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/112.js#L4-L22012)

```diff
-   43102: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       e: () => mh,
-       i: () => ph,
-       k: () => Lh,
-       o: () => lh,
-       r: () => Yh,
-       t: () => Qh
-     });
-     var xh = Bh(52),
-       Vh = Bh(66),
-       kh = Bh(3319),
-       Oh = Bh(3389),
-       vh = Bh(13572),
-       Zh = Bh(2639),
-       Rh = Bh(5554),
- ... (21993 more removed lines; see GitHub link above)
+   42873: (mm, xm, Qm) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L22015-L22026` → after: `L7-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L7-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/112.js#L7-L15) · [Before (L22015-L22026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/112.js#L22015-L22026)

```diff
-       d: () => kh,
-       h: () => Vh
-     });
-     const xh = [9];
- 
-     function Vh(hh) {
-       return xh.includes(hh)
-     }
- 
-     function kh(hh) {
-       return null !== hh && hh >= 3 && hh < xh[0]
-     }
+       d: () => am
+     });
+     const am = 3,
+       Xm = {
+         recording: !1,
+         clipping: !1,
+         hasClipBuffer: !1,
+         seconds: 0
+       }
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L22028` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/112.js#L17) · [Before (L22028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/112.js#L22028)

```diff
-   43110: (hh, bh, Bh) => {
+   42876: (mm, xm, Qm) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L22030-L22032` → after: `L19-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L19-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/112.js#L19-L20) · [Before (L22030-L22032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/112.js#L22030-L22032)

```diff
-       d: () => Oh,
-       h: () => kh,
-       i: () => Vh
+       e: () => Om,
+       g: () => Xm
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L22034-L22040` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/112.js#L22) · [Before (L22034-L22040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/112.js#L22034-L22040)

```diff
-     const xh = [.25, .5, 1, 2, 4, 8, 16];
- 
-     function Vh(hh, bh) {
-       const Bh = xh;
-       let Vh = Bh.indexOf(hh);
-       return -1 === Vh && (Vh = Bh.findIndex((bh => bh >= hh)), -1 === Vh && (Vh = Bh.length - 1)), "up" === bh ? Bh[Math.min(Vh + 1, Bh.length - 1)] : Bh[Math.max(Vh - 1, 0)]
-     }
+     let am = () => null;
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L22043` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/112.js#L25) · [Before (L22043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/112.js#L22043)

```diff
-       return hh <= xh[0]
+       am = mm
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L22046-L22047` → after: `L28-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/112.js#L28-L29) · [Before (L22046-L22047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/112.js#L22046-L22047)

```diff
-     function Oh(hh) {
-       return hh >= xh[xh.length - 1]
+     function Om(mm, xm) {
+       return am(mm, xm)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L22050` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/112.js#L32) · [Before (L22050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/112.js#L22050)

```diff
-   42768: (hh, bh, Bh) => {
+   8514: (mm, xm, Qm) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L22052` → after: `L34-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/112.js#L34-L36) · [Before (L22052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/112.js#L22052)

```diff
-       c: () => nh,
+       C: () => Sm,
+       b: () => om,
+       e: () => Jm,
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L22054` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/112.js#L38-L39) · [Before (L22054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/112.js#L22054)

```diff
-       h: () => kh,
+       g: () => sm,
+       j: () => um,
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L22056` → after: `L41-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/112.js#L41-L42) · [Before (L22056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/112.js#L22056)

```diff
-       n: () => vh,
+       l: () => tm,
+       m: () => Am,
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L22058-L22059` → after: `L44-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L44-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/112.js#L44-L45) · [Before (L22058-L22059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/112.js#L22058-L22059)

```diff
-       s: () => Zh,
-       u: () => Xh,
+       r: () => rm,
+       t: () => dm,
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L22063-L22074` → after: `L50-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L50-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/112.js#L50-L56) · [Before (L22063-L22074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/112.js#L22063-L22074)

```diff
-     var xh = Bh(23),
-       Vh = Bh(1748);
-     const kh = "clientGameKillfeedChanged";
-     let Oh = null;
- 
-     function vh() {
-       return (0, Vh.e)() ? null : Oh
-     }
- 
-     function Zh() {
-       xh.i.OW(kh)
-     }
+     var am = Qm(8522);
+     const Xm = {
+       lockPointer: () => !1,
+       unlockPointer: () => {},
+       leaveGame: () => {}
+     };
+     let Om = Xm;
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L22077-L22091` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/112.js#L59) · [Before (L22077-L22091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/112.js#L22077-L22091)

```diff
-       return Oh = hh, Zh(), () => {
-         Oh === hh && (Oh = null, Zh())
-       }
-     }
-     const nh = "clientGameBesideCornerChanged";
-     let oh = !1;
- 
-     function Wh() {
-       return !(0, Vh.e)() && oh
-     }
- 
-     function Th() {
-       return oh = !0, xh.i.OW(nh), () => {
-         oh = !1, xh.i.OW(nh)
-       }
+       Om = null !== mm && void 0 !== mm ? mm : Xm
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L22097` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/112.js#L63) · [Before (L22097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/112.js#L22097)

```diff
-       return (0, Vh.e)() ? null : th
+       return Om
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L22101-L22102` → after: `L76-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L76-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/112.js#L76-L77) · [Before (L22101-L22102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/112.js#L22101-L22102)

```diff
-       return th = hh, xh.i.OW(Hh), () => {
-         th === hh && (th = null, xh.i.OW(Hh))
+       return Ym.add(mm), () => {
+         Ym.delete(mm)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L22132-L22137` → after: `L82-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L82-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/112.js#L82-L86) · [Before (L22132-L22137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/112.js#L22132-L22137)

```diff
-       const Bh = Oh(bh);
-       return hh.then(Bh, Bh), hh
-     }
- 
-     function Zh() {
-       return xh > 0
+       for (const am of Ym) try {
+         am(mm)
+       } catch (Qm) {
+         xm(Qm)
+       }
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L22340-L22343` → after: `L95-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L95-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/112.js#L95-L101) · [Before (L22340-L22343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/112.js#L22340-L22343)

```diff
-     function ph(hh) {
-       if (hh !== Qh) {
-         Qh = hh;
-         for (const hh of Lh) hh()
+     function Jm(mm, xm) {
+       const Qm = Km < 0 ? 0 : mm - Km;
+       Km = mm;
+       for (const Xm of cm) try {
+         Xm(Qm)
+       } catch (am) {
+         xm(am)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L22367-L22432` → after: `L112-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L112-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/112.js#L112-L113) · [Before (L22367-L22432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/112.js#L22367-L22432)

```diff
-       Vh = hh
-     }
- 
-     function Oh() {
-       const hh = Vh;
-       if (void 0 === (null === hh || void 0 === hh ? void 0 : hh.Wy)) return null;
-       if ((0, xh.h)(hh)) return !1;
-       try {
-         return hh.Wy()
-       } catch (bh) {
-         return (0, xh.l)(hh, bh), !1
-       }
-     }
-   },
-   42027: (hh, bh, Bh) => {
-     Bh.d(bh, {
- ... (50 more removed lines; see GitHub link above)
+       return em.add(mm), () => {
+         em.delete(mm)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L22437-L22453` → after: `L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/112.js#L119) · [Before (L22437-L22453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/112.js#L22437-L22453)

```diff
-       hh && !Wh && (Wh = !0, Th = performance.now())
-     }
- 
-     function Ch() {
-       return Th
-     }
- 
-     function ih(hh) {
-       Hh = hh
-     }
- 
-     function Yh() {
-       return Hh
-     }
- 
-     function Qh(hh) {
- ... (1 more removed lines; see GitHub link above)
+       km += mm
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L22457` → after: `L123-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L123-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/112.js#L123-L124) · [Before (L22457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/112.js#L22457)

```diff
-       return Rh > 0
+       const mm = km;
+       return km = 0, mm
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L22461-L22465` → after: `L128-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L128-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/112.js#L128-L129) · [Before (L22461-L22465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/112.js#L22461-L22465)

```diff
-       if ((0, xh.c)(hh), Rh + nh.length > 0) {
-         const bh = Ih() ? Xh.length < Zh ? 0 : Math.min(...Xh) : 0;
-         if (oh || hh - th < function(hh, bh) {
-             return Math.max(1e3 / hh, Oh * bh)
-           }(Math.min(Rh > 0 ? Vh : 1 / 0, ...nh.map((hh => hh.fps))), bh) - kh) return !1
+       return Vm.add(mm), () => {
+         Vm.delete(mm)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L22471` → after: `L134-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L134-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/112.js#L134-L136) · [Before (L22471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/112.js#L22471)

```diff
-       return hh.costAware
+       return Dm.add(mm), () => {
+         Dm.delete(mm)
+       }
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L22475` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/112.js#L140) · [Before (L22475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/112.js#L22475)

```diff
-       return 0 === Rh && nh.length > 0 && nh.every(dh)
+       Fm = 0, bm = 0, Km = -1
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L22478-L22484` → after: `L143-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L143-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/112.js#L143-L147) · [Before (L22478-L22484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/112.js#L22478-L22484)

```diff
-     function Jh() {
-       const hh = {
-         draws: 0,
-         costMs: 0,
-         maxMs: 0
-       };
-       return Kh.push(hh), () => (Kh = Kh.filter((bh => bh !== hh)), hh)
+     function sm(mm, xm) {
+       if ("paced" === mm) return bm += xm, null;
+       if ("drawn" !== mm && "skipped" !== mm) return null;
+       const Qm = xm + bm;
+       return bm = 0, Qm
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L22487-L22489` → after: `L150-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L150-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/112.js#L150-L174) · [Before (L22487-L22489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/112.js#L22487-L22489)

```diff
-     function Sh(hh) {
-       return fh.push(hh), () => {
-         fh = fh.filter((bh => bh !== hh))
+     function Gm(mm, xm, Qm, Xm) {
+       const Om = (0, am.i)(xm),
+         nm = mm > 0 ? performance.now() : 0;
+       for (let am = 0; am < mm; am++)
+         for (const mm of Vm) try {
+           mm()
+         } catch (gm) {
+           Xm(gm)
+         }
+       if (mm > 0 && om(performance.now() - nm), null !== Qm) {
+         for (const mm of ym) try {
+           mm(Qm)
+         } catch (gm) {
+           Xm(gm)
+         }
+         Fm += Qm
+ ... (9 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L22500` → after: `L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/112.js#L177) · [Before (L22500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/112.js#L22500)

```diff
-         xh()
+         am(mm, Om)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L22502` → after: `L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/112.js#L179) · [Before (L22502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/112.js#L22502)

```diff
-         console.warn("[bloxd-previews] an after-draw callback threw", Bh)
+         Xm(gm)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L22506-L22509` → after: `L183-L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L183-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/112.js#L183-L472) · [Before (L22506-L22509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/112.js#L22506-L22509)

```diff
-   43093: (hh, bh, Bh) => {
-     function xh(hh) {
-       return hh.includes("Leaf Bed")
-     }
+   8546: (mm, xm, Qm) => {
+     Qm.d(xm, {
+       e: () => Xm,
+       h: () => Om,
+       j: () => nm,
+       l: () => am,
+       n: () => gm
+     });
+     const am = {
+         Mouse1: 1,
+         Mouse2: 2,
+         Mouse3: 3,
+         "Alt+Left Click": 4,
+         F2: 5,
+         F4: 6,
+         F5: 7,
+ ... (274 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L22512` → after: `L475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/112.js#L475) · [Before (L22512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/112.js#L22512)

```diff
-       return / Bed(?: Head)?(?:\||$)/.test(hh) && !xh(hh)
+       return mm instanceof HTMLElement && (!!(mm.isContentEditable || mm instanceof HTMLTextAreaElement || mm instanceof HTMLSelectElement) || mm instanceof HTMLInputElement && !Om.has(mm.type))
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L22516` → after: `L479-L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L479-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/112.js#L479-L499) · [Before (L22516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/112.js#L22516)

```diff
-       return hh.includes(" Strongbed")
+       let xm = null;
+       const Qm = Qm => {
+           const Xm = nm(Qm);
+           Xm !== xm && (xm = Xm, mm(am.i.UiCapture, am.t.Keyboard, 0, 0, Xm ? am.t.Keyboard : 0))
+         },
+         Xm = mm => {
+           Qm(mm.target)
+         },
+         Om = mm => {
+           Qm(mm.relatedTarget)
+         },
+         gm = () => {
+           Qm(document.activeElement)
+         },
+         Ym = {
+           capture: !0,
+ ... (5 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L22519-L22520` → after: `L503-L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L503-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/112.js#L503-L509) · [Before (L22519-L22520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/112.js#L22519-L22520)

```diff
-     function Oh(hh) {
-       return xh(hh) || Vh(hh) || kh(hh)
+     function cm(mm, xm) {
+       var Qm;
+       let am = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
+       Ym.set(am, (null !== (Qm = Ym.get(am)) && void 0 !== Qm ? Qm : 0) & ~mm | xm & mm);
+       let Om = 0;
+       for (const Xm of Ym.values()) Om |= Xm;
+       return (0, Xm.w)(mm, Om & mm)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L22529` → after: `L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/112.js#L512) · [Before (L22529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/112.js#L22529)

```diff
-   43091: (hh, bh, Bh) => {
+   10575: (mm, xm, Qm) => {
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L22531` → after: `L514-L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L514-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/112.js#L514-L515) · [Before (L22531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/112.js#L22531)

```diff
-       d: () => vh
+       e: () => Xm,
+       i: () => Om
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/112.js` (Changed code · before: `L22533-L22590` → after: `L517-L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295R517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-22734089d9f052247305bde5303b705b8bb7c409d35b618063c838016ef83295) · [After (L517-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/112.js#L517-L519) · [Before (L22533-L22590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/112.js#L22533-L22590)

```diff
-     var xh = Bh(43093),
-       Vh = Bh(10287);
-     let kh = null;
- 
-     function Oh() {
-       if (null !== kh) return kh;
-       const hh = [],
-         bh = [],
-         Bh = [],
-         Oh = [];
-       for (const kh of Object.keys(Vh.p))(0, xh.g)(kh) ? hh.push(kh) : (0, xh.n)(kh) && bh.push(kh), (0, xh.k)(kh) && Bh.push(kh), (kh.includes(" Bed Head") || kh.includes(" Strongbed Head")) && Oh.push(kh);
-       return kh = {
-         leafBeds: hh,
-         woolBeds: bh,
-         strongBeds: Bh,
-         beds: [...hh, ...bh, ...Bh],
- ... (42 more removed lines; see GitHub link above)
+     var am = Qm(10480);
+     const Xm = "Air",
+       Om = new am.g(Xm, 0, "", (0, am.n)(""))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/113.js` (vzkonn.8dead62b → f61kqq.249dffbe)

- **File**: `bundles/preprod.bloxd.io/chunks/js/113.js` (165 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L2)

```diff
- export const ids = [113, 296, 315];
+ export const ids = [90, 113, 284];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L4)

```diff
-   8276: (hh, bh, Bh) => {
+   43052: (mm, xm, Qm) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L10-L11` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L11) · [Before (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L10-L11)

```diff
-       p: () => Th,
-       r: () => Hh
+       o: () => Sm
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L13-L37` → after: `L13-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L13-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L13-L29) · [Before (L13-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L13-L37)

```diff
-     var xh = Bh(1748),
-       Vh = Bh(8281);
-     const kh = "skyblock_hub";
- 
-     function Oh() {
-       var hh;
-       const bh = (0, xh.c)();
-       return bh.gameNameWithVariation !== kh || null === bh.websocketUrl ? null : `${bh.websocketUrl} ${null!==(hh=bh.lobbyName)&&void 0!==hh?hh:""}`
-     }
-     const vh = new Map([
-         ["richest", "rich"],
-         ["skill_level_v2_foraging", "forag"],
-         ["skill_level_v2_combat", "combat"],
-         ["skill_level_v2_mining", "mining"],
-         ["skill_level_v2_farming", "farm"],
-         ["skill_level_v2_fishing", "fish"]
- ... (9 more removed lines; see GitHub link above)
+     var am = Qm(54),
+       Xm = Qm(63),
+       Om = Qm(3400),
+       nm = Qm(3474),
+       gm = Qm(13607),
+       Ym = Qm(2695),
+       cm = Qm(5820),
+       Km = Qm(2338),
+       ym = Qm(16),
+       em = Qm(454),
+       Fm = Qm(1361),
+       bm = Qm(1920),
+       Vm = Qm(13611),
+       Dm = (Qm(42732), Qm(1929)),
+       um = Qm(1375);
+     const Pm = Object.entries(Om.c),
+ ... (1 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L39-L70` → after: `L31-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L31-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L31-L34) · [Before (L39-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L39-L70)

```diff
-     function Th(hh, bh, Bh, xh) {
-       var kh, Wh;
-       const Th = Oh();
-       if (null === Th) return;
-       Th !== nh && (Rh.clear(), nh = Th);
-       const Hh = (0, Vh.f)(hh, {}),
-         th = "string" === typeof Hh.opts ? Hh.opts : null,
-         fh = "string" === typeof Hh.top ? Hh.top : null,
-         Xh = JSON.stringify(null !== (kh = Hh.around) && void 0 !== kh ? kh : null),
-         Kh = function(hh) {
-           var bh;
-           const Bh = null === (bh = (0, Vh.f)(hh, null)) || void 0 === bh ? void 0 : bh.leaderboard;
-           return "string" === typeof Bh ? Bh : ""
-         }(th),
-         mh = null !== (Wh = vh.get(Kh)) && void 0 !== Wh ? Wh : Zh;
-       let wh = oh.get(mh);
- ... (16 more removed lines; see GitHub link above)
+     function Jm(mm) {
+       const xm = nm.o.has(mm) && (0, nm.m)() ? " light" : "",
+         Qm = "profileEffect_candyCanes2026" === mm && (0, nm.h)() ? " from pictures" : "";
+       return (0, cm.d)(`${mm}${xm}${Qm}`)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L73-L75` → after: `L37-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L37-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L37-L42) · [Before (L73-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L73-L75)

```diff
-     function Hh() {
-       const hh = oh;
-       return oh = new Map, hh
+     function Am(mm) {
+       return {
+         index: mm,
+         look: Jm(Pm[mm][0]),
+         asTile: !1
+       }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L88-L105` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L46) · [Before (L88-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L88-L105)

```diff
-       return kh ??= Bh.e(309).then((() => Bh(42019))).then((hh => {
-         let {
-           ITEM_SPRITES: bh,
-           ITEM_SPRITES_WITHOUT_FILE: Bh,
-           ITEM_FILES_WITHOUT_SPRITE: kh
-         } = hh;
-         Vh = function(hh, bh, Bh) {
-           const Vh = new Set,
-             kh = (0, xh.y)(bh);
-           let Oh = 0;
-           for (const [xh, vh] of hh.entries()) xh === kh[Oh] ? Oh++ : Vh.add(vh);
-           if ("" !== Bh)
-             for (const vh of Bh.split(xh.t)) Vh.add(vh);
-           return Vh
-         }(bh.split(xh.t), Bh, kh)
-       }), (hh => {
- ... (2 more removed lines; see GitHub link above)
+       return null === Ym.gameBridge.untilState("players") ? Ym.gameBridge.latest("players") : null
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L109-L137` → after: `L50-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L50-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L50-L59) · [Before (L109-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L109-L137)

```diff
-       var bh, Bh;
-       return null !== (bh = null === (Bh = Vh) || void 0 === Bh ? void 0 : Bh.has(hh)) && void 0 !== bh && bh
-     }
-   },
-   8281: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       b: () => th,
-       c: () => Hh,
-       e: () => Wh,
-       f: () => nh,
-       h: () => oh
-     });
-     var xh = Bh(4609),
-       Vh = Bh(133);
-     const kh = 1024,
-       Oh = 1536,
- ... (13 more removed lines; see GitHub link above)
+       let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Zm();
+       if ("all" === mm || Ym.gameBridge.latest("connectedGame").replay) return Pm.map((mm => {
+         let [xm] = mm;
+         return xm
+       }));
+       if (null === xm) return [];
+       const Qm = new Set;
+       for (const Om of xm.ids) {
+         var am, Xm;
+         Qm.add(null === (am = xm.byId[Om]) || void 0 === am || null === (Xm = am.cosmetics) || void 0 === Xm ? void 0 : Xm.profileEffect)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L142-L154` → after: `L68-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L68-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L68-L79) · [Before (L142-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L142-L154)

```diff
-       return nh(hh, null, "a leaderboard's rows")
-     }
- 
-     function Wh(hh, bh) {
-       var Bh, xh;
-       return null !== bh && void 0 !== bh ? bh : {
-         status: null !== (Bh = hh.status) && void 0 !== Bh ? Bh : "loading",
-         entries: null !== (xh = hh.entries) && void 0 !== xh ? xh : []
-       }
-     }
- 
-     function Th(hh, bh) {
-       return "number" === typeof hh && Number.isFinite(hh) && hh > 0 ? hh : bh
+       var xm;
+       const Qm = Zm(),
+         am = km(mm, Qm).filter((mm => !(0, cm.p)(Jm(mm)))),
+         Xm = null === Qm ? void 0 : function(mm) {
+           var xm, Qm, am;
+           return null === mm.localId ? void 0 : null !== (xm = null === (Qm = mm.byId[mm.localId]) || void 0 === Qm || null === (am = Qm.cosmetics) || void 0 === am ? void 0 : am.profileEffect) && void 0 !== xm ? xm : void 0
+         }(Qm),
+         Om = null !== (xm = am.find((mm => mm === Xm))) && void 0 !== xm ? xm : am[0];
+       return void 0 === Om ? void 0 : Pm.findIndex((mm => {
+         let [xm] = mm;
+         return xm === Om
+       }))
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L157-L170` → after: `L82-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L82-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L82-L92) · [Before (L157-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L157-L170)

```diff
-     function Hh(hh, bh) {
-       const Bh = Th(hh.size, 1);
-       let xh = Th(hh.width, Th(2.5 * Bh, 2.5)),
-         Vh = Th(hh.height, Th(3.75 * Bh, 3.75));
-       Number.isFinite(kh * Vh / xh) && Number.isFinite(Oh * xh / Vh) || (xh = 2.5, Vh = 3.75);
-       const vh = Vh / xh,
-         Zh = Math.max(1, Math.min(kh, bh / vh));
-       return {
-         width: xh,
-         height: Vh,
-         layoutWidth: Math.max(kh, Oh / vh),
-         layoutHeight: Math.max(Oh, kh * vh),
-         pixelWidth: Math.round(Zh),
-         pixelHeight: Math.round(Math.max(1, Math.min(bh, Zh * vh)))
+     function Sm() {
+       for (const [mm, [xm]] of Pm.entries()) {
+         const Qm = (0, cm.d)(xm),
+           am = (0, cm.p)(Qm) || (0, cm.p)((0, cm.i)(xm)),
+           Xm = Am(mm);
+         if (Xm.look === Qm ? !am : !(0, cm.p)(Xm.look)) return Xm;
+         if (!am) return {
+           index: mm,
+           look: Qm,
+           asTile: !0
+         }
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L174-L243` → after: `L96-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L96-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L96-L123) · [Before (L174-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L174-L243)

```diff
-     function th(hh, bh, Bh, Oh, nh, oh) {
-       hh.setTransform(1, 0, 0, 1, 0, 0), hh.fillStyle = Vh.q.defaultNameTagBackground, hh.fillRect(0, 0, bh, Bh), hh.scale(bh / Oh.layoutWidth, Bh / Oh.layoutHeight), hh.translate((Oh.layoutWidth - kh) / 2, 0),
-         function(hh, bh, Bh, kh) {
-           var Oh, nh, oh, Wh;
-           const {
-             top: Th,
-             around: Hh,
-             showPlayerText: th,
-             localPlayerDbId: Kh
-           } = Bh, {
-             whiteUiText: mh,
-             grayUiText: wh,
-             yellowUiText: lh
-           } = Vh.q;
-           hh.textBaseline = "middle";
-           const Ch = function(bh, Bh, xh, Vh, kh, Oh) {
- ... (54 more removed lines; see GitHub link above)
+     function Tm() {
+       const [mm, xm] = (0, am.useState)(null), Qm = (0, am.useRef)((() => {})), Xm = (0, gm.k)("chat effect", (mm => {
+         const am = "all" === (0, Km.k)("chatWarm") ? "all" : "present",
+           Xm = (0, gm.g)(Object.values(nm.b), tm, {
+             lowPriority: !0
+           });
+         let Om = "drew",
+           Ym = null,
+           bm = !1,
+           Dm = !1,
+           um = !1,
+           Jm = !1,
+           Zm = !1;
+         const Tm = () => {
+             var mm;
+             if (Jm) return;
+ ... (12 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L245-L273` → after: `L125-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L125-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L125-L169) · [Before (L245-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L245-L273)

```diff
-           if (ph)
-             for (const [xh, Vh] of Lh.entries()) Uh(Vh, gh[xh], 208 + (xh + .5) * yh, xh % 2 === 0);
-           else {
-             const hh = "error" === Th.status,
-               bh = hh ? "Couldn't load leaderboard" : "ready" === Th.status ? "No scores yet" : "Loading leaderboard\u2026",
-               Bh = hh ? "Trying again shortly" : "ready" === Th.status ? "Be the first on the board!" : "Fetching the top players",
-               xh = (208 + Ph) / 2;
-             Ch(bh, 512, xh - 28, 40, hh ? Vh.q.redUiText : mh, 960, "center"), Ch(Bh, 512, xh + 27, 30, wh, 960, "center")
-           }
-           const Ah = Ph + Rh * yh / 2;
-           if (null === qh) ih(Ah);
-           else {
-             const bh = null === Jh ? 0 : Jh.tied - 1,
-               Bh = `YOUR RANK #${Zh.format(qh)}${null===Jh?"":` of ${Zh.format(Jh.total)}`}`;
-             hh.font = "bold 36px 'Jetbrains Mono', monospace";
-             const xh = Math.max(20, Math.min(36, Math.floor(34560 / hh.measureText(Bh).width)));
- ... (13 more removed lines; see GitHub link above)
+             const xm = function() {
+               const mm = (0, Fm.C)(ym.e.get("menuStack"));
+               return mm === em.r.CUSTOMISATION || mm === em.r.COSMETIC_SHOP || mm === em.r.SEASON_PASS
+             }() ? Sm() : void 0;
+             return void 0 === xm ? void 0 : {
+               line: xm,
+               why: "menu"
+             }
+           },
+           sm = () => {
+             void 0 !== dm() ? (um = !0, mm.whenIdle((Qm => {
+               const am = dm();
+               if (void 0 === am) return Qm(), void rm();
+               const {
+                 line: Xm,
+                 why: Om
+ ... (29 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L276-L283` → after: `L172-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L172-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L172-L197) · [Before (L276-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L276-L283)

```diff
-     function Xh(hh, bh) {
-       const Bh = [];
-       let xh = !1;
-       return hh.forEach(((Vh, kh) => {
-         if (null !== bh && Vh.value === bh.value) return void Bh.push(bh.rank);
-         const Oh = kh > 0 && Vh.value === hh[kh - 1].value;
-         Oh || (xh = 0 === kh && 1 !== Vh.rank), Bh.push(Oh && !xh ? Bh[kh - 1] : Vh.rank)
-       })), Bh
+     function rm(mm) {
+       let {
+         index: xm,
+         asTile: Qm
+       } = mm;
+       const am = Pm[xm];
+       if (void 0 === am) return null;
+       const [, Om] = am;
+       return (0, Xm.createPortal)((0, um.jsx)("div", {
+         className: "ChatMessages ChatEffectPrewarm",
+         "aria-hidden": !0,
+         children: (0, um.jsxs)("div", {
+           className: "MessageWrapper ChatMsgSelectWrapper Still",
+           children: [(0, um.jsx)(Om, {
+             className: Qm ? void 0 : "ChatMessageBackground",
+             simple: !0,
+ ... (10 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L286` → after: `L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L200) · [Before (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L286)

```diff
-   42092: (hh, bh, Bh) => {
+   42764: (mm, xm, Qm) => {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L289-L291` → after: `L204-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L204-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L204-L208) · [Before (L289-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L289-L291)

```diff
-       e: () => ph,
-       g: () => dh,
-       j: () => Ih
+       f: () => Fm,
+       h: () => Jm,
+       i: () => em,
+       l: () => tm,
+       o: () => um
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L293-L330` → after: `L210-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L210-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L210-L218) · [Before (L293-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L293-L330)

```diff
-     var xh = Bh(42101),
-       Vh = Bh(11265),
-       kh = Bh(11342),
-       Oh = Bh(42104),
-       vh = Bh(42113),
-       Zh = Bh(42117),
-       Rh = Bh(11720),
-       nh = Bh(11869),
-       oh = Bh(42125),
-       Wh = Bh(12096),
-       Th = Bh(11111),
-       Hh = Bh(12391),
-       th = Bh(42134),
-       fh = Bh(42143),
-       Xh = Bh(12419),
-       Kh = Bh(42149),
- ... (22 more removed lines; see GitHub link above)
+     var am = Qm(39728),
+       Xm = Qm(5094),
+       Om = Qm(5102),
+       nm = Qm(13482),
+       gm = Qm(1920),
+       Ym = Qm(7331),
+       cm = Qm(54),
+       Km = Qm(63),
+       ym = Qm(1375);
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L332-L347` → after: `L220-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L220-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L220-L223) · [Before (L332-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L332-L347)

```diff
-     function ih(hh) {
-       return `team-${hh.iconName}`
-     }
-     const Yh = new Map;
-     for (const [Jh, Sh] of Object.entries(lh)) {
-       const hh = ih(Sh),
-         bh = wh.q[Jh];
-       bh && Yh.set(bh.toLowerCase(), {
-         icon: hh,
-         mainRGB: "transparent",
-         chatTag: [],
-         nameTag: {
-           iconRGB: "white",
-           iconShadowRGB: "black"
-         },
-         visible: !0
+     function em() {
+       var mm;
+       return (0, gm.h)(Xm.f, (0, Xm.D)()), (0, ym.jsx)(ym.Fragment, {
+         children: null === (mm = (0, Xm.D)()) || void 0 === mm ? void 0 : mm.content
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L362` → after: `L229-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L229-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L229-L241) · [Before (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L362)

```diff
-       return "string" === typeof hh && Qh && null !== (bh = Yh.get(hh.toLowerCase())) && void 0 !== bh ? bh : null
+       let {
+         show: Qm
+       } = mm;
+       (0, gm.h)(Xm.f, (0, Xm.D)());
+       const Ym = null === (xm = (0, Xm.D)()) || void 0 === xm ? void 0 : xm.menu;
+       return (0, cm.useEffect)((() => {
+         var mm;
+         Qm || (null === Ym || void 0 === Ym || null === (mm = Ym.onClose) || void 0 === mm || mm.call(Ym), (0, Om.r)())
+       }), [Qm, Ym]), (0, cm.useEffect)((() => Qm ? (0, nm.i)(Om.A, Om.f) : void 0), [Qm]), (0, ym.jsx)(am.d, {
+         showing: Qm,
+         globallyUniqueKey: "clientGameMenu",
+         children: null === Ym || void 0 === Ym ? void 0 : Ym.content
+       })
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L366-L368` → after: `L246-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L246-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L246-L247) · [Before (L366-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L366-L368)

```diff
-       return Lh.add(hh), () => {
-         Lh.delete(hh)
-       }
+       let xm = bm.get(mm);
+       return xm || (xm = new Ym.b, bm.set(mm, xm)), xm
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L385-L390` → after: `L251-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L251-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L251-L261) · [Before (L385-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L385-L390)

```diff
-       const [bh, Bh, , , xh] = hh.icon;
-       return {
-         width: bh,
-         height: Bh,
-         path: "string" === typeof xh ? xh : xh.join(" ")
-       }
+       let {
+         placement: xm = "bottom"
+       } = mm;
+       const Qm = (0, cm.useRef)(null);
+       return (0, cm.useLayoutEffect)((() => Vm(xm).claim(Qm.current)), [xm]), (0, ym.jsx)("div", {
+         ref: Qm,
+         id: `clientGameHud-${xm}`,
+         style: {
+           display: "contents"
+         }
+       })
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L397-L398` → after: `L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L265) · [Before (L397-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L397-L398)

```diff
-       var bh;
-       return null !== (bh = Zh.get(hh)) && void 0 !== bh ? bh : null
+       return (0, Ym.d)(Vm(mm))
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L402-L403` → after: `L268-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L268-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L268-L274) · [Before (L402-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L402-L403)

```diff
-     function oh(hh, bh) {
-       return nh.has(hh) && !bh(hh)
+     function Pm(mm) {
+       let {
+         children: xm,
+         placement: Qm = "bottom"
+       } = mm;
+       const am = um(Qm);
+       return am ? (0, Km.createPortal)(xm, am) : null
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L407-L412` → after: `L279-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L279-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L279-L288) · [Before (L407-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L407-L412)

```diff
-       return void 0 !== (0, Oh.i)("brands") && void 0 !== (0, Oh.i)("solid")
-     }
- 
-     function Th(hh) {
-       const bh = (0, Oh.f)(hh, (0, Oh.l)(hh));
-       return bh ? vh(bh) : null
+       const mm = (0, Ym.d)(tm);
+       return (0, ym.jsx)("div", {
+         className: "ClientGameTopCentre",
+         style: null === mm ? void 0 : {
+           "--top-hud-floor": `${mm}px`
+         },
+         children: (0, ym.jsx)(Dm, {
+           placement: "topCentre"
+         })
+       })
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L415` → after: `L291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L291) · [Before (L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L415)

```diff
-   42170: (hh, bh, Bh) => {
+   42663: (mm, xm, Qm) => {
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L417` → after: `L293-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L293-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L293-L294) · [Before (L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L417)

```diff
-       e: () => nh,
+       d: () => sm,
+       h: () => Tm,
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L419` → after: `L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L296) · [Before (L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L419)

```diff
-       j: () => vh,
+       m: () => om,
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L422-L425` → after: `L299-L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L299-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L299-L319) · [Before (L422-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L422-L425)

```diff
-     var xh = Bh(2653);
-     let Vh = null,
-       kh = 0;
-     const Oh = new Set;
+     var am = Qm(54),
+       Xm = Qm(1349),
+       Om = Qm.n(Xm),
+       nm = Qm(5871),
+       gm = Qm(5067),
+       Ym = Qm(7107),
+       cm = Qm(23),
+       Km = Qm(2724),
+       ym = Qm(32),
+       em = Qm(42671),
+       Fm = Qm(2762),
+       bm = Qm(16),
+       Vm = Qm(2659),
+       Dm = Qm(1851),
+       um = Qm(13638),
+       Pm = Qm(2683),
+ ... (5 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L428` → after: `L322-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L322-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L322-L350) · [Before (L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L428)

```diff
-       return Vh
+       const {
+         loadingOverlayVisible: mm,
+         menuStack: xm
+       } = (0, bm.s)(["loadingOverlayVisible", "menuStack"]), Qm = (0, Ym.h)(), am = (0, Am.d)();
+       return mm || xm.length > 0 || Qm || am
+     }
+ 
+     function Sm(mm, xm, Qm) {
+       const Xm = (0, am.useRef)(Qm);
+       Xm.current = Qm;
+       const Om = (0, am.useRef)({
+         card: mm,
+         ms: 0
+       });
+       (0, am.useEffect)((() => {
+         if (xm || null === mm) return;
+ ... (13 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L432` → after: `L400-L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L400-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L400-L425) · [Before (L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L432)

```diff
-       return kh
+       const mm = (0, Dm.x)();
+       return (0, Zm.jsxs)("div", {
+         className: "KeyControlDiv",
+         children: [(0, Zm.jsx)("div", {
+           className: "KeyHeader",
+           children: "Move"
+         }), mm && (0, Zm.jsx)(Vm.d, {
+           noaAction: "forward"
+         }), !mm && (0, Zm.jsxs)(Zm.Fragment, {
+           children: [(0, Zm.jsx)("div", {
+             className: "WasdKeysTopRow",
+             children: (0, Zm.jsx)(Vm.d, {
+               noaAction: "forward"
+             })
+           }), (0, Zm.jsxs)("div", {
+             className: "WasdKeysBottomRow",
+ ... (10 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L436-L437` → after: `L429-L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L429-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L429-L468) · [Before (L436-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L436-L437)

```diff
-       Vh = hh, kh++, (0, xh.e)();
-       for (const bh of Oh) bh()
+       let {
+         covered: xm
+       } = mm;
+       const {
+         t: Qm
+       } = (0, tm.A)(), am = (0, gm.j)("useInventory");
+       return (0, Zm.jsxs)("div", {
+         className: Om()("ControlsTutorialDiv", {
+           Covered: xm
+         }),
+         children: [(0, Zm.jsx)(sm, {
+           header: Qm("controller:tutorialMine"),
+           noaAction: "primary-fire"
+         }), (0, Zm.jsx)(sm, {
+           header: Qm("controller:tutorialPlace"),
+           noaAction: "alt-fire"
+ ... (24 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L441` → after: `L472-L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L472-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L472-L516) · [Before (L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L441)

```diff
-       Oh.add(hh)
+       let {
+         showingMovementControls: xm
+       } = mm;
+       const {
+         isTouchScreen: Qm
+       } = (0, bm.s)(["isTouchScreen"]), Xm = (0, Dm.x)(), Om = (0, Pm.d)("OpenShop"), nm = (0, Am.d)(), [Ym, em] = (0, am.useState)(!1);
+       Sm(Ym ? "shop" : null, nm, (() => {
+         em(!1)
+       }));
+       const Vm = `SeenShopControls|${(0,Fm.h)("connectedGame",(mm=>mm.gameNameWithVariation))}`,
+         tm = () => (!(0, Dm.k)() || null !== (0, um.b)("OpenShop")) && !ym.f.getItem(Vm) && Km.d.get("shopInfo") && !xm,
+         Jm = Ym && !nm;
+       return (0, am.useEffect)((() => {
+         Jm && !ym.f.getItem(Vm) && (ym.f.setItem(Vm, !0), (0, Dm.k)() || cm.k.LK("showShopTouchTutorial"))
+       }), [Jm, Vm]), (0, am.useEffect)((() => {
+         const mm = cm.k.subscribe("showShopTutorial", (() => {
+ ... (29 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L444` → after: `L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L519) · [Before (L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L444)

```diff
-   42189: (hh, bh, Bh) => {
+   42647: (mm, xm, Qm) => {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L446-L447` → after: `L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L521) · [Before (L446-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L446-L447)

```diff
-       d: () => Oh,
-       g: () => vh
+       b: () => pu
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L449-L451` → after: `L523-L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L523-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L523-L532) · [Before (L449-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L449-L451)

```diff
-     var xh = Bh(42191);
-     let Vh = null,
-       kh = null;
+     Qm(42641);
+     var am = Qm(2574),
+       Xm = Qm(1969),
+       Om = Qm(54),
+       nm = Qm(1349),
+       gm = Qm.n(nm),
+       Ym = Qm(42654),
+       cm = Qm(1920),
+       Km = Qm(2653),
+       ym = Qm(1375);
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L454-L456` → after: `L535-L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L535-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L535-L570) · [Before (L454-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L454-L456)

```diff
-       return Vh ??= Bh.e(87).then((() => Bh(45051))).catch((hh => {
-         throw Vh = null, hh
-       })), Vh
+       const mm = 2e3,
+         [xm, Qm] = (0, Om.useState)(null),
+         [am, Xm] = (0, Om.useState)(null),
+         nm = (0, Om.useRef)(null);
+       (0, cm.d)("showBottomMessage", (xm => {
+         let {
+           message: Qm,
+           timeoutLength: am = mm,
+           type: Om,
+           raised: gm
+         } = xm;
+         Xm({
+           message: Qm,
+           type: Om,
+           raised: gm
+         }), clearTimeout(nm.current), nm.current = setTimeout((() => {
+ ... (20 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L460-L502` → after: `L578-L591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L578-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L578-L591) · [Before (L460-L502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L460-L502)

```diff
-       return kh ??= Promise.all([Oh(), (0, xh.f)()]).then((hh => {
-         let [bh] = hh;
-         return bh
-       }), (hh => {
-         throw kh = null, hh
-       })), kh
-     }
-   },
-   42162: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       c: () => bb,
-       g: () => Zb,
-       i: () => Ah,
-       k: () => Eh,
-       n: () => Vb,
-       o: () => uh,
- ... (27 more removed lines; see GitHub link above)
+       let mm;
+       const xm = () => {
+           clearTimeout(mm), mm = setTimeout((() => {
+             bm.gameBridge.latest("connectedGame").replay || (Fm.k.LK("kickedForAfk"), bm.gameBridge.send("leaveGame", {
+               reloadPath: "/"
+             }), (0, Vm.navigatePreserveSearch)("/"))
+           }), 3e5)
+         },
+         Qm = () => {
+           clearTimeout(mm)
+         };
+       return window.addEventListener("focus", Qm), window.addEventListener("blur", xm), () => {
+         window.removeEventListener("blur", xm), window.removeEventListener("focus", Qm), clearTimeout(mm)
+       }
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L504-L508` → after: `L593-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L593-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L593-L598) · [Before (L504-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L504-L508)

```diff
-     const wh = {
-         latin: mh(Xh),
-         rest: mh(Kh)
-       },
-       lh = new RegExp(`[${wh.rest.map((hh=>{let[bh,Bh]=hh;return`\\u{${bh.toString(16)}}-\\u{${Bh.toString(16)}}`})).join("")}]`, "u");
+     var Pm = Qm(42663),
+       tm = Qm(16),
+       Jm = Qm(5067),
+       Am = Qm(32),
+       Zm = Qm(1469);
+     const km = "SeenSurvivalTouchArm";
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L510-L513` → after: `L600-L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L600-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L600-L610) · [Before (L510-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L510-L513)

```diff
-     function Ch(hh) {
-       return bh => {
-         console.warn(`[bloxd-wasm-client] the text font's ${hh} file did not load`, bh)
-       }
+     function om() {
+       return (0, ym.jsx)("svg", {
+         className: "TouchHand",
+         viewBox: "0 0 64 64",
+         "aria-hidden": !0,
+         children: (0, ym.jsx)("path", {
+           d: "M24 6c3 0 5 2 5 5v17l2-1c0-3 2-5 5-5s5 2 5 5l2-1c1-2 3-3 5-3 3 0 5 2 5 5l1 0c3 0 5 2 5 5v9c0 11-8 20-19 20h-4c-7 0-12-3-16-9L8 39c-2-3-1-6 2-7 2-1 5 0 6 2l3 4V11c0-3 2-5 5-5z",
+           strokeWidth: "3",
+           strokeLinejoin: "round"
+         })
+       })
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L515-L555` → after: `L612-L655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L612-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L612-L655) · [Before (L515-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L515-L555)

```diff
-     const ih = ["latin", "rest"];
-     const Yh = new Set,
-       Qh = new Set;
-     let Lh = !1;
-     var ph = Bh(42189),
-       dh = Bh(12839),
-       Ih = Bh(12198),
-       Jh = Bh(12401),
-       Sh = Bh(12538),
-       ah = Bh(12661),
-       Nh = Bh(12678),
-       gh = Bh(12697),
-       Fh = Bh(42082);
-     const sh = {
-         youtube: dh.h,
-         "person-military-pointing": Ih.h,
- ... (25 more removed lines; see GitHub link above)
+     const Sm = (0, Om.memo)((function() {
+       const {
+         t: mm
+       } = (0, Zm.A)(), xm = (0, Pm.m)(), [Qm, am] = (0, Om.useState)((() => !Am.f.getItem(km))), Xm = (0, Om.useRef)(0);
+       if ((0, Om.useEffect)((() => {
+           if (!Qm || xm) return;
+           Am.f.setItem(km, !0);
+           const mm = performance.now(),
+             Om = setTimeout((() => {
+               am(!1)
+             }), 9e3 - Xm.current);
+           return () => {
+             clearTimeout(Om), Xm.current += performance.now() - mm
+           }
+         }), [Qm, xm]), !Qm) return null;
+       const nm = [
+ ... (28 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L558` → after: `L658-L660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L658-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L658-L660) · [Before (L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L558)

```diff
-       return yh
+       var mm;
+       const xm = null === (mm = document.querySelector(".JoystickZone")) || void 0 === mm ? void 0 : mm.getBoundingClientRect();
+       return xm && xm.width > 0 ? xm : new DOMRect(0, .4 * window.innerHeight, .45 * window.innerWidth, .6 * window.innerHeight)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L560` → after: `L662-L786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L662-L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L662-L786) · [Before (L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L560)

```diff
-     const Uh = new Set;
+     const Gm = (0, Om.memo)((function() {
+         const {
+           t: mm
+         } = (0, Zm.A)(), xm = (0, Pm.m)();
+         (0, Tm.d)();
+         const [Qm, am] = (0, Om.useState)((() => Am.f.getItem(km) ? null : "move")), Xm = (0, Om.useRef)({
+           step: Qm,
+           covered: xm
+         });
+         Xm.current = {
+           step: Qm,
+           covered: xm
+         };
+         const nm = null !== Qm;
+         (0, Om.useEffect)((() => {
+           if (nm) return (0, dm.e)()
+ ... (109 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L563-L565` → after: `L789-L827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L789-L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L789-L827) · [Before (L563-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L563-L565)

```diff
-       return Uh.add(hh), () => {
-         Uh.delete(hh)
-       }
+       let {
+         goals: xm
+       } = mm;
+       const {
+         t: Qm
+       } = (0, Zm.A)(), {
+         steps: am,
+         current: Xm
+       } = xm, Om = am.filter((mm => mm.done)).length, nm = am[Xm];
+       return (0, ym.jsxs)("div", {
+         className: gm()("StarterGoalsCard", {
+           AllDone: void 0 === nm
+         }),
+         children: [(0, ym.jsxs)("div", {
+           className: "StarterGoalsHeader",
+           children: [(0, ym.jsx)("span", {
+ ... (23 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L567-L577` → after: `L829-L831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L829-L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L829-L831) · [Before (L567-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L567-L577)

```diff
- 
-     function Mh() {
-       yh++, !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0] ? (Yh.clear(), Qh.clear(), Lh = !1, Ph = "all") : "none" === Ph && (Ph = "notBoards");
-       for (const hh of Uh) hh()
-     }(0, Wh.j)((() => {
-       Mh(!1)
-     })), (0, Zh.t)((() => {
-       (function() {
-         const hh = zh;
-         return zh = !1, hh
-       })() && Mh(!1)
+     var Nm = Qm(1835);
+     const wm = (0, Om.memo)((function() {
+       return (0, Tm.d)(), (0, ym.jsx)(Im, {})
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L579` → after: `L833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L833) · [Before (L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L579)

```diff
-     const Eh = new class {
+     class Im extends Om.Component {
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L581-L598` → after: `L835-L838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L835-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L835-L838) · [Before (L581-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L581-L598)

```diff
-         this.loaded = hh, this.latin = null, this.landed = new Set, this.rest = null, this.restWanted = !1
-       }
-       load() {
-         if (null === this.latin) {
-           this.latin = new FontFace(fh, `url(${(0,th.d)()}) format("woff2")`, {
-             unicodeRange: Xh
-           }).load().then((hh => {
-             document.fonts.add(hh), this.land("latin")
-           }), Ch("Latin"));
-           const hh = new FontFace(fh, `url(${(0,th.f)()}) format("woff2")`, {
-             unicodeRange: Kh,
-             display: "swap"
-           });
-           document.fonts.add(hh), hh.loaded.then((() => {
-             this.land("rest")
-           }), Ch("rest")), this.rest = hh, this.restWanted && hh.load()
- ... (2 more removed lines; see GitHub link above)
+         super(mm), this.showQueue = [], this.slideDuration = 1, this.state = {
+           showQueue: [],
+           currState: null
+         }, this.currMessage = null, this.justShowed = !1
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L600-L604` → after: `L840-L845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L840-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L840-L845) · [Before (L600-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L600-L604)

```diff
-       land(hh) {
-         this.landed.add(hh), this.loaded(hh)
-       }
-       drawsWithout(hh, bh) {
-         return !this.landed.has(hh) && ("latin" === hh || lh.test(bh) || bh.includes("\\u"))
+       componentDidMount() {
+         this.sub = Fm.k.subscribe("TopRightHelper", (mm => {
+           this.showQueue.push(mm), this.setState({
+             showQueue: this.showQueue
+           })
+         }))
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L606-L608` → after: `L847-L848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L847-L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L847-L848) · [Before (L606-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L606-L608)

```diff
-       loadRest() {
-         var hh;
-         this.restWanted || (this.restWanted = !0, null === (hh = this.rest) || void 0 === hh || hh.load())
+       componentWillUnmount() {
+         Fm.k.unsubscribe(this.sub), clearTimeout(this.slideOutTimeout), clearTimeout(this.hidingMessageTimeout)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L610-L613` → after: `L850-L862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L850-L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L850-L862) · [Before (L610-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L610-L613)

```diff
-       async untilLoadedFor(hh) {
-         await this.load(), this.loadFor(hh), await document.fonts.load(`16px '${fh}'`, hh).catch((bh => {
-           console.warn("[bloxd-wasm-client] the text font did not load for", hh, bh)
-         }))
+       componentDidUpdate(mm, xm) {
+         this.justShowed && (this.justShowed = !1, this.setState({
+           currState: "slideIn"
+         }), this.slideOutTimeout = setTimeout((() => {
+           this.setState({
+             currState: "slideOut"
+           })
+         }), 1e3 * ((this.currMessage.duration || 8) - 1)), this.hidingMessageTimeout = setTimeout((() => {
+           this.showQueue.shift(), this.currMessage = null, this.setState({
+             showQueue: this.showQueue,
+             currState: null
+           })
+         }), 1e3 * (this.currMessage.duration || 8)))
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L615-L616` → after: `L864-L902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L864-L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L864-L902) · [Before (L615-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L615-L616)

```diff
-       loadFor(hh) {
-         !this.restWanted && lh.test(hh) && this.loadRest()
+       render() {
+         let mm, xm, Qm, am, Xm, Om = !0;
+         if (this.state.showQueue.length > 0 && null === this.state.currState ? (this.currMessage = this.state.showQueue[0], this.justShowed = !0, mm = "slideIn") : "slideOut" === this.state.currState ? mm = "slideOut" : null === this.currMessage && (Om = !1), this.currMessage) {
+           const Om = this.currMessage.color || "rgb(102, 102, 102)";
+           xm = {
+             width: this.currMessage.width || "250px",
+             height: this.currMessage.height || "70px",
+             animation: "1s " + ("slideOut" === mm ? "HelperSlideKeyFrameReverse" : "HelperSlideKeyFrame")
+           }, Qm = {
+             backgroundColor: Om
+           }, am = {
+             animation: "2s " + ("slideOut" === mm ? "CloseNotification" : "ExpandNotification")
+           }, Xm = {
+             fontSize: this.currMessage.fontSize || "16px",
+             animation: "2s " + ("slideOut" === mm ? "textDisappear" : "textAppear")
+           }
+ ... (23 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L629-L639` → after: `L938-L955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L938-L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L938-L955) · [Before (L629-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L629-L639)

```diff
-       if (hh === Gh) return;
-       const bh = Gh;
-       Gh = hh,
-         function(hh) {
-           if (Lh) return !0;
-           const bh = hh.flatMap((hh => null === hh ? [] : [(0, Hh.Qb)(hh)]));
-           for (const Bh of Qh)
-             for (const hh of bh)
-               if (Bh.includes(hh)) return !0;
-           return !1
-         }([bh, hh]) && Mh()
+       let {
+         idx: xm,
+         draggedInfo: Qm,
+         specialItemInfo: am,
+         craftFlyHoldbackInfo: Xm,
+         ...Om
+       } = mm;
+       const nm = xm === zm ? am : null;
+       return (0, ym.jsx)(Qx, {
+         idx: xm,
+         draggedHeld: Rm(Qm, xm),
+         specialHeld: Rm(am, xm),
+         craftHeld: Rm(Xm, xm),
+         specialName: null === nm || void 0 === nm ? void 0 : nm.name,
+         specialAmount: null === nm || void 0 === nm ? void 0 : nm.amount,
+         specialAttributes: null === nm || void 0 === nm ? void 0 : nm.attributes,
+ ... (2 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L643-L644` → after: `L1036-L1139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R1036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L1036-L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L1036-L1139) · [Before (L643-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L643-L644)

```diff
-       if ("none" === Ph || null === hh) return;
-       hh(Dh, "all" === Ph ? 0 : jh, new Uint8Array(0)) && (Ph = "none")
+       var xm, Qm, am, Xm;
+       let {
+         slotIdx: nm
+       } = mm;
+       const Ym = (0, qm.h)("hotbar", (mm => {
+           var xm;
+           return null !== (xm = mm.items[nm]) && void 0 !== xm ? xm : null
+         })),
+         em = (0, qm.h)("hotbar", (mm => mm.ammo)),
+         Fm = (0, Jm.g)("maxAuraLevel"),
+         bm = (0, Mm.h)(),
+         Vm = (0, Em.d)(),
+         Dm = (0, Om.useMemo)((() => {
+           if (Ym) {
+             var mm, xm, Qm, am;
+             const gm = Ym.displayName,
+ ... (88 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L646-L647` → after: `L1141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R1141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L1141) · [Before (L646-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L646-L647)

```diff
-     const Bb = new Map,
-       xb = new Map;
+     let nx = 0;
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L650-L654` → after: `L1144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R1144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L1144) · [Before (L650-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L650-L654)

```diff
-       xb.clear();
-       for (const [hh, {
-           image: bh
-         }] of Bb) null !== bh && xb.set(hh, bh);
-       Bb.clear(), Mh(!1)
+       return nx += 1, nx
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L657-L693` → after: `L1147-L1153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R1147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L1147-L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L1147-L1153) · [Before (L657-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L657-L693)

```diff
-     function kb(hh, bh, Bh) {
-       var xh;
-       const Vh = Bh ? `${hh}#${Bh.join(",")}` : hh,
-         kh = Bb.get(Vh);
-       if (kh) return kh.image;
-       const Oh = {
-         image: null !== (xh = xb.get(Vh)) && void 0 !== xh ? xh : null
-       };
-       return Bb.set(Vh, Oh), bh().then((async hh => {
-         if (null === hh) return null;
-         const bh = new Image;
-         bh.crossOrigin = "anonymous", bh.src = hh, await bh.decode();
-         const xh = await createImageBitmap(bh);
-         if (!Bh) return xh;
-         try {
-           return function(hh, bh) {
- ... (21 more removed lines; see GitHub link above)
+     function Yx(mm, xm) {
+       let Qm = 0;
+       for (const am of mm) "ingredient" !== am.kind && am.ZY === xm && (Qm += am.amount);
+       return Qm > 0 ? {
+         idx: xm,
+         amount: Qm
+       } : null
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L697-L758` → after: `L1157-L1204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R1157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L1157-L1204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L1157-L1204) · [Before (L697-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L697-L758)

```diff
-       return Ob.has(hh) ? kb(`icon:${hh}`, (async () => {
-         var bh, Bh;
-         return null !== (bh = null === (Bh = (0, Th.j)()) || void 0 === Bh ? void 0 : Bh.textureUrl(hh)) && void 0 !== bh ? bh : (await (0, ph.d)()).ingameIconUrl(hh)
-       })) : null
-     }
-     let nb = "unasked";
-     const ob = {
-       get canSeeRealPlayerNames() {
-         return nh.featureFlags.canSeeRealPlayerNames
-       },
-       get canSeePlayerWrittenText() {
-         return nh.featureFlags.canSeePlayerWrittenText
-       },
-       get localPlayerDbId() {
-         return Gh
-       },
- ... (46 more removed lines; see GitHub link above)
+       var xm, Qm;
+       let {
+         anim: am,
+         onComplete: Xm
+       } = mm;
+       const nm = null !== (xm = am.delayMs) && void 0 !== xm ? xm : 0,
+         Ym = null !== (Qm = am.durationMs) && void 0 !== Qm ? Qm : 350,
+         [cm, Km] = (0, Om.useState)(am.from),
+         [em, Fm] = (0, Om.useState)(0 === nm),
+         [bm, Vm] = (0, Om.useState)(!1),
+         Dm = (0, Om.useRef)(!1);
+       return (0, Om.useEffect)((() => {
+         let mm, xm;
+         const Qm = () => {
+             Dm.current = !0, Fm(!0), mm = requestAnimationFrame((() => {
+               xm = requestAnimationFrame((() => {
+ ... (32 more added lines; see GitHub link above)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L760-L763` → after: `L1206-L1246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R1206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L1206-L1246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L1206-L1246) · [Before (L760-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L760-L763)

```diff
-   },
-   42176: (hh, bh, Bh) => {
-     function xh() {
-       return Bh(42179)
+     var cx = Qm(1351),
+       Kx = Qm(1361),
+       yx = Qm(447),
+       ex = Qm(8405),
+       Fx = Qm(8401),
+       bx = Qm(5222),
+       Vx = Qm(7065),
+       Dx = Qm(8381),
+       ux = Qm(8349),
+       Px = Qm(8392);
+     var tx = Qm(8362),
+       Jx = Qm(1391);
+     const Ax = "--touch-hotbar-moved-keys-reach";
+ 
+     function Zx(mm) {
+       var xm, Qm, am;
+ ... (25 more added lines; see GitHub link above)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L767` → after: `L1274-L1275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R1274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L1274-L1275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L1274-L1275) · [Before (L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L767)

```diff
-       return Bh(42181)
+       var mm, xm;
+       return null !== (mm = null === (xm = Ux) || void 0 === xm ? void 0 : xm.state) && void 0 !== mm ? mm : null
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L771-L787` → after: `L1279-L1291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R1279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L1279-L1291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L1279-L1291) · [Before (L771-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L771-L787)

```diff
-       return ["pl", "ru", "tr", "uk", "vi"].includes(hh)
-     }
-     Bh.d(bh, {
-       c: () => kh,
-       d: () => xh,
-       f: () => Vh
-     })
-   },
-   42065: (hh, bh, Bh) => {
-     Bh.d(bh, {
-       c: () => xh
-     });
-     const xh = {
-       Nametag: 1,
-       MultilineText: 2,
-       Board: 3,
- ... (1 more removed lines; see GitHub link above)
+       const xm = function(mm) {
+           return hx.flatMap((xm => {
+             if ("draggedInfo" !== xm && "specialItemInfo" !== xm) return [mm[xm]];
+             const Qm = mm[xm];
+             return [Qm, ...fx.map((mm => null === Qm || void 0 === Qm ? void 0 : Qm[mm]))]
+           }))
+         }(mm),
+         Qm = null === Ux || (am = Ux.key, Xm = xm, !am.every(((mm, xm) => Object.is(mm, Xm[xm]))));
+       var am, Xm;
+       Ux = {
+         state: mm,
+         key: xm
+       }, Qm && Fm.k.LK("inventoryDraggedItemUpdated", mm)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L802-L803` → after: `L1294-L1295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R1294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L1294-L1295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L1294-L1295) · [Before (L802-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L802-L803)

```diff
-     function Zh(hh) {
-       return Array.from(hh).length
+     function Ix() {
+       Ux = null
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L807-L840` → after: `L1583-L1586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R1583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L1583-L1586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L1583-L1586) · [Before (L807-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L807-L840)

```diff
-       const bh = [""];
-       let Bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-         xh = "";
-       const Vh = () => {
-         bh.push(""), Bh = 0, xh = ""
-       };
-       for (const kh of hh.replace(/\\n/g, "\n").split(/(\r?\n|[^\S\r\n]+)/))
-         if (/^\r?\n$/.test(kh)) Vh();
-         else if (/^\s+$/.test(kh)) xh += kh;
-       else if (kh.length > 0) {
-         const hh = Array.from(kh);
-         Bh > 0 && Bh + xh.length + hh.length > vh && Vh(), bh[bh.length - 1] += xh, Bh += xh.length, xh = "";
-         for (const xh of hh) Bh >= vh && Vh(), bh[bh.length - 1] += xh, Bh++
-       }
-       return bh[bh.length - 1] += xh, bh
-     }
- ... (18 more removed lines; see GitHub link above)
+       let {
+         player: xm
+       } = mm;
+       return xm.some((mm => null !== mm && im.sc.includes(mm.name)))
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L844` → after: `L1590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R1590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L1590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L1590) · [Before (L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L844)

```diff
-       return "object" === typeof hh && null !== hh
+       mm.creative || Am.f.getItem("LogInInventoryRedDotTutorialComplete") || (lx(mm) ? (Fm.k.LK("RedDotOpenInventoryIcon", !0), Fm.k.LK("TouchTutorialOpenInventoryIcon", !0)) : (Fm.k.LK("RedDotOpenInventoryIcon", !1), Fm.k.LK("TouchTutorialOpenInventoryIcon", !1)))
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L847-L849` → after: `L1593-L1594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R1593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L1593-L1594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L1593-L1594) · [Before (L847-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L847-L849)

```diff
-     function mh(hh, bh) {
-       const Bh = "number" === typeof hh ? hh : "string" === typeof hh ? Number(hh.replace("px", "")) : NaN;
-       return Number.isFinite(Bh) && Bh > 0 ? Bh : bh
+     function ix() {
+       (0, ox.q)(), cx.d.toggleDialog("inventory")
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L853` → after: `L1636-L1656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R1636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L1636-L1656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L1636-L1656) · [Before (L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L853)

```diff
-       return Kh(hh) ? hh : void 0
+       const [xm, Qm, am] = function(mm) {
+         const xm = parseInt(mm.substring(1), 16),
+           Qm = (xm >> 16) / 255,
+           am = (xm >> 8 & 255) / 255,
+           Xm = (255 & xm) / 255,
+           Om = Math.max(Qm, am, Xm),
+           nm = Math.min(Qm, am, Xm),
+           gm = (Om + nm) / 2,
+           Ym = Om - nm;
+         if (0 === Ym) return [0, 0, gm];
+         const cm = Ym / (1 - Math.abs(2 * gm - 1));
+         let Km;
+         Km = Om === Qm ? (am - Xm) / Ym % 6 : Om === am ? (Xm - Qm) / Ym + 2 : (Qm - am) / Ym + 4;
+         return [(60 * Km + 360) % 360, cm, gm]
+       }(mm), Xm = 0 === Qm ? 0 : Math.min(.6, Qm + .03), Om = am > .5 ? -1 : 1, nm = Cx(am + .09 * Om);
+       return {
+ ... (5 more added lines; see GitHub link above)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L857-L858` → after: `L1660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R1660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L1660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L1660) · [Before (L857-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L857-L858)

```diff
-       const bh = "number" === typeof hh ? nh.s[hh] : hh;
-       return "string" === typeof bh && Object.hasOwn(nh.f, bh) ? nh.f[bh] : void 0
+       return Math.min(1, Math.max(0, mm))
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L861-L862` → after: `L1663-L1670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R1663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L1663-L1670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L1663-L1670) · [Before (L861-L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L861-L862)

```diff
-     function Ch(hh, bh) {
-       return "string" === typeof hh ? hh : Kh(hh) ? "string" === typeof hh.translationKey ? bh.translate(hh.translationKey, hh.params).map((hh => "string" === typeof hh ? hh : hh.icon)).join("") : "string" === typeof hh.entityName ? bh.shownPlayerName(hh.entityName) : "" : void 0 … [truncated]
+     function Rx(mm, xm, Qm) {
+       const am = (1 - Math.abs(2 * Qm - 1)) * xm,
+         Xm = am * (1 - Math.abs(mm / 60 % 2 - 1)),
+         Om = Qm - am / 2;
+       let nm;
+       return nm = mm < 60 ? [am, Xm, 0] : mm < 120 ? [Xm, am, 0] : mm < 180 ? [0, am, Xm] : mm < 240 ? [0, Xm, am] : mm < 300 ? [Xm, 0, am] : [am, 0, Xm], "#" + nm.map((mm => function(mm) {
+         return Math.round(255 * mm).toString(16).padStart(2, "0")
+       }(mm + Om))).join("")
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L865-L925` → after: `L1676-L1692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R1676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L1676-L1692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L1676-L1692) · [Before (L865-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L865-L925)

```diff
-     function ih(hh, bh, Bh, xh) {
-       if (!Array.isArray(hh)) return [];
-       const Vh = [];
-       for (const nh of hh) {
-         var kh, Oh, vh, Zh, Rh;
-         if (Kh(nh) && "chatTag" in nh) {
-           Vh.push({
-             kind: "rank",
-             rank: nh
-           });
-           continue
-         }
-         if (Kh(nh) && "icon" in nh && !("mainRGB" in nh)) {
-           const hh = wh(nh.style);
-           Vh.push({
-             kind: "icon",
- ... (45 more removed lines; see GitHub link above)
+     function QQ() {
+       (0, Om.useEffect)((() => function(mm) {
+         let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now,
+           Qm = null,
+           am = -1 / 0,
+           Xm = null;
+         const Om = () => {
+           Xm = null;
+           const Om = (0, mQ.h)((0, xQ.c)());
+           Om !== Qm && (Qm = Om, am = xm(), mm(Om))
+         };
+         Om();
+         const nm = (0, xQ.h)((() => {
+           null === Xm && (Xm = setTimeout(Om, Math.max(0, am + 500 - xm())))
+         }));
+         return () => {
+ ... (1 more added lines; see GitHub link above)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L927-L933` → after: `L1694-L1697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R1694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L1694-L1697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L1694-L1697) · [Before (L927-L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L927-L933)

```diff
-         Vh.push({
-           kind: "text",
-           text: Ch(hh, Bh),
-           size: Hh,
-           colour: fh,
-           face: Xh,
-           opacity: lh
+       }((mm => {
+         bm.gameBridge.send("setServerCookie", {
+           key: Hx.d,
+           value: mm
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L935-L940` → after: `L1699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R1699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L1699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L1699) · [Before (L935-L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L935-L940)

```diff
-       }
-       return Vh
-     }
- 
-     function Yh(hh) {
-       return void 0 !== hh && "rank" !== hh.kind
+       }))), [])
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L944-L950` → after: `L1717-L1719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R1717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L1717-L1719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L1717-L1719) · [Before (L944-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L944-L950)

```diff
-       const Bh = Yh(hh),
-         xh = Yh(bh);
-       return void 0 === hh && !xh || !Bh && void 0 === bh ? 0 : Bh !== xh ? .5 * th.HORIZONTAL_PADDING : 0
-     }
- 
-     function Lh(hh) {
-       return "bar" === hh.kind ? hh.height : "rank" === hh.kind ? th.DEFAULT_FONT_SIZE : hh.size
+       for (let Qm = 0; Qm < mm.length; Qm++)
+         if (mm[Qm].identifier === xm) return mm[Qm];
+       return null
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L953-L957` → after: `L1722-L1723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R1722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L1722-L1723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L1722-L1723) · [Before (L953-L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L953-L957)

```diff
-     function ph(hh, bh, Bh) {
-       return "icon" === hh.kind ? hh.size : "bar" === hh.kind ? hh.width : "rank" === hh.kind ? hh.rank.icon === nh.j ? Th.b + th.HORIZONTAL_PADDING : function(hh, bh) {
-         const Bh = bh.rankIcon(hh.rank.icon);
-         return Bh ? fh * (Bh.width / Bh.height) : fh
-       }(hh, Bh) + th.HORIZONTAL_PADDING : (Bh.glyphsShown(hh.text), bh.font = Xh(hh), bh.measureText(hh.text).width)
+     function uQ(mm, xm) {
+       return null !== DQ(mm, xm)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L959-L972` → after: `L1725-L1759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R1725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L1725-L1759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L1725-L1759) · [Before (L959-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L959-L972)

```diff
- 
-     function dh(hh, bh, Bh) {
-       if (0 === hh.length) return {
-         width: 0,
-         height: 0,
-         sizes: []
-       };
-       let xh = 0;
-       for (const Oh of hh) xh = Math.max(xh, Lh(Oh));
-       const Vh = [];
-       let kh = Qh(void 0, hh[0]);
-       for (let Oh = 0; Oh < hh.length; Oh++) {
-         const xh = kh;
-         kh += ph(hh[Oh], bh, Bh), kh += Qh(hh[Oh], hh[Oh + 1]), Vh.push({
+     var PQ = Qm(7577),
+       tQ = Qm(1546);
+     const JQ = ["touchstart", "touchend", "touchcancel"];
+     const AQ = new class {
+       constructor() {
+         this.saved = null, this.touchesDown = 0, this.due = !1, this.settled = !1, this.countTouches = mm => {
+           this.touchesDown = mm.touches.length, this.due && 0 === this.touchesDown && this.putBack()
+         }
+       }
+       keyboardUp() {
+         if (!this.saved) {
+           this.saved = {
+             x: window.scrollX,
+             y: window.scrollY,
+             viewportTop: window.visualViewport.offsetTop,
+             viewportLeft: window.visualViewport.offsetLeft
+ ... (19 more added lines; see GitHub link above)
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L974-L975` → after: `L1761-L1770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R1761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L1761-L1770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L1761-L1770) · [Before (L974-L975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L974-L975)

```diff
-           width: kh - xh
-         })
+           y: xm,
+           viewportTop: Qm,
+           viewportLeft: am
+         } = this.saved, Xm = window.visualViewport;
+         if (window.scrollX === mm && window.scrollY === xm && Xm.offsetTop === Qm && Xm.offsetLeft === am || window.scrollTo(mm, xm), this.settled) {
+           this.saved = null, this.settled = !1;
+           for (const mm of JQ) window.removeEventListener(mm, this.countTouches, {
+             capture: !0
+           })
+         }
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L977-L980` → after: `L1772-L1927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R1772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L1772-L1927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L1772-L1927) · [Before (L977-L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L977-L980)

```diff
-       return {
-         width: kh,
-         height: xh + th.VERTICAL_PADDING,
-         sizes: Vh
+     };
+     PQ.d.onRelease((() => {
+       AQ.keyboardSettled()
+     }));
+     var ZQ = Qm(13565),
+       kQ = Qm(13558),
+       oQ = Qm(1136);
+ 
+     function SQ() {
+       const {
+         t: mm
+       } = (0, Zm.A)(), [xm, Qm] = (0, Om.useState)(!1), [am, Xm] = (0, Om.useState)(0), [nm, Ym] = (0, Om.useState)(null), cm = (0, Om.useRef)(null), Km = (0, Om.useRef)(null), em = (0, ZQ.p)(), Fm = (0, ZQ.l)();
+       (0, Om.useEffect)((() => {
+         if (!xm) return;
+         const mm = mm => {
+           var xm;
+ ... (140 more added lines; see GitHub link above)
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L984-L989` → after: `L1934-L1941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R1934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L1934-L1941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L1934-L1941) · [Before (L984-L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L984-L989)

```diff
-     function Ih(hh, bh, Bh, xh, Vh, kh, Oh) {
-       bh += Qh(void 0, hh[0]);
-       for (let vh = 0; vh < hh.length; vh++) {
-         const Zh = Jh(hh[vh], bh, Bh, xh, Vh, kh, Oh);
-         bh += 0 === Zh ? 0 : Zh + Qh(hh[vh], hh[vh + 1])
-       }
+     function IQ() {
+       var mm, xm;
+       (0, KQ.b)();
+       const Qm = null !== (mm = null === (xm = (0, qx.d)()) || void 0 === xm ? void 0 : xm.getBoundButton("keyboardChannel")) && void 0 !== mm ? mm : null;
+       return Qm ? (0, ym.jsx)(cQ.b, {
+         className: "ChatInputChannelGlyph",
+         glyph: Qm
+       }) : null
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L992` → after: `L1944-L1958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R1944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L1944-L1958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L1944-L1958) · [Before (L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L992)

```diff
-     function Jh(hh, bh, Bh, xh, Vh, kh, Oh, vh) {
+     function EQ() {
+       const {
+         t: mm
+       } = (0, Zm.A)(), {
+         isTouchScreen: xm,
+         isChatFoldedByPostMatch: Qm,
+         isUiHiddenByPostMatch: am,
+         isUiHiddenByCamera: Xm
+       } = (0, tm.s)(["isTouchScreen", "isChatFoldedByPostMatch", "isUiHiddenByPostMatch", "isUiHiddenByCamera"]), nm = (0, UQ.c)("experimentalNewHud"), Ym = nm && xm && !am && !Qm, em = (0, Gx.b)(), Fm = xm && em, Vm = (0, Cm.x)(), [um, Pm] = (0, Om.useState)(!1), Jm = (0, Om.use … [truncated]
+         Am.current = mm, Pm(mm)
+       }, om = (0, Om.useRef)(null), Sm = (0, GQ.e)(om), {
+         messages: Tm,
+         reportedPlayers: dm,
+         channel: sm
+       } = (0, eQ.i)(), Gm = (0, Om.useRef)(0), fm = (0, Om.useRef)(""), hm = (0, Om.useRef)(null);
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L994-L1005` → after: `L1960-L1984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R1960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L1960-L1984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L1960-L1984) · [Before (L994-L1005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L994-L1005)

```diff
-       if ("icon" === hh.kind) {
-         var Rh;
-         const xh = Bh + th.VERTICAL_PADDING / 2,
-           vh = null !== (Rh = hh.opacity) && void 0 !== Rh ? Rh : 1,
-           Zh = (0, Hh.d)(hh.icon);
-         var oh;
-         if (Zh) return gh(Zh, bh, xh, hh.size, null !== (oh = hh.colour) && void 0 !== oh ? oh : "white", vh, Vh), hh.size;
-         if ((0, Hh.j)(hh.icon, kh.isItemName)) {
-           const Bh = kh.rankIcon(hh.icon);
-           var Kh;
-           if (Bh) gh(Bh, bh, xh, hh.size, null !== (Kh = hh.colour) && void 0 !== Kh ? Kh : "white", vh, Vh);
-           return hh.size
+       Um = hm, (0, Om.useEffect)((() => {
+         if (!(0, nQ.isIOS)()) return;
+         const mm = Um.current;
+         let xm = null;
+         const Qm = Qm => {
+             const am = Qm.changedTouches[0];
+             xm = "none" === getComputedStyle(mm).pointerEvents ? {
+               id: am.identifier,
+               y: am.clientY
+             } : null
+           },
+           am = Qm => {
+             const am = xm,
+               Xm = am && DQ(Qm.changedTouches, am.id);
+             Xm && (Qm.preventDefault(), mm.scrollBy({
+               top: am.y - Xm.clientY,
+ ... (9 more added lines; see GitHub link above)
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1007-L1014` → after: `L1986-L1992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R1986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L1986-L1992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L1986-L1992) · [Before (L1007-L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L1007-L1014)

```diff
-         const nh = kh.iconImage(hh.icon);
-         return nh && Oh.push({
-           image: nh,
-           x: bh,
-           y: xh,
-           size: hh.size,
-           opacity: vh
-         }), hh.size
+       }), [Um]);
+       const [wm, Im] = (0, Om.useState)(!1), [Em, Bm] = (0, Om.useState)(!1), pm = (0, Om.useRef)(wm), lm = (0, Om.useRef)(null), Mm = (0, Om.useRef)(!1), Wm = (0, Om.useRef)(null), jm = (0, Om.useRef)(null), qm = (0, Om.useRef)(null), zm = (0, Om.useRef)(null), Lm = (0, Om.useRe … [truncated]
+       Lm.current = Qx;
+       const Rm = (0, Dm.h)();
+ 
+       function Hm() {
+         km(!0), zm.current.style.display = "flex", (0, nQ.isIOS)() && qm.current.focus()
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1016-L1039` → after: `L1994-L1996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R1994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L1994-L1996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L1994-L1996) · [Before (L1016-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L1016-L1039)

```diff
-       if ("bar" === hh.kind) return (0, Wh.l)(Vh, hh.bar, {
-         x: bh,
-         y: Bh + (xh - hh.height) / 2,
-         width: hh.width,
-         height: hh.height
-       }), hh.width;
-       if ("rank" === hh.kind) {
-         const Oh = null !== vh && void 0 !== vh ? vh : ph(hh, Vh, kh);
-         return function(hh, bh, Bh, xh, Vh, kh, Oh) {
-           var vh, Zh;
-           const {
-             rank: Rh
-           } = hh;
-           if (Rh.icon === nh.j) return void(0, Th.f)(kh, bh, Bh, xh, Vh, ((hh, bh, Bh, xh, Vh, Oh) => {
-             Fh(kh, hh, bh, Bh, xh, Vh, Oh)
-           }));
- ... (8 more removed lines; see GitHub link above)
+ 
+       function mx() {
+         Jm.current = !1, km(!1), qm.current.blur()
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1041-L1045` → after: `L1998-L2020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R1998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L1998-L2020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L1998-L2020) · [Before (L1041-L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L1041-L1045)

```diff
-       if (0 === hh.text.length) return 0;
-       const mh = Xh(hh);
-       Vh.font = mh;
-       const wh = null !== vh && void 0 !== vh ? vh : Vh.measureText(hh.text).width;
-       return (0, Wh.u)(Vh, null !== (Zh = hh.opacity) && void 0 !== Zh ? Zh : 1, (() => {
+ 
+       function xx(mm) {
+         pm.current = mm, Im(mm)
+       }
+ 
+       function Qx() {
+         const mm = qm.current.value;
+         qm.current.value = "", ax(mm)
+       }
+ 
+       function ax(mm) {
+         (0, eQ.h)(mm), (0, TQ.g)(), Gm.current = 0, xx(!1)
+       }
+ 
+       function Xx(mm, xm) {
+         0 === Gm.current && (fm.current = qm.current.value);
+ ... (7 more added lines; see GitHub link above)
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1047-L1054` → after: `L2022-L2246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R2022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L2022-L2246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L2022-L2246) · [Before (L1047-L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L1047-L1054)

```diff
-         ! function(hh, bh, Bh, xh, Vh, kh) {
-           const Oh = th.TEXT_SHADOW_WIDTH;
-           kh.font = xh, kh.fillStyle = "black";
-           for (const vh of [-1, 1])
-             for (const xh of [-1, 1]) kh.fillText(hh, bh + Oh * vh, Bh + Oh * xh);
-           kh.fillStyle = Vh, kh.fillText(hh, bh, Bh)
-         }(hh.text, bh, Sh(Bh, xh), mh, null !== (kh = hh.colour) && void 0 !== kh ? kh : "white", Vh)
-       })), wh
+         let xm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         null === (mm = Wm.current) || void 0 === mm || mm.scroll(xm)
+       }
+       return (0, OQ.e)(!0, um, "ChatComponent", !0), (0, sQ.b)("ChatOpen", um), (0, Om.useEffect)((() => ((0, TQ.p)(um), () => {
+           (0, TQ.p)(!1)
+         })), [um]), (0, rQ.r)(), (0, cm.d)("appManagerUpdated|menuStack", (() => {
+           (0, YQ.v)() && km(!1)
+         })), (0, Om.useEffect)((() => {
+           qm.current.addEventListener("blur", (mm => {
+             if (null === qm.current) return;
+             Array.from(document.querySelectorAll(":hover")).some((mm => mm.classList.contains("ChatInputChannel") || mm.classList.contains("ChatMsgSelectWrapper"))) || ((0, nQ.isMobile)() && Jm.current && "" !== qm.current.value && Lm.current(), km(!1))
+           }));
+           const mm = mm => {
+             om.current.contains(mm.target) || (0, vQ.j)(mm.target) || km(!1)
+           };
+           document.addEventListener("touchstart", mm, {
+ ... (209 more added lines; see GitHub link above)
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1057-L1058` → after: `L2256-L2269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R2256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L2256-L2269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L2256-L2269) · [Before (L1057-L1058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L1057-L1058)

```diff
-     function Sh(hh, bh) {
-       return hh + bh - th.VERTICAL_PADDING + 5
+     function qQ(mm, xm, Qm, am) {
+       mm.style.display = "";
+       const Xm = mm.offsetWidth,
+         Om = mm.offsetHeight,
+         nm = Math.min(Math.max((xm.left + xm.right) / 2 - Xm / 2, 8), window.innerWidth - 8 - Xm);
+       let gm = xm.top - Qm - Om;
+       const Ym = [...am].sort(((mm, xm) => xm.top - mm.top));
+       for (const cm of Ym) nm < cm.right && nm + Xm > cm.left && gm < cm.bottom && gm + Om > cm.top && (gm = cm.top - 8 - Om);
+       return gm < 8 ? (mm.style.display = "none", null) : (mm.style.transform = `translate(${nm-xm.left}px, ${gm-xm.top}px)`, {
+         left: nm,
+         top: gm,
+         right: nm + Xm,
+         bottom: gm + Om
+       })
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1061-L1064` → after: `L2272-L2277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R2272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L2272-L2277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L2272-L2277) · [Before (L1061-L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L1061-L1064)

```diff
-     function ah(hh, bh, Bh, xh) {
-       const Vh = Sh(bh, Bh);
-       let kh = bh + Bh;
-       for (const Oh of hh) "text" === Oh.kind && Oh.text.length > 0 && (xh.font = Xh(Oh), kh = Math.max(kh, Vh + Math.ceil(xh.measureText(Oh.text).actualBoundingBoxDescent) + th.TEXT_SHADOW_WIDTH + 1));
+     function zQ(mm) {
+       const xm = [];
+       for (const Qm of document.querySelectorAll(mm)) {
+         const mm = Qm.getBoundingClientRect();
+         mm.width > 0 && "visible" === getComputedStyle(Qm).visibility && xm.push(mm)
+       }
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1069-L1078` → after: `L2282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R2282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L2282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L2282) · [Before (L1069-L1078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L1069-L1078)

```diff
-       for (const {
-           image: Bh,
-           x: xh,
-           y: Vh,
-           size: kh,
-           opacity: Oh
-         }
-         of hh) bh.imageSmoothingEnabled = !1, (0, Wh.u)(bh, Oh, (() => {
-         bh.drawImage(Bh, xh, Vh, kh, kh)
-       }))
+       return mm.clientX >= xm.left - 8 && mm.clientX <= xm.right + 8 && mm.clientY >= xm.top - 8 && mm.clientY <= xm.bottom + 8
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1080-L1085` → after: `L2284-L2324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R2284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L2284-L2324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L2284-L2324) · [Before (L1080-L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L1080-L1085)

```diff
- 
-     function gh(hh, bh, Bh, xh, Vh, kh, Oh) {
-       const vh = xh / Math.max(hh.width, hh.height);
-       (0, Wh.u)(Oh, kh, (() => {
-         Fh(Oh, new Path2D(hh.path), bh + (xh - hh.width * vh) / 2, Bh + (xh - hh.height * vh) / 2, vh, Vh, "black")
-       }))
+     var CQ = Qm(13700);
+     const RQ = 1e3;
+     class HQ {
+       constructor(mm) {
+         this.deps = mm, this.phase = "idle", this.armTimer = null, this.suspended = !1
+       }
+       get locked() {
+         return "locked" === this.phase
+       }
+       get offered() {
+         return "armed" === this.phase || "ready" === this.phase
+       }
+       target(mm) {
+         mm && "armed" === this.phase ? this.setPhase("ready") : mm || "ready" !== this.phase || this.setPhase("armed")
+       }
+       lift() {
+ ... (25 more added lines; see GitHub link above)
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1088-L1092` → after: `L2347-L2356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R2347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L2347-L2356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L2347-L2356) · [Before (L1088-L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L1088-L1092)

```diff
-     function Fh(hh, bh, Bh, xh, Vh, kh, Oh) {
-       const vh = th.TEXT_SHADOW_WIDTH;
-       for (const Zh of [-1, 1])
-         for (const kh of [-1, 1]) sh(hh, bh, Bh + vh * Zh, xh + vh * kh, Vh, Oh);
-       sh(hh, bh, Bh, xh, Vh, kh)
+     function Xa(mm) {
+       return mm.animate([{
+         strokeDashoffset: 1
+       }, {
+         strokeDashoffset: 0
+       }], {
+         delay: 400,
+         duration: 600,
+         fill: "forwards"
+       })
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1095-L1096` → after: `L2380-L2423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R2380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L2380-L2423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L2380-L2423) · [Before (L1095-L1096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L1095-L1096)

```diff
-     function sh(hh, bh, Bh, xh, Vh, kh) {
-       hh.save(), hh.translate(Bh, xh), hh.scale(Vh, Vh), hh.fillStyle = kh, hh.fill(bh), hh.restore()
+     function ga(mm, xm) {
+       const Qm = (0, Om.useRef)(xm);
+       Qm.current = xm;
+       const am = (0, Om.useRef)(mm);
+       am.current = mm, (0, Om.useEffect)((() => {
+         if (!mm) return;
+         const xm = mm => {
+             Qm.current(mm)
+           },
+           am = () => {
+             "hidden" === document.visibilityState && xm({
+               cause: "hidden"
+             })
+           },
+           Xm = () => {
+             xm({
+ ... (28 more added lines; see GitHub link above)
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1099-L1180` → after: `L2426-L2451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R2426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L2426-L2451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L2426-L2451) · [Before (L1099-L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L1099-L1180)

```diff
-     function qh(hh, bh, Bh) {
-       const xh = "object" === typeof hh && null !== hh ? hh : {},
-         Vh = function(hh, bh, Bh) {
-           if (!Array.isArray(hh) || 0 === hh.length) return [];
-           const xh = [{
-             width: 0,
-             height: 0,
-             y: 0,
-             items: []
-           }];
-           for (const kh of ih(hh, th.DEFAULT_FONT_SIZE, Bh)) {
-             if ("text" !== kh.kind) {
-               xh[xh.length - 1].items.push({
-                 content: kh,
-                 chars: 1,
-                 size: {
- ... (66 more removed lines; see GitHub link above)
+     function Ya(mm, xm) {
+       const Qm = (0, Om.useRef)(null),
+         am = (0, Om.useRef)(xm);
+       return am.current = xm, (0, Om.useEffect)((() => {
+         if (!mm) return;
+         const {
+           create: xm,
+           elementRef: Xm,
+           ringRef: Om,
+           classPrefix: nm
+         } = am.current, gm = {
+           charging: `${nm}Charging`,
+           armed: `${nm}Armed`,
+           ready: `${nm}Ready`,
+           locked: `${nm}Locked`
+         };
+ ... (10 more added lines; see GitHub link above)
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1183` → after: `L2458-L2488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R2458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L2458-L2488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L2458-L2488) · [Before (L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L1183)

```diff
-           Nh(xh, hh)
+         });
+         return Qm.current = cm, () => {
+           cm.cancel(), Qm.current = null
+         }
+       }), [mm]), ga(mm, (mm => {
+         const xm = Qm.current;
+         if (null === xm) return;
+         const {
+           keptBehindMovementPanels: Xm,
+           resizeEnds: Om
+         } = am.current;
+         "unlock" === mm.cause && mm.keepsMovement && Xm || "resize" === mm.cause && !(Om && mm.widthChanged) ? xm.suspendArming() : xm.suspend()
+       })), Qm
+     }
+     const va = "data-joystick-tap";
+ 
+ ... (15 more added lines; see GitHub link above)
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1187-L1196` → after: `L2511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R2511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L2511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L2511) · [Before (L1187-L1196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L1187-L1196)

```diff
-     const zh = [{
-       healthFraction: .25,
-       colour: "#ff0000"
-     }, {
-       healthFraction: .5,
-       colour: "#ffaa00"
-     }, {
-       healthFraction: 1,
-       colour: "#00ff00"
-     }];
+     var ya = Qm(5220);
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1198-L1203` → after: `L2513-L2546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R2513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L2513-L2546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L2513-L2546) · [Before (L1198-L1203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L1198-L1203)

```diff
-     function ch(hh, bh) {
-       const Bh = null === hh || void 0 === hh ? void 0 : hh.foregroundColour;
-       if ("string" === typeof Bh) return Bh;
-       const xh = [...Array.isArray(Bh) && Bh.length > 0 ? Bh : zh].sort(((hh, bh) => hh.healthFraction - bh.healthFraction)),
-         Vh = xh.find((hh => bh <= hh.healthFraction));
-       return (null !== Vh && void 0 !== Vh ? Vh : xh[xh.length - 1]).colour
+     function ea(mm, xm, Qm) {
+       const am = function(mm, xm, Qm) {
+         const am = Qm.map((Qm => ({
+             left: Math.max(0, Qm.left),
+             top: Math.max(0, Qm.top),
+             right: Math.min(mm, Qm.right),
+             bottom: Math.min(xm, Qm.bottom)
+           }))).filter((mm => mm.right > mm.left && mm.bottom > mm.top)),
+           Xm = [...new Set([0, xm, ...am.flatMap((mm => [mm.top, mm.bottom]))])].sort(((mm, xm) => mm - xm)),
+           Om = [];
+         for (let nm = 0; nm < Xm.length - 1; nm++) {
+           const xm = Xm[nm],
+             Qm = Xm[nm + 1],
+             gm = am.filter((mm => mm.top <= xm && mm.bottom >= Qm)).map((mm => [mm.left, mm.right])).sort(((mm, xm) => mm[0] - xm[0]));
+           let Ym = 0;
+           for (const [mm, am] of gm) mm > Ym && Om.push({
+ ... (18 more added lines; see GitHub link above)
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1206-L1208` → after: `L2549-L2565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R2549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L2549-L2565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L2549-L2565) · [Before (L1206-L1208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L1206-L1208)

```diff
-     function Dh(hh, bh) {
-       const Bh = ["#000000", "#ffffff"].map((Bh => (bh.fillStyle = Bh, bh.fillStyle = hh, bh.fillStyle)));
-       return Bh[0] === Bh[1] && /^#[0-9a-f]{6}$/.test(Bh[0]) ? parseInt(`${Bh[0].slice(1)}ff`, 16) : null
+     function Fa(mm, xm, Qm) {
+       let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 16;
+       const Xm = [],
+         Om = 2 * Qm / am;
+       for (let nm = 0; nm < am; nm++) {
+         const am = xm - Qm + nm * Om,
+           gm = am + Om,
+           Ym = Math.min(Math.max(xm, am), gm) - xm,
+           cm = Math.sqrt(Math.max(0, Qm * Qm - Ym * Ym));
+         Xm.push({
+           left: mm - cm,
+           top: am,
+           right: mm + cm,
+           bottom: gm
+         })
+       }
+ ... (1 more added lines; see GitHub link above)
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1212` → after: `L2570-L2608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R2570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L2570-L2608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L2570-L2608) · [Before (L1212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L1212)

```diff
-       return "number" === typeof hh ? Math.max(0, Math.min(1, hh)) : null
+       const xm = mm.getBoundingClientRect(),
+         Qm = {
+           left: xm.left,
+           top: xm.top,
+           right: xm.right,
+           bottom: xm.bottom
+         },
+         am = (0, MQ.h)(mm);
+       if (am.whole) return [Qm];
+       const Xm = function(mm) {
+           const xm = mm.right - mm.left,
+             Qm = mm.bottom - mm.top,
+             am = Math.min(xm, Qm) / 2,
+             Xm = (mm.left + mm.right) / 2,
+             Om = (mm.top + mm.bottom) / 2;
+           return xm >= Qm ? [{
+ ... (23 more added lines; see GitHub link above)
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1229` → after: `L2612-L2613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R2612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L2612-L2613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L2612-L2613) · [Before (L1229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L1229)

```diff
-       return "object" !== typeof hh || null === hh || Array.isArray(hh) ? void 0 : hh
+       const xm = mm.getBoundingClientRect();
+       return 0 === xm.width && 0 === xm.height || "visible" !== getComputedStyle(mm).visibility ? [] : [(0, ba.p)(xm, 44)]
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1234` → after: `L2617-L2654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R2617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L2617-L2654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L2617-L2654) · [Before (L1234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L1234)

```diff
-       return "string" === typeof hh ? mh(hh, bh) : bh
+       (0, Om.useEffect)((() => {
+         const Qm = mm.current;
+         if (!xm || !Qm) return;
+         const am = () => {
+           const mm = Array.from(document.querySelectorAll(".TouchComponentsButtons .TouchKeyHit, .TouchInteractHit")),
+             xm = mm.find((mm => mm.classList.contains("TouchInteractHit")));
+           xm !== Xm && (Xm && Om.unobserve(Xm), Xm = xm, xm && Om.observe(xm));
+           const am = Array.from(document.querySelectorAll(bx.c)),
+             nm = [...mm.flatMap((mm => Va(mm))), ...am.flatMap(Da)],
+             gm = function(mm, xm) {
+               const Qm = xm.map((xm => ({
+                 left: xm.left - mm.left,
+                 top: xm.top - mm.top,
+                 right: xm.right - mm.left,
+                 bottom: xm.bottom - mm.top
+               })));
+ ... (22 more added lines; see GitHub link above)
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1238-L1239` → after: `L2659-L2721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R2659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L2659-L2721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L2659-L2721) · [Before (L1238-L1239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L1238-L1239)

```diff
-       return kb(hh.width, Mh)
-     }
+       let {
+         onMove: xm,
+         mode: Qm,
+         speedCurve: am,
+         autorun: Xm = !1,
+         keys: nm
+       } = mm;
+       const gm = (0, Om.useRef)(null),
+         Ym = (0, Om.useRef)(null),
+         cm = (0, Om.useRef)(null),
+         Km = (0, Om.useRef)(null),
+         em = (0, Om.useRef)(null),
+         Vm = (0, Om.useRef)(null),
+         Dm = (0, Om.useRef)(null),
+         um = (0, Om.useRef)(new Ka).current,
+         Pm = (0, Om.useRef)(null),
+ ... (47 more added lines; see GitHub link above)
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1241-L1245` → after: `L2723-L2726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R2723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L2723-L2726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L2723-L2726) · [Before (L1241-L1245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L1241-L1245)

```diff
-     function vb(hh, bh) {
-       var Bh;
-       const xh = null !== (Bh = hh.applyTo) && void 0 !== Bh ? Bh : "both";
-       return "both" === xh || xh === bh
-     }
+       function Bm() {
+         const mm = cm.current.getBoundingClientRect();
+         Am.current = qQ(Jm.current, mm, 80, zQ(`.TouchInventoryKey, .TouchSprintKey, ${bx.c}`)), km.current = null !== Am.current && LQ(om.current, Am.current)
+       }
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/113.js` (Changed code · before: `L1247-L1250` → after: `L2728-L2737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1R2728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/69e50b3f896d432c198ce8438f451d5ece2c4327...build/preprod.bloxd.io/f61kqq.249dffbe#diff-d093372f514ebea62f5fec01e3d1b8ba34c7ec25a1600818dfa6a51a70fd42d1) · [After (L2728-L2737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f61kqq.249dffbe/bundles/preprod.bloxd.io/chunks/js/113.js#L2728-L2737) · [Before (L1247-L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/69e50b3f896d432c198ce8438f451d5ece2c4327/bundles/preprod.bloxd.io/chunks/js/113.js#L1247-L1250)

```diff
-     function Zb(hh) {
-       const bh = Ob(hh);
-       return "glow" === hh.style ? bh * Eh : Math.ceil(bh / 2) + 1
-     }
+       function pm() {
+         const {
+           innerWidth: mm,
+           innerHeight: xm
+         } = window, Qm = (0, bx.Q)(wm, mm, xm, (0, bx.X)(rm, mm, xm), sm.current);
+         return {
+           left: Qm[3],
+           bottom: Qm[2]
+         }
+       }
```
