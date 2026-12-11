# Changed — Bundle Modifications Report (Part 040 / 118)

- **Updated at**: `2026-12-12T01:22 JST`
- **Part**: `40 / 118` (**285** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 039](part-039.md) · [Part 041 →](part-041.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/157.js` (u5xdw.1043d2f9 → bvbs3a.145410a6 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/157.js` (52 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94)

#### 18. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L161-L190` → after: `L146-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L146-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/157.js#L146-L178) · [Before (L161-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/157.js#L161-L190)

```diff
-     var mr = or(20),
-       xr = or(2347),
-       Vr = or(40270),
-       Zr = or(25),
-       dr = or(1920),
-       Rr = or(40933),
-       gr = or(37193),
-       Xr = or(11263),
-       nr = or(2e3),
-       Sr = or(40341),
-       Er = or(3030),
-       Br = or(40936),
-       Nr = or(2298),
-       Ur = or(37),
-       zr = or(40862),
-       Dr = or(8738),
- ... (14 more removed lines; see GitHub link above)
+     var Kx = Hx(873),
+       rx = Hx(113),
+       vx = Hx(799),
+       Bx = Hx(937),
+       ox = Hx(5462),
+       fx = Hx(6306),
+       cx = Hx(1168),
+       Tx = Hx(1534),
+       px = Hx(6310),
+       hx = Hx(2891),
+       Px = Hx(6315),
+       Zx = Hx(40002),
+       jx = Hx(40006),
+       Yx = Hx(40015);
+     const Sx = 1048576,
+       dx = 1024 * Sx,
+ ... (17 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L192-L358` → after: `L180-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L180-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/157.js#L180-L193) · [Before (L192-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/157.js#L192-L358)

```diff
-     const Qr = [
-       [1, "Mouse1"],
-       [4, "Mouse2"],
-       [2, "Mouse3"],
-       [8, "Mouse4"],
-       [16, "Mouse5"]
-     ];
-     class Fr {
-       constructor(rr) {
-         this.source = rr, this.keyListeners = [], this.actionsListeners = [], this.pointerLockListeners = [], this.held = new Uint8Array(Dr.b.length), this.heldCount = 0, this.actionBits = 0, this.typing = !1, this.typingTarget = null, this.pointerLocked = !1, this.mouseButtons = … [truncated]
-           this.keyTable = null
-         })), rr.onPlayStateChanged((() => {
-           this.playStateChanged()
-         }))
-       }
-       onKey(rr) {
- ... (151 more removed lines; see GitHub link above)
+       if ("ios" === Hx) switch ((0, Bx.h)(xx)) {
+         case "ipad_m":
+           return {
+             footprintBytes: wx(Zx.d, Ex), basis: "ipad-m", namesLimit: !1
+           };
+         case "ipad":
+           return {
+             footprintBytes: Ax, basis: "ipad", namesLimit: !0
+           };
+         case "iphone_6gb":
+           return {
+             footprintBytes: tx, basis: "iphone-6gb", namesLimit: !0
+           };
+         case "iphone":
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L360-L361` → after: `L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/157.js#L195) · [Before (L360-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/157.js#L360-L361)

```diff
-             bound: or,
-             actionBits: mr
+             footprintBytes: Ax, basis: "iphone", namesLimit: !0
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L365-L374` → after: `L198-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L198-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/157.js#L198-L209) · [Before (L365-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/157.js#L365-L374)

```diff
-       updateTyping(rr) {
-         this.typingTarget = rr, this.setTyping(this.source.isTyping(rr))
-       }
-       setTyping(rr) {
-         rr && !this.typing ? (this.typing = !0, this.releaseAll()) : !rr && this.typing && this.playStateChanged(), this.typing = rr
-       }
-       emit(rr, Wr, or, mr, xr, Vr) {
-         const Zr = Dr.b[rr];
-         this.lastRecordMs = Math.max(this.lastRecordMs, Vr);
-         for (const dr of this.keyListeners) dr(Zr, Wr, or, mr, xr, Vr)
+       return "number" === typeof Kx && Number.isFinite(Kx) && Kx > 0 ? {
+         footprintBytes: Kx * dx * ax,
+         basis: `memory-${Kx}`,
+         namesLimit: !0
+       } : "android" === Hx ? {
+         footprintBytes: Ax,
+         basis: "android",
+         namesLimit: !0
+       } : {
+         footprintBytes: wx(Zx.k, Ex),
+         basis: "unreported",
+         namesLimit: !1
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L380-L386` → after: `L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/157.js#L215) · [Before (L380-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/157.js#L380-L386)

```diff
-       return null !== (Wr = rr.composedPath()[0]) && void 0 !== Wr ? Wr : rr.target
-     }
- 
-     function Cr(rr, Wr) {
-       return rr.push(Wr), () => {
-         const or = rr.indexOf(Wr); - 1 !== or && rr.splice(or, 1)
-       }
+       return Gx + (0, jx.f)(null !== (Ex = xx.jsFloor) && void 0 !== Ex ? Ex : null) - jx.e
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L392-L394` → after: `L218-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L218-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/157.js#L218-L219) · [Before (L392-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/157.js#L392-L394)

```diff
-     function Or() {
-       var rr;
-       return (null !== (rr = xr.c.get("customButtons")) && void 0 !== rr ? rr : []).filter(Xr.d).map((rr => rr.keycode))
+     function wx(xx) {
+       return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Gx) + xx * ux
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L398-L418` → after: `L223-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L223-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/157.js#L223-L230) · [Before (L398-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/157.js#L398-L418)

```diff
-       return null === wr && "0" !== String(Ur.g.getItem(Ar)) && (wr = new Fr({
-         isInPlay: () => "inGame" === mr.d.get("gameState") && !(0, dr.p)() && !(0, Vr.d)() && ! function() {
-           var rr, Wr;
-           return !0 === (null === (rr = (0, Er.e)()) || void 0 === rr || null === (Wr = rr.client) || void 0 === Wr ? void 0 : Wr.isReplayMode()) || (0, Br.c)()
-         }(),
-         isTyping: gr.e,
-         getBindings: () => ({
-           ...Nr.B,
-           customButtons: Or(),
-           pageKeys: (0, Rr.g)()
-         }),
-         ignoredActions: fr,
-         onBindingsChanged: rr => {
-           Zr.l.subscribe("customBindingsChanged", rr), xr.c.subscribe("customButtons", rr), xr.c.subscribeReset(rr), (0, Rr.k)(rr)
-         },
-         onPlayStateChanged: rr => {
- ... (5 more removed lines; see GitHub link above)
+       let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ix(),
+         Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vx.siteUsed;
+       if ("android" !== xx.os || "mobileAndroid" === Ex) return !0;
+       const {
+         footprintBytes: Hx,
+         basis: Kx
+       } = Qx(xx, nx(xx));
+       return "android" === Kx || Hx > 2 * dx
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L435-L436` → after: `L233-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L233-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/157.js#L233-L262) · [Before (L435-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/157.js#L435-L436)

```diff
-     function dr(rr) {
-       return rr instanceof Element && rr.hasAttribute(Vr)
+     function Fx(xx, Ex) {
+       const Hx = Math.min(xx, wx(Zx.d, Ex));
+       return Ex + Math.max(0, Hx - Ex) / 2
+     }
+ 
+     function Xx(xx, Ex, Hx) {
+       var rx, vx, Bx, fx, cx;
+       let Tx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       const hx = nx(xx);
+       let {
+         footprintBytes: jx,
+         basis: Yx,
+         namesLimit: Sx
+       } = Qx(xx, hx);
+       Hx && (jx = Fx(jx, hx), Yx += "+killed", Sx = !0), null !== Ex && wx(Ex, hx) < jx && (jx = wx(Ex, hx), Yx += "+learned", Sx = !0), Yx += (0, Px.F)(null !== (rx = xx.x32) && void 0 !== rx ? rx : null) + (0, px.k)(null !== (vx = xx.lowRam) && void 0 !== vx ? vx : null) + (0,  … [truncated]
+       const dx = function(xx) {
+ ... (14 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L438` → after: `L264-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L264-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/157.js#L264-L266) · [Before (L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/157.js#L438)

```diff
-     let Rr = null;
+     let qx = null,
+       gx = null,
+       Vx = null;
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L440-L441` → after: `L268-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L268-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/157.js#L268-L280) · [Before (L440-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/157.js#L440-L441)

```diff
-     function gr(rr) {
-       Rr = rr
+     function Ix() {
+       var xx, Ex, Hx;
+       return qx ??= {
+         os: (0, rx.getOperatingSystem)(),
+         deviceMemory: navigator.deviceMemory,
+         ...(0, Bx.l)(),
+         oldIosLowMem: (0, hx.g)()
+       }, {
+         ...qx,
+         x32: null !== (xx = (0, Px.B)()) && void 0 !== xx ? xx : void 0,
+         lowRam: null !== (Ex = (0, px.h)()) && void 0 !== Ex ? Ex : void 0,
+         jsFloor: null !== (Hx = (0, ox.c)()) && void 0 !== Hx ? Hx : void 0
+       }
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L445-L449` → after: `L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/157.js#L284) · [Before (L445-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/157.js#L445-L449)

```diff
-       const rr = document.createElement("div"),
-         {
-           style: Wr
-         } = rr;
-       return Wr.position = "absolute", Wr.left = "0", Wr.right = "0", Wr.pointerEvents = "none", rr
+       return Xx(Ix(), (0, fx.f)(), (0, cx.W)("wasm").length > 0, Jx())
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L452-L454` → after: `L287-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L287-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/157.js#L287-L288) · [Before (L452-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/157.js#L452-L454)

```diff
-     function nr(rr) {
-       const Wr = Xr();
-       return Wr.style[rr] = "0", Wr.style.height = 100 * mr.b + "%", Wr.style.background = "#000000", Wr.style.pointerEvents = "auto", Sr(Wr), Wr
+     function yx() {
+       return Vx ??= (0, Yx.j)(Xx(Ix(), null, !1, Jx()).chunkCap), Vx
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L457-L464` → after: `L296-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L296-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/157.js#L296-L311) · [Before (L457-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/157.js#L457-L464)

```diff
-     function Sr(rr) {
-       rr.setAttribute(Vr, "");
-       const Wr = ["touchstart", "touchmove", "touchend", "touchcancel"];
-       rr.addEventListener("mousedown", Br), rr.addEventListener("contextmenu", Er);
-       for (const or of Wr) rr.addEventListener(or, Er);
-       return () => {
-         rr.removeAttribute(Vr), rr.removeEventListener("mousedown", Br), rr.removeEventListener("contextmenu", Er);
-         for (const or of Wr) rr.removeEventListener(or, Er)
+     function Mx() {
+       let xx = null;
+       try {
+         var Ex;
+         xx = JSON.parse(null !== (Ex = (0, Tx.o)((0, Tx.w)(), Ux)) && void 0 !== Ex ? Ex : "null")
+       } catch {
+         return kx
+       }
+       if ("object" !== typeof xx || null === xx) return kx;
+       const {
+         halvedAt: Hx,
+         reloadSpent: Kx
+       } = xx;
+       return {
+         halvedAt: "number" === typeof Hx && Number.isFinite(Hx) ? Hx : null,
+         reloadSpent: !0 === Kx
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L468-L469` → after: `L315-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L315-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/157.js#L315-L316) · [Before (L468-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/157.js#L468-L469)

```diff
-     function Er(rr) {
-       rr.preventDefault(), rr.stopPropagation()
+     function Jx() {
+       return null !== Mx().halvedAt
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L473-L534` → after: `L320-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L320-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/157.js#L320-L325) · [Before (L473-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/157.js#L473-L534)

```diff
-       Er(rr);
-       const Wr = document.activeElement;
-       Wr instanceof HTMLElement && Wr !== document.body && Wr.blur()
-     }
-     class Nr {
-       constructor(rr) {
-         this.getContainer = rr, this.elements = null, this.colour = "", this.alpha = 0, this.letterbox = !1, this.markedHost = null, this.markedCovered = !1
-       }
-       setFade(rr, Wr) {
-         var or;
-         if (!this.elements && Wr <= 0) return;
-         const {
-           fade: mr
-         } = this.getElements(), xr = null !== (or = Rr) && void 0 !== or ? or : this.getContainer();
-         mr.parentElement !== xr && xr.appendChild(mr);
-         const Vr = this.markHost(Wr > 0 ? Rr : null, Wr >= 1);
- ... (46 more removed lines; see GitHub link above)
+       const Ex = (0, Tx.w)(),
+         Hx = JSON.stringify(xx);
+       try {
+         null === Ex || void 0 === Ex || Ex.setItem(Ux, Hx)
+       } catch {
+         return !1
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L556` → after: `L331-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L331-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/157.js#L331-L340) · [Before (L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/157.js#L556)

```diff
-       for (const rr of xr) rr()
+       let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now(),
+         Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+       const Hx = Mx();
+       return null === Hx.halvedAt ? ex({
+         halvedAt: xx,
+         reloadSpent: Ex
+       }) ? (Vx = null, gx = null, "halve") : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent") : Hx.reloadSpent ? "spent" : ex({
+         ...Hx,
+         reloadSpent: !0
+       }) ? "reload" : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent")
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L559-L564` → after: `L343-L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L343-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/157.js#L343-L344) · [Before (L559-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/157.js#L559-L564)

```diff
-     function Zr(rr) {
-       var Wr;
-       return mr.set(rr, (null !== (Wr = mr.get(rr)) && void 0 !== Wr ? Wr : 0) + 1), Vr(), () => {
-         const Wr = mr.get(rr) - 1;
-         0 === Wr ? mr.delete(rr) : mr.set(rr, Wr), Vr()
-       }
+     function Lx() {
+       return gx ??= lx(), gx
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L568` → after: `L348-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L348-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/157.js#L348-L349) · [Before (L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/157.js#L568)

```diff
-       return [...mr.keys()]
+       var xx;
+       return (null !== (xx = gx) && void 0 !== xx ? xx : lx()).basis
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L571-L572` → after: `L352-L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L352-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/157.js#L352-L353) · [Before (L571-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/157.js#L571-L572)

```diff
-     function Rr(rr) {
-       xr.push(rr)
+     function Wx(xx, Ex) {
+       return xx.setChunkCap(Ex.chunkCap)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L575` → after: `L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/157.js#L356) · [Before (L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/157.js#L575)

```diff
-   40936: (rr, Wr, or) => {
+   40006: (xx, Ex, Hx) => {
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L577` → after: `L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/157.js#L358) · [Before (L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/157.js#L577)

```diff
-       c: () => Sr,
+       b: () => px,
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L579-L583` → after: `L360-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L360-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/157.js#L360-L361) · [Before (L579-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/157.js#L579-L583)

```diff
-       h: () => nr,
-       i: () => gr,
-       k: () => Zr,
-       o: () => Xr,
-       p: () => Rr
+       f: () => Tx,
+       i: () => cx
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L585-L599` → after: `L363-L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L363-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/157.js#L363-L368) · [Before (L585-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/157.js#L585-L599)

```diff
-     let mr = null,
-       xr = null,
-       Vr = null;
- 
-     function Zr(rr) {
-       mr = rr
-     }
- 
-     function dr() {
-       return mr
-     }
- 
-     function Rr(rr) {
-       xr = rr
-     }
+     var Kx = Hx(39739);
+     const rx = 216 * Kx.e,
+       vx = 92 * Kx.b,
+       Bx = 64 * Kx.e,
+       ox = 136 * Kx.e,
+       fx = 16 * Kx.e;
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L602` → after: `L371-L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L371-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/157.js#L371-L372) · [Before (L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/157.js#L602)

```diff
-       return xr
+       var xx, Ex;
+       return null !== (xx = null === (Ex = performance.memory) || void 0 === Ex ? void 0 : Ex.YG) && void 0 !== xx ? xx : null
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L606-L610` → after: `L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/157.js#L376) · [Before (L606-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/157.js#L606-L610)

```diff
-       Vr = rr
-     }
- 
-     function nr() {
-       return Vr
+       return "floor" === xx ? ox : Bx
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L612-L615` → after: `L378-L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L378-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/157.js#L378-L428) · [Before (L612-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/157.js#L612-L615)

```diff
- 
-     function Sr() {
-       var rr, Wr;
-       return !0 === (null === (rr = xr) || void 0 === rr || null === (Wr = rr.currentViewer) || void 0 === Wr ? void 0 : Wr.inPlayback)
+     class px {
+       constructor(xx, Ex) {
+         this.budgetBytes = xx, this.reads = Ex, this.estimate = null, this.shedAt = null
+       }
+       read(xx) {
+         var Ex;
+         const Hx = this.reads.storedChunks(),
+           Kx = this.reads.gpuBytes(),
+           Bx = Math.max(null !== (Ex = this.reads.jsHeapBytes()) && void 0 !== Ex ? Ex : 0, this.reads.jsHeapFloorBytes),
+           ox = rx + xx + Bx + Kx + Hx * vx;
+         this.estimate = {
+           wasmBytes: xx,
+           jsHeapBytes: Bx,
+           gpuBytes: Kx,
+           storedChunks: Hx,
+           totalBytes: ox
+ ... (35 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L618` → after: `L431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/157.js#L431) · [Before (L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/157.js#L618)

```diff
-   8722: (rr, Wr, or) => {
+   40015: (xx, Ex, Hx) => {
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L625` → after: `L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/157.js#L437) · [Before (L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/157.js#L625)

```diff
-       p: () => dr
+       u: () => hx
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L627-L630` → after: `L439-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L439-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/157.js#L439-L446) · [Before (L627-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/157.js#L627-L630)

```diff
-     const mr = ["page_loaded", "game_loading", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s", "second_game"],
-       xr = ["joined", "game_playable", "first_input", "pointer_locked", "first_move", "first_block", "played_60s"],
-       Vr = ["unbound_key_burst", "idle_pointer_locked", "menu_toggling", "block_change_refused", "pointer_lock_failed", "rage_quit"],
-       Zr = 3;
+     var Kx = Hx(39739),
+       rx = Hx(40002);
+     const vx = 64 * Kx.b,
+       Bx = 40 * Kx.e,
+       ox = 36 * Kx.e,
+       fx = 20 * Kx.e,
+       cx = 2 * Kx.e,
+       Tx = 5 * Kx.e;
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L633` → after: `L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/157.js#L449) · [Before (L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/157.js#L633)

```diff
-       return void 0 === rr ? -1 : xr.indexOf(rr)
+       return "footprint" !== xx && "gcPressure" !== xx
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L636-L637` → after: `L452-L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L452-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/157.js#L452-L453) · [Before (L636-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/157.js#L636-L637)

```diff
-     function Rr(rr, Wr) {
-       return dr(Wr) > dr(rr) ? Wr : rr
+     function hx(xx) {
+       return px(xx) ? "wasm memory was refused" : "gcPressure" === xx ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L639-L654` → after: `L455-L459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L455-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/157.js#L455-L459) · [Before (L639-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/157.js#L639-L654)

```diff
-   },
-   8738: (rr, Wr, or) => {
-     or.d(Wr, {
-       b: () => mr,
-       c: () => Vr,
-       d: () => dr,
-       g: () => gr
-     });
-     const mr = ["Unidentified", ...[..."ABCDEFGHIJKLMNOPQRSTUVWXYZ"].map((rr => `Key${rr}`)), ...Array.from({
-         length: 10
-       }, ((rr, Wr) => `Digit${Wr}`)), ...Array.from({
-         length: 12
-       }, ((rr, Wr) => `F${Wr+1}`)), "Escape", "Tab", "CapsLock", "ShiftLeft", "ShiftRight", "ControlLeft", "ControlRight", "AltLeft", "AltRight", "MetaLeft", "MetaRight", "Space", "Enter", "Backspace", "Delete", "Insert", "Home", "End", "PageUp", "PageDown", "ArrowUp", "ArrowDown … [truncated]
-         length: 10
-       }, ((rr, Wr) => `Numpad${Wr}`)), "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal", "NumpadEnter", "Mouse1", "Mouse2", "Mouse3", "Mouse4", "Mouse5"],
-       xr = new Map(mr.map(((rr, Wr) => [rr, Wr])));
+     const Px = 2 * Kx.e,
+       Zx = 4 * Kx.e,
+       jx = 35 * Kx.e + Px + Zx,
+       Yx = 6.5 * Kx.e,
+       Sx = 132.5 * Kx.b;
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L657-L660` → after: `L462-L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L462-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/157.js#L462-L473) · [Before (L657-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/157.js#L657-L660)

```diff
-       var Wr;
-       return null !== (Wr = xr.get(rr)) && void 0 !== Wr ? Wr : 0
-     }
-     const Zr = new Set(["Minus", "Equal", "BracketLeft", "BracketRight", "Backslash", "IntlBackslash", "Semicolon", "Quote", "Backquote", "Comma", "Period", "Slash", "NumpadAdd", "NumpadSubtract", "NumpadMultiply", "NumpadDivide", "NumpadDecimal"]);
+       const Ex = Yx + (0, rx.l)(xx) + xx * Sx;
+       return Math.ceil((2 * jx + Ex) / vx) * vx
+     }
+     dx(rx.d), Kx.e, Kx.e, Kx.e;
+     const Gx = {
+         targetBytes: Bx,
+         leastBytes: fx
+       },
+       ux = {
+         targetBytes: ox,
+         leastBytes: fx
+       };
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L663` → after: `L476-L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L476-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/157.js#L476-L691) · [Before (L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/157.js#L663)

```diff
-       return /^Key[A-Z]$/.test(rr) ? "letter" : /^(Digit|Numpad)\d$/.test(rr) ? "digit" : Zr.has(rr) ? "symbol" : null
+       return xx >= rx.d ? Gx : ux
+     }
+     const Rx = 2 * vx;
+ 
+     function tx(xx, Ex, Hx) {
+       return xx + Ex + Rx > Hx
+     }
+     const Ax = {
+       now: () => performance.now(),
+       requestIdle: "function" === typeof requestIdleCallback ? xx => {
+         requestIdleCallback(xx)
+       } : null
+     };
+     class bx {
+       constructor(xx, Ex, Hx) {
+         let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Ax;
+ ... (200 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L668` → after: `L695-L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L695-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/157.js#L695-L696) · [Before (L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/157.js#L668)

```diff
-       return 1 << Rr.indexOf(rr)
+       const Ex = (xx, Ex) => `${xx}/${(0,Kx.g)(Ex)}`;
+       return `memory ${(0,Kx.g)(xx.memoryBytes)} live ${(0,Kx.g)(xx.liveBytes)} peak ${(0,Kx.g)(xx.peakLiveBytes)} unused ${(0,Kx.g)(xx.unusedBytes)} ceiling ${(0,Kx.g)(xx.ceilingBytes)} MiB; grows upFront ${Ex(xx.grows.upFront,xx.grownBytes.upFront)} ahead ${Ex(xx.grows.ahead,xx … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/158.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/158.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961)

#### 1. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/158.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/158.js#L2)

```diff
- export const ids = [158, 159];
+ export const ids = [158];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/158.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/158.js#L4)

```diff
-   8762: (rr, Wr, or) => {
+   40180: (xx, Ex, Hx) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L8` → after: `L8-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L8-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/158.js#L8-L24) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/158.js#L8)

```diff
-     var mr = or(1425);
+     var Kx = Hx(1475),
+       rx = Hx(1299),
+       vx = Hx(1311),
+       Bx = Hx.n(vx),
+       ox = Hx(76),
+       fx = Hx(1834),
+       cx = Hx(4617),
+       Tx = Hx(1391),
+       px = Hx(3806),
+       hx = Hx(1781),
+       Px = Hx(4559),
+       Zx = Hx(4338),
+       jx = Hx(4667),
+       Yx = Hx(1326),
+       Sx = Hx(1482);
+     const dx = 15e3,
+ ... (1 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L12` → after: `L29-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L29-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/158.js#L29-L30) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/158.js#L12)

```diff
-         href: Wr,
+         eventName: Hx,
+         inPlace: vx = !1,
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L15-L1508` → after: `L33-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L33-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/158.js#L33-L75) · [Before (L15-L1508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/158.js#L15-L1508)

```diff
-       return (0, mr.jsxs)("a", {
-         className: "WorldCodeAiExternalLink",
-         href: Wr,
-         target: "_blank",
-         rel: "noreferrer noopener",
-         children: [or, " ", (0, mr.jsx)("span", {
-           "aria-hidden": "true",
-           children: "\u2197"
-         })]
-       })
-     }
-   },
-   8753: (rr, Wr, or) => {
-     or.d(Wr, {
-       WorldCodeAiChatGptNotice: () => Er,
-       WorldCodeAiDeepSeekNotice: () => Sr,
- ... (1478 more removed lines; see GitHub link above)
+       const {
+         t: Rx
+       } = (0, Tx.J)(), tx = rx.i[Hx], [Ax, bx] = (0, ox.useState)((() => Date.now() >= tx.endsAt.getTime())), [Qx, nx] = (0, ox.useState)("overall"), wx = function(xx, Ex) {
+         const {
+           userContext: Hx,
+           isUserContextUpdating: Kx
+         } = (0, Yx.c)(), rx = `${xx}:${Ex}`, [vx, Bx] = (0, ox.useState)({
+           requestKey: rx,
+           leaderboard: {
+             status: "loading"
+           }
+         });
+         return (0, ox.useEffect)((() => {
+           if (Kx) return;
+           let vx, ox = !1;
+           const cx = async () => {
+ ... (27 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L1510-L1514` → after: `L77-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L77-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/158.js#L77-L242) · [Before (L1510-L1514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/158.js#L1510-L1514)

```diff
-       };
-     new Set;
- 
-     function lr(rr, Wr) {
-       return rr.replace(/^the /, "").localeCompare(Wr.replace(/^the /, ""))
+       }(Hx, Qx), Dx = function(xx) {
+         const Ex = (0, ox.useRef)(null),
+           Hx = (0, ox.useRef)(0),
+           Kx = (0, ox.useRef)(),
+           [rx, vx] = (0, ox.useState)({});
+         return (0, ox.useEffect)((() => {
+           const rx = null === xx || void 0 === xx ? void 0 : xx.entries;
+           if (!rx) return;
+           const Bx = new Map(rx.map((xx => [xx.player.name, xx.value]))),
+             ox = Ex.current;
+           if (Ex.current = Bx, null === ox) return;
+           const fx = {};
+           for (const [xx, Ex] of Bx) {
+             const Kx = ox.get(xx);
+             void 0 !== Kx && Ex > Kx && (fx[xx] = {
+               amount: Ex - Kx,
+ ... (150 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L1520` → after: `L245-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L245-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/158.js#L245-L249) · [Before (L1520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/158.js#L1520)

```diff
-     function Fr() {
+     function ax(xx) {
+       let {
+         event: Ex,
+         progress: Hx
+       } = xx;
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L1522-L1565` → after: `L251-L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L251-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/158.js#L251-L289) · [Before (L1522-L1565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/158.js#L1522-L1565)

```diff
-         countries: rr,
-         subdivisions: Wr
-       } = function(rr) {
-         const Wr = [],
-           or = [];
-         for (const [mr, xr] of Object.entries(Kr))
-           if ("bySubdivision" === xr.status) {
-             const Wr = Object.entries(Lr).filter((Wr => {
-               let [or, xr] = Wr;
-               return or.startsWith(`${mr}-`) && rr(xr)
-             })).map((rr => {
-               let [, Wr] = rr;
-               return Wr.name
-             }));
-             Wr.length > 0 && or.push({
-               country: xr.name,
- ... (28 more removed lines; see GitHub link above)
+         t: Kx
+       } = (0, Tx.J)(), rx = null !== Hx && Ex.prizeGoals.some(((xx, Ex) => Hx[Ex] >= xx.target));
+       let vx = 1 === Ex.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
+       return rx && (vx = "gameEvents:prizeEarned"), (0, Sx.jsxs)("div", {
+         className: "GameEventPanelGoals",
+         children: [(0, Sx.jsx)("div", {
+           className: "GameEventPanelGoalsHeading",
+           children: Kx(vx)
+         }), (0, Sx.jsx)("div", {
+           className: "GameEventPanelGoalRow",
+           children: Ex.prizeGoals.map(((xx, Ex) => {
+             const rx = null === Hx ? null : Math.min(Hx[Ex], xx.target);
+             return (0, Sx.jsxs)(ox.Fragment, {
+               children: [Ex > 0 && (0, Sx.jsx)("div", {
+                 className: "GameEventPanelGoalsOr",
+                 children: Kx("gameEvents:goalsOr")
+ ... (23 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L1569-L1602` → after: `L330-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L330-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/158.js#L330-L423) · [Before (L1569-L1602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/158.js#L1569-L1602)

```diff
-     function ar() {
-       return (0, Nr.jsxs)(Nr.Fragment, {
-         children: [(0, Nr.jsx)("h3", {
-           id: "session-recordings",
-           children: "2.5 Session Recordings"
-         }), (0, Nr.jsx)("p", {
-           children: "To fix problems in the game, we pick some players at random when they join Bloxd, players of any age and guests too, and record every visit they make for the next 90 days, once they have agreed to Bloxd\u2019s privacy popup. We record on bloxd.io in a web bro … [truncated]
-         }), (0, Nr.jsx)("p", {
-           children: "What we record: your screen in the game and on Bloxd\u2019s pages as you see them, including chat, usernames, other players\u2019 characters and builds; where you move, click, tap and scroll, and which keys and buttons you press; which pages, games and menus  … [truncated]
-         }), (0, Nr.jsx)("p", {
-           children: "Each recording is linked to your player ID: your account\u2019s when you are logged in, else your guest ID, so our staff can watch a picked player\u2019s recordings together. It also keeps scrambled codes made from your internet (IP) address, never the addres … [truncated]
-         }), (0, Nr.jsx)("p", {
-           children: "Why: to fix problems in the game, which is in our legitimate interest. Recording the same player for 90 days shows us bugs that only appear over time, such as lost progress, and whether our fixes work. Only Bloxd staff can watch recordings, sometimes with the … [truncated]
-         }), (0, Nr.jsx)("p", {
-           children: "AI tools: our staff may use AI tools to view and analyse recordings, only to find and fix problems in the game, never to make decisions about individual players or to show adverts. A tool reads what it needs for the task staff give it, such as pictures or sho … [truncated]
-         }), (0, Nr.jsx)("p", {
- ... (18 more removed lines; see GitHub link above)
+     function Ix(xx) {
+       let {
+         gameNameWithVariation: Ex
+       } = xx;
+       const Hx = (0, Dx.w)(Ex),
+         [Kx, rx] = (0, Sx.useState)(null);
+       if ((0, Sx.useEffect)((() => {
+           if (!Hx) return;
+           let xx = !0;
+           return (0, Fx.k)(Hx).then((Ex => {
+             xx && rx(Ex)
+           })).catch((xx => {
+             console.error(`Failed to load the page copy for ${Hx.name}`, xx)
+           })), () => {
+             xx = !1
+           }
+ ... (78 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L1606-L1614` → after: `L456-L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L456-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/158.js#L456-L477) · [Before (L1606-L1614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/158.js#L1606-L1614)

```diff
-     function Cr() {
-       return (0, Nr.jsxs)(Nr.Fragment, {
-         children: [(0, Nr.jsx)("h3", {
-           children: "2.6 Our Staff Analytics Tool"
-         }), (0, Nr.jsx)("p", {
-           children: "Bloxd staff use a tool we run ourselves, PostHog, on servers at Hetzner in Finland, to watch session recordings (section 2.5), which Amazon Web Services stores in the United States, and to search our analytics data. Through it, staff can see how players use B … [truncated]
-         }), (0, Nr.jsx)("p", {
-           children: "Only Bloxd staff can use it; section 2.5 says when they use AI tools to look at recordings. We use each kind of data only for the reasons this policy gives for collecting it: for example, shared AI Helper conversations only to improve the AI Helper. Besides p … [truncated]
-         })]
+     function PE(xx) {
+       let {
+         preview: Ex,
+         isBroken: Hx
+       } = xx;
+       const Kx = null === Ex ? null : (0, Bx.g)(Ex, "small"),
+         rx = (0, vx.g)(null !== Kx && void 0 !== Kx ? Kx : Bx.o);
+       return null === Ex ? (0, Vx.jsx)("div", {
+         className: jx()("FeaturedGamesPopupSlotThumbnail FeaturedGamesPopupSlotThumbnailEmpty", {
+           FeaturedGamesPopupSlotThumbnailBroken: Hx
+         }),
+         children: (0, Vx.jsx)(yx.c, {
+           name: Hx ? "triangle-exclamation" : "star"
+         })
+       }) : (0, Vx.jsx)("div", {
+         className: jx()("FeaturedGamesPopupSlotThumbnail", fx.f),
+ ... (6 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L1618-L1690` → after: `L481-L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L481-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/158.js#L481-L585) · [Before (L1618-L1690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/158.js#L1618-L1690)

```diff
-     function Ar() {
-       return (0, Nr.jsxs)(Nr.Fragment, {
-         children: [(0, Nr.jsx)("h2", {
-           children: "8. Your Rights"
-         }), (0, Nr.jsx)("h3", {
-           children: "8.1 Your Choices and Control"
-         }), (0, Nr.jsx)("p", {
-           children: "As a user of Bloxd.io, you have the right to:"
-         }), (0, Nr.jsxs)("ul", {
-           children: [(0, Nr.jsx)("li", {
-             children: "Access Your Data: Request a copy of the personal information we hold about you."
-           }), (0, Nr.jsx)("li", {
-             children: "Correct Your Data: Ask us to correct any inaccurate or incomplete information."
-           }), (0, Nr.jsx)("li", {
-             children: "Delete Your Data: Request the deletion of your personal information when it is no longer needed."
-           }), (0, Nr.jsx)("li", {
- ... (57 more removed lines; see GitHub link above)
+     function ZE(xx) {
+       let {
+         schematicId: Ex,
+         gameName: Hx
+       } = xx;
+       const {
+         userContext: Kx
+       } = (0, Rx.c)(), vx = (0, pE.b)(), [Bx, ox] = (0, Sx.useState)(null), [fx, cx] = (0, Sx.useState)(null), [Tx, px] = (0, Sx.useState)(!1), hx = (0, Sx.useCallback)((() => {
+         cx(null), kx.d.getFeaturedGames(Kx).then((xx => {
+           vx.current && ox(xx.slots)
+         })).catch((xx => {
+           console.error("Failed to get featured games", xx), vx.current && cx("Failed to load featured games")
+         }))
+       }), [Kx, vx]);
+       (0, Sx.useEffect)((() => {
+         hx()
+ ... (89 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L1703` → after: `L598-L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L598-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/158.js#L598-L601) · [Before (L1703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/158.js#L1703)

```diff
-         section: Wr
+         customLobbies: Ex,
+         favouriteLobbies: Hx,
+         toggleLikeLobby: Kx,
+         showReport: rx
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L1705-L1740` → after: `L603-L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L603-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/158.js#L603-L618) · [Before (L1705-L1740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/158.js#L1705-L1740)

```diff
-       return (0, Nr.jsxs)(Nr.Fragment, {
-         children: [(0, Nr.jsxs)("h3", {
-           children: [Wr, " The AI Helper in the Code Editor"]
-         }), (0, Nr.jsx)("p", {
-           children: "The Code Editor\u2019s AI Helper answers questions about the code of games made in Bloxd.io. To answer, the AI is sent your question, your game\u2019s code, the recent messages in that chat, errors your game showed and the AI notes you kept. When the AI looks … [truncated]
-         }), (0, Nr.jsxs)("ul", {
-           children: [(0, Nr.jsxs)("li", {
-             children: ["Bot.xd: our game servers send them to OpenAI, a company in the United States, whose AI model answers, with a code made from your account ID that doesn\u2019t say who you are, so OpenAI can spot misuse. OpenAI doesn\u2019t train its AI on them and keeps the … [truncated]
-               href: Dr.k,
-               children: "business privacy terms"
-             }), " say."]
-           }), (0, Nr.jsx)("li", {
-             children: "Super Bot.xd: our game servers send them to DeepSeek, a company in China, or to OVHcloud when Super Bot.xd runs on its models. We ask for your consent before you first use DeepSeek."
-           }), (0, Nr.jsxs)("li", {
-             children: ["ChatGPT: when Bot.xd isn\u2019t working on our website, or you turned the safety check off, you can ask ChatGPT instead. We open it in a new tab that sends OpenAI, a company in the United States, your question, the code of the file you have open, the names … [truncated]
-               href: Dr.q,
- ... (20 more removed lines; see GitHub link above)
+       const [vx, Bx] = (0, Sx.useState)(dE);
+       return (0, Sx.useEffect)((() => {
+         if (vx >= Ex.length) return;
+         let xx = !0;
+         return (0, SE.d)().then((() => {
+           xx && Bx(vx + GE)
+         })), () => {
+           xx = !1
+         }
+       }), [vx, Ex.length]), (0, Vx.jsx)(Vx.Fragment, {
+         children: Ex.slice(0, vx).map((xx => (0, Vx.jsx)(YE.f, {
+           customLobby: xx,
+           favouriteLobbies: Hx,
+           toggleLikeLobby: Kx,
+           showReport: rx
+         }, xx.name)))
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L1746` → after: `L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/158.js#L698) · [Before (L1746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/158.js#L1746)

```diff
-         section: Wr
+         urlId: Ex
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L1748-L1802` → after: `L700-L1304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L700-L1304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/158.js#L700-L1304) · [Before (L1748-L1802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/158.js#L1748-L1802)

```diff
-       return (0, Nr.jsxs)(Nr.Fragment, {
-         children: [(0, Nr.jsx)("h4", {
-           children: "AI Helper"
-         }), (0, Nr.jsxs)("table", {
-           children: [(0, Nr.jsxs)("tr", {
-             children: [(0, Nr.jsx)("td", {
-               children: (0, Nr.jsx)("p", {
-                 children: "Service Provider"
-               })
-             }), (0, Nr.jsx)("td", {
-               children: (0, Nr.jsx)("p", {
-                 children: "What They Collect"
-               })
-             }), (0, Nr.jsx)("td", {
-               children: (0, Nr.jsx)("p", {
-                 children: "What They Do"
- ... (39 more removed lines; see GitHub link above)
+       const {
+         t: Hx
+       } = (0, cx.J)(), {
+         userContext: Kx,
+         isUserContextUpdating: rx
+       } = (0, Rx.c)(), vx = (0, Sx.useMemo)((() => (0, ex.i)(Ex)), [Ex]);
+       (0, Sx.useMemo)((() => {
+         if (null === vx) return;
+         const xx = Mx.userContextManager.peekCurrentUserContext();
+         (null !== xx ? kx.d.getGame(xx, vx.schematicId) : Mx.userContextManager.getCurrentUserContext().then((xx => kx.d.getGame(xx, vx.schematicId)))).catch((xx => {
+           null === (0, kx.k)(xx) && console.error(`Failed to get the custom game ${vx.schematicId}`, xx), (0, ex.f)(Ex)
+         }))
+       }), [vx, Ex]);
+       const [Bx, ox] = (0, Sx.useState)(null), fx = (0, Jx.c)();
+       (0, Sx.useEffect)((() => {
+         if (null !== vx || rx) return;
+ ... (589 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L1804-L1819` → after: `L1306-L1313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R1306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L1306-L1313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/158.js#L1306-L1313) · [Before (L1804-L1819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/158.js#L1804-L1819)

```diff
-               })
-             }), (0, Nr.jsx)("td", {
-               children: (0, Nr.jsxs)("p", {
-                 children: ["AI Helper questions, game code and answers, as section ", Wr, " describes"]
-               })
-             }), (0, Nr.jsx)("td", {
-               children: (0, Nr.jsx)("p", {
-                 children: "Runs the safety check, with your consent."
-               })
-             })]
-           }), (0, Nr.jsxs)("tr", {
-             children: [(0, Nr.jsx)("td", {
-               children: (0, Nr.jsx)("p", {
-                 children: (0, Nr.jsx)("a", {
-                   href: Dr.d,
-                   children: "DeepSeek"
+               }), zE.description && (0, Vx.jsx)("p", {
+                 className: "GameInformationDescription GameInformationDescriptionBelow",
+                 children: zE.description
+               }), IE && null === SH && !kE && (0, Vx.jsx)(Sx.Suspense, {
+                 fallback: null,
+                 children: (0, Vx.jsx)(IE, {
+                   gameNameWithVariation: dE.gameNameWithVariation,
+                   inEventPanel: !1
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L1821-L1828` → after: `L1315-L1381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R1315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L1315-L1381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/158.js#L1315-L1381) · [Before (L1821-L1828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/158.js#L1821-L1828)

```diff
-               })
-             }), (0, Nr.jsx)("td", {
-               children: (0, Nr.jsxs)("p", {
-                 children: ["AI Helper questions, game code and chats, as section ", Wr, " describes"]
-               })
-             }), (0, Nr.jsx)("td", {
-               children: (0, Nr.jsx)("p", {
-                 children: "Runs the AI model that answers Super Bot.xd questions."
+               })]
+             }), QH && (0, Vx.jsx)("div", {
+               className: "GameInformationBottom",
+               children: (0, Vx.jsxs)("section", {
+                 className: "LobbyCollection",
+                 children: [(0, Vx.jsxs)("div", {
+                   className: jx()("LobbyCollectionHeader", {
+                     SandboxWorldsLobbyCollectionHeader: !0 === zE.showWorldsInsteadOfCustomLobbies
+                   }),
+                   children: [!0 === zE.showWorldsInsteadOfCustomLobbies && (0, Vx.jsxs)("h2", {
+                     className: "LobbyCollectionTitle",
+                     children: [(0, Vx.jsx)(yx.c, {
+                       name: "planet-ringed",
+                       kit: "duotone"
+                     }), (0, Vx.jsxs)("div", {
+                       className: "LobbyCollectionTitleText",
+ ... (51 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L1836` → after: `L1491-L1507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R1491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L1491-L1507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/158.js#L1491-L1507) · [Before (L1836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/158.js#L1836)

```diff
-     function Or() {
+     function Gx(xx) {
+       Sx.NotificationProvider.showCustomPopup({
+         body: () => (0, Zx.jsx)(ux, {
+           ...xx
+         }),
+         middleScreenPopupClassName: "ApprovalInfoPopup",
+         onClose: () => {},
+         unlockPointerKey: "approvalInfoPopup"
+       })
+     }
+ 
+     function ux(xx) {
+       let {
+         schematicId: Ex,
+         canOverride: Hx,
+         onApprovalChanged: px
+ ... (1 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L1839` → after: `L1510-L1530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R1510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L1510-L1530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/158.js#L1510-L1530) · [Before (L1839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/158.js#L1839)

```diff
-       } = (0, Vr.v)(), Wr = !(0, dr.shouldUseUkPrivacyPolicy)(), or = Er.e ? "2.7" : "2.5";
+       } = (0, Yx.J)(), {
+         userContext: Px
+       } = (0, ox.c)(), Sx = (0, Bx.b)(), [Gx, ux] = (0, Kx.useState)(null), [ax, Rx] = (0, Kx.useState)(null), [tx, Ax] = (0, Kx.useState)(!1), bx = (0, Kx.useCallback)((() => {
+         Rx(null), vx.d.getGameApprovalInfo(Px, Ex).then((xx => {
+           Sx.current && ux(xx)
+         })).catch((xx => {
+           console.error("Failed to get game approval info", xx), Sx.current && Rx(hx("studio:approvalLoadFailed"))
+         }))
+       }), [Px, Ex, Sx, hx]);
+       (0, Kx.useEffect)((() => {
+         bx()
+       }), [bx]);
+       const Qx = xx => {
+         tx || (Ax(!0), vx.d.setGameApproval(Px, Ex, xx).then((() => {
+           null === px || void 0 === px || px(), Sx.current && bx()
+         })).catch((xx => {
+ ... (5 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L1841-L1985` → after: `L1532-L1589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R1532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L1532-L1589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/158.js#L1532-L1589) · [Before (L1841-L1985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/158.js#L1841-L1985)

```diff
-         className: "LegalText",
-         children: [(0, Nr.jsx)("div", {
-           className: "BloxdInformationHeader FullyFancyText",
-           children: rr("homePage:privacyPolicy")
-         }), (0, Nr.jsx)("p", {
-           children: (0, Nr.jsxs)("em", {
-             children: ["Last updated: ", Sr.k.toLocaleDateString()]
-           })
-         }), (0, Nr.jsx)("p", {
-           children: "This Privacy Policy outlines how Bloxd LTD collects, uses, and protects your information when you visit and interact with Bloxd.io. This document is intended to provide clarity on our practices and your rights concerning your data."
-         }), (0, Nr.jsx)("h2", {
-           children: "1. Who We Are"
-         }), (0, Nr.jsx)("p", {
-           children: "At Bloxd.io, we take your privacy\u2014and the privacy of your children\u2014very seriously. This Privacy Policy explains how we collect, use, and protect the information of both you and your child when you use our website. Our goal is to make sure you unders … [truncated]
-         }), (0, Nr.jsx)("p", {
-           children: "Whether you\u2019re a parent, guardian, or player, this document is designed to provide you with clear and straightforward information about our privacy practices. We\u2019re committed to providing a safe and enjoyable environment for our younger players whil … [truncated]
- ... (129 more removed lines; see GitHub link above)
+         className: "ApprovalInfoPopupBody",
+         children: [(0, Zx.jsx)(dx.e, {
+           role: "heading",
+           "aria-level": 1,
+           children: hx("studio:approvalTitle")
+         }), !Gx && !ax && (0, Zx.jsx)("div", {
+           className: "ApprovalInfoPopupLoader",
+           children: (0, Zx.jsx)(fx.d, {})
+         }), ax && (0, Zx.jsx)("div", {
+           className: "ApprovalInfoPopupError",
+           children: ax
+         }), Gx && (0, Zx.jsxs)(Zx.Fragment, {
+           children: [(0, Zx.jsx)(jx, {
+             info: Gx
+           }), Hx && (0, Zx.jsxs)("div", {
+             className: "ApprovalInfoPopupActions",
+ ... (42 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L2000-L2010` → after: `L1614-L1633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R1614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L1614-L1633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/158.js#L1614-L1633) · [Before (L2000-L2010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/158.js#L2000-L2010)

```diff
-         adMobPrivacyOptionsRequired: rr
-       } = (0, Xr.s)(["adMobPrivacyOptionsRequired"]);
-       if (!rr) return null;
-       return (0, Nr.jsx)(Rr.e, {
-         className: "PrivacyChoicesButton",
-         onClick: () => {
-           (async () => {
-             try {
-               await nr.appBridge.request("ads.showPrivacyOptions", {})
-             } catch (rr) {
-               console.error("Failed to open AdMob privacy options:", rr)
+         t: xx,
+         selectedLanguage: Ex
+       } = (0, rx.J)();
+       return {
+         statusText: Ex => xx(vx[Ex]),
+         rowText: Hx => {
+           const vx = (xx, Hx) => (0, Kx.cb)((0, rx.r)(Ex.code, xx), 0, Hx),
+             Bx = (Ex, Hx) => null === Hx ? Ex : xx("studio:approvalWithMinDays", {
+               value: Ex,
+               days: Hx
+             });
+           switch (Hx.kind) {
+             case "ownerAccountAge": {
+               const Ex = Hx.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
+               return {
+                 label: xx("studio:approvalAccountAgeLabel"),
+ ... (4 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L2012-L2015` → after: `L1635-L1675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R1635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L1635-L1675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/158.js#L1635-L1675) · [Before (L2012-L2015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/158.js#L2012-L2015)

```diff
-           })()
-         },
-         children: "Manage Privacy Choices"
-       })
+             case "sinceUnbannedOrUnmuted":
+               return {
+                 label: xx("studio:approvalSinceUnbannedLabel"), value: Bx(vx("studio:approvalSinceUnbannedLabel", Hx.sinceMs), Hx.minDays)
+               };
+             case "reportHold": {
+               const {
+                 detail: Ex
+               } = Hx;
+               if (null === Ex) return {
+                 label: xx("studio:approvalUnderInvestigation"),
+                 value: null
+               };
+               const Kx = Ex.weightedReporters.toFixed(1),
+                 rx = Ex.threshold.toFixed(1),
+                 Bx = xx("studio:approvalReportHoldLabel", {
+                   hours: Ex.windowHours
+ ... (25 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/158.js` (Changed code · before: `L2019-L2034` → after: `L1686-L1781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961R1686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b1e7e80c608af0d992c972b7e52427e70d0cd1ef0506287f3d00db804f654961) · [After (L1686-L1781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/158.js#L1686-L1781) · [Before (L2019-L2034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/158.js#L2019-L2034)

```diff
-       return (0, xr.useEffect)((() => {
-         const rr = window.location.hash.slice(1);
-         var Wr;
-         "" !== rr && (null === (Wr = document.getElementById(rr)) || void 0 === Wr || Wr.scrollIntoView())
-       }), []), (0, Nr.jsxs)(Nr.Fragment, {
-         children: [(0, Zr.isDiscordClient)() && (0, Nr.jsx)(Nr.Fragment, {
-           children: (0, Nr.jsx)(Rr.e, {
-             className: "PrivacyChoicesButton",
-             onClick: () => {
-               (0, gr.p)()
-             },
-             children: "Adjust Discord Privacy Choices"
-           })
-         }), (0, Nr.jsx)(kr, {}), (0, Nr.jsx)(Br.e, {
-           className: "PrivacyPolicyLinks"
-         }), (0, Nr.jsx)(Or, {})]
+       const [xx, Ex] = (0, Kx.useState)(!1);
+       return (0, Kx.useLayoutEffect)((() => {
+         let xx = !0;
+         return (0, rx.d)().then((() => {
+           xx && Ex(!0)
+         })), () => {
+           xx = !1
+         }
+       }), []), xx
+     }
+   },
+   11695: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => Yx,
+       h: () => Sx
+     });
+ ... (80 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/159.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/159.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131)

#### 1. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L4-L8` → after: `L4-L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L4-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/159.js#L4-L422) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/159.js#L4-L8)

```diff
-   8753: (rr, Wr, or) => {
-     or.d(Wr, {
-       WorldCodeAiChatGptNotice: () => Er,
-       WorldCodeAiDeepSeekNotice: () => Sr,
-       WorldCodeAiMistralNotice: () => nr,
+   37297: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       e: () => fx,
+       h: () => hx,
+       i: () => Tx,
+       j: () => ox,
+       m: () => px,
+       q: () => Bx
+     });
+     var Kx = Hx(2185);
+     let rx = !1;
+     const vx = [];
+ 
+     function Bx(xx) {
+       if (xx !== rx) {
+         rx = xx;
+ ... (403 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/159.js` (Changed code · before: `L12-L63` → after: `L427-L668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131R427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b0d93ee40d54a6456db96caa75e4eb81844fc94d67f2ca6312acf531d7bb6131) · [After (L427-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/159.js#L427-L668) · [Before (L12-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/159.js#L12-L63)

```diff
-       m: () => Rr,
-       q: () => dr
-     });
-     var mr = or(1329),
-       xr = or(8762),
-       Vr = or(1425);
-     const Zr = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
-       dr = "https://openai.com/policies/terms-of-use/",
-       Rr = "https://openai.com/policies/privacy-policy/",
-       gr = "https://openai.com/enterprise-privacy/",
-       Xr = "https://legal.mistral.ai/terms/privacy-policy";
- 
-     function nr() {
-       const {
-         t: rr
-       } = (0, mr.v)();
- ... (36 more removed lines; see GitHub link above)
+       l: () => cx,
+       o: () => hx
+     });
+     var Kx = Hx(40553);
+     const rx = "data-camera-fade",
+       vx = "data-catches-game-presses",
+       Bx = "data-camera-fade-layer";
+ 
+     function ox(xx) {
+       return xx instanceof Element && xx.hasAttribute(vx)
+     }
+     let fx = null;
+ 
+     function cx(xx) {
+       fx = xx
+     }
+ ... (226 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/160.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/160.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/160.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/160.js#L2)

```diff
- export const ids = [159, 160, 681];
+ export const ids = [160];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/160.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/160.js#L4)

```diff
-   8762: (rr, Wr, or) => {
+   8928: (xx, Ex, Hx) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/160.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/160.js#L6)

```diff
-       c: () => xr
+       e: () => fx,
+       f: () => cx
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L8` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/160.js#L9-L13) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/160.js#L8)

```diff
-     var mr = or(1425);
+     var Kx = Hx(4617),
+       rx = Hx(3801),
+       vx = Hx(3992),
+       Bx = Hx(4752),
+       ox = Hx(1482);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L12-L13` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/160.js#L17) · [Before (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/160.js#L12-L13)

```diff
-         href: Wr,
-         children: or
+         item: Ex
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L15-L22` → after: `L19-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L19-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/160.js#L19-L192) · [Before (L15-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/160.js#L15-L22)

```diff
-       return (0, mr.jsxs)("a", {
-         className: "WorldCodeAiExternalLink",
-         href: Wr,
-         target: "_blank",
-         rel: "noreferrer noopener",
-         children: [or, " ", (0, mr.jsx)("span", {
-           "aria-hidden": "true",
-           children: "\u2197"
+       if ("giftVoucher" === Ex.kind) {
+         const xx = (0, Kx.e)(Ex.pack);
+         return null === xx ? null : (0, ox.jsx)("img", {
+           className: "MetaInventoryItemArtPicture",
+           src: xx,
+           alt: "",
+           draggable: !1
+         })
+       }
+       if ("giftDiscount" === Ex.kind) return (0, ox.jsx)(vx.f, {
+         className: "MetaInventoryItemArtPicture"
+       });
+       const Hx = function(xx) {
+         switch (xx.kind) {
+           case "xpBoost":
+             return {
+ ... (158 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L26-L45` → after: `L196-L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L196-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/160.js#L196-L345) · [Before (L26-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/160.js#L26-L45)

```diff
-   },
-   8753: (rr, Wr, or) => {
-     or.d(Wr, {
-       WorldCodeAiChatGptNotice: () => Er,
-       WorldCodeAiDeepSeekNotice: () => Sr,
-       WorldCodeAiMistralNotice: () => nr,
-       d: () => Zr,
-       g: () => Xr,
-       k: () => gr,
-       m: () => Rr,
-       q: () => dr
-     });
-     var mr = or(1329),
-       xr = or(8762),
-       Vr = or(1425);
-     const Zr = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
- ... (4 more removed lines; see GitHub link above)
+     var nx = Hx(4714);
+ 
+     function wx(xx, Ex, Hx) {
+       if (null === xx.expiresAt) return Ex("metaInventory:noExpiry");
+       if (xx.expiresAt <= Hx) return Ex("metaInventory:expired");
+       const Kx = (0, nx.c)(Math.ceil((xx.expiresAt - Hx) / 6e4));
+       return "blockPass" === xx.source ? Ex("metaInventory:expiresWithSeason", {
+         time: Kx
+       }) : Ex("metaInventory:expiresIn", {
+         time: Kx
+       })
+     }
+     var Dx = Hx(8935),
+       Fx = Hx(8939);
+ 
+     function Xx(xx) {
+ ... (134 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L50-L57` → after: `L350-L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L350-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/160.js#L350-L494) · [Before (L50-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/160.js#L50-L57)

```diff
-       } = (0, mr.v)();
-       return (0, Vr.jsxs)(Vr.Fragment, {
-         children: [rr("aiHelperSafetyCheck:notice"), " ", (0, Vr.jsx)(xr.c, {
-           href: gr,
-           children: rr("aiHelperSafetyCheck:openAiPrivacy")
-         }), " ", (0, Vr.jsx)(xr.c, {
-           href: Xr,
-           children: rr("aiHelperSafetyCheck:privacyPolicy")
+       } = (0, fx.J)(), Ex = (0, hx.useNavigatePreserveSearch)(), Hx = (0, rx.r)(), {
+         userContext: Sx,
+         isUserContextUpdating: dx
+       } = (0, jx.c)(), ux = (0, Ax.x)(Sx), ax = (0, Ax.m)(), [Rx, tx] = (0, Kx.useState)(!1);
+       (0, Kx.useEffect)((() => {
+         Bx.gameBridge.send("leaveGame", {
+           reloadPath: null
+         }), (0, Dx.c)()
+       }), [Hx.key]);
+       const nx = () => {
+         const xx = (0, hx.getPreviousLocation)();
+         null === xx || xx.startsWith("/play") ? Ex((0, vx.h)({
+           name: Sx.getPlayerName()
+         })) : Ex(-1)
+       };
+       (0, Zx.e)(nx);
+ ... (129 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L64-L71` → after: `L509-L514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L509-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/160.js#L509-L514) · [Before (L64-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/160.js#L64-L71)

```diff
-         t: rr
-       } = (0, mr.v)();
-       return (0, Vr.jsxs)(Vr.Fragment, {
-         children: [rr("superBotXd:deepSeekNotice"), " ", (0, Vr.jsx)(xr.c, {
-           href: Zr,
-           children: rr("superBotXd:deepSeekPrivacyPolicy")
-         })]
-       })
+         openEverythingMenuName: xx
+       } = (0, rx.j)(["openEverythingMenuName"]), Ex = xx === Kx.l.SETTINGS;
+       return {
+         settingsOpen: Ex,
+         otherMenuOpen: null !== xx && !Ex
+       }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/160.js` (Changed code · before: `L75-L87` → after: `L518-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9R518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a5378b084f40cd6d232727be9185d5869901bf48beab4fde4769d4acd435a8a9) · [After (L518-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/160.js#L518-L563) · [Before (L75-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/160.js#L75-L87)

```diff
-       const {
-         t: rr
-       } = (0, mr.v)();
-       return (0, Vr.jsxs)(Vr.Fragment, {
-         children: [rr("aiHelperChatGpt:notice"), " ", (0, Vr.jsx)(xr.c, {
-           href: dr,
-           children: rr("aiHelperChatGpt:terms")
-         }), " ", (0, Vr.jsx)(xr.c, {
-           href: Rr,
-           children: rr("aiHelperChatGpt:privacyPolicy")
-         })]
-       })
-     }
+       rx.d.set({
+         gameState: "landingPage",
+         openEverythingMenuName: null,
+         openInGameMenuName: null
+       })
+     }
+   },
+   8939: (xx, Ex, Hx) => {
+     function Kx(xx) {
+       switch (xx.kind) {
+         case "giftVoucher":
+           return `voucher:${xx.pack}`;
+         case "xpBoost":
+           return `boost:${xx.multiplier}:${xx.minutes}`;
+         case "giftDiscount":
+           return `discount:${xx.superGems}`;
+ ... (30 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/161.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/161.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L4` → after: `L4-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L4-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/161.js#L4-L115) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/161.js#L4)

```diff
-   8771: (rr, Wr, or) => {
+   8928: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       e: () => fx,
+       f: () => cx
+     });
+     var Kx = Hx(4617),
+       rx = Hx(3801),
+       vx = Hx(3992),
+       Bx = Hx(4752),
+       ox = Hx(1482);
+ 
+     function fx(xx) {
+       let {
+         item: Ex
+       } = xx;
+       if ("giftVoucher" === Ex.kind) {
+ ... (96 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L8-L9` → after: `L119-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L119-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/161.js#L119-L151) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/161.js#L8-L9)

```diff
-     var mr = or(1329),
-       xr = or(1425);
+     var Kx = Hx(76),
+       rx = Hx(1857),
+       vx = Hx(468),
+       Bx = Hx(751),
+       ox = Hx(1957),
+       fx = Hx(1460),
+       cx = Hx(1873),
+       Tx = Hx(1834),
+       px = Hx(5064);
+     const hx = {
+       retries: 2,
+       minTimeout: 2e3
+     };
+     var Px = Hx(1319),
+       Zx = Hx(1953),
+       jx = Hx(1326),
+ ... (17 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L11` → after: `L153-L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L153-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/161.js#L153-L455) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/161.js#L11)

```diff
-     function Vr() {
+     function gx(xx) {
+       let {
+         icon: Ex,
+         label: Hx,
+         value: Kx,
+         tone: rx
+       } = xx;
+       return (0, qx.jsxs)(Xx.b, {
+         level: 3,
+         className: `PlayerProfileStat PlayerProfileStat--${rx}`,
+         children: [(0, qx.jsx)(Fx.c, {
+           name: Ex,
+           className: "PlayerProfileStatIcon"
+         }), (0, qx.jsxs)("div", {
+           className: "PlayerProfileStatText",
+           children: [(0, qx.jsx)("div", {
+ ... (287 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L14` → after: `L458-L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L458-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/161.js#L458-L461) · [Before (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/161.js#L14)

```diff
-       } = (0, mr.v)();
+       } = (0, Sx.J)(), vx = (0, zx.i)(Ex), Bx = (0, Kx.useMemo)((() => Wx.map((xx => ({
+         value: xx,
+         label: rx(ex[xx])
+       })))), [rx]);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L16-L60` → after: `L463-L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L463-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/161.js#L463-L520) · [Before (L16-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/161.js#L16-L60)

```diff
-         className: "LegalText",
-         children: [(0, xr.jsx)("div", {
-           className: "BloxdInformationHeader FullyFancyText",
-           children: rr("homePage:termsOfService")
-         }), (0, xr.jsx)("p", {
-           children: (0, xr.jsx)("em", {
-             children: "Last updated: December 1, 2026"
-           })
-         }), (0, xr.jsx)("p", {
-           children: 'These Terms of Service ("Terms") govern your access to and use of the Bloxd.io website, apps and services (the "Services"). These Terms form a legally binding agreement between you and Bloxd LTD ("we," "us" or "our"). By using our Services, you agree to these … [truncated]
-         }), (0, xr.jsx)("h3", {
-           children: "1. General Information"
-         }), (0, xr.jsx)("p", {
-           children: "We may update these Terms at any time. When we do, we\u2019ll post the revised version on our website with the new effective date. Your continued use of Bloxd.io after the changes take effect means you accept the updated Terms. If you do not agree to the chan … [truncated]
-         }), (0, xr.jsx)("h3", {
-           children: "2. Definitions"
- ... (29 more removed lines; see GitHub link above)
+         className: "PromptGenericPopup PlayerProfilePrivacyPopup",
+         children: [(0, qx.jsx)(Cx.e, {
+           children: rx("homePage:profilePrivacy")
+         }), (0, qx.jsx)("div", {
+           className: "PlayerProfilePrivacySections",
+           children: Ox.map((xx => {
+             var Ex;
+             return (0, qx.jsxs)("div", {
+               className: "PlayerProfilePrivacySection",
+               children: [(0, qx.jsx)("div", {
+                 className: "PlayerProfilePrivacySectionLabel SmallTextBold",
+                 children: rx(sx[xx])
+               }), (0, qx.jsx)(Nx.d, {
+                 options: Bx,
+                 value: null !== (Ex = null === vx || void 0 === vx ? void 0 : vx[xx]) && void 0 !== Ex ? Ex : null,
+                 onChange: Ex => {
+ ... (42 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L62-L76` → after: `L522-L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L522-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/161.js#L522-L526) · [Before (L62-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/161.js#L62-L76)

```diff
-         }), (0, xr.jsx)("h3", {
-           children: "5. User Conduct and Community Guidelines"
-         }), (0, xr.jsx)("p", {
-           children: "We are committed to creating a fun, safe, and inclusive environment for everyone. By using Bloxd.io, you agree to follow our Community Conduct Guidelines and adhere to the following rules:"
-         }), (0, xr.jsx)("h4", {
-           children: "Expected Behavior"
-         }), (0, xr.jsx)("p", {
-           children: (0, xr.jsxs)("ul", {
-             children: [(0, xr.jsx)("li", {
-               children: "Show Respect: Treat others with kindness and consideration in all interactions."
-             }), (0, xr.jsx)("li", {
-               children: "Promote Positivity: Engage in activities that contribute to a positive community experience."
-             }), (0, xr.jsx)("li", {
-               children: "Play Fairly: Participate honestly and with integrity, respecting the rules and spirit of the game."
-             })]
+         },
+         children: [(0, qx.jsx)("span", {
+           className: "PlayerProfilePrivacyRowIcon",
+           children: (0, qx.jsx)(Fx.c, {
+             name: "lock"
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L78-L96` → after: `L528-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L528-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/161.js#L528-L535) · [Before (L78-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/161.js#L78-L96)

```diff
-         }), (0, xr.jsx)("h4", {
-           children: "Prohibited Behavior"
-         }), (0, xr.jsxs)("p", {
-           children: ["To maintain a safe and welcoming environment, the following actions are strictly prohibited:", (0, xr.jsxs)("ul", {
-             children: [(0, xr.jsx)("li", {
-               children: "Harassment and Threats: Any form of bullying, stalking, or harassment, including making threats or inciting violence."
-             }), (0, xr.jsx)("li", {
-               children: "Discrimination and Hate Speech: Discriminating against or mocking others based on age, race, ethnicity, gender, sexual orientation, religion, disability, or any other protected characteristic."
-             }), (0, xr.jsx)("li", {
-               children: "Inappropriate Content and Behavior: Sharing or promoting content that is sexually explicit, violent, or otherwise inappropriate."
-             }), (0, xr.jsx)("li", {
-               children: "Impersonation: Impersonating other players, staff, or developers with the intent to deceive or harm."
-             }), (0, xr.jsx)("li", {
-               children: "Account Security and Privacy: Sharing, selling, or trading accounts, or using someone else's account without permission."
-             }), (0, xr.jsx)("li", {
-               children: "Spam and Advertising: Spamming chat, boards, or other communication channels with repetitive or irrelevant messages."
- ... (3 more removed lines; see GitHub link above)
+         }), (0, qx.jsxs)("span", {
+           className: "PlayerProfilePrivacyRowText",
+           children: [(0, qx.jsx)("span", {
+             className: "PlayerProfilePrivacyRowTitle SmallTextBold",
+             children: rx("homePage:profilePrivacy")
+           }), (0, qx.jsx)("span", {
+             className: "PlayerProfilePrivacyRowSubtitle SmallTextLight",
+             children: rx("homePage:profilePrivacyRowSubtitle")
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L98-L111` → after: `L537-L589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L537-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/161.js#L537-L589) · [Before (L98-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/161.js#L98-L111)

```diff
-         }), (0, xr.jsx)("h4", {
-           children: "Cheating and Unfair Play"
-         }), (0, xr.jsxs)("p", {
-           children: ["You may not make, use, share, or promote any cheats, hacks, bots, scripts, or other tools that change how the game works or give players an unfair advantage.", (0, xr.jsxs)("ul", {
-             children: [(0, xr.jsx)("li", {
-               children: "This includes trying to bypass any form of security - including, but not limited to, protections related to client integrity or gameplay action security."
-             }), (0, xr.jsx)("li", {
-               children: "It also includes trying to reverse engineer our game's code in any way, or trying to gain unauthorised access to our systems."
-             }), (0, xr.jsx)("li", {
-               children: "If you do any of these things, we may suspend or ban your account, and we reserve the right to take civil and/or criminal legal action for your actions harming our game, our players, and our business."
-             }), (0, xr.jsx)("li", {
-               children: "If you break these rules - like hacking, cheating, or trying to mess with our game or servers - you agree to pay us \xa325,000 for each violation. This is because it's hard to measure exactly how much damage those actions cause, and this amount is a fair  … [truncated]
-             }), (0, xr.jsx)("li", {
-               children: "These rules apply to everyone, whether or not you have a game account, and even if you used a bot or other automated tool to do it."
+         }), (0, qx.jsx)(Fx.c, {
+           name: "caret-right",
+           className: "PlayerProfilePrivacyRowArrow"
+         })]
+       })
+     }
+     Hx(8916);
+     var HE = Hx(6127),
+       KE = Hx(8928),
+       rE = Hx(8939),
+       vE = Hx(6967),
+       BE = Hx(4902);
+     const oE = 6;
+ 
+     function fE() {
+       const {
+ ... (37 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L114-L122` → after: `L592-L897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L592-L897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/161.js#L592-L897) · [Before (L114-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/161.js#L114-L122)

```diff
-         }), (0, xr.jsx)("h3", {
-           children: "6. Software License and IP Restrictions"
-         }), (0, xr.jsxs)("ul", {
-           children: [(0, xr.jsx)("li", {
-             children: "License Grant: We grant you a limited, non-exclusive, non-transferable right to download and run the Bloxd game client solely to access and play our Services."
-           }), (0, xr.jsx)("li", {
-             children: "What You Can't Do: You may not copy, modify, distribute, or create derivative works of the game client, or attempt to reverse-engineer, decompile, disassemble, hack, bypass security, inject cheats, bots, scripts, or any unauthorized tools. Any such action a … [truncated]
-           }), (0, xr.jsx)("li", {
-             children: "Our Ownership: All intellectual property rights in the game client and Services stay with Bloxd LTD. You get no ownership or other rights here beyond this limited license."
+         })]
+       })
+     }
+ 
+     function cE(xx, Ex, Hx, rx) {
+       const [vx, Bx] = (0, Kx.useState)(null), [ox, fx] = (0, Kx.useState)(Ex);
+       ox !== Ex && (fx(Ex), Bx(null));
+       const cx = (0, Kx.useRef)({}),
+         px = (0, Kx.useRef)(0),
+         hx = (0, Kx.useRef)(null),
+         Px = (0, Kx.useRef)({}),
+         Zx = (0, Kx.useRef)(!0);
+       (0, Kx.useEffect)((() => (Zx.current = !0, () => {
+         Zx.current = !1
+       })), []);
+       const jx = (0, Kx.useCallback)(((xx, Ex, Hx) => {
+ ... (290 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L124-L202` → after: `L899-L942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L899-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/161.js#L899-L942) · [Before (L124-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/161.js#L124-L202)

```diff
-         }), (0, xr.jsx)("h3", {
-           children: "7. Virtual Goods and In-Game Purchases"
-         }), (0, xr.jsx)("p", {
-           children: (0, xr.jsxs)("ul", {
-             children: [(0, xr.jsxs)("li", {
-               children: ["Purchases and refunds: Virtual Goods can be purchased within the Services. All purchases are final unless required by law. Refund requests for purchases made on Bloxd.io must be submitted through", " ", (0, xr.jsx)("a", {
-                 href: "https://help.xsolla.com/refunds/refund-my-digital-purchase",
-                 target: "_blank",
-                 rel: "noreferrer",
-                 children: "Xsolla Support"
-               }), "; for purchases made in our iOS or Android app, contact the App Store or Google Play."]
-             }), (0, xr.jsxs)("li", {
-               children: ["Payment disputes: If you believe a payment was unauthorised or something went wrong with a purchase, contact", " ", (0, xr.jsx)("a", {
-                 href: "https://help.xsolla.com/refunds/refund-my-digital-purchase",
-                 target: "_blank",
-                 rel: "noreferrer",
- ... (63 more removed lines; see GitHub link above)
+         }), "loading" === KE.status && (0, qx.jsx)("div", {
+           className: "PlayerProfileCentredMessage",
+           children: (0, qx.jsx)(ax.d, {})
+         }), ("notFound" === KE.status || "failed" === KE.status) && (0, qx.jsxs)("div", {
+           className: "PlayerProfileCentredMessage PlayerProfileError",
+           children: [(0, qx.jsx)(Fx.c, {
+             name: "face-dizzy"
+           }), (0, qx.jsx)("div", {
+             className: "PlayerProfileErrorText",
+             children: "notFound" === KE.status ? Gx("socialBar:playerNotFound", {
+               playerName: null !== gx && void 0 !== gx ? gx : Xx
+             }) : Gx("playerProfile:loadFailed")
+           }), "failed" === KE.status && (0, qx.jsx)(Rx.f, {
+             onClick: () => {
+               xE((xx => xx + 1))
+             },
+ ... (28 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L204-L218` → after: `L944-L993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L944-L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/161.js#L944-L993) · [Before (L204-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/161.js#L204-L218)

```diff
-           })
-         }), (0, xr.jsx)("h3", {
-           children: "13. Governing Law and Dispute Resolution"
-         }), (0, xr.jsx)("p", {
-           children: (0, xr.jsxs)("ul", {
-             children: [(0, xr.jsx)("li", {
-               children: "Governing Law: These Terms are governed by the laws of England and Wales."
-             }), (0, xr.jsx)("li", {
-               children: "Small-Claims Court Option: If you or we seek only money damages up to the small-claims track limit set by the Civil Procedure Rules (currently \xa310,000), you may choose to bring that claim in the County Court small-claims track in England and Wales. Thi … [truncated]
-             }), (0, xr.jsx)("li", {
-               children: "Dispute Resolution: Any other disputes arising from these Terms will be resolved through binding arbitration in London, United Kingdom. You waive any right to participate in a class action or jury trial."
-             }), (0, xr.jsx)("li", {
-               children: "Equitable Relief for Bloxd: Even though we agree to arbitrate all other non-small claim disputes, only Bloxd LTD (not you) may go to an English or Welsh court for urgent orders - like injunctions or specific-performance - to protect our IP, confidential d … [truncated]
-             }), (0, xr.jsx)("li", {
-               children: "Identity Verification: If the arbitrator issues any award against you (including for hacks, cheats, or other breaches), you agree that upon request you will promptly provide your full legal name, current address, relevant IP logs, and a copy of a governme … [truncated]
+           }), (0, qx.jsxs)("div", {
+             className: "PlayerProfileRight",
+             children: [(0, qx.jsx)(uE, {
+               profile: rE
+             }), PE && (0, qx.jsx)(fE, {}), void 0 !== rE.playDays && (0, qx.jsx)(Lx, {
+               playDays: rE.playDays,
+               hidden: !0 === rE.playDaysHidden,
+               extraPlayedDay: PE && void 0 !== rE.playDaysVisibility ? (0, TE.g)(rE.player.name) : null,
+               visibility: null !== (Ex = null === bE || void 0 === bE ? void 0 : bE.playDays) && void 0 !== Ex ? Ex : null,
+               onVisibilityChange: nE,
+               userContext: kx,
+               ownStreak: PE ? rE : null,
+               streakSaveWaitMs: PE && null !== (Hx = rE.streakSaveWaitMs) && void 0 !== Hx ? Hx : 0,
+               lastInGameDays: PE ? (0, TE.e)(rE.player.name) : null,
+               onStreakSaved: tE
+             }, rE.player.name), GE && (0, qx.jsx)(Kx.Suspense, {
+ ... (34 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L220-L232` → after: `L995-L1123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L995-L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/161.js#L995-L1123) · [Before (L220-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/161.js#L220-L232)

```diff
-           })
-         }), (0, xr.jsx)("h3", {
-           children: "14. Severability"
-         }), (0, xr.jsx)("p", {
-           children: "If any part of these Terms is found to be unenforceable, the remaining provisions will continue to be in full force and effect."
-         }), (0, xr.jsx)("h3", {
-           children: "15. Contact Information"
-         }), (0, xr.jsxs)("p", {
-           children: ["If you have any questions about these Terms, please contact us at:", (0, xr.jsxs)("ul", {
-             children: [(0, xr.jsx)("li", {
-               children: "Email: privacy@bloxd.io"
-             }), (0, xr.jsx)("li", {
-               children: "Address: Bloxd LTD, 86-90 Paul Street, London, England, United Kingdom, EC2A 4NE"
+           })]
+         })]
+       })
+     }
+   },
+   37341: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       c: () => Sx
+     });
+     var Kx = Hx(1311),
+       rx = Hx.n(Kx),
+       vx = Hx(6526),
+       Bx = Hx(1391),
+       ox = Hx(1700),
+       fx = Hx(1772),
+       cx = Hx(1834),
+ ... (113 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/161.js` (Changed code · before: `L235-L238` → after: `L1171-L1177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4R1171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-210777e24baad692c2d170634e8810ef75f2b273824542ca1f1fd0f09bc374a4) · [After (L1171-L1177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/161.js#L1171-L1177) · [Before (L235-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/161.js#L235-L238)

```diff
-         }), (0, xr.jsx)("h3", {
-           children: "16. Entire Agreement"
-         }), (0, xr.jsx)("p", {
-           children: "These Terms, together with our Privacy Policy and Community Conduct Guidelines, constitute the entire agreement between you and Bloxd LTD regarding your use of the Services. They supersede any prior agreements or communications."
+         }), (0, Px.jsx)(hx.b, {
+           as: "span",
+           level: 3,
+           className: "PlayerProfileSocialLinkEditButton",
+           children: (0, Px.jsx)(ox.c, {
+             name: "pen-to-square"
+           })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/162.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/162.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567)

#### 1. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/162.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/162.js#L4)

```diff
-   8773: (rr, Wr, or) => {
+   37307: (xx, Ex, Hx) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/162.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/162.js#L6)

```diff
-       default: () => Sr
+       MetaInventoryTutorial: () => bx
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L8-L16` → after: `L8-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L8-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/162.js#L8-L48) · [Before (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/162.js#L8-L16)

```diff
-     var mr = or(1743),
-       xr = or(68),
-       Vr = or(113),
-       Zr = or(1820),
-       dr = or(405),
-       Rr = or(412),
-       gr = or(2181);
-     const Xr = new URL(dr.q[Rr.d.PRODUCTION]).origin;
-     var nr = or(1425);
+     Hx(8916);
+     var Kx = Hx(76),
+       rx = Hx(89),
+       vx = Hx(1857),
+       Bx = Hx(25),
+       ox = Hx(11386),
+       fx = Hx(1391),
+       cx = Hx(1772),
+       Tx = Hx(1670),
+       px = Hx(37310),
+       hx = Hx(1326),
+       Px = Hx(6127),
+       Zx = Hx(8935),
+       jx = Hx(6967),
+       Yx = Hx(4902),
+       Sx = Hx(1482);
+ ... (25 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L19-L25` → after: `L51-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L51-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/162.js#L51-L92) · [Before (L19-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/162.js#L19-L25)

```diff
-       const rr = (0, Zr.q)();
-       return (0, xr.useEffect)((() => {
-         const Wr = Vr.currentUrl.getSearchParam("code");
-         Vr.currentUrl.removeSearchParam("code"), null === Wr && (console.error("No authorization code found in the URL"), window.close());
-         const or = {
-           type: `oauth_authentication_${rr.providerName}`,
-           code: Wr
+       var xx;
+       const {
+         t: Ex
+       } = (0, fx.J)(), {
+         userContext: Hx
+       } = (0, hx.c)(), bx = (0, Yx.x)(Hx), {
+         pathname: Qx
+       } = (0, vx.r)(), {
+         gameState: nx
+       } = (0, Bx.j)(["gameState"]), {
+         settingsOpen: wx,
+         otherMenuOpen: Dx
+       } = (0, Zx.g)(), [Fx, Xx] = (0, Kx.useState)(null), [qx, gx] = (0, Kx.useState)(!1), Vx = (0, Kx.useRef)(null), [Ix, lx] = (0, Kx.useState)(tx), yx = null !== (xx = null === bx || void 0 === bx ? void 0 : bx.items[bx.items.length - 1]) && void 0 !== xx ? xx : null, Ux = !Ix … [truncated]
+       (0, Kx.useEffect)((() => {
+         if (Xx(null), gx(!1), !Ux) return;
+         let xx = 0;
+ ... (26 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L27-L29` → after: `L94-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L94-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/162.js#L94-L97) · [Before (L27-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/162.js#L27-L29)

```diff
-         for (const rr of (xr = window.location.origin) === Xr ? [xr, `https://${gr.d}`] : [xr]) {
-           var mr;
-           null === (mr = window.opener) || void 0 === mr || mr.postMessage(or, rr)
+         Ex();
+         const Hx = setInterval(Ex, 500);
+         return () => {
+           clearInterval(Hx)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/162.js` (Changed code · before: `L32-L43` → after: `L479-L676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567R479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7938cc1232aa4179c95352e6a0b3feea885f190681e3ccc78360404ecd30d567) · [After (L479-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/162.js#L479-L676) · [Before (L32-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/162.js#L32-L43)

```diff
-         setTimeout((() => {
-           window.close()
-         }), 1e3)
-       })), (0, nr.jsx)("div", {
-         className: "AuthCallback",
-         children: (0, nr.jsx)(mr.d, {
-           showFace: !0,
-           loading: !0
-         })
-       })
-     }
-   }
+         return null !== (Hx = Bx(xx.root, Ex.root)) && void 0 !== Hx ? Hx : xx.order > Ex.order
+       },
+       fx = (xx, Ex) => Ex.some((Ex => !Ex.contains(xx) && !xx.contains(Ex) && !0 === Bx(Ex, xx)));
+     let cx = null,
+       Tx = null,
+       px = -1;
+     const hx = () => {
+         var xx;
+         const Ex = null === (xx = document.timeline) || void 0 === xx ? void 0 : xx.currentTime,
+           Hx = "number" === typeof Ex ? Ex : null;
+         if (null !== Hx && Hx === Tx && px === (0, rx.e)()) return cx;
+         let vx = null;
+         const Bx = [],
+           hx = [...document.querySelectorAll("[data-pad-covers]")].filter(Kx.r);
+         for (const cx of (0, rx.g)()) {
+           const xx = cx.getRoot(),
+ ... (182 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/163.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/163.js` (27 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/163.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/163.js#L2)

```diff
- export const ids = [163];
+ export const ids = [163, 164];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/163.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/163.js#L4-L6)

```diff
-   8775: (rr, Wr, or) => {
-     or.r(Wr), or.d(Wr, {
-       default: () => Gr
+   8950: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => rx
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L8-L32` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/163.js#L8) · [Before (L8-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/163.js#L8-L32)

```diff
-     var mr = or(68),
-       xr = or(1820),
-       Vr = or(1247),
-       Zr = or.n(Vr),
-       dr = or(412),
-       Rr = or(8783),
-       gr = or(1644),
-       Xr = or(1806),
-       nr = or(6303),
-       Sr = or(1733),
-       Er = or(5452),
-       Br = or(6309),
-       Nr = or(2016),
-       Ur = or(6299),
-       zr = or(1267),
-       Dr = or(20),
- ... (9 more removed lines; see GitHub link above)
+     var Kx = Hx(1482);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L36-L39` → after: `L12-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/163.js#L12-L13) · [Before (L36-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/163.js#L36-L39)

```diff
-         pack: Wr,
-         view: or,
-         favourite: mr,
-         notice: xr
+         href: Ex,
+         children: Hx
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L42-L45` → after: `L76-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L76-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/163.js#L76-L109) · [Before (L42-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/163.js#L42-L45)

```diff
-         width: Vr,
-         height: dr
-       } = Rr.v.thumb, {
-         live: nr
+         t: xx
+       } = (0, Kx.J)();
+       return (0, vx.jsxs)(vx.Fragment, {
+         children: [xx("aiHelperChatGpt:notice"), " ", (0, vx.jsx)(rx.d, {
+           href: ox,
+           children: xx("aiHelperChatGpt:terms")
+         }), " ", (0, vx.jsx)(rx.d, {
+           href: fx,
+           children: xx("aiHelperChatGpt:privacyPolicy")
+         })]
+       })
+     }
+   },
+   8941: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       default: () => qx
+ ... (18 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L47-L79` → after: `L111-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L111-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/163.js#L111-L177) · [Before (L47-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/163.js#L47-L79)

```diff
-       return (0, Ar.jsx)("div", {
-         className: "ShaderPackCard",
-         children: (0, Ar.jsxs)("div", {
-           className: "ShaderPackCardTile",
-           children: [(0, Ar.jsxs)(Xr.LinkPreserveSearch, {
-             to: (0, ar.S)(Wr.packId),
-             className: "ShaderPackCardLink",
-             children: [nr && (0, Ar.jsx)("img", {
-               className: "ShaderPackCardImage",
-               src: (0, Rr.z)(Kr.clientSideServerUrls.s3Url, nr, or, "thumb"),
-               width: Vr,
-               height: dr,
-               loading: "lazy",
-               alt: "",
-               draggable: !1
-             }), nr && (0, Ar.jsx)(Cr.e, {
- ... (17 more removed lines; see GitHub link above)
+       return (0, jx.jsxs)(jx.Fragment, {
+         children: [(0, jx.jsx)("h2", {
+           children: "4. Cookies and Tracking Technologies"
+         }), (0, jx.jsx)("h3", {
+           children: "4.1 What Are Cookies?"
+         }), (0, jx.jsx)("p", {
+           children: "Cookies are small data files stored on your device that help identify you when you visit a website. They allow the site to remember your preferences and provide a smoother experience."
+         }), (0, jx.jsx)("h3", {
+           children: "4.2 Types of Cookies We Use"
+         }), (0, jx.jsx)("p", {
+           children: "We use different types of cookies to enhance your experience and ensure that Bloxd.io\xa0functions properly. Here\u2019s what each type of cookie does:"
+         }), (0, jx.jsxs)("table", {
+           children: [(0, jx.jsxs)("tr", {
+             children: [(0, jx.jsx)("td", {
+               children: (0, jx.jsx)("p", {
+                 children: "Type of Cookie"
+ ... (51 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L81-L91` → after: `L179-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L179-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/163.js#L179-L205) · [Before (L81-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/163.js#L81-L91)

```diff
-           }), nr && (0, Ar.jsxs)("div", {
-             className: "ShaderPackCardStats",
-             children: [(0, Ar.jsxs)("div", {
-               className: "ShaderPackCardUses SmallTextBold",
-               children: [(0, Ar.jsx)(gr.e, {
-                 name: "download"
-               }), (0, Fr.D)(nr.downloads)]
-             }), mr && (0, Ar.jsx)(Sr.D, {
-               onClick: mr.onToggle,
-               isLiked: !0 === mr.isFavourite,
-               isLoading: null === mr.isFavourite
+           }), (0, jx.jsxs)("tr", {
+             children: [(0, jx.jsx)("td", {
+               children: (0, jx.jsx)("p", {
+                 children: "Notice Acceptance Cookies"
+               })
+             }), (0, jx.jsx)("td", {
+               children: (0, jx.jsx)("p", {
+                 children: "Record whether you have acknowledged or accepted notices, such as our cookie policy."
+               })
+             }), (0, jx.jsx)("td", {
+               children: (0, jx.jsx)("p", {
+                 children: "Storing your acceptance of our cookie banner or other notifications."
+               })
+             })]
+           }), Px.b && (0, jx.jsxs)("tr", {
+             children: [(0, jx.jsx)("td", {
+ ... (11 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L94` → after: `L208-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L208-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/163.js#L208-L222) · [Before (L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/163.js#L94)

```diff
-         })
+         }), (0, jx.jsx)("h3", {
+           children: "4.3 Managing Cookies"
+         }), (0, jx.jsx)("p", {
+           children: "You can control cookie settings through your browser. Below are links to guides on how to manage cookies for common browsers:"
+         }), (0, jx.jsxs)("ul", {
+           children: [(0, jx.jsx)("li", {
+             children: "Google Chrome: Go to Settings > Privacy and Security > Clear browsing data > Cookies and other site data."
+           }), (0, jx.jsx)("li", {
+             children: "Mozilla Firefox: Go to Options > Privacy & Security > Cookies and Site Data > Clear Data."
+           }), (0, jx.jsx)("li", {
+             children: "Safari: Go to Preferences > Privacy > Manage Website Data > Remove All."
+           }), (0, jx.jsx)("li", {
+             children: "Microsoft Edge: Go to Settings > Cookies and site permissions > Manage and delete cookies and site data."
+           })]
+         })]
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L101-L106` → after: `L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/163.js#L228) · [Before (L101-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/163.js#L101-L106)

```diff
-         results: Wr,
-         loading: or,
-         failed: mr,
-         onRetry: xr,
-         view: Vr,
-         previewView: dr
+         allowsPersonalizedAds: Ex
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L108-L122` → after: `L230-L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L230-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/163.js#L230-L309) · [Before (L108-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/163.js#L108-L122)

```diff
-       const {
-         t: Rr
-       } = (0, lr.v)(), gr = (0, wr.j)(), Xr = Date.now(), nr = null === Wr ? 0 : "owned" === Wr.kind ? Wr.packs.length : Wr.page.results.length;
-       return (0, Ar.jsxs)("div", {
-         className: Zr()("ShaderPackBrowseResults", {
-           Loading: or && null !== Wr
-         }),
-         children: [or && null === Wr && (0, Ar.jsx)("div", {
-           className: "ShaderPackBrowseMessage",
-           children: (0, Ar.jsx)(Qr.d, {})
-         }), mr && (0, Ar.jsxs)("div", {
-           className: "ShaderPackBrowseMessage",
-           children: [Rr("shaderPackListing:loadFailed"), (0, Ar.jsx)(Sr.e, {
-             onClick: xr,
-             children: Rr("general:tryAgain")
+       return (0, jx.jsxs)(jx.Fragment, {
+         children: [(0, jx.jsx)("h2", {
+           children: "2. Information We Collect, Why We Collect It, and How It Is Used"
+         }), (0, jx.jsx)("h3", {
+           children: "2.1 Visitors"
+         }), (0, jx.jsx)("h4", {
+           children: "2.1.1 Data Collection and Usage"
+         }), (0, jx.jsxs)("p", {
+           children: ["When you interact with Bloxd.io, certain data is collected to ensure the website operates correctly and securely. By default, we apply the highest level of privacy protection for all visitors. This means that we collect only the minimal amount of information … [truncated]
+         }), (0, jx.jsxs)("table", {
+           children: [(0, jx.jsxs)("tr", {
+             children: [(0, jx.jsx)("td", {
+               children: (0, jx.jsx)("p", {
+                 children: "Type of Information"
+               })
+             }), (0, jx.jsx)("td", {
+ ... (64 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L124-L152` → after: `L311-L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L311-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/163.js#L311-L583) · [Before (L124-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/163.js#L124-L152)

```diff
-         }), "listing" === (null === Wr || void 0 === Wr ? void 0 : Wr.kind) && nr > 0 && (0, Ar.jsx)("div", {
-           className: "ShaderPackBrowseGrid",
-           children: Wr.page.results.map((rr => (0, Ar.jsx)(fr, {
-             pack: {
-               packId: rr.packId,
-               name: rr.name,
-               live: rr
-             },
-             view: dr,
-             favourite: {
-               isFavourite: gr.isFavourite(rr.packId),
-               onToggle: () => {
-                 gr.toggle(rr.packId)
-               }
-             }
-           }, rr.packId)))
- ... (13 more removed lines; see GitHub link above)
+         }), (0, jx.jsx)("p", {
+           children: "Visitors can also buy from the store without logging in; section 2.3.3 describes what is collected when they do."
+         }), (0, jx.jsx)("p", {
+           children: "On our mobile apps, your phone keeps your guest login in its own backup (the iPhone Keychain, or Google's Block Store on Android, end-to-end encrypted where your phone supports it), so reinstalling or moving to a new phone usually keeps your account. Deleting … [truncated]
+         }), (0, jx.jsxs)("p", {
+           children: ["Data Retention:\xa0Data related to visitors is retained as long as the account is active, or ", Kx, " months after your last play session. If a user requests account deletion, the associated data will be deleted promptly, typically within 30 days after the r … [truncated]
+         }), (0, jx.jsx)("h3", {
+           children: "2.2 Chat Rooms"
+         }), (0, jx.jsx)("p", {
+           children: "Bloxd.io includes online social features, such as chat rooms, where players can interact. We implement several measures to ensure chat safety:"
+         }), (0, jx.jsxs)("ul", {
+           children: [(0, jx.jsx)("li", {
+             children: "Automated Moderation: Tools are used to automatically detect and filter inappropriate content."
+           }), (0, jx.jsx)("li", {
+             children: "Manual Moderation: Human moderators review flagged content to ensure compliance with our chat safety rules."
+           }), (0, jx.jsx)("li", {
+ ... (257 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L158-L175` → after: `L590-L591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L590-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/163.js#L590-L591) · [Before (L158-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/163.js#L158-L175)

```diff
-       return "mine" === rr.section ? "shaderPackListing:noOwnPacks" : (0, ar.p)(rr) ? "general:noResults" : "favourites" === rr.section ? "shaderPackListing:noFavourites" : "general:noResults"
-     }
-     var hr = or(8797);
-     const cr = 24,
-       br = {
-         favourites: "general:favourites",
-         mine: "shaderPackListing:mine"
-       };
- 
-     function Gr() {
-       var rr, Wr, or, Vr;
-       const {
-         t: Qr
-       } = (0, lr.v)(), Fr = (0, Xr.useNavigatePreserveSearch)(), Cr = (0, xr.n)(), {
-         userContext: fr,
-         isUserContextUpdating: kr
- ... (2 more removed lines; see GitHub link above)
+       let {
+         allowsPersonalizedAds: Ex
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L177-L283` → after: `L593-L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L593-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/163.js#L593-L683) · [Before (L177-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/163.js#L177-L283)

```diff
-       (0, mr.useEffect)((() => {
-         ur(null !== Yr && void 0 !== Yr ? Yr : ""), Tr.current && (Tr.current.value = null !== Yr && void 0 !== Yr ? Yr : "")
-       }), [Yr]);
-       const [sr, yr] = (0, mr.useState)(null), [ir, Pr] = (0, mr.useState)(!1), [jr, rW] = (0, mr.useState)(!1), [WW, oW] = (0, mr.useState)(0), mW = (0, mr.useRef)(0), xW = JSON.stringify(qr), VW = (0, ar.j)();
- 
-       function ZW() {
-         null !== VW ? (Fr(VW), Dr.d.set({
-           openEverythingMenuName: dr.o.SETTINGS,
-           openSettingsCategory: "vS"
-         })) : Fr("/")
-       }
- 
-       function dW(rr) {
-         Jr((Wr => {
-           (0, ar.fb)(Wr, {
-             ...qr,
- ... (91 more removed lines; see GitHub link above)
+       return (0, jx.jsxs)(jx.Fragment, {
+         children: [(0, jx.jsx)("h3", {
+           children: "3.3 Service Providers"
+         }), (0, jx.jsx)("p", {
+           children: "We work with trusted third-party service providers to help operate the website and apps and deliver services effectively. These providers only receive the data necessary to perform their functions and are required to maintain the confidentiality and security  … [truncated]
+         }), (0, jx.jsx)("h4", {
+           children: "Hosting and Data Storage"
+         }), (0, jx.jsxs)("table", {
+           children: [(0, jx.jsxs)("tr", {
+             children: [(0, jx.jsx)("td", {
+               children: (0, jx.jsx)("p", {
+                 children: "Service Provider"
+               })
+             }), (0, jx.jsx)("td", {
+               children: (0, jx.jsx)("p", {
+                 children: "What They Collect"
+ ... (75 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L285-L289` → after: `L685-L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L685-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/163.js#L685-L695) · [Before (L285-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/163.js#L285-L289)

```diff
-               }), Object.keys(br).map((rr => (0, Ar.jsx)(Sr.cb, {
-                 active: qr.section === rr,
-                 onClick: () => {
-                   dW({
-                     section: rr
+               }), (0, jx.jsx)("td", {
+                 children: (0, jx.jsx)("p", {
+                   children: "What They Do"
+                 })
+               })]
+             }), (0, jx.jsxs)("tr", {
+               children: [(0, jx.jsx)("td", {
+                 children: (0, jx.jsx)("p", {
+                   children: (0, jx.jsx)("a", {
+                     href: "https://www.anthropic.com/legal/commercial-terms",
+                     children: "Anthropic"
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L303-L313` → after: `L698-L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L698-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/163.js#L698-L705) · [Before (L303-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/163.js#L303-L313)

```diff
-               }), (0, Ar.jsx)(Nr.e, {
-                 className: "ShaderPackBrowseSearchInput",
-                 placeholderText: Qr("shaderPackListing:searchPlaceholder"),
-                 maxLength: Rr.M,
-                 defaultValue: Hr,
-                 domRef: Tr,
-                 onValueChange: ur,
-                 onEnter: RW
-               }), (0, Ar.jsx)(Sr.e, {
-                 onClick: RW,
-                 children: Qr("general:search")
+               }), (0, jx.jsx)("td", {
+                 children: (0, jx.jsx)("p", {
+                   children: "What our staff\u2019s AI tools read from session recordings (section 2.5) and shared AI Helper chats (section 2.7)"
+                 })
+               }), (0, jx.jsx)("td", {
+                 children: (0, jx.jsx)("p", {
+                   children: "Runs AI models our staff use to find and fix problems in the game and to improve the AI Helper."
+                 })
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L315-L324` → after: `L707-L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L707-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/163.js#L707-L722) · [Before (L315-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/163.js#L315-L324)

```diff
-             }), !SW && (0, Ar.jsxs)(Sr.cb, {
-               className: Zr()("ShaderPackBrowseFilterToggle", {
-                 Open: er
-               }),
-               pressed: er,
-               onClick: () => {
-                 Ir(!er)
-               },
-               children: [Qr("shaderPackListing:filter"), " ", (0, Ar.jsx)(gr.e, {
-                 name: er ? "angle-up" : "angle-down"
+             }), (0, jx.jsxs)("tr", {
+               children: [(0, jx.jsx)("td", {
+                 children: (0, jx.jsx)("p", {
+                   children: (0, jx.jsx)("a", {
+                     href: dx.k,
+                     children: "OpenAI"
+                   })
+                 })
+               }), (0, jx.jsx)("td", {
+                 children: (0, jx.jsx)("p", {
+                   children: "What our staff\u2019s AI tools read from session recordings (section 2.5) and shared AI Helper chats (section 2.7)"
+                 })
+               }), (0, jx.jsx)("td", {
+                 children: (0, jx.jsx)("p", {
+                   children: "Runs AI models our staff use to find and fix problems in the game and to improve the AI Helper."
+                 })
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L326-L361` → after: `L724-L748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L724-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/163.js#L724-L748) · [Before (L326-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/163.js#L326-L361)

```diff
-             }), (0, Ar.jsx)("div", {
-               className: "ShaderPackBrowseSpace"
-             }), Lr.featureFlags.settings.canUseShaderPacks && (0, Ar.jsxs)(Sr.n, {
-               onClick: () => {
-                 Fr(ar.V)
-               },
-               children: [(0, Ar.jsx)(gr.e, {
-                 name: "upload"
-               }), " ", Qr("shaderPackListing:publish")]
-             })]
-           }), !SW && er && (0, Ar.jsxs)("div", {
-             className: "ShaderPackBrowseFeatures",
-             children: [ar.u.map((rr => {
-               const Wr = (0, ar.f)(qr, rr),
-                 or = Qr(ar.G[rr]);
-               return (0, Ar.jsx)(Sr.cb, {
- ... (20 more removed lines; see GitHub link above)
+             })]
+           })]
+         }), (0, jx.jsx)("h4", {
+           children: "Website Security and Performance"
+         }), (0, jx.jsxs)("table", {
+           children: [(0, jx.jsxs)("tr", {
+             children: [(0, jx.jsx)("td", {
+               children: (0, jx.jsx)("p", {
+                 children: "Service Provider"
+               })
+             }), (0, jx.jsx)("td", {
+               children: (0, jx.jsx)("p", {
+                 children: "What They Collect"
+               })
+             }), (0, jx.jsx)("td", {
+               children: (0, jx.jsx)("p", {
+ ... (9 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L363-L377` → after: `L750-L765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L750-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/163.js#L750-L765) · [Before (L363-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/163.js#L363-L377)

```diff
-               }, rr)
-             })), EW && (0, Ar.jsx)(Sr.cb, {
-               className: Zr()("ShaderPackBrowseFeature", {
-                 Without: "without" === qr.banned
-               }),
-               active: "with" === qr.banned,
-               pressed: null !== qr.banned,
-               onClick: () => {
-                 const rr = "without" === qr.banned && !vr.current && (0, ar.m)(qr);
-                 dW({
-                   banned: (0, ar.v)(qr.banned),
-                   ...rr && {
-                     withFeatures: [],
-                     withoutFeatures: []
-                   }
+               })
+             }), (0, jx.jsx)("td", {
+               children: (0, jx.jsx)("p", {
+                 children: "IP addresses, browser types, device information"
+               })
+             }), (0, jx.jsx)("td", {
+               children: (0, jx.jsx)("p", {
+                 children: "Provides\xa0website security, performance optimization, and protection against malicious attacks."
+               })
+             })]
+           }), (0, jx.jsxs)("tr", {
+             children: [(0, jx.jsx)("td", {
+               children: (0, jx.jsx)("p", {
+                 children: (0, jx.jsx)("a", {
+                   href: "https://policies.google.com/privacy",
+                   children: "Google reCAPTCHA"
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L379-L391` → after: `L767-L1068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L767-L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/163.js#L767-L1068) · [Before (L379-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/163.js#L379-L391)

```diff
-               },
-               children: (0, Ar.jsxs)("span", {
-                 className: "ShaderPackBrowseFeatureLabel",
-                 children: [(0, Ar.jsxs)("span", {
-                   className: "ShaderPackBrowseFeatureReserve",
-                   children: [(0, Ar.jsx)(gr.e, {
-                     name: "check"
-                   }), " BANNED"]
-                 }), (0, Ar.jsxs)("span", {
-                   children: [null !== qr.banned && (0, Ar.jsx)(gr.e, {
-                     name: "with" === qr.banned ? "check" : "xmark"
-                   }), " BANNED"]
-                 })]
+               })
+             }), (0, jx.jsx)("td", {
+               children: (0, jx.jsx)("p", {
+                 children: "IP addresses, browser types, device information"
+               })
+             }), (0, jx.jsx)("td", {
+               children: (0, jx.jsx)("p", {
+                 children: "Protection against malicious attacks."
+               })
+             })]
+           })]
+         }), (0, jx.jsx)("h4", {
+           children: "Advertising Management"
+         }), (0, jx.jsxs)("table", {
+           children: [(0, jx.jsxs)("tr", {
+             children: [(0, jx.jsx)("td", {
+ ... (286 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L429-L432` → after: `L1075-L1517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R1075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L1075-L1517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/163.js#L1075-L1517) · [Before (L429-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/163.js#L429-L432)

```diff
-   },
-   8785: (rr, Wr, or) => {
-     or.d(Wr, {
-       e: () => dr
+     const ux = {
+         CA: {
+           name: "Canada",
+           status: "bySubdivision"
+         },
+         US: {
+           name: "the United States",
+           status: "bySubdivision"
+         },
+         AT: {
+           name: "Austria",
+           status: "off"
+         },
+         AX: {
+           name: "\xc5land",
+           status: "off"
+ ... (427 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L434-L437` → after: `L1519-L1699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R1519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L1519-L1699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/163.js#L1519-L1699) · [Before (L434-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/163.js#L434-L437)

```diff
-     var mr = or(1247),
-       xr = or.n(mr),
-       Vr = or(1329),
-       Zr = or(1425);
+ 
+     function Ax() {
+       const {
+         countries: xx,
+         subdivisions: Ex
+       } = function(xx) {
+         const Ex = [],
+           Hx = [];
+         for (const [Kx, rx] of Object.entries(ux))
+           if ("bySubdivision" === rx.status) {
+             const Ex = Object.entries(ax).filter((Ex => {
+               let [Hx, rx] = Ex;
+               return Hx.startsWith(`${Kx}-`) && xx(rx)
+             })).map((xx => {
+               let [, Ex] = xx;
+               return Ex.name
+ ... (165 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L441-L442` → after: `L1703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R1703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L1703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/163.js#L1703) · [Before (L441-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/163.js#L441-L442)

```diff
-         item: Wr,
-         className: or
+         section: Ex
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L444-L452` → after: `L1705-L1741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R1705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L1705-L1741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/163.js#L1705-L1741) · [Before (L444-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/163.js#L444-L452)

```diff
-       const {
-         t: mr
-       } = (0, Vr.v)();
-       return null === Wr.renderId || Wr.previewsOutdated ? (0, Zr.jsx)("div", {
-         className: xr()("ShaderPackPreviewsNotice", or),
-         children: (0, Zr.jsx)("span", {
-           children: mr(null === Wr.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
-         })
-       }) : null
+       return (0, jx.jsxs)(jx.Fragment, {
+         children: [(0, jx.jsxs)("h3", {
+           children: [Ex, " The AI Helper in the Code Editor"]
+         }), (0, jx.jsx)("p", {
+           children: "The Code Editor\u2019s AI Helper answers questions about the code of games made in Bloxd.io. To answer, the AI is sent your question, your game\u2019s code, the recent messages in that chat, errors your game showed and the AI notes you kept. When the AI looks … [truncated]
+         }), (0, jx.jsxs)("ul", {
+           children: [(0, jx.jsxs)("li", {
+             children: ["Bot.xd: our game servers send them to OpenAI, a company in the United States, whose AI model answers, with a code made from your account ID that doesn\u2019t say who you are, so OpenAI can spot misuse. OpenAI doesn\u2019t train its AI on them and keeps the … [truncated]
+               href: dx.k,
+               children: "business privacy terms"
+             }), " say."]
+           }), (0, jx.jsx)("li", {
+             children: "Super Bot.xd: our game servers send them to DeepSeek, a company in China, or to OVHcloud when Super Bot.xd runs on its models. We ask for your consent before you first use DeepSeek."
+           }), (0, jx.jsxs)("li", {
+             children: ["ChatGPT: on our website, when Bot.xd or Super Bot.xd can\u2019t answer you (it is busy or isn\u2019t working, you have no usage left or you can\u2019t use it yet), or you turned the safety check off, you can ask ChatGPT instead. We open it in a new tab tha … [truncated]
+               href: dx.o,
+ ... (21 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L468-L470` → after: `L1746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R1746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L1746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/163.js#L1746) · [Before (L468-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/163.js#L468-L470)

```diff
-         selected: Wr,
-         onSelect: or,
-         imageUrl: mr
+         section: Ex
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L474-L484` → after: `L1839-L2026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R1839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L1839-L2026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/163.js#L1839-L2026) · [Before (L474-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/163.js#L474-L484)

```diff
-       } = (0, Zr.v)();
-       return (0, Rr.jsx)("div", {
-         className: "ShaderPackViewPicker",
-         children: Vr.H.map((rr => {
-           const Vr = mr(rr);
-           return (0, Rr.jsxs)("button", {
-             type: "button",
-             "aria-pressed": rr === Wr,
-             className: xr()("ShaderPackViewOption", {
-               Selected: rr === Wr
-             }),
+       } = (0, vx.J)(), Ex = !(0, ox.shouldUseUkPrivacyPolicy)(), Hx = Px.b ? "2.7" : "2.5";
+       return (0, jx.jsxs)("div", {
+         className: "LegalText",
+         children: [(0, jx.jsx)("div", {
+           className: "BloxdInformationHeader FullyFancyText",
+           children: xx("homePage:privacyPolicy")
+         }), (0, jx.jsx)("p", {
+           children: (0, jx.jsxs)("em", {
+             children: ["Last updated: ", hx.h.toLocaleDateString()]
+           })
+         }), (0, jx.jsx)("p", {
+           children: "This Privacy Policy outlines how Bloxd LTD collects, uses, and protects your information when you visit and interact with Bloxd.io. This document is intended to provide clarity on our practices and your rights concerning your data."
+         }), (0, jx.jsx)("h2", {
+           children: "1. Who We Are"
+         }), (0, jx.jsx)("p", {
+           children: "At Bloxd.io, we take your privacy\u2014and the privacy of your children\u2014very seriously. This Privacy Policy explains how we collect, use, and protect the information of both you and your child when you use our website. Our goal is to make sure you unders … [truncated]
+ ... (172 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L486` → after: `L2028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R2028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L2028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/163.js#L2028) · [Before (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/163.js#L486)

```diff
-               or(rr)
+               (0, cx.s)()
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/163.js` (Changed code · before: `L488-L498` → after: `L2030-L2034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3R2030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dc12f82c0607e663a7837b47dc78348986ace22c10dbc24af56bcc91d4a1aec3) · [After (L2030-L2034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/163.js#L2030-L2034) · [Before (L488-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/163.js#L488-L498)

```diff
-             children: [null !== Vr && (0, Rr.jsx)("img", {
-               src: Vr,
-               alt: "",
-               loading: "lazy",
-               draggable: !1
-             }), (0, Rr.jsx)("span", {
-               className: "SmallTextBold",
-               children: gr(dr._[rr])
-             })]
-           }, rr)
-         }))
+             children: "Adjust Discord Privacy Choices"
+           })
+         }), (0, jx.jsx)(Xx, {}), (0, jx.jsx)(Zx.c, {
+           className: "PrivacyPolicyLinks"
+         }), (0, jx.jsx)(Fx, {})]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/164.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/164.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/164.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/164.js#L4)

```diff
-   8788: (rr, Wr, or) => {
+   8948: (xx, Ex, Hx) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L6-L9` → after: `L6-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L6-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/164.js#L6-L13) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/164.js#L6-L9)

```diff
-       c: () => Sr,
-       e: () => Er,
-       i: () => nr,
-       j: () => Br
+       WorldCodeAiChatGptNotice: () => Px,
+       WorldCodeAiDeepSeekNotice: () => hx,
+       WorldCodeAiMistralNotice: () => px,
+       d: () => Bx,
+       h: () => Tx,
+       k: () => cx,
+       m: () => fx,
+       o: () => ox
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L11-L18` → after: `L15-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L15-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/164.js#L15-L22) · [Before (L11-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/164.js#L11-L18)

```diff
-     var mr = or(68),
-       xr = or(8783),
-       Vr = or(1793),
-       Zr = or(8778),
-       dr = or(8793),
-       Rr = or(1267);
-     const gr = "shaderPackListingView",
-       Xr = "shaderPackListingFilterOpen";
+     var Kx = Hx(1391),
+       rx = Hx(8950),
+       vx = Hx(1482);
+     const Bx = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
+       ox = "https://openai.com/policies/terms-of-use/",
+       fx = "https://openai.com/policies/privacy-policy/",
+       cx = "https://openai.com/enterprise-privacy/",
+       Tx = "https://legal.mistral.ai/terms/privacy-policy";
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L21-L33` → after: `L25-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L25-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/164.js#L25-L36) · [Before (L21-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/164.js#L21-L33)

```diff
-       var rr;
-       const [Wr, or] = (0, dr.d)(gr, xr.H[0]);
-       return [null !== (rr = xr.H.find((rr => rr === Wr))) && void 0 !== rr ? rr : xr.H[0], or]
-     }
- 
-     function Sr() {
-       (0, mr.useEffect)((() => () => {
-         window.location.pathname.startsWith(Zr.M) || (0, Zr.g)()
-       }), [])
-     }
- 
-     function Er() {
-       return (0, dr.d)(Xr, !1)
+       const {
+         t: xx
+       } = (0, Kx.J)();
+       return (0, vx.jsxs)(vx.Fragment, {
+         children: [xx("aiHelperSafetyCheck:notice"), " ", (0, vx.jsx)(rx.d, {
+           href: cx,
+           children: xx("aiHelperSafetyCheck:openAiPrivacy")
+         }), " ", (0, vx.jsx)(rx.d, {
+           href: Tx,
+           children: xx("aiHelperSafetyCheck:privacyPolicy")
+         })]
+       })
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L38-L113` → after: `L41-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L41-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/164.js#L41-L48) · [Before (L38-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/164.js#L38-L113)

```diff
-         userContext: rr,
-         isUserContextUpdating: Wr
-       } = (0, Rr.d)(), [or, xr] = (0, mr.useState)(null), Zr = (0, mr.useRef)(new Set);
- 
-       function dr(rr, Wr) {
-         xr((or => {
-           const mr = new Set(or);
-           return Wr ? mr.add(rr) : mr.delete(rr), mr
-         }))
-       }
-       return (0, mr.useEffect)((() => {
-         if (Wr) return;
-         let or = !1;
-         return Vr.e.getFavouriteShaderPacks(rr).then((rr => {
-           or || xr(new Set(rr))
-         })).catch((rr => {
- ... (60 more removed lines; see GitHub link above)
+         t: xx
+       } = (0, Kx.J)();
+       return (0, vx.jsxs)(vx.Fragment, {
+         children: [xx("superBotXd:deepSeekNotice"), " ", (0, vx.jsx)(rx.d, {
+           href: Bx,
+           children: xx("superBotXd:deepSeekPrivacyPolicy")
+         })]
+       })
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/164.js` (Changed code · before: `L239-L379` → after: `L53-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfdR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f022c5047455f55b9c58ed71ab576e65277d380a906689fbf6fe05e817f53bfd) · [After (L53-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/164.js#L53-L63) · [Before (L239-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/164.js#L239-L379)

```diff
-         pending: Zr
-       } = rr;
-       if (null === rr.brokenError || Zr && !Zr.error || Vr.push({
-           tone: "warning",
-           text: xr("shaderPackListing:ownerBroken"),
-           detail: rr.brokenError
-         }), null !== Zr && void 0 !== Zr && Zr.error) Vr.push({
-         tone: "warning",
-         text: xr(Wr ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
-         detail: (0, mr.l)(Zr.error) ? null : Zr.error
-       });
-       else if (Zr) {
-         const rr = null === Zr.renderNotBefore ? 0 : Zr.renderNotBefore - or,
-           mr = String(Math.ceil(rr / 6e4)),
-           dr = xr(Wr ? rr > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : rr > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
-             minutes: mr
- ... (125 more removed lines; see GitHub link above)
+         t: xx
+       } = (0, Kx.J)();
+       return (0, vx.jsxs)(vx.Fragment, {
+         children: [xx("aiHelperChatGpt:notice"), " ", (0, vx.jsx)(rx.d, {
+           href: ox,
+           children: xx("aiHelperChatGpt:terms")
+         }), " ", (0, vx.jsx)(rx.d, {
+           href: fx,
+           children: xx("aiHelperChatGpt:privacyPolicy")
+         })]
+       })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/165.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/165.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/165.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/165.js#L2)

```diff
- export const ids = [165];
+ export const ids = [164, 165, 686];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/165.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/165.js#L4-L6)

```diff
-   42459: (rr, Wr, or) => {
-     or.r(Wr), or.d(Wr, {
-       ShaderPackCategory: () => oW
+   8950: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => rx
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L8-L61` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/165.js#L8) · [Before (L8-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/165.js#L8-L61)

```diff
-     var mr = or(68),
-       xr = or(1733),
-       Vr = or(1329),
-       Zr = or(103),
-       dr = or(8823),
-       Rr = or(958),
-       gr = or(5199),
-       Xr = or(8866),
-       nr = or(8858),
-       Sr = or(5223),
-       Er = or(8864),
-       Br = or(5227),
-       Nr = or(8778),
-       Ur = or(8896),
-       zr = or(4618),
-       Dr = or(7210),
- ... (38 more removed lines; see GitHub link above)
+     var Kx = Hx(1482);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L65-L71` → after: `L12-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/165.js#L12-L13) · [Before (L65-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/165.js#L65-L71)

```diff
-         value: Wr,
-         onChange: or,
-         busy: mr,
-         presetsDisabled: xr,
-         onlyNone: Vr,
-         ownPackName: Zr,
-         t: dr
+         href: Ex,
+         children: Hx
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L73-L96` → after: `L15-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L15-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/165.js#L15-L23) · [Before (L73-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/165.js#L73-L96)

```diff
-       const Rr = Kr.map((rr => {
-         const Wr = ar[rr];
-         return {
-           value: rr,
-           label: (0, Fr.jsxs)(Fr.Fragment, {
-             children: [(0, Fr.jsx)("span", {
-               className: "ShaderPackChoiceTitle",
-               children: dr(Wr.title)
-             }), (0, Fr.jsx)("span", {
-               className: "ShaderPackChoiceSubtitle",
-               children: "custom" === rr && null !== Zr ? (0, Dr.i)(dr, "shaderPack:customSubtitlePack", {
-                 name: Zr
-               }) : dr(Wr.subtitle)
-             })]
-           }),
-           disabled: mr || Vr && "none" !== rr || (0, Er.isShaderPackPreset)(rr) && xr
- ... (8 more removed lines; see GitHub link above)
+       return (0, Kx.jsxs)("a", {
+         className: "WorldCodeAiExternalLink",
+         href: Ex,
+         target: "_blank",
+         rel: "noreferrer noopener",
+         children: [Hx, " ", (0, Kx.jsx)("span", {
+           "aria-hidden": "true",
+           children: "\u2197"
+         })]
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L99-L106` → after: `L26-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L26-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/165.js#L26-L45) · [Before (L99-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/165.js#L99-L106)

```diff
-     var Ar = or(8817),
-       fr = or(1820),
-       wr = or(1806),
-       Or = or(20),
-       kr = or(2321),
-       hr = or(1920),
-       cr = or(113),
-       br = or(37571);
+   },
+   8948: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       WorldCodeAiChatGptNotice: () => Px,
+       WorldCodeAiDeepSeekNotice: () => hx,
+       WorldCodeAiMistralNotice: () => px,
+       d: () => Bx,
+       h: () => Tx,
+       k: () => cx,
+       m: () => fx,
+       o: () => ox
+     });
+     var Kx = Hx(1391),
+       rx = Hx(8950),
+       vx = Hx(1482);
+     const Bx = "https://cdn.deepseek.com/policies/en-US/deepseek-privacy-policy.html",
+ ... (4 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L110-L112` → after: `L49-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L49-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/165.js#L49-L59) · [Before (L110-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/165.js#L110-L112)

```diff
-         gameState: rr
-       } = (0, Or.s)(["gameState"]);
-       return "landingPage" === rr || "studio" === rr ? "inPlace" : Zr.featureFlags.isOwnTopLevelSite ? "newTab" : "leaveGame"
+         t: xx
+       } = (0, Kx.J)();
+       return (0, vx.jsxs)(vx.Fragment, {
+         children: [xx("aiHelperSafetyCheck:notice"), " ", (0, vx.jsx)(rx.d, {
+           href: cx,
+           children: xx("aiHelperSafetyCheck:openAiPrivacy")
+         }), " ", (0, vx.jsx)(rx.d, {
+           href: Tx,
+           children: xx("aiHelperSafetyCheck:privacyPolicy")
+         })]
+       })
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L212-L222` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/165.js#L65) · [Before (L212-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/165.js#L212-L222)

```diff
-       } = rr;
-       const gr = function(rr, Wr, or, mr, xr) {
-           const Vr = (0, Xr.storedPackOutcome)(rr, xr);
-           return "none" === Vr.kind ? "noCompiler" === Vr.reason ? Wr ? "checking" : "noCompiler" : "presetOff" === Vr.reason ? (0, Xr.shaderPackNeedsCheck)(rr, xr) ? lr(Wr, or) : "failedRecheck" : "otherApiVersion" === Vr.reason ? "wrongApiVersion" : "failed" : (0, pr.f)() ? "ha … [truncated]
-         }(mr, xr, Vr, Zr, dr),
-         Sr = "failed" === gr || "failedRecheck" === gr,
-         Er = Sr || "wrongApiVersion" === gr || "noCompiler" === gr,
-         Br = "ready" === gr || "readyAfterReload" === gr,
-         Nr = Br ? mr.validation.offInStrict : [],
-         Ur = Sr ? (0, nr.d)(mr.validation) : null,
-         zr = null !== (Wr = null === Ur || void 0 === Ur ? void 0 : Ur.warnings) && void 0 !== Wr ? Wr : Br && null !== (or = mr.validation.warnings) && void 0 !== or ? or : [];
+       } = (0, Kx.J)();
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L224-L534` → after: `L67-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L67-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/165.js#L67-L69) · [Before (L224-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/165.js#L224-L534)

```diff
-         children: [(0, Fr.jsxs)("div", {
-           className: Mr()("ShaderPackStatus", {
-             Ready: "ready" === gr,
-             Failed: Er
-           }),
-           children: ["ready" === gr && (0, Fr.jsx)(qr.e, {
-             name: "circle-check"
-           }), Er && (0, Fr.jsx)(qr.e, {
-             name: "triangle-exclamation"
-           }), "harnessBuild" === gr ? (0, pr.d)() : Rr(Yr(gr, mr, !0 === (null === Ur || void 0 === Ur ? void 0 : Ur.forWarnings)), {
-             packVersion: String(mr.manifest.apiVersion),
-             version: String(Jr.c)
-           })]
-         }), Ur && (0, Fr.jsx)(Hr.d, {
-           diagnostics: Ur.errors,
-           more: mr.validation.moreErrors,
- ... (295 more removed lines; see GitHub link above)
+         children: [xx("superBotXd:deepSeekNotice"), " ", (0, vx.jsx)(rx.d, {
+           href: Bx,
+           children: xx("superBotXd:deepSeekPrivacyPolicy")
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L539-L543` → after: `L74-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L74-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/165.js#L74-L75) · [Before (L539-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/165.js#L539-L543)

```diff
-     function Rr(rr) {
-       let {
-         className: Wr,
-         label: or,
-         diagnostics: xr,
+     function Px() {
+       const {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/165.js` (Changed code · before: `L545-L554` → after: `L77-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fdR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-836a0f711f20b171f093e37ba4c9f8c0cd7ebb93591f218b94ee30d1e6b302fd) · [After (L77-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/165.js#L77-L84) · [Before (L545-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/165.js#L545-L554)

```diff
-       } = rr;
-       return 0 === xr.length ? null : (0, Vr.jsxs)(Vr.Fragment, {
-         children: [(0, Vr.jsxs)("div", {
-           className: Wr,
-           children: [(0, Vr.jsx)(mr.e, {
-             name: "triangle-exclamation"
-           }), " ", Zr(or)]
-         }), (0, Vr.jsx)(dr, {
-           diagnostics: xr,
-           t: Zr
+       } = (0, Kx.J)();
+       return (0, vx.jsxs)(vx.Fragment, {
+         children: [xx("aiHelperChatGpt:notice"), " ", (0, vx.jsx)(rx.d, {
+           href: ox,
+           children: xx("aiHelperChatGpt:terms")
+         }), " ", (0, vx.jsx)(rx.d, {
+           href: fx,
+           children: xx("aiHelperChatGpt:privacyPolicy")
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/166.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/166.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172)

#### 1. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/166.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/166.js#L4-L6)

```diff
-   37144: (rr, Wr, or) => {
-     or.d(Wr, {
-       startHarnessShaderPack: () => nr
+   8955: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       default: () => vx
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L8-L16` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/166.js#L8-L11) · [Before (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/166.js#L8-L16)

```diff
-     var mr = or(8783),
-       xr = or(5211),
-       Vr = or(8851),
-       Zr = or(8823),
-       dr = or(5205),
-       Rr = or(5189),
-       gr = or(5236),
-       Xr = or(8858);
-     async function nr(rr, Wr) {
+     var Kx = Hx(1391),
+       rx = Hx(1482);
+ 
+     function vx() {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/166.js` (Changed code · before: `L18-L177` → after: `L13-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dc730a876dc5ee200a84327df38d80d76d357c5418098e68894da4485e3c1172) · [After (L13-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/166.js#L13-L240) · [Before (L18-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/166.js#L18-L177)

```diff
-         stored: or,
-         info: nr
-       } = await async function(rr, Wr) {
-         const or = await async function(rr) {
-           const Wr = await fetch(rr);
-           if (!Wr.ok) throw new Error(`Couldn't fetch the shader pack at ${rr}: HTTP ${Wr.status}`);
-           const or = await Wr.json();
-           if (!(0, mr.j)(or)) throw new Error(`The shader pack at ${rr} isn't a shader pack listing source`);
-           return or
-         }(rr);
-         if (!(0, dr.j)(or.apiVersion)) throw new Error(`The pack is for shader pack API version ${or.apiVersion}; this build runs version ${dr.c}`);
-         const Rr = {
-             manifest: {
-               apiVersion: or.apiVersion,
-               name: or.name,
-               author: or.author,
- ... (144 more removed lines; see GitHub link above)
+         t: xx
+       } = (0, Kx.J)();
+       return (0, rx.jsxs)("div", {
+         className: "LegalText",
+         children: [(0, rx.jsx)("div", {
+           className: "BloxdInformationHeader FullyFancyText",
+           children: xx("homePage:termsOfService")
+         }), (0, rx.jsx)("p", {
+           children: (0, rx.jsx)("em", {
+             children: "Last updated: December 1, 2026"
+           })
+         }), (0, rx.jsx)("p", {
+           children: 'These Terms of Service ("Terms") govern your access to and use of the Bloxd.io website, apps and services (the "Services"). These Terms form a legally binding agreement between you and Bloxd LTD ("we," "us" or "our"). By using our Services, you agree to these … [truncated]
+         }), (0, rx.jsx)("h3", {
+           children: "1. General Information"
+         }), (0, rx.jsx)("p", {
+ ... (212 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/167.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/167.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73)

#### 1. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/167.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/167.js#L2)

```diff
- export const ids = [167, 303];
+ export const ids = [167];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/167.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/167.js#L4-L7)

```diff
-   41864: (rr, Wr, or) => {
-     or.d(Wr, {
-       e: () => Sr,
-       installListedShaderPack: () => nr
+   8960: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       default: () => hx
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L9-L45` → after: `L8-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L8-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/167.js#L8-L29) · [Before (L9-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/167.js#L9-L45)

```diff
-     var mr = or(8783),
-       xr = or(5211),
-       Vr = or(1343),
-       Zr = or(8823),
-       dr = or(5205),
-       Rr = or(5199),
-       gr = or(8866),
-       Xr = or(8858);
-     async function nr(rr) {
-       const Wr = await (0, Zr.loadPageShaderPackCompiler)();
-       if (null === Wr) return {
-         kind: "failed",
-         reason: "compiler"
-       };
-       const or = await Sr(rr, Wr);
-       return "failed" === or.kind ? or : await (0, gr.saveShaderPack)(or.stored, Wr) ? ((0, Rr.e)(), or) : {
- ... (21 more removed lines; see GitHub link above)
+     var Kx = Hx(1781),
+       rx = Hx(76),
+       vx = Hx(127),
+       Bx = Hx(1857),
+       ox = Hx(450),
+       fx = Hx(452),
+       cx = Hx(2275);
+     const Tx = new URL(ox.q[fx.c.PRODUCTION]).origin;
+     var px = Hx(1482);
+ 
+     function hx() {
+       const xx = (0, Bx.w)();
+       return (0, rx.useEffect)((() => {
+         const Ex = vx.currentUrl.getSearchParam("code");
+         vx.currentUrl.removeSearchParam("code"), null === Ex && (console.error("No authorization code found in the URL"), window.close());
+         const Hx = {
+ ... (6 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L47-L81` → after: `L31-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L31-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/167.js#L31-L39) · [Before (L47-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/167.js#L47-L81)

```diff
-       }(rr);
-       if (null === or) return {
-         kind: "failed",
-         reason: "download"
-       };
-       const {
-         apiVersion: Zr,
-         keepCircleShadows: Rr
-       } = or;
-       if (!(0, dr.j)(Zr)) return {
-         kind: "failed",
-         reason: "apiVersion"
-       };
-       const nr = (0, xr.p)(or.files);
-       if ("string" === typeof nr) return console.error(`A listed shader pack breaks the pack rules: ${nr}`), {
-         kind: "failed",
- ... (19 more removed lines; see GitHub link above)
+         var rx;
+         setTimeout((() => {
+           window.close()
+         }), 1e3)
+       })), (0, px.jsx)("div", {
+         className: "AuthCallback",
+         children: (0, px.jsx)(Kx.d, {
+           showFace: !0,
+           loading: !0
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/167.js` (Changed code · before: `L83-L271` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1073b11dec7bedbb9dea86e6c35023a0c4fbb5ccf3b8c5a817d90ab127f5cf73) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/167.js#L41) · [Before (L83-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/167.js#L83-L271)

```diff
-       }
-     }
-   },
-   53197: (rr, Wr, or) => {
-     or.d(Wr, {
-       followListingUpdates: () => Br
-     });
-     var mr = or(128),
-       xr = or(20),
-       Vr = or(1793),
-       Zr = or(1270),
-       dr = or(8823),
-       Rr = or(5205),
-       gr = or(5199),
-       Xr = or(41864),
-       nr = or(8866),
- ... (173 more removed lines; see GitHub link above)
+       })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/168.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/168.js` (33 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8)

#### 1. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L4-L309` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/168.js#L4) · [Before (L4-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/168.js#L4-L309)

```diff
-   8896: (rr, Wr, or) => {
-     or.d(Wr, {
-       b: () => Br,
-       f: () => Kr,
-       i: () => Nr,
-       l: () => pr
-     });
-     var mr = or(68),
-       xr = or(8902),
-       Vr = or(6137),
-       Zr = or(1618),
-       dr = or(4618),
-       Rr = or(1247),
-       gr = or.n(Rr),
-       Xr = or(1604),
-       nr = or(2083),
- ... (290 more removed lines; see GitHub link above)
+   8963: (xx, Ex, Hx) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L313-L332` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/168.js#L8-L10) · [Before (L313-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/168.js#L313-L332)

```diff
-     var mr = or(68),
-       xr = or(1820),
-       Vr = or(8783),
-       Zr = or(400),
-       dr = or(423),
-       Rr = or(1842),
-       gr = or(1743),
-       Xr = or(1806),
-       nr = or(1733),
-       Sr = or(1618),
-       Er = or(1904),
-       Br = or(4494),
-       Nr = or(5048),
-       Ur = or(6299),
-       zr = or(1267),
-       Dr = or(1793),
- ... (4 more removed lines; see GitHub link above)
+     var Kx = Hx(76),
+       rx = Hx(1857),
+       vx = Hx(1311),
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L334-L340` → after: `L12-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L12-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/168.js#L12-L33) · [Before (L334-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/168.js#L334-L340)

```diff
-       Fr = or(1644),
-       ar = or(1604),
-       Cr = or(8778),
-       Ar = or(1425);
-     const fr = (0, mr.lazy)((() => Promise.all([or.e(141), or.e(104), or.e(171), or.e(169), or.e(150)]).then((() => or(8807))).then((rr => ({
-       default: rr.ShaderPackPublishForm
-     })))));
+       ox = Hx(452),
+       fx = Hx(8978),
+       cx = Hx(1700),
+       Tx = Hx(1845),
+       px = Hx(6455),
+       hx = Hx(1772),
+       Px = Hx(5038),
+       Zx = Hx(6458),
+       jx = Hx(2105),
+       Yx = Hx(6449),
+       Sx = Hx(1326),
+       dx = Hx(25),
+       Gx = Hx(1834),
+       ux = Hx(1404),
+       ax = Hx(113),
+       Rx = Hx(1391),
+ ... (6 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L344-L346` → after: `L37-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L37-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/168.js#L37-L40) · [Before (L344-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/168.js#L344-L346)

```diff
-         details: Wr,
-         owner: or,
-         onChanged: xr
+         pack: Ex,
+         view: Hx,
+         favourite: Kx,
+         notice: rx
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L525-L526` → after: `L45-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/168.js#L45-L46) · [Before (L525-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/168.js#L525-L526)

```diff
-       } = Vr.v.large, Nr = (0, Vr.z)(Sr, Wr, Zr, "large"), {
-         renderVersion: Ur
+       } = fx.w.thumb, {
+         live: px
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L528-L547` → after: `L48-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L48-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/168.js#L48-L61) · [Before (L528-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/168.js#L528-L547)

```diff
-       return (0, Ar.jsxs)("div", {
-         className: "ShaderPackPreviews",
-         children: [(0, Ar.jsx)(er.e, {
-           selected: Zr,
-           onSelect: rr => {
-             dr(rr), gr(!1)
-           },
-           imageUrl: rr => (0, Vr.z)(Sr, Wr, rr, "thumb")
-         }), (0, Ar.jsxs)("div", {
-           className: "ShaderPackPreviewStage",
-           children: [!Rr && (0, Ar.jsxs)("button", {
-             type: "button",
-             className: "ShaderPackPreviewMain",
-             title: null === Ur ? void 0 : or("shaderPackListing:fullSize"),
-             disabled: null === Ur,
-             onClick: () => {
- ... (4 more removed lines; see GitHub link above)
+       return (0, wx.jsx)("div", {
+         className: "ShaderPackCard",
+         children: (0, wx.jsxs)(nx.b, {
+           level: 3,
+           size: "medium",
+           interactive: !0,
+           surface: "raised",
+           className: "ShaderPackCardTile",
+           children: [(0, wx.jsxs)(Tx.LinkPreserveSearch, {
+             to: (0, bx.ib)(Ex.packId),
+             className: "ShaderPackCardLink",
+             children: [px && (0, wx.jsx)("img", {
+               className: "ShaderPackCardImage",
+               src: (0, fx.z)(ux.clientSideServerUrls.s3Url, px, Hx, "thumb"),
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L550` → after: `L64-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/168.js#L64-L65) · [Before (L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/168.js#L550)

```diff
-               alt: or(Cr._[Zr]),
+               loading: "lazy",
+               alt: "",
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L552` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/168.js#L67) · [Before (L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/168.js#L552)

```diff
-             }), (0, Ar.jsx)(tr.e, {
+             }), px && (0, wx.jsx)(Qx.e, {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L580-L587` → after: `L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/168.js#L99) · [Before (L580-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/168.js#L580-L587)

```diff
-         }), Xr && (0, Ar.jsx)(vr, {
-           fullUrl: (0, Vr.z)(Sr, Wr, Zr, "full"),
-           largeUrl: Nr,
-           alt: or(Cr._[Zr]),
-           onClose: () => {
-             nr(!1)
-           }
-         })]
+         })
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L593-L630` → after: `L106-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L106-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/168.js#L106-L111) · [Before (L593-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/168.js#L593-L630)

```diff
-         fullUrl: Wr,
-         largeUrl: or,
-         alt: xr,
-         onClose: Vr
-       } = rr;
-       const Zr = (0, mr.useRef)(null);
-       return (0, hr.s)("popup", Zr, Vr), (0, mr.useEffect)((() => {
-         function rr(rr) {
-           "Escape" === rr.key && (rr.stopPropagation(), Vr())
-         }
-         return window.addEventListener("keydown", rr, !0), () => {
-           window.removeEventListener("keydown", rr, !0)
-         }
-       }), [Vr]), (0, Or.createPortal)((0, Ar.jsxs)("div", {
-         ref: Zr,
-         className: "ShaderPackFullSize",
- ... (22 more removed lines; see GitHub link above)
+         results: Ex,
+         loading: Hx,
+         failed: Kx,
+         onRetry: rx,
+         view: vx,
+         previewView: ox
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L634-L706` → after: `L115-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L115-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/168.js#L115-L157) · [Before (L634-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/168.js#L634-L706)

```diff
-       } = (0, Kr.v)(), [dr, Rr] = (0, mr.useState)(50), gr = (0, mr.useRef)(!1), Xr = (0, mr.useRef)(null), {
-         width: nr,
-         height: Sr
-       } = Vr.v.large;
- 
-       function Er(rr) {
-         Rr((Wr => (0, kr.h)(Wr + rr, 0, 100)))
-       }
- 
-       function Br(rr) {
-         const Wr = rr.currentTarget.getBoundingClientRect();
-         Rr((0, kr.h)((rr.clientX - Wr.left) / Wr.width * 100, 0, 100))
-       }
-       return (0, cr.g)(Xr, {
-         adjust: rr => {
-           Er(rr * Mr)
- ... (57 more removed lines; see GitHub link above)
+       } = (0, Rx.J)(), cx = (0, Fx.k)(), Tx = Date.now(), px = null === Ex ? 0 : "owned" === Ex.kind ? Ex.packs.length : Ex.page.results.length;
+       return (0, wx.jsxs)("div", {
+         className: Bx()("ShaderPackBrowseResults", {
+           Loading: Hx && null !== Ex
+         }),
+         children: [Hx && null === Ex && (0, wx.jsx)("div", {
+           className: "ShaderPackBrowseMessage",
+           children: (0, wx.jsx)(tx.d, {})
+         }), Kx && (0, wx.jsxs)("div", {
+           className: "ShaderPackBrowseMessage",
+           children: [fx("shaderPackListing:loadFailed"), (0, wx.jsx)(hx.f, {
+             onClick: rx,
+             children: fx("general:tryAgain")
+           })]
+         }), "listing" === (null === Ex || void 0 === Ex ? void 0 : Ex.kind) && px > 0 && (0, wx.jsx)("div", {
+           className: "ShaderPackBrowseGrid",
+ ... (27 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L712-L820` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/168.js#L163) · [Before (L712-L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/168.js#L712-L820)

```diff
-       let {
-         side: Wr,
-         onClick: or,
-         children: mr
-       } = rr;
-       return (0, Ar.jsx)("button", {
-         type: "button",
-         className: `ShaderPackStageButton ${Wr}`,
-         onClick: or,
-         children: (0, Ar.jsx)("span", {
-           className: "ShaderPackStageButtonFace SmallTextBold",
-           children: mr
-         })
-       })
-     }
-     var Hr = or(8896),
- ... (93 more removed lines; see GitHub link above)
+       return "mine" === xx.section ? "shaderPackListing:noOwnPacks" : (0, bx.z)(xx) ? "general:noResults" : "favourites" === xx.section ? "shaderPackListing:noFavourites" : "general:noResults"
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L824` → after: `L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/168.js#L173) · [Before (L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/168.js#L824)

```diff
-       var rr;
+       var xx, Ex, Hx, vx;
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L827-L829` → after: `L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/168.js#L176) · [Before (L827-L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/168.js#L827-L829)

```diff
-       } = (0, Kr.v)(), or = (0, Xr.useNavigatePreserveSearch)(), {
-         packId: Vr
-       } = (0, xr.q)(), {
+       } = (0, Rx.J)(), Ax = (0, Tx.useNavigatePreserveSearch)(), Qx = (0, rx.r)(), {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L832` → after: `L179-L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L179-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/168.js#L179-L202) · [Before (L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/168.js#L832)

```diff
-       } = (0, zr.d)(), [Sr, Br] = (0, mr.useState)(null), [Nr, pr] = (0, mr.useState)(null), [Lr, lr] = (0, mr.useState)(0), Qr = (0, mr.useRef)(0);
+       } = (0, Sx.c)(), [qx, lx] = (0, Fx.i)(), [yx, Ux] = (0, Fx.h)(), kx = (0, Kx.useRef)(!1), [Mx, Jx] = (0, px.s)(), ex = (0, bx.N)(Mx), [mx, Lx] = (0, Kx.useState)(null !== (xx = ex.searchQuery) && void 0 !== xx ? xx : ""), Ox = (0, Kx.useRef)(null), {
+         searchQuery: Wx
+       } = ex;
+       (0, Kx.useEffect)((() => {
+         Lx(null !== Wx && void 0 !== Wx ? Wx : ""), Ox.current && (Ox.current.value = null !== Wx && void 0 !== Wx ? Wx : "")
+       }), [Wx]);
+       const [ix, zx] = (0, Kx.useState)(null), [Nx, Cx] = (0, Kx.useState)(!1), [sx, xE] = (0, Kx.useState)(!1), [EE, HE] = (0, Kx.useState)(0), KE = (0, Kx.useRef)(0), rE = JSON.stringify(ex), vE = (0, bx.r)();
+ 
+       function BE() {
+         null !== vE ? (Ax(vE), dx.d.set({
+           openEverythingMenuName: ox.l.SETTINGS,
+           openSettingsCategory: "qh"
+         })) : Ax("/")
+       }
+ 
+       function oE(xx) {
+ ... (8 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L835-L840` → after: `L205-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L205-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/168.js#L205-L238) · [Before (L835-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/168.js#L835-L840)

```diff
-         var rr;
-         null !== (rr = (0, Xr.getPreviousLocation)()) && void 0 !== rr && rr.startsWith(Cr.M) ? or(-1) : or(Cr.M)
-       }(0, Ur.c)(Fr), (0, Gr.c)(), (0, mr.useEffect)((() => {
-         if (dr || void 0 === Vr) return;
-         const rr = ++Qr.current;
-         pr(null), Dr.e.getShaderPack(Zr, Vr).then((Wr => {
+         const xx = mx.trim() || null;
+         oE({
+           searchQuery: xx,
+           ...null !== xx && !kx.current && (0, bx.t)(ex) && {
+             withFeatures: [],
+             withoutFeatures: []
+           }
+         })
+       }(0, Yx.e)(BE), (0, Fx.e)(), (0, Kx.useEffect)((() => {
+         if (Dx) return;
+         const xx = ++KE.current,
+           Ex = JSON.parse(rE);
+         Cx(!0), xE(!1), async function(xx) {
+           if ("mine" === xx.section) return {
+             kind: "owned",
+             packs: await Gx.d.getOwnedShaderPacks(nx)
+ ... (18 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L843-L845` → after: `L241-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L241-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/168.js#L241-L243) · [Before (L843-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/168.js#L843-L845)

```diff
-           Qr.current === rr && (console.error("Failed to get the shader pack", Wr), Br(null), pr({
-             error: Wr
-           }))
+           KE.current === xx && (console.error("Failed to get shader packs", Ex), zx(null), xE(!0))
+         })).finally((() => {
+           KE.current === xx && Cx(!1)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L848-L930` → after: `L246-L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L246-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/168.js#L246-L256) · [Before (L848-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/168.js#L848-L930)

```diff
-       const ar = () => {
-           lr((rr => rr + 1))
-         },
-         fr = (null === Sr || void 0 === Sr ? void 0 : Sr.packId) === Vr ? Sr : null,
-         Or = (0, Gr.j)(),
-         kr = yr(null !== (rr = null === fr || void 0 === fr ? void 0 : fr.live) && void 0 !== rr ? rr : null),
-         hr = null !== fr && void 0 !== fr && fr.live ? (0, Ar.jsx)(jr, {
-           item: fr.live,
-           favourites: Or,
-           packUse: kr
-         }) : null;
-       return (0, Ar.jsxs)("article", {
-         className: "ShaderPackInformation AnimFadeIn",
-         children: [null !== fr && (0, Ar.jsx)(Er.d, {
-           meta: (0, Rr.W)(fr.name)
-         }), (0, Ar.jsx)(nr.b, {
- ... (67 more removed lines; see GitHub link above)
+       const [cE, TE] = (0, Kx.useState)(null), pE = null !== (Hx = null === (vx = ("listing" === (null === ix || void 0 === ix ? void 0 : ix.kind) ? ix.page.results : (null !== (Ex = null === ix || void 0 === ix ? void 0 : ix.packs) && void 0 !== Ex ? Ex : []).flatMap((xx => xx.l … [truncated]
+       (0, Kx.useEffect)((() => {
+         null !== pE && TE(pE)
+       }), [pE]);
+       const hE = "mine" === ex.section,
+         PE = (0, bx.x)(nx),
+         ZE = xx => {
+           "explore" !== ex.section && (xx.stopPropagation(), xx.preventDefault(), oE({
+             section: "explore"
+           }))
+         };
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L932-L935` → after: `L258-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L258-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/168.js#L258-L261) · [Before (L932-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/168.js#L932-L935)

```diff
-         className: "ShaderPackFacts",
-         children: [Wr.description && (0, Ar.jsx)("p", {
-           className: "ShaderPackDescription",
-           children: Wr.description
+         className: "ShaderPackBrowse AnimFadeIn",
+         children: [(0, wx.jsx)(hx.c, {
+           onClick: BE,
+           children: tx(null === vE ? "homePage:backToGames" : "shaderPackListing:backToSettings")
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L937-L952` → after: `L263-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L263-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/168.js#L263-L288) · [Before (L937-L952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/168.js#L937-L952)

```diff
-           className: "ShaderPackFeatureList",
-           children: [(null !== or || null !== gr) && (0, Ar.jsx)("div", {
-             className: "ShaderPackAuthor",
-             children: null !== or ? (0, Ar.jsxs)(Ar.Fragment, {
-               children: [(0, Ar.jsx)(Br.e, {
-                 playerSocialPreview: or,
-                 showLocation: !1,
-                 linkToProfile: !0
-               }), null !== gr && (0, Ar.jsx)("a", {
-                 className: "ShaderPackBloxdhubLogo",
-                 href: gr,
-                 target: "_blank",
-                 rel: "noopener noreferrer",
-                 children: (0, Ar.jsx)("img", {
-                   src: Lr,
-                   alt: Vr.c
+           className: "ShaderPackBrowseHeader",
+           children: [(0, wx.jsxs)("div", {
+             className: "ShaderPackBrowseHeaderRow",
+             children: [(0, wx.jsx)("h1", {
+               className: "VisuallyHidden",
+               children: tx("shaderPackListing:title")
+             }), (0, wx.jsxs)("div", {
+               className: "ShaderPackBrowseTabs",
+               children: [(0, wx.jsx)("div", {
+                 className: Bx()("ShaderPackBrowseSort", {
+                   Active: "explore" === ex.section
+                 }),
+                 onMouseDownCapture: ZE,
+                 onTouchEndCapture: ZE,
+                 children: (0, wx.jsx)(Px.d, {
+                   options: fx.A.map((xx => ({
+ ... (10 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L955-L962` → after: `L320-L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L320-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/168.js#L320-L329) · [Before (L955-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/168.js#L955-L962)

```diff
-             }) : (0, Ar.jsxs)("a", {
-               className: "ShaderPackBloxdhubName",
-               href: gr,
-               target: "_blank",
-               rel: "noopener noreferrer",
-               children: [Vr.c, (0, Ar.jsx)("img", {
-                 src: Lr,
-                 alt: ""
+             }), !hE && (0, wx.jsxs)(hx.ab, {
+               className: Bx()("ShaderPackBrowseFilterToggle", {
+                 Open: yx
+               }),
+               pressed: yx,
+               onClick: () => {
+                 Ux(!yx)
+               },
+               children: [tx("shaderPackListing:filter"), " ", (0, wx.jsx)(cx.c, {
+                 name: yx ? "angle-up" : "angle-down"
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L964-L992` → after: `L331-L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L331-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/168.js#L331-L339) · [Before (L964-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/168.js#L964-L992)

```diff
-             })
-           }), Cr.u.filter((rr => Wr.features.includes(rr))).map((rr => (0, Ar.jsx)(Xr.LinkPreserveSearch, {
-             className: "ShaderPackFeature",
-             to: (0, Cr.C)(rr),
-             children: dr(Cr.G[rr])
-           }, rr)))]
-         }), xr, (0, Ar.jsxs)("dl", {
-           className: "ShaderPackFactList",
-           children: [(0, Ar.jsxs)("div", {
-             children: [(0, Ar.jsx)("dt", {
-               children: dr("shaderPackListing:downloads")
-             }), (0, Ar.jsx)("dd", {
-               children: (0, Zr.D)(Wr.downloads)
-             })]
-           }), (0, Ar.jsx)(WW, {
-             label: dr("shaderPackListing:updated"),
- ... (13 more removed lines; see GitHub link above)
+             }), (0, wx.jsx)("div", {
+               className: "ShaderPackBrowseSpace"
+             }), ax.featureFlags.settings.canUseShaderPacks && (0, wx.jsxs)(hx.m, {
+               onClick: () => {
+                 Ax(bx.mb)
+               },
+               children: [(0, wx.jsx)(cx.c, {
+                 name: "upload"
+               }), " ", tx("shaderPackListing:publish")]
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L994-L999` → after: `L341-L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L341-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/168.js#L341-L396) · [Before (L994-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/168.js#L994-L999)

```diff
-           }), (0, Ar.jsxs)("div", {
-             children: [(0, Ar.jsx)("dt", {
-               children: dr("shaderPackListing:size")
-             }), (0, Ar.jsx)("dd", {
-               children: dr("shaderPackListing:sizeValue", {
-                 kilobytes: String((0, Cr.H)(Wr.sourceBytes))
+           }), !hE && yx && (0, wx.jsxs)("div", {
+             className: "ShaderPackBrowseFeatures",
+             children: [bx.G.map((xx => {
+               const Ex = (0, bx.k)(ex, xx),
+                 Hx = tx(bx.Y[xx]);
+               return (0, wx.jsx)(hx.ab, {
+                 className: Bx()("ShaderPackBrowseFeature", {
+                   Without: "without" === Ex
+                 }),
+                 active: "with" === Ex,
+                 pressed: null !== Ex,
+                 onClick: () => {
+                   kx.current = !0, oE((0, bx.ub)(ex, xx))
+                 },
+                 children: (0, wx.jsxs)("span", {
+                   className: "ShaderPackBrowseFeatureLabel",
+ ... (40 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L1042` → after: `L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/168.js#L435) · [Before (L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/168.js#L1042)

```diff
-   8785: (rr, Wr, or) => {
+   8986: (xx, Ex, Hx) => {
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L1046` → after: `L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/168.js#L439) · [Before (L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/168.js#L1046)

```diff
-     var mr = or(1247),
+     var Kx = Hx(1311),
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L1048-L1049` → after: `L441-L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L441-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/168.js#L441-L442) · [Before (L1048-L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/168.js#L1048-L1049)

```diff
-       Vr = or(1329),
-       Zr = or(1425);
+       vx = Hx(1391),
+       Bx = Hx(1482);
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L1058` → after: `L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/168.js#L451) · [Before (L1058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/168.js#L1058)

```diff
-       } = (0, Vr.v)();
+       } = (0, vx.J)();
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L1067` → after: `L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/168.js#L460) · [Before (L1067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/168.js#L1067)

```diff
-   8797: (rr, Wr, or) => {
+   9e3: (xx, Ex, Hx) => {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L1071` → after: `L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/168.js#L464) · [Before (L1071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/168.js#L1071)

```diff
-     var mr = or(1247),
+     var Kx = Hx(1311),
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L1073-L1076` → after: `L466-L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L466-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/168.js#L466-L469) · [Before (L1073-L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/168.js#L1073-L1076)

```diff
-       Vr = or(8783),
-       Zr = or(1329),
-       dr = or(8778),
-       Rr = or(1425);
+       vx = Hx(8978),
+       Bx = Hx(1391),
+       ox = Hx(8972),
+       fx = Hx(1482);
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L1086` → after: `L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/168.js#L479) · [Before (L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/168.js#L1086)

```diff
-       } = (0, Zr.v)();
+       } = (0, Bx.J)();
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L1089` → after: `L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/168.js#L482) · [Before (L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/168.js#L1089)

```diff
-         children: Vr.H.map((rr => {
+         children: vx.K.map((xx => {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/168.js` (Changed code · before: `L1107` → after: `L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8R500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4b661af9a55da8c3a106f1674fb13be15a84deb885aed18264aa63dc799fbac8) · [After (L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/168.js#L500) · [Before (L1107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/168.js#L1107)

```diff
-               children: gr(dr._[rr])
+               children: cx(ox.tb[xx])
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/169.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/169.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/169.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/169.js#L2)

```diff
- export const ids = [169, 170, 176];
+ export const ids = [169];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L4-L68` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/169.js#L4) · [Before (L4-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/169.js#L4-L68)

```diff
-   8864: (rr, Wr, or) => {
-     or.r(Wr), or.d(Wr, {
-       SHADER_PACK_PRESETS: () => dr,
-       isShaderPackPreset: () => Rr,
-       loadShaderPackPreset: () => gr,
-       toStoredPreset: () => Xr,
-       turnOffFailedPreset: () => Sr,
-       withCurrentPreset: () => nr
-     });
-     var mr = or(8821),
-       xr = or(8866),
-       Vr = or(5223),
-       Zr = or(1144);
-     const dr = ["low", "high", "ultra"];
- 
-     function Rr(rr) {
- ... (49 more removed lines; see GitHub link above)
+   8991: (xx, Ex, Hx) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L71` → after: `L7-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L7-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/169.js#L7-L9) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/169.js#L71)

```diff
-       i: () => Xr
+       h: () => Px,
+       i: () => px,
+       k: () => Zx
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L73-L104` → after: `L11-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L11-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/169.js#L11-L56) · [Before (L73-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/169.js#L73-L104)

```diff
-     var mr = or(5211),
-       xr = or(5205),
-       Vr = or(5515);
-     const Zr = 33554432,
-       dr = 1024,
-       Rr = 65536;
-     async function gr(rr) {
-       const Wr = (0, Vr.p)(rr);
-       if (Wr) {
-         if (Wr.size > Zr) throw new Vr.b("shaderPack:loadZipTooBig", {
-           megabytes: String(Zr / 1048576)
-         });
-         return async function(rr) {
-           return nr((0, Vr.e)(rr, dr).map((Wr => ({
-             path: Wr.path,
-             read: or => (0, Vr.m)(rr, Wr, or)
- ... (16 more removed lines; see GitHub link above)
+     var Kx = Hx(76),
+       rx = Hx(8978),
+       vx = Hx(1834),
+       Bx = Hx(8972),
+       ox = Hx(8996),
+       fx = Hx(1326);
+     const cx = "shaderPackListingView",
+       Tx = "shaderPackListingFilterOpen";
+ 
+     function px() {
+       var xx;
+       const [Ex, Hx] = (0, ox.c)(cx, rx.K[0]);
+       return [null !== (xx = rx.K.find((xx => xx === Ex))) && void 0 !== xx ? xx : rx.K[0], Hx]
+     }
+ 
+     function hx() {
+ ... (30 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L106-L125` → after: `L58-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L58-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/169.js#L58-L236) · [Before (L106-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/169.js#L106-L125)

```diff
-       })))
-     }
-     async function nr(rr) {
-       const Wr = function(rr) {
-           const Wr = rr.length > 0 ? rr[0].path.indexOf("/") : -1;
-           if (-1 === Wr) return rr;
-           const or = rr[0].path.slice(0, Wr + 1);
-           if (!rr.every((rr => rr.path.startsWith(or)))) return rr;
-           return rr.map((rr => ({
-             ...rr,
-             path: rr.path.slice(or.length)
-           })))
-         }(rr.filter((rr => !(0, Vr.c)(rr.path)))),
-         or = Wr.filter((rr => "pack.json" === rr.path.toLowerCase()));
-       if (0 === or.length) throw new Vr.b("shaderPack:loadNoManifest");
-       if (or.length > 1) throw new Vr.b("shaderPack:loadDuplicateManifest");
- ... (4 more removed lines; see GitHub link above)
+       }), [xx, Ex]), {
+         isFavourite: xx => null === Hx ? null : Hx.has(xx),
+         toggle: function(Ex) {
+           if (null === Hx || Bx.current.has(Ex)) return;
+           Bx.current.add(Ex);
+           const Kx = !Hx.has(Ex);
+           ox(Ex, Kx), (Kx ? vx.d.favouriteShaderPack(xx, Ex) : vx.d.unfavouriteShaderPack(xx, Ex)).catch((xx => {
+             console.error("Failed to change a favourite shader pack", xx), ox(Ex, !Kx)
+           })).finally((() => {
+             Bx.current.delete(Ex)
+           }))
+         }
+       }
+     }
+   },
+   8972: (xx, Ex, Hx) => {
+ ... (163 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L127-L147` → after: `L238-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L238-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/169.js#L238-L254) · [Before (L127-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/169.js#L127-L147)

```diff
-       const gr = function(rr) {
-           let Wr;
-           try {
-             Wr = JSON.parse(rr)
-           } catch (gr) {
-             throw new Vr.b("shaderPack:loadManifestNotJson", {
-               error: gr.message
-             }, {
-               cause: gr
-             })
-           }
-           if ("object" !== typeof Wr || null === Wr || Array.isArray(Wr)) throw new Vr.b("shaderPack:loadManifestNotObject");
-           const {
-             apiVersion: or,
-             name: mr,
-             author: Zr,
- ... (5 more removed lines; see GitHub link above)
+       const {
+         pending: Bx
+       } = xx;
+       if (null === xx.brokenError || Bx && !Bx.error || vx.push({
+           tone: "warning",
+           text: rx("shaderPackListing:ownerBroken"),
+           detail: xx.brokenError
+         }), null !== Bx && void 0 !== Bx && Bx.error) vx.push({
+         tone: "warning",
+         text: rx(Ex ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
+         detail: (0, Kx.p)(Bx.error) ? null : Bx.error
+       });
+       else if (Bx) {
+         const xx = null === Bx.renderNotBefore ? 0 : Bx.renderNotBefore - Hx,
+           Kx = String(Math.ceil(xx / 6e4)),
+           ox = rx(Ex ? xx > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : xx > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
+ ... (1 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L149-L183` → after: `L256-L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L256-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/169.js#L256-L259) · [Before (L149-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/169.js#L149-L183)

```diff
-           if (!(0, xr.j)(or)) throw new Vr.b("shaderPack:loadWrongApiVersion", {
-             packVersion: JSON.stringify(or),
-             version: String(xr.c)
-           });
-           if ("string" !== typeof mr || "" === mr.trim()) throw new Vr.b("shaderPack:loadNoName");
-           if (void 0 !== Zr && null !== Zr && "string" !== typeof Zr) throw new Vr.b("shaderPack:loadAuthorNotString");
-           if (void 0 !== dr && null !== dr && "string" !== typeof dr) throw new Vr.b("shaderPack:loadDescriptionNotString");
-           if (void 0 !== Rr && "boolean" !== typeof Rr) throw new Vr.b("shaderPack:loadKeepCircleShadowsNotBoolean");
-           return {
-             apiVersion: or,
-             name: mr,
-             author: "string" === typeof Zr ? Zr : null,
-             description: "string" === typeof dr && "" !== dr.trim() ? dr : null,
-             keepCircleShadows: !0 === Rr
-           }
-         }(Sr(dr, Zr.path)),
- ... (19 more removed lines; see GitHub link above)
+         vx.push({
+           tone: "info",
+           text: ox,
+           detail: null
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L187-L281` → after: `L349-L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L349-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/169.js#L349-L365) · [Before (L187-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/169.js#L187-L281)

```diff
-         manifest: gr,
-         files: Er
-       }
-     }
- 
-     function Sr(rr, Wr) {
-       try {
-         return new TextDecoder("utf-8", {
-           fatal: !0
-         }).decode(rr)
-       } catch (or) {
-         throw new Vr.b("shaderPack:loadNotUtf8", {
-           path: Wr
-         }, {
-           cause: or
-         })
- ... (79 more removed lines; see GitHub link above)
+         apiVersion: Ex.apiVersion,
+         name: xx.name,
+         author: xx.ownerName,
+         description: xx.description || null,
+         keepCircleShadows: !0 === Ex.keepCircleShadows
+       }
+     }
+     const jx = "Bloxdhub",
+       Yx = "https://bloxdhub.com/shaders";
+ 
+     function Sx(xx) {
+       return `https://bloxdhub.com/workshop/${encodeURIComponent(xx)}`
+     }
+     const dx = "Screenshot generation failed.",
+       Gx = "Its screenshots couldn't be generated:";
+ 
+ ... (1 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/169.js` (Changed code · before: `L283-L487` → after: `L367-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cd60e0812e51002368e70d1e334a3c6d3bc3aa1759d3610f9d7eb7fbf590c1b6) · [After (L367-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/169.js#L367-L379) · [Before (L283-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/169.js#L283-L487)

```diff
-       return null !== (rr = await Vr.f.getItem(Xr)) && void 0 !== rr ? rr : null
-     }
- 
-     function Kr() {
-       return Nr((async () => {
-         await Vr.f.removeItem(Xr)
-       }))
-     }
- 
-     function Lr(rr, Wr) {
-       return Nr((async () => null === await (0, Rr.f)(!0) && Qr(rr, Wr)))
-     }
- 
-     function lr(rr, Wr, or) {
-       return Nr((async () => JSON.stringify(await (0, Rr.f)()) === JSON.stringify(rr) && (null === Wr ? (await Fr(), !0) : Qr(Wr, or))))
-     }
- ... (189 more removed lines; see GitHub link above)
+       return xx === dx || null !== (Ex = null === xx || void 0 === xx ? void 0 : xx.startsWith(Gx)) && void 0 !== Ex && Ex
+     }
+ 
+     function ax(xx, Ex) {
+       return `shaderPacks/${xx}/${Ex}.json`
+     }
+ 
+     function Rx(xx, Ex, Hx, Kx) {
+       return null === Ex.renderId ? tx(xx, Ex.baselineVersion, Hx, Kx) : `${xx}/${function(xx,Ex,Hx,Kx){return`shaderPacks/${xx}/${Ex}/${Hx}-${Kx}.webp`}(Ex.packId,Ex.renderId,Hx,Kx)}`
+     }
+ 
+     function tx(xx, Ex, Hx, Kx) {
+       return `${xx}/${function(xx,Ex,Hx){return`shaderPacks/baseline/${xx}/${Ex}-${Hx}.webp`}(Ex,Hx,Kx)}`
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/170.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/170.js` (45 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/170.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/170.js#L2)

```diff
- export const ids = [170, 176];
+ export const ids = [170];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/170.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/170.js#L4)

```diff
-   8864: (rr, Wr, or) => {
+   42621: (xx, Ex, Hx) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L6-L11` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/170.js#L6) · [Before (L6-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/170.js#L6-L11)

```diff
-       SHADER_PACK_PRESETS: () => dr,
-       isShaderPackPreset: () => Rr,
-       loadShaderPackPreset: () => gr,
-       toStoredPreset: () => Xr,
-       turnOffFailedPreset: () => Sr,
-       withCurrentPreset: () => nr
+       ShaderPackCategory: () => HE
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L13-L17` → after: `L8-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L8-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/170.js#L8-L25) · [Before (L13-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/170.js#L13-L17)

```diff
-     var mr = or(8821),
-       xr = or(8866),
-       Vr = or(5223),
-       Zr = or(1144);
-     const dr = ["low", "high", "ultra"];
+     var Kx = Hx(76),
+       rx = Hx(1772),
+       vx = Hx(1391),
+       Bx = Hx(113),
+       ox = Hx(9037),
+       fx = Hx(982),
+       cx = Hx(5307),
+       Tx = Hx(9076),
+       px = Hx(9060),
+       hx = Hx(5330),
+       Px = Hx(9069),
+       Zx = Hx(5337),
+       jx = Hx(8972),
+       Yx = Hx(9104),
+       Sx = Hx(4667),
+       dx = Hx(7398),
+ ... (2 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L20` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/170.js#L28) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/170.js#L20)

```diff
-       return dr.includes(rr)
+       return null === xx ? "none" : (0, Px.isShaderPackPreset)(xx.preset) ? xx.preset : "custom"
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L22` → after: `L30-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L30-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/170.js#L30-L108) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/170.js#L22)

```diff
-     async function gr(rr) {
+ 
+     function Rx(xx, Ex) {
+       return xx ? "checking" : !1 === Ex ? "noWebGpu" : "unchecked"
+     }
+ 
+     function tx(xx, Ex) {
+       const Hx = (0, Tx.storedPackOutcome)(xx, Ex);
+       return "none" !== Hx.kind || "noCompiler" === Hx.reason || "presetOff" === Hx.reason && null !== xx && null !== Ex && (0, Tx.shaderPackNeedsCheck)(xx, Ex)
+     }
+     var Ax = Hx(1482);
+     const bx = {
+       none: {
+         title: "shaderPack:choiceNone",
+         subtitle: "shaderPack:noneSubtitle"
+       },
+       low: {
+ ... (63 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L24-L26` → after: `L110-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L110-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/170.js#L110-L112) · [Before (L24-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/170.js#L24-L26)

```diff
-         PRESET_SOURCES: Wr
-       } = await or.e(244).then((() => or(37130)));
-       return (0, mr.i)(Wr[rr])
+         gameState: xx
+       } = (0, Fx.j)(["gameState"]);
+       return "landingPage" === xx || "studio" === xx ? "inPlace" : Bx.featureFlags.isOwnTopLevelSite ? "newTab" : "leaveGame"
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L29-L32` → after: `L115-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L115-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/170.js#L115-L122) · [Before (L29-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/170.js#L29-L32)

```diff
-     function Xr(rr, Wr, or) {
-       return {
-         ...(0, xr.toStoredShaderPack)(rr, Wr),
-         preset: or
+     function lx() {
+       const {
+         pathname: xx,
+         search: Ex
+       } = (0, wx.r)();
+       return function() {
+         let Hx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : `${xx}${Ex}`;
+         (0, jx.R)(Hx), (0, qx.i)()
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L35-L42` → after: `L125-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L125-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/170.js#L125-L139) · [Before (L35-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/170.js#L35-L42)

```diff
-     async function nr(rr, Wr) {
-       var or;
-       if (!Rr(rr.preset)) return rr;
-       let mr;
-       try {
-         mr = Xr(await gr(rr.preset), null, rr.preset)
-       } catch (nr) {
-         return console.error(`Failed to load shader pack preset ${rr.preset}`, nr), rr
+ 
+     function yx(xx) {
+       const Ex = lx(),
+         Hx = (0, Dx.useNavigatePreserveSearch)(),
+         rx = (0, Kx.useRef)(!1);
+       return Kx => {
+         if ("newTab" !== xx) return "inPlace" === xx ? (Ex(), void Hx(Kx)) : void(rx.current || (rx.current = !0, async function() {
+           const xx = "shaderPackListing:leaveGameToBrowse";
+           return Xx.gameBridge.latest("connectedGame").replay ? (0, Vx.c)(xx) : (0, Vx.f)(xx)
+         }().then((xx => {
+           xx && (Ex("/"), Hx(Kx))
+         })).finally((() => {
+           rx.current = !1
+         }))));
+         window.open(gx.currentUrl.mergeSearchParamsInto(Kx), "_blank", "noopener")
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L48` → after: `L142-L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L142-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/170.js#L142-L323) · [Before (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/170.js#L48)

```diff
-     async function Sr(rr) {
+ 
+     function Ux(xx) {
+       let {
+         to: Ex,
+         className: Hx,
+         children: Kx
+       } = xx;
+       const rx = Ix(),
+         vx = lx(),
+         Bx = yx(rx);
+       return "leaveGame" === rx ? (0, Ax.jsx)("a", {
+         className: Hx,
+         role: "link",
+         tabIndex: 0,
+         "data-pad-focusable": !0,
+         onClick: () => {
+ ... (166 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L50-L58` → after: `L325-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L325-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/170.js#L325-L381) · [Before (L50-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/170.js#L50-L58)

```diff
-       const or = await (0, Vr.f)(!0);
-       Rr(rr.preset) && (null === or || void 0 === or ? void 0 : or.preset) === rr.preset && !0 === (null === (Wr = or.validation) || void 0 === Wr ? void 0 : Wr.ok) && Er(or, rr) && await (0, xr.replaceShaderPack)(or, {
-         ...or,
-         validation: {
-           ...or.validation,
-           ok: !1,
-           failedInGame: {
-             clientBuild: (0, Zr.g)()
-           }
+       let {
+         setApplySettingsCallback: Hx
+       } = xx;
+       const {
+         t: Sx
+       } = (0, vx.J)(), dx = yx(Ix()), [Gx, ux] = (0, Kx.useState)(null), [Rx, bx] = (0, Kx.useState)(null), [wx, Dx] = (0, Kx.useState)(null), [Fx, Xx] = (0, Kx.useState)(null), [qx] = (0, Kx.useState)(fx.l), [gx, Vx] = (0, Kx.useState)(!1), [lx, kx] = (0, Kx.useState)(!0), [Mx,  … [truncated]
+         loading: Ox,
+         error: Wx,
+         setError: HE,
+         onFiles: KE
+       } = (0, nx.f)((async xx => {
+         const Ex = await (0, ox.loadPageShaderPackCompiler)();
+         if (!Ex) return void HE(Sx("shaderPack:compilerUnavailable"));
+         Dx(Ex);
+         const Hx = (0, Tx.toStoredShaderPack)(xx, await (0, px.g)(Ex, xx.files));
+         (0, Zx.noteShaderPackChosen)(), await (0, Tx.saveShaderPack)(Hx, Ex) ? (bx(null), ux(Hx), rE(Gx, Hx, Ex)) : HE(Sx("shaderPack:saveFailed"))
+ ... (41 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L60` → after: `L383-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L383-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/170.js#L383-L536) · [Before (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/170.js#L60)

```diff
-       }, null)
+       }), []);
+       const BE = null !== mx && void 0 !== mx ? mx : lx ? null : ax(Gx),
+         oE = EE(Gx),
+         fE = null !== oE && void 0 !== oE ? oE : Rx,
+         cE = {
+           checking: Mx,
+           webGpuUsable: Fx,
+           changePending: (0, cx.e)(),
+           compiler: wx,
+           t: Sx
+         };
+       return (0, Ax.jsxs)("div", {
+         className: "ShaderPackCategory SettingsMenuRightInner",
+         children: [(0, Ax.jsx)("div", {
+           className: "ShaderPackIntro",
+           children: Sx("shaderPack:intro")
+ ... (138 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L63-L65` → after: `L539-L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L539-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/170.js#L539-L556) · [Before (L63-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/170.js#L63-L65)

```diff
-     function Er(rr, Wr) {
-       const or = Object.keys(rr.files);
-       return JSON.stringify(rr.manifest) === JSON.stringify(Wr.manifest) && or.length === Object.keys(Wr.files).length && or.every((or => Object.hasOwn(Wr.files, or) && rr.files[or] === Wr.files[or]))
+     function fx(xx) {
+       let {
+         className: Ex,
+         label: Hx,
+         diagnostics: rx,
+         t: Bx
+       } = xx;
+       return 0 === rx.length ? null : (0, vx.jsxs)(vx.Fragment, {
+         children: [(0, vx.jsxs)("div", {
+           className: Ex,
+           children: [(0, vx.jsx)(Kx.c, {
+             name: "triangle-exclamation"
+           }), " ", Bx(Hx)]
+         }), (0, vx.jsx)(ox, {
+           diagnostics: rx,
+           t: Bx
+ ... (2 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L68` → after: `L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/170.js#L559) · [Before (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/170.js#L68)

```diff
-   8821: (rr, Wr, or) => {
+   9025: (xx, Ex, Hx) => {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L70-L71` → after: `L561-L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L561-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/170.js#L561-L562) · [Before (L70-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/170.js#L70-L71)

```diff
-       e: () => gr,
-       i: () => Xr
+       b: () => jx,
+       f: () => Yx
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L73-L125` → after: `L564-L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L564-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/170.js#L564-L595) · [Before (L73-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/170.js#L73-L125)

```diff
-     var mr = or(5211),
-       xr = or(5205),
-       Vr = or(5515);
-     const Zr = 33554432,
-       dr = 1024,
-       Rr = 65536;
-     async function gr(rr) {
-       const Wr = (0, Vr.p)(rr);
-       if (Wr) {
-         if (Wr.size > Zr) throw new Vr.b("shaderPack:loadZipTooBig", {
-           megabytes: String(Zr / 1048576)
-         });
-         return async function(rr) {
-           return nr((0, Vr.e)(rr, dr).map((Wr => ({
-             path: Wr.path,
-             read: or => (0, Vr.m)(rr, Wr, or)
- ... (37 more removed lines; see GitHub link above)
+     var Kx = Hx(76),
+       rx = Hx(1311),
+       vx = Hx.n(rx),
+       Bx = Hx(7351),
+       ox = Hx(1781),
+       fx = Hx(1700),
+       cx = Hx(1391),
+       Tx = Hx(9029),
+       px = Hx(5625),
+       hx = Hx(7398),
+       Px = Hx(7402),
+       Zx = Hx(1482);
+ 
+     function jx(xx) {
+       let {
+         busy: Ex,
+ ... (16 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L127-L135` → after: `L597-L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L597-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/170.js#L597-L612) · [Before (L127-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/170.js#L127-L135)

```diff
-       const gr = function(rr) {
-           let Wr;
-           try {
-             Wr = JSON.parse(rr)
-           } catch (gr) {
-             throw new Vr.b("shaderPack:loadManifestNotJson", {
-               error: gr.message
-             }, {
-               cause: gr
+       return (0, Zx.jsxs)("div", {
+         ...Tx({
+           className: vx()("ShaderPackDropZone", {
+             ActiveDrag: hx,
+             Disabled: Hx
+           })
+         }),
+         children: [(0, Zx.jsx)("input", {
+           ...px({
+             webkitdirectory: "true"
+           })
+         }), Ex && (0, Zx.jsx)(ox.d, {}), !Ex && (0, Zx.jsxs)(Zx.Fragment, {
+           children: [(0, Zx.jsx)("div", {
+             className: "ShaderPackDropZoneIcon",
+             children: (0, Zx.jsx)(fx.c, {
+               name: "up-from-bracket"
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L137-L189` → after: `L614-L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L614-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/170.js#L614-L623) · [Before (L137-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/170.js#L137-L189)

```diff
-           }
-           if ("object" !== typeof Wr || null === Wr || Array.isArray(Wr)) throw new Vr.b("shaderPack:loadManifestNotObject");
-           const {
-             apiVersion: or,
-             name: mr,
-             author: Zr,
-             description: dr,
-             keepCircleShadows: Rr
-           } = Wr;
-           if (void 0 === or) throw new Vr.b("shaderPack:loadNoApiVersion", {
-             version: String(xr.c)
-           });
-           if (!(0, xr.j)(or)) throw new Vr.b("shaderPack:loadWrongApiVersion", {
-             packVersion: JSON.stringify(or),
-             version: String(xr.c)
-           });
- ... (37 more removed lines; see GitHub link above)
+           }), (0, Zx.jsx)("div", {
+             className: "ShaderPackDropZoneInstructions",
+             children: rx((0, Px.i)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
+           }), (0, Zx.jsx)(Px.e, {
+             disabled: Hx,
+             openFolderPicker: jx,
+             onFiles: Kx
+           })]
+         })]
+       })
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L192-L202` → after: `L626-L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L626-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/170.js#L626-L645) · [Before (L192-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/170.js#L192-L202)

```diff
-     function Sr(rr, Wr) {
-       try {
-         return new TextDecoder("utf-8", {
-           fatal: !0
-         }).decode(rr)
-       } catch (or) {
-         throw new Vr.b("shaderPack:loadNotUtf8", {
-           path: Wr
-         }, {
-           cause: or
-         })
+     function Yx(xx) {
+       const {
+         t: Ex
+       } = (0, cx.J)(), [Hx, rx] = (0, Kx.useState)(!1), [vx, Bx] = (0, Kx.useState)(null), ox = (0, Kx.useRef)(!1);
+       return {
+         loading: Hx,
+         error: vx,
+         setError: Bx,
+         onFiles: async function(Hx) {
+           if (!ox.current) {
+             ox.current = !0, rx(!0), Bx(null);
+             try {
+               await xx(await (0, Tx.d)(Hx))
+             } catch (Kx) {
+               Kx instanceof px.c ? Bx((0, hx.h)(Ex, Kx.translationKey, Kx.params)) : (console.error("Failed to load the shader pack", Kx), Bx(Ex("shaderPack:unexpectedError")))
+             } finally {
+ ... (4 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L206-L224` → after: `L649-L675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L649-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/170.js#L649-L675) · [Before (L206-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/170.js#L206-L224)

```diff
-   8866: (rr, Wr, or) => {
-     or.r(Wr), or.d(Wr, {
-       forgetOwnShaderPack: () => Kr,
-       forgetShaderPackActiveHint: () => hr,
-       isOtherApiVersion: () => fr,
-       isShaderPackActive: () => Cr,
-       loadOwnShaderPack: () => pr,
-       pageShaderPackValidationVersion: () => wr,
-       reconcileStoredShaderPackHint: () => kr,
-       removeShaderPack: () => ar,
-       replaceShaderPack: () => lr,
-       restoreOwnShaderPack: () => Dr,
-       saveShaderPack: () => Ur,
-       saveShaderPackIfNone: () => Lr,
-       shaderPackNeedsCheck: () => Or,
-       storedPackOutcome: () => Ar,
- ... (3 more removed lines; see GitHub link above)
+   8972: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       $: () => Ix,
+       D: () => Ux,
+       G: () => Zx,
+       K: () => Sx,
+       N: () => nx,
+       R: () => Tx,
+       V: () => Dx,
+       Y: () => jx,
+       Z: () => yx,
+       c: () => dx,
+       db: () => Bx,
+       eb: () => lx,
+       g: () => bx,
+       ib: () => fx,
+ ... (11 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L226-L234` → after: `L677-L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L677-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/170.js#L677-L681) · [Before (L226-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/170.js#L226-L234)

```diff
-     var mr = or(5211),
-       xr = or(5205),
-       Vr = or(37),
-       Zr = or(1034),
-       dr = or(5227),
-       Rr = or(5223),
-       gr = or(5236);
-     const Xr = "shaderPackOwn";
-     let nr = null;
+     var Kx = Hx(8978),
+       rx = Hx(727),
+       vx = Hx(6455);
+     const Bx = "/shader-packs",
+       ox = `${Bx}/publish`;
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L236-L244` → after: `L683-L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L683-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/170.js#L683-L684) · [Before (L236-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/170.js#L236-L244)

```diff
-     function Sr(rr, Wr, or) {
-       return {
-         manifest: rr.manifest,
-         files: (0, mr.r)(rr.files),
-         validation: Wr,
-         ...or && {
-           listing: or
-         }
-       }
+     function fx(xx) {
+       return `${Bx}/${encodeURIComponent(xx)}`
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L248-L251` → after: `L689-L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L689-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/170.js#L689-L697) · [Before (L248-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/170.js#L248-L251)

```diff
-       return Object.keys(rr.files).map((Wr => ({
-         path: Wr,
-         source: rr.files[Wr]
-       })))
+       cx = xx
+     }
+ 
+     function px() {
+       return cx
+     }
+ 
+     function hx() {
+       cx = null
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L256-L257` → after: `L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/170.js#L701) · [Before (L256-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/170.js#L256-L257)

```diff
-       const Wr = Br.then(rr);
-       return Br = Wr.catch((() => {})), Wr
+       return xx.playerHasRank("developer") || xx.playerHasRank("admin")
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L261-L264` → after: `L714-L722`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L714-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/170.js#L714-L722) · [Before (L261-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/170.js#L261-L264)

```diff
-       return Nr((async () => {
-         const or = await Qr(rr, Wr);
-         return or && void 0 === rr.preset && await Vr.f.removeItem(Xr), or
-       }))
+       return xx.withFeatures.includes(Ex) ? "with" : xx.withoutFeatures.includes(Ex) ? "without" : null
+     }
+ 
+     function Sx(xx) {
+       return null === xx ? "with" : "with" === xx ? "without" : null
+     }
+ 
+     function dx(xx) {
+       return "with" === xx ? "only" : null === xx ? "include" : void 0
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L268-L271` → after: `L726-L731`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L726-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/170.js#L726-L731) · [Before (L268-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/170.js#L268-L271)

```diff
-       return Nr((async () => {
-         const or = await (0, Rr.f)(!0);
-         return !(null !== or && void 0 === or.preset && !await Vr.f.setItem(Xr, or)) && (null === rr ? (await Fr(), !0) : Qr(rr, Wr))
-       }))
+       const Hx = Yx(xx, Ex),
+         Kx = xx => xx.filter((xx => xx !== Ex));
+       return {
+         withFeatures: null === Hx ? [...xx.withFeatures, Ex] : Kx(xx.withFeatures),
+         withoutFeatures: "with" === Hx ? [...xx.withoutFeatures, Ex] : Kx(xx.withoutFeatures)
+       }
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L275-L279` → after: `L742-L754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L742-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/170.js#L742-L754) · [Before (L275-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/170.js#L275-L279)

```diff
-       return Nr((async () => {
-         var Wr;
-         const or = null !== (Wr = await Vr.f.getItem(Xr)) && void 0 !== Wr ? Wr : null;
-         return null !== or && await Qr(or, rr) ? (await Vr.f.removeItem(Xr), or) : null
-       }))
+       var Ex, Hx, rx;
+       const Bx = xx.get(ux),
+         ox = (null !== (Ex = xx.get(Rx)) && void 0 !== Ex ? Ex : Qx).split(","),
+         fx = xx.get(Ax);
+       return {
+         section: "favourites" === Bx || "mine" === Bx ? Bx : "explore",
+         sort: null !== (Hx = Kx.A.find((Ex => Ex === xx.get(ax)))) && void 0 !== Hx ? Hx : bx,
+         withFeatures: Zx.filter((xx => ox.includes(xx) && !ox.includes(`-${xx}`))),
+         withoutFeatures: Zx.filter((xx => ox.includes(`-${xx}`))),
+         searchQuery: (null === (rx = xx.get(tx)) || void 0 === rx ? void 0 : rx.slice(0, Kx.P)) || null,
+         pageNumber: (0, vx.i)(xx.get(vx.e)),
+         banned: "only" === fx ? "with" : "include" === fx ? null : "without"
+       }
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L281` → after: `L756-L757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L756-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/170.js#L756-L757) · [Before (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/170.js#L281)

```diff
-     async function pr() {
+ 
+     function wx(xx, Ex) {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L283` → after: `L759-L760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L759-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/170.js#L759-L760) · [Before (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/170.js#L283)

```diff
-       return null !== (rr = await Vr.f.getItem(Xr)) && void 0 !== rr ? rr : null
+       const Kx = qx(Ex);
+       (0, vx.m)(xx, ux, "explore" === Ex.section ? null : Ex.section), (0, vx.m)(xx, ax, Ex.sort === bx ? null : Ex.sort), (0, vx.m)(xx, Rx, Kx === Qx ? null : Kx), (0, vx.m)(xx, tx, Ex.searchQuery), (0, vx.m)(xx, Ax, null !== (Hx = dx(Ex.banned)) && void 0 !== Hx ? Hx : null), ( … [truncated]
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L286-L289` → after: `L763-L773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L763-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/170.js#L763-L773) · [Before (L286-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/170.js#L286-L289)

```diff
-     function Kr() {
-       return Nr((async () => {
-         await Vr.f.removeItem(Xr)
-       }))
+     function Dx(xx) {
+       const Ex = new URLSearchParams;
+       return wx(Ex, {
+         section: "explore",
+         sort: bx,
+         withFeatures: "strict" === xx ? [xx] : [xx, "strict"],
+         withoutFeatures: [],
+         searchQuery: null,
+         pageNumber: 1,
+         banned: "without"
+       }), `${Bx}?${Ex.toString()}`
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L292-L293` → after: `L776-L777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L776-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/170.js#L776-L777) · [Before (L292-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/170.js#L292-L293)

```diff
-     function Lr(rr, Wr) {
-       return Nr((async () => null === await (0, Rr.f)(!0) && Qr(rr, Wr)))
+     function Fx(xx) {
+       return qx(xx) === Qx
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L296-L297` → after: `L780-L781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L780-L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/170.js#L780-L781) · [Before (L296-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/170.js#L296-L297)

```diff
-     function lr(rr, Wr, or) {
-       return Nr((async () => JSON.stringify(await (0, Rr.f)()) === JSON.stringify(rr) && (null === Wr ? (await Fr(), !0) : Qr(Wr, or))))
+     function Xx(xx) {
+       return null !== xx.searchQuery || "with" === xx.banned || qx(xx) !== Qx
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L299-L301` → after: `L783-L788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L783-L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/170.js#L783-L788) · [Before (L299-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/170.js#L299-L301)

```diff
-     async function Qr(rr, Wr) {
-       const or = await Vr.f.setItem(Rr.b, rr);
-       return or && cr(rr, Wr), or
+ 
+     function qx(xx) {
+       return Zx.flatMap((Ex => {
+         const Hx = Yx(xx, Ex);
+         return "with" === Hx ? [Ex] : "without" === Hx ? [`-${Ex}`] : []
+       })).join(",")
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L303-L304` → after: `L790-L804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L790-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/170.js#L790-L804) · [Before (L303-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/170.js#L303-L304)

```diff
-     async function Fr() {
-       await Vr.f.removeItem(Rr.b), Vr.g.removeItem(Zr.d)
+     const gx = {
+         popular: "shaderPackListing:sortPopular",
+         updated: "shaderPackListing:sortUpdated",
+         newest: "shaderPackListing:sortNewest"
+       },
+       Vx = {
+         forest: "shaderPackListing:viewForest",
+         desert: "shaderPackListing:viewDesert",
+         water: "shaderPackListing:viewWater",
+         night: "shaderPackListing:viewNight",
+         cave: "shaderPackListing:viewCave"
+       };
+ 
+     function Ix(xx) {
+       return Math.round(100 * Math.max(0, 1 - 1 / xx))
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L307-L308` → after: `L807-L842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L807-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/170.js#L807-L842) · [Before (L307-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/170.js#L307-L308)

```diff
-     function ar() {
-       return Nr(Fr)
+     function lx(xx, Ex, Hx, rx) {
+       const vx = [];
+       xx.isBanned && vx.push({
+         tone: "warning",
+         text: rx("shaderPackListing:ownerBanned"),
+         detail: null
+       });
+       const {
+         pending: Bx
+       } = xx;
+       if (null === xx.brokenError || Bx && !Bx.error || vx.push({
+           tone: "warning",
+           text: rx("shaderPackListing:ownerBroken"),
+           detail: xx.brokenError
+         }), null !== Bx && void 0 !== Bx && Bx.error) vx.push({
+         tone: "warning",
+ ... (20 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L311-L312` → after: `L845-L846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L845-L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/170.js#L845-L846) · [Before (L311-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/170.js#L311-L312)

```diff
-     function Cr(rr, Wr) {
-       return "active" === Ar(rr, Wr).kind
+     function yx(xx) {
+       return Math.max(1, Math.round(xx / 1024))
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L315` → after: `L849-L867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L849-L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/170.js#L849-L867) · [Before (L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/170.js#L315)

```diff
-     function Ar(rr, Wr) {
+     function Ux(xx, Ex, Hx) {
+       return xx instanceof rx.c && xx.errorMessageForUser ? xx.errorMessageForUser : Ex(Hx)
+     }
+   },
+   9060: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       b: () => Tx,
+       c: () => Px,
+       g: () => px
+     });
+     var Kx = Hx(5283),
+       rx = Hx(9069),
+       vx = Hx(9076),
+       Bx = Hx(5339),
+       ox = Hx(776);
+     const fx = 100,
+ ... (3 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L317-L338` → after: `L869-L874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L869-L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/170.js#L869-L874) · [Before (L317-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/170.js#L317-L338)

```diff
-       if (null === rr) return {
-         kind: "none",
-         reason: "nothingStored"
-       };
-       if (fr(rr)) return {
-         kind: "none",
-         reason: "otherApiVersion"
-       };
-       if (!1 === (null === (or = rr.validation) || void 0 === or ? void 0 : or.ok) && (rr.validation.failedInGame || !rr.validation.fromRecheck)) return {
-         kind: "none",
-         reason: "failedWhenLoaded"
-       };
-       if (null === Wr) return {
-         kind: "none",
-         reason: "noCompiler"
-       };
- ... (6 more removed lines; see GitHub link above)
+       const Hx = null !== (Ex = xx.warnings) && void 0 !== Ex ? Ex : [],
+         Kx = xx.errors.length > 0 && 0 === xx.moreErrors && xx.errors.every((xx => null !== xx.file && cx.some((Ex => xx.message.includes(Ex))) && Hx.some((Ex => Ex.file === xx.file && Ex.line === xx.line))));
+       return Kx ? {
+         forWarnings: Kx,
+         errors: Hx,
+         warnings: []
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L340-L341` → after: `L876-L878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L876-L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/170.js#L876-L878) · [Before (L340-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/170.js#L340-L341)

```diff
-         kind: "blocked",
-         messageKey: mr ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
+         forWarnings: Kx,
+         errors: xx.errors,
+         warnings: Hx
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L345-L346` → after: `L882-L947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L882-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/170.js#L882-L947) · [Before (L345-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/170.js#L345-L346)

```diff
-     function fr(rr) {
-       return !(0, xr.j)(rr.manifest.apiVersion)
+     function px(xx, Ex, Hx) {
+       let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, ox.z)();
+       return hx(xx, xx.Zk(Ex, (0, Bx.shaderPackTextures)()), Hx, Kx)
+     }
+     async function hx(xx, Ex, Hx, rx) {
+       if (Ex.errors.length > 0) return Zx(xx, Ex.errors, Ex);
+       const vx = await
+       function(xx) {
+         return (0, ox.e)(xx, "validate the shader pack")
+       }(rx);
+       if (!vx) return null;
+       if (void 0 !== Hx && (0, Kx.n)(Hx)) return Zx(xx, [], Ex);
+       const Bx = await async function(xx) {
+         try {
+           return await xx.requestDevice()
+         } catch (Ex) {
+ ... (50 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L350` → after: `L1011-L1013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR1011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L1011-L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/170.js#L1011-L1013) · [Before (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/170.js#L350)

```diff
-       return nr ??= rr.mq((0, gr.shaderPackTextures)()), nr
+       const Ex = xx,
+         Hx = null === Ex || void 0 === Ex ? void 0 : Ex.files;
+       return "number" === typeof(null === Ex || void 0 === Ex ? void 0 : Ex.apiVersion) && "string" === typeof Ex.name && (null === Ex.author || "string" === typeof Ex.author) && (void 0 === Ex.keepCircleShadows || "boolean" === typeof Ex.keepCircleShadows) && "object" === typeof … [truncated]
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L354-L355` → after: `L1017-L1023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR1017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L1017-L1023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/170.js#L1017-L1023) · [Before (L354-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/170.js#L354-L355)

```diff
-       var or;
-       return (null === (or = rr.validation) || void 0 === or ? void 0 : or.headerVersion) !== wr(Wr)
+       return {
+         apiVersion: Ex.apiVersion,
+         name: xx.name,
+         author: xx.ownerName,
+         description: xx.description || null,
+         keepCircleShadows: !0 === Ex.keepCircleShadows
+       }
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L359-L361` → after: `L1029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR1029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/170.js#L1029) · [Before (L359-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/170.js#L359-L361)

```diff
-       return Nr((async () => {
-         cr(await (0, Rr.f)(!0), rr)
-       }))
+       return `https://bloxdhub.com/workshop/${encodeURIComponent(xx)}`
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L364-L367` → after: `L1034-L1036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR1034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L1034-L1036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/170.js#L1034-L1036) · [Before (L364-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/170.js#L364-L367)

```diff
-     function hr() {
-       return Nr((async () => {
-         Vr.g.removeItem(Zr.d)
-       }))
+     function ux(xx) {
+       var Ex;
+       return xx === dx || null !== (Ex = null === xx || void 0 === xx ? void 0 : xx.startsWith(Gx)) && void 0 !== Ex && Ex
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/170.js` (Changed code · before: `L371` → after: `L1040-L1048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1dR1040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a08e0fdb4e40d8bae94a71e379de4c3302860e7a9e001f7401126215146b0b1d) · [After (L1040-L1048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/170.js#L1040-L1048) · [Before (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/170.js#L371)

```diff
-       null !== rr && Cr(rr, Wr) && !(0, dr.shaderPackPresetTestStopsForcing)(rr) ? Vr.g.setItem(Zr.d, !0) : Vr.g.removeItem(Zr.d)
+       return `shaderPacks/${xx}/${Ex}.json`
+     }
+ 
+     function Rx(xx, Ex, Hx, Kx) {
+       return null === Ex.renderId ? tx(xx, Ex.baselineVersion, Hx, Kx) : `${xx}/${function(xx,Ex,Hx,Kx){return`shaderPacks/${xx}/${Ex}/${Hx}-${Kx}.webp`}(Ex.packId,Ex.renderId,Hx,Kx)}`
+     }
+ 
+     function tx(xx, Ex, Hx, Kx) {
+       return `${xx}/${function(xx,Ex,Hx){return`shaderPacks/baseline/${xx}/${Ex}-${Hx}.webp`}(Ex,Hx,Kx)}`
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/171.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/171.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/171.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/171.js#L4-L6)

```diff
-   8823: (rr, Wr, or) => {
-     or.r(Wr), or.d(Wr, {
-       loadPageShaderPackCompiler: () => BW
+   37236: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       startHarnessShaderPack: () => px
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L8-L249` → after: `L8-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L8-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/171.js#L8-L38) · [Before (L8-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/171.js#L8-L249)

```diff
-     var mr = {};
-     or.r(mr), or.d(mr, {
-       Iy: () => xr,
-       PJ: () => Vr,
-       default: () => ur,
-       vy: () => Zr,
-       RP: () => dr,
-       initSync: () => Hr,
-       So: () => Rr,
-       qP: () => gr,
-       Z2: () => Xr,
-       R7: () => nr,
-       mG: () => Sr,
-       N7: () => Er,
-       mq: () => Br,
-       K9: () => Nr
- ... (226 more removed lines; see GitHub link above)
+     var Kx = Hx(8978),
+       rx = Hx(5315),
+       vx = Hx(5298),
+       Bx = Hx(9037),
+       ox = Hx(5312),
+       fx = Hx(5269),
+       cx = Hx(5339),
+       Tx = Hx(9060);
+     async function px(xx, Ex) {
+       const {
+         stored: Hx,
+         info: px
+       } = await async function(xx, Ex) {
+         const Hx = await async function(xx) {
+           const Ex = await fetch(xx);
+           if (!Ex.ok) throw new Error(`Couldn't fetch the shader pack at ${xx}: HTTP ${Ex.status}`);
+ ... (15 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L251-L252` → after: `L40-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L40-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/171.js#L40-L46) · [Before (L251-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/171.js#L251-L252)

```diff
-           MMXY: function(rr) {
-             return null === fr(rr)
+           px = {
+             url: xx,
+             name: Hx.name,
+             features: [],
+             errors: [],
+             runsInMode: !1,
+             programsInMode: []
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L254-L255` → after: `L48-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L48-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/171.js#L48-L68) · [Before (L254-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/171.js#L254-L255)

```diff
-           vpl8: function(rr) {
-             return "string" === typeof fr(rr)
+           hx = (0, rx.y)(Hx.files);
+         if ("string" === typeof hx) return px.errors = [{
+           file: null,
+           line: 0,
+           message: hx
+         }], {
+           stored: fx,
+           info: px
+         };
+         const Px = await (0, Bx.loadPageShaderPackCompiler)();
+         if (!Px) throw new Error("The shader pack compiler couldn't load");
+         const Zx = await (0, Tx.g)(Px, hx);
+         if (!Zx) throw new Error("No WebGPU device could validate the shader pack");
+         if (px.errors = [...Zx.errors], Zx.ok) {
+           const xx = Px.Zk(hx, (0, cx.shaderPackTextures)());
+           px.features = (0, rx.u)(xx), px.runsInMode = (0, vx.r)(xx.variants, Ex), px.programsInMode = vx.e.filter((Hx => (0, vx.r)(xx.variants.filter((xx => xx.key.program === Hx)), Ex)))
+ ... (5 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L257-L606` → after: `L70-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L70-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/171.js#L70-L87) · [Before (L257-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/171.js#L257-L606)

```diff
-           cjLE: function(rr, Wr) {
-             const or = fr(Wr),
-               mr = "string" === typeof or ? or : void 0;
-             var xr, Vr = void 0 === (xr = mr) || null === xr ? 0 : function(rr, Wr, or) {
-                 if (void 0 === or) {
-                   const or = er.encode(rr),
-                     mr = Wr(or.length, 1) >>> 0;
-                   return Ar().subarray(mr, mr + or.length).set(or), Jr = or.length, mr
-                 }
-                 let mr = rr.length,
-                   xr = Wr(mr, 1) >>> 0;
-                 const Vr = Ar();
-                 let Zr = 0;
-                 for (; Zr < mr; Zr++) {
-                   const Wr = rr.charCodeAt(Zr);
-                   if (Wr > 127) break;
- ... (334 more removed lines; see GitHub link above)
+           info: px
+         }
+       }(xx, Ex), [hx] = px.errors;
+       if (hx) {
+         const xx = null === hx.file ? "" : `${hx.file}:${hx.line}: `,
+           Ex = px.errors.length > 1 ? ` (${px.errors.length-1} more)` : "";
+         return {
+           info: px,
+           problem: `The shader pack doesn't compile: ${xx}${hx.message}${Ex}`
+         }
+       }
+       return px.runsInMode ? ((0, fx.setHarnessUrlShaderPack)(Hx, Ex), {
+         info: px,
+         problem: null
+       }) : {
+         info: px,
+ ... (2 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L609-L647` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/171.js#L90) · [Before (L609-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/171.js#L609-L647)

```diff
-   8837: (rr, Wr, or) => {
-     rr.exports = or.p + "static/media/bloxd_wasm_shader_pack_bg.84f46878ed5a3ef1f8ff.wasm"
-   },
-   8829: (rr, Wr, or) => {
-     or.d(Wr, {
-       b: () => Zr
-     });
-     var mr = or(3050);
-     const xr = {
-       bloxd_wasm: () => "a4c8704d29adfe0267e0d96530255885e198ec98940fa77e2aada430fbeacac3",
-       bloxd_wasm_client: () => "f830db2978ff6e58442eac4451b738b397013b41d2ea31cf3e49b66e2805757c",
-       bloxd_wasm_workers: () => "d1c52f34cc3f61aa7fae0ff5a866b0c43048422278f6387b9b910ac365b42b1f",
-       bloxd_wasm_models: () => "cc7a643c5649f6b29d2909e5d466e4576ce85365d3a693d25aa54e80e84a7952",
-       bloxd_wasm_webgpu: () => "a9b512bc8af0c995dd60b7c6475234bc72ddbdb19cc863e7885f074154aa799a",
-       bloxd_wasm_webgl: () => "aab589f7da56b5d09194fde2394bf9858eba8dac450560cf446b6d334cb0810e",
-       bloxd_wasm_webgl1: () => "f7df82f92f47441651e1e9df846117eeaa872aff64e72190b8506ebc7607de77",
- ... (23 more removed lines; see GitHub link above)
+   9060: (xx, Ex, Hx) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L651-L652` → after: `L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/171.js#L94) · [Before (L651-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/171.js#L651-L652)

```diff
-       f: () => Fr,
-       j: () => Qr
+       g: () => px
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L654-L655` → after: `L96-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L96-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/171.js#L96-L235) · [Before (L654-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/171.js#L654-L655)

```diff
-     var mr = or(8851);
-     const xr = 8,
+     var Kx = Hx(5283),
+       rx = Hx(9069),
+       vx = Hx(9076),
+       Bx = Hx(5339),
+       ox = Hx(776);
+     const fx = 100,
+       cx = ["Not implemented as constant expression", "invalid `switch` case selector value"];
+ 
+     function Tx(xx) {
+       var Ex;
+       const Hx = null !== (Ex = xx.warnings) && void 0 !== Ex ? Ex : [],
+         Kx = xx.errors.length > 0 && 0 === xx.moreErrors && xx.errors.every((xx => null !== xx.file && cx.some((Ex => xx.message.includes(Ex))) && Hx.some((Ex => Ex.file === xx.file && Ex.line === xx.line))));
+       return Kx ? {
+         forWarnings: Kx,
+         errors: Hx,
+         warnings: []
+ ... (124 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L663-L665` → after: `L238-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L238-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/171.js#L238-L243) · [Before (L663-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/171.js#L663-L665)

```diff
-       Sr = 64,
-       Er = 128,
-       Br = 256,
+       fx = 300;
+ 
+     function cx(xx, Ex) {
+       return xx.slice(0, Ex).replace(/[\uD800-\uDBFF]$/, "")
+     }
+     const Tx = 64,
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L667-L688` → after: `L245-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L245-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/171.js#L245-L253) · [Before (L667-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/171.js#L667-L688)

```diff
-       Ur = 1024,
-       zr = 2048,
-       Dr = 16384,
-       pr = 32768,
-       Kr = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", mr.l, mr.k];
- 
-     function Lr(rr) {
-       if (!rr) return 0;
-       const Wr = Kr.indexOf(rr);
-       if (Wr <= 0) throw new Error(`"${rr}" is not a shader pack hook function`);
-       return Wr
-     }
- 
-     function lr(rr) {
-       if (0 === rr) return null;
-       const Wr = Kr[rr];
- ... (6 more removed lines; see GitHub link above)
+       hx = 18e5;
+ 
+     function Px(xx) {
+       const Ex = xx,
+         Hx = null === Ex || void 0 === Ex ? void 0 : Ex.files;
+       return "number" === typeof(null === Ex || void 0 === Ex ? void 0 : Ex.apiVersion) && "string" === typeof Ex.name && (null === Ex.author || "string" === typeof Ex.author) && (void 0 === Ex.keepCircleShadows || "boolean" === typeof Ex.keepCircleShadows) && "object" === typeof … [truncated]
+     }
+ 
+     function Zx(xx, Ex) {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L690-L800` → after: `L255-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L255-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/171.js#L255-L273) · [Before (L690-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/171.js#L690-L800)

```diff
-         strict: rr >= Wr,
-         program: mr.c[rr % Wr]
-       }
-     }
- 
-     function Fr(rr) {
-       return Number(rr.strict) * mr.c.length + mr.c.indexOf(rr.program)
-     }
- 
-     function ar(rr) {
-       return "" === rr ? [] : rr.split(" ")
-     }
- 
-     function Cr(rr) {
-       if (null === rr) return 0;
-       if (rr === mr.l) return Br;
- ... (95 more removed lines; see GitHub link above)
+         apiVersion: Ex.apiVersion,
+         name: xx.name,
+         author: xx.ownerName,
+         description: xx.description || null,
+         keepCircleShadows: !0 === Ex.keepCircleShadows
+       }
+     }
+     const jx = "Bloxdhub",
+       Yx = "https://bloxdhub.com/shaders";
+ 
+     function Sx(xx) {
+       return `https://bloxdhub.com/workshop/${encodeURIComponent(xx)}`
+     }
+     const dx = "Screenshot generation failed.",
+       Gx = "Its screenshots couldn't be generated:";
+ 
+ ... (3 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/171.js` (Changed code · before: `L804` → after: `L277-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651dR277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-279652f531c0ebaacecfa614bec53045bffda549be58fab17aa4d84b5ac4651d) · [After (L277-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/171.js#L277-L285) · [Before (L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/171.js#L804)

```diff
-       return "off" !== Wr && (null === rr || rr.some((rr => rr.key.strict === ("strict" === Wr) && !gr(rr))))
+       return `shaderPacks/${xx}/${Ex}.json`
+     }
+ 
+     function Rx(xx, Ex, Hx, Kx) {
+       return null === Ex.renderId ? tx(xx, Ex.baselineVersion, Hx, Kx) : `${xx}/${function(xx,Ex,Hx,Kx){return`shaderPacks/${xx}/${Ex}/${Hx}-${Kx}.webp`}(Ex.packId,Ex.renderId,Hx,Kx)}`
+     }
+ 
+     function tx(xx, Ex, Hx, Kx) {
+       return `${xx}/${function(xx,Ex,Hx){return`shaderPacks/baseline/${xx}/${Ex}-${Hx}.webp`}(Ex,Hx,Kx)}`
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/172.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/172.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049)

#### 1. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/172.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/172.js#L2)

```diff
- export const ids = [172, 247];
+ export const ids = [172, 181];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L4-L10` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/172.js#L4-L7) · [Before (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/172.js#L4-L10)

```diff
-   37161: (rr, Wr, or) => {
-     or.r(Wr), or.d(Wr, {
-       CAPPED_COUNTS_VISIT_CAP: () => Vr,
-       reportCappedWasmFailure: () => Rr,
-       reportUncappedWasmFailure: () => dr,
-       reportWasmCrash: () => xr,
-       reportWasmFailure: () => Zr
+   42008: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => hx,
+       installListedShaderPack: () => px
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L12-L34` → after: `L9-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L9-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/172.js#L9-L83) · [Before (L12-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/172.js#L12-L34)

```diff
-     var mr = or(2136);
- 
-     function xr(rr) {
-       (0, mr.reportClientError)("wasm_load", rr.message, rr.code)
-     }
-     const Vr = mr.MAX_ERRORS_PER_VISIT - 4;
- 
-     function Zr(rr, Wr, or, xr) {
-       (0, mr.reportClientError)(rr, Wr, or, !1, mr.MAX_ERRORS_PER_VISIT, {
-         context: xr
-       })
-     }
- 
-     function dr(rr, Wr, or, xr) {
-       (0, mr.reportClientError)(rr, Wr, or, !1, 1 / 0, {
-         context: xr
- ... (7 more removed lines; see GitHub link above)
+     var Kx = Hx(8978),
+       rx = Hx(5315),
+       vx = Hx(1404),
+       Bx = Hx(9037),
+       ox = Hx(5312),
+       fx = Hx(5307),
+       cx = Hx(9076),
+       Tx = Hx(9060);
+     async function px(xx) {
+       const Ex = await (0, Bx.loadPageShaderPackCompiler)();
+       if (null === Ex) return {
+         kind: "failed",
+         reason: "compiler"
+       };
+       const Hx = await hx(xx, Ex);
+       return "failed" === Hx.kind ? Hx : await (0, cx.saveShaderPack)(Hx.stored, Ex) ? ((0, fx.i)(), Hx) : {
+ ... (59 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L37-L39` → after: `L86-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L86-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/172.js#L86-L88) · [Before (L37-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/172.js#L37-L39)

```diff
-   39516: (rr, Wr, or) => {
-     or.r(Wr), or.d(Wr, {
-       WasmTextureWorker: () => Fr
+   53375: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       followListingUpdates: () => Zx
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L41-L90` → after: `L90-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L90-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/172.js#L90-L114) · [Before (L41-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/172.js#L41-L90)

```diff
-     var mr = or(691),
-       xr = or(5546),
-       Vr = or(39525),
-       Zr = or.n(Vr);
- 
-     function dr() {
-       return Zr()('(()=>{var rr={d:(Wr,or)=>{for(var mr in or)rr.o(or,mr)&&!rr.o(Wr,mr)&&Object.defineProperty(Wr,mr,{enumerable:!0,get:or[mr]})},o:(rr,Wr)=>Object.prototype.hasOwnProperty.call(rr,Wr),r:rr=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(r … [truncated]
-     }
-     var Rr = or(3050),
-       gr = or(39543),
-       Xr = or(8829);
-     let nr = null;
- 
-     function Sr() {
-       return nr ??= (async () => (0, gr.b)((() => (0, Rr.F)(new URL(new URL(new or.U(or(39547)).href, globalThis.location?.href).href), (0, Xr.b)("bloxd_wasm_textures", "optional")))))().catch((rr => {
-         throw function(rr, Wr) {
- ... (34 more removed lines; see GitHub link above)
+     var Kx = Hx(142),
+       rx = Hx(25),
+       vx = Hx(1834),
+       Bx = Hx(1331),
+       ox = Hx(9037),
+       fx = Hx(5312),
+       cx = Hx(5307),
+       Tx = Hx(42008),
+       px = Hx(9076),
+       hx = Hx(5330);
+     const Px = ["apiVersion", "invalid", "errors"];
+     async function Zx(xx, Ex) {
+       const Hx = await Bx.userContextManager.getCurrentUserContext(),
+         Zx = await vx.d.getShaderPackVersions(Hx, [Ex.packId]),
+         jx = function(xx, Ex, Hx) {
+           var Kx;
+ ... (9 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L92-L94` → after: `L116-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L116-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/172.js#L116-L178) · [Before (L92-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/172.js#L92-L94)

```diff
-             url: Wr
-           } = rr[dr];
-           xr.has(Wr) || (xr.set(Wr, mr.length), mr.push(Wr)), Vr[Zr] = xr.get(Wr)
+             sourceHash: rx,
+             name: vx,
+             ownerName: Bx,
+             description: ox
+           } = Hx;
+           return rx !== Ex.sourceHash && rx !== Ex.rejectedSourceHash ? {
+             kind: "update",
+             sourceHash: rx,
+             name: vx,
+             ownerName: Bx,
+             description: ox
+           } : vx !== xx.manifest.name || Bx !== xx.manifest.author || (ox || null) !== (null !== (Kx = xx.manifest.description) && void 0 !== Kx ? Kx : null) ? {
+             kind: "rename",
+             name: vx,
+             ownerName: Bx,
+             description: ox
+ ... (47 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L96-L340` → after: `L180-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L180-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/172.js#L180-L181) · [Before (L96-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/172.js#L96-L340)

```diff
-         return {
-           sources: await Wr(mr),
-           names: or.join("\0"),
-           sourceOfName: Vr
-         }
-       }(rr, (async rr => {
-         const or = await async function(rr, Wr) {
-           const or = new AbortController,
-             mr = () => {
-               or.abort()
-             };
-           Wr.addEventListener("abort", mr);
-           try {
-             const Wr = await Promise.all(rr.map((async rr => {
-               try {
-                 const Wr = await fetch(rr, {
- ... (229 more removed lines; see GitHub link above)
+       }(xx, Ex, jx, Sx);
+       return void 0 === dx || (await (0, px.replaceShaderPack)(xx, dx, Sx) ? (null !== dx && dx.files === xx.files || (0, cx.i)(), !0) : (console.warn("Didn't apply the shader pack listing's update: the stored pack changed or couldn't be written"), JSON.stringify(await (0, hx.g)( … [truncated]
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L343` → after: `L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/172.js#L184) · [Before (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/172.js#L343)

```diff
-   39532: (rr, Wr, or) => {
+   9060: (xx, Ex, Hx) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L347` → after: `L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/172.js#L188) · [Before (L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/172.js#L347)

```diff
-       e: () => Vr
+       g: () => px
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L349-L370` → after: `L190-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L190-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/172.js#L190-L196) · [Before (L349-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/172.js#L349-L370)

```diff
-     const mr = 1024,
-       xr = 1024 * mr;
- 
-     function Vr(rr) {
-       return (rr / xr).toFixed(1)
-     }
-   },
-   39539: (rr, Wr, or) => {
-     or.d(Wr, {
-       d: () => dr,
-       g: () => Vr,
-       j: () => gr
-     });
-     var mr = or(8);
-     const xr = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;
- 
- ... (6 more removed lines; see GitHub link above)
+     var Kx = Hx(5283),
+       rx = Hx(9069),
+       vx = Hx(9076),
+       Bx = Hx(5339),
+       ox = Hx(776);
+     const fx = 100,
+       cx = ["Not implemented as constant expression", "invalid `switch` case selector value"];
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L374-L378` → after: `L200-L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L200-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/172.js#L200-L281) · [Before (L374-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/172.js#L374-L378)

```diff
-       let or = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
-       if (!(rr instanceof Error) || !Zr.test(rr.message)) return {};
-       if (!("detached" in or)) return {
-         arrayBufferDetached: "absent"
-       };
+       const Hx = null !== (Ex = xx.warnings) && void 0 !== Ex ? Ex : [],
+         Kx = xx.errors.length > 0 && 0 === xx.moreErrors && xx.errors.every((xx => null !== xx.file && cx.some((Ex => xx.message.includes(Ex))) && Hx.some((Ex => Ex.file === xx.file && Ex.line === xx.line))));
+       return Kx ? {
+         forWarnings: Kx,
+         errors: Hx,
+         warnings: []
+       } : {
+         forWarnings: Kx,
+         errors: xx.errors,
+         warnings: Hx
+       }
+     }
+ 
+     function px(xx, Ex, Hx) {
+       let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, ox.z)();
+       return hx(xx, xx.Zk(Ex, (0, Bx.shaderPackTextures)()), Hx, Kx)
+ ... (66 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L380-L383` → after: `L283-L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L283-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/172.js#L283-L339) · [Before (L380-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/172.js#L380-L383)

```diff
-         arrayBufferDetached: (0, mr.T)(null === (Wr = (0, mr.O)(or, "detached")) || void 0 === Wr ? void 0 : Wr.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
-       }
-     }
-     const Rr = 500;
+         headerVersion: (0, vx.pageShaderPackValidationVersion)(xx),
+         ok: 0 === Ex.length,
+         errors: Ex.slice(0, fx),
+         moreErrors: Math.max(0, Ex.length - fx),
+         offInStrict: Hx.offInStrict,
+         warnings: Hx.warnings
+       }
+     }
+   },
+   8978: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       A: () => vx,
+       D: () => ox,
+       G: () => Bx,
+       K: () => Kx,
+       M: () => hx,
+ ... (41 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L386-L446` → after: `L342-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L342-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/172.js#L342-L357) · [Before (L386-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/172.js#L386-L446)

```diff
-       let Wr = "[object Object]";
-       try {
-         Wr = String(rr)
-       } catch {}
-       if ("[object Object]" !== Wr) return Wr;
-       try {
-         var or, mr;
-         return null !== (or = null === (mr = JSON.stringify(rr)) || void 0 === mr ? void 0 : mr.slice(0, Rr)) && void 0 !== or ? or : Wr
-       } catch {
-         return Wr
-       }
-     }
-   },
-   39525: rr => {
-     rr.exports = function(rr, Wr, or, mr) {
-       var xr = self || window;
- ... (45 more removed lines; see GitHub link above)
+       const Ex = xx,
+         Hx = null === Ex || void 0 === Ex ? void 0 : Ex.files;
+       return "number" === typeof(null === Ex || void 0 === Ex ? void 0 : Ex.apiVersion) && "string" === typeof Ex.name && (null === Ex.author || "string" === typeof Ex.author) && (void 0 === Ex.keepCircleShadows || "boolean" === typeof Ex.keepCircleShadows) && "object" === typeof … [truncated]
+     }
+ 
+     function Zx(xx, Ex) {
+       return {
+         apiVersion: Ex.apiVersion,
+         name: xx.name,
+         author: xx.ownerName,
+         description: xx.description || null,
+         keepCircleShadows: !0 === Ex.keepCircleShadows
+       }
+     }
+     const jx = "Bloxdhub",
+       Yx = "https://bloxdhub.com/shaders";
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L449-L454` → after: `L360-L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L360-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/172.js#L360-L367) · [Before (L449-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/172.js#L449-L454)

```diff
-       return (0, mr.k)((Wr => {
-         const or = () => {
-           Wr()
-         };
-         (0, mr.s)(rr, or, or)
-       }))
+       return `https://bloxdhub.com/workshop/${encodeURIComponent(xx)}`
+     }
+     const dx = "Screenshot generation failed.",
+       Gx = "Its screenshots couldn't be generated:";
+ 
+     function ux(xx) {
+       var Ex;
+       return xx === dx || null !== (Ex = null === xx || void 0 === xx ? void 0 : xx.startsWith(Gx)) && void 0 !== Ex && Ex
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/172.js` (Changed code · before: `L458-L538` → after: `L371-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049R371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-cab169614f12dbf316686a893d4d5fc28169fca73bfab5b0f126b303767e8049) · [After (L371-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/172.js#L371-L379) · [Before (L458-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/172.js#L458-L538)

```diff
-       return (0, mr.k)(((or, xr) => {
-         const Vr = () => {
-           let rr;
-           try {
-             rr = Wr()
-           } catch (Vr) {
-             return void xr(Vr)
-           }(0, mr.s)(rr, or, xr)
-         };
-         (0, mr.s)(rr, Vr, Vr)
-       }))
-     }
- 
-     function Rr(rr) {
-       if (null === xr) return rr();
-       const Wr = dr(xr.core, rr);
- ... (65 more removed lines; see GitHub link above)
+       return `shaderPacks/${xx}/${Ex}.json`
+     }
+ 
+     function Rx(xx, Ex, Hx, Kx) {
+       return null === Ex.renderId ? tx(xx, Ex.baselineVersion, Hx, Kx) : `${xx}/${function(xx,Ex,Hx,Kx){return`shaderPacks/${xx}/${Ex}/${Hx}-${Kx}.webp`}(Ex.packId,Ex.renderId,Hx,Kx)}`
+     }
+ 
+     function tx(xx, Ex, Hx, Kx) {
+       return `${xx}/${function(xx,Ex,Hx){return`shaderPacks/baseline/${xx}/${Ex}-${Hx}.webp`}(Ex,Hx,Kx)}`
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/173.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/173.js` (43 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L4-L49` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/173.js#L4) · [Before (L4-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/173.js#L4-L49)

```diff
-   42026: (rr, Wr, or) => {
-     or.d(Wr, {
-       e: () => dr,
-       h: () => Rr
-     });
-     var mr = or(39543),
-       xr = or(42030),
-       Vr = or(5356),
-       Zr = or(2770);
- 
-     function dr() {
-       (0, Zr.k)() && (0, mr.j)()
-     }
- 
-     function Rr() {
-       (0, Vr.i)() && (0, xr.f)()
- ... (30 more removed lines; see GitHub link above)
+   9104: (xx, Ex, Hx) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L53-L58` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/173.js#L8-L9) · [Before (L53-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/173.js#L53-L58)

```diff
-       k: () => ar,
-       l: () => Nr,
-       p: () => Qr,
-       r: () => Ur,
-       t: () => Dr,
-       u: () => Kr
+       i: () => jx,
+       k: () => Gx
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L60-L70` → after: `L11-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L11-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/173.js#L11-L21) · [Before (L60-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/173.js#L60-L70)

```diff
-     var mr = or(3042),
-       xr = or(3063),
-       Vr = or(39543),
-       Zr = or(8829),
-       dr = or(6820),
-       Rr = or(42030);
-     let gr = null,
-       Xr = !1;
-     const nr = new Map,
-       Sr = new Map;
-     let Er = null;
+     var Kx = Hx(76),
+       rx = Hx(9112),
+       vx = Hx(6256),
+       Bx = Hx(1670),
+       ox = Hx(4667),
+       fx = Hx(1311),
+       cx = Hx.n(fx),
+       Tx = Hx(1662),
+       px = Hx(2185),
+       hx = Hx(9095),
+       Px = Hx(1482);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L73-L118` → after: `L24-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L24-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/173.js#L24-L41) · [Before (L73-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/173.js#L73-L118)

```diff
-       const Wr = Wr => rr.filter((rr => nr.get(rr)?.state === Wr)).length,
-         or = Wr("compiled");
-       return or > 0 && or === rr.length ? "compiled" : or + Wr("compiling") > 0 ? "compiling" : "none"
-     }
- 
-     function Nr() {
-       return Er ?? Br([...nr.keys()])
-     }
- 
-     function Ur(rr, Wr, or) {
-       if (null === gr) gr = lr(rr, Wr, or?.memoryMaximumBytes);
-       else if (function(rr, Wr, or) {
-           Wr !== rr.build ? console.warn(`Bloxd wasm: ${Wr.name} was asked for after ${rr.build.name} started loading, which this thread keeps`) : or.name !== rr.workers.name && console.warn(`Bloxd wasm: ${or.name} was asked for workers after ${rr.workers.name}, which this thread … [truncated]
-         }(gr, rr, Wr), gr.recycled && null !== gr.pn.compiled) return gr = pr(gr.build, gr.workers, gr.pn.compiled, or?.memoryMaximumBytes ?? gr.memoryMaximumBytes), gr.loaded;
-       return or?.reloadFailedDownload && !Xr && (0, mr.cb)() && (Xr = !0, gr = lr(gr.build, gr.workers, gr.memoryMaximumBytes)), gr.loaded
-     }
- ... (30 more removed lines; see GitHub link above)
+       let {
+         label: Ex,
+         onClick: Hx,
+         checked: Kx,
+         circleInfoText: rx,
+         className: ox,
+         disabled: fx,
+         note: Tx
+       } = xx;
+       return (0, Px.jsxs)("div", {
+         "aria-disabled": fx || void 0,
+         "data-pad-focusable": !0,
+         className: cx()("SettingBox CheckboxContainer", {
+           [ox]: ox,
+           SettingBoxDisabled: fx
+         }),
+ ... (2 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L120-L121` → after: `L43-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L43-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/173.js#L43-L67) · [Before (L120-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/173.js#L120-L121)

```diff
-         recycled: !1
-       }
+         children: [(0, Px.jsxs)("div", {
+           className: "CheckboxInputAndText",
+           children: [(0, Px.jsx)("label", {
+             className: "CheckboxClickableLabel",
+             children: (0, Px.jsx)(vx.d, {
+               className: "SettingsCheckbox",
+               checked: Kx,
+               disabled: fx,
+               onChange: () => {}
+             })
+           }), (0, Px.jsxs)("div", {
+             className: "CheckboxText",
+             children: [Ex, rx && (0, Px.jsx)("span", {
+               onClick: xx => xx.stopPropagation(),
+               children: (0, Px.jsx)(Bx.d, {
+                 className: "SettingsTextInputCircleInfo",
+ ... (9 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L125` → after: `L71-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L71-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/173.js#L71-L94) · [Before (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/173.js#L125)

```diff
-       if (null === gr) return (0, xr.k)((rr => {
+       let {
+         name: Ex,
+         onChange: Hx,
+         min: rx,
+         max: vx,
+         step: ox,
+         initValue: fx,
+         circleInfoText: Tx,
+         format: px,
+         formatLabel: hx = px,
+         className: Zx,
+         padStep: jx,
+         disabled: Yx = !1,
+         selectableMax: Sx,
+         cappedNote: Gx,
+         cappedNoteOnPush: ux = !1,
+ ... (8 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L127-L201` → after: `L96-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L96-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/173.js#L96-L142) · [Before (L127-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/173.js#L127-L201)

```diff
-       }));
-       if (!gr.recycled && (0, mr.ab)()) {
-         const {
-           build: Wr,
-           workers: or,
-           pn: mr
-         } = gr, xr = rr ?? gr.memoryMaximumBytes;
-         gr = null === mr.compiled ? lr(Wr, or, xr) : pr(Wr, or, mr.compiled, xr)
-       }
-       return gr.loaded
-     }
- 
-     function Lr(rr, Wr) {
-       if (null !== gr) return (0, xr.i)([]);
-       const or = rr.filter((rr => !nr.has(rr.name))).map((rr => {
-         const or = new AbortController,
- ... (59 more removed lines; see GitHub link above)
+       }), [Sx]);
+       const Dx = void 0 !== Sx && Sx < vx,
+         Fx = Dx ? {
+           "--slider-selectable": (Sx - rx) / (vx - rx)
+         } : void 0,
+         Xx = Dx && Gx && (!ux || nx) ? Gx : ax,
+         qx = (0, Px.jsxs)("div", {
+           className: "SliderText",
+           children: [`${Ex}: ${hx?hx(Ax):Ax}`, Tx && (0, Px.jsx)(Bx.d, {
+             className: "SettingsTextInputCircleInfo",
+             hoverInfo: Tx
+           })]
+         });
+       return (0, Px.jsxs)("div", {
+         className: cx()("SettingBox SettingsSliderDiv", {
+           [Zx]: Zx,
+ ... (31 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L205` → after: `L147-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L147-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/173.js#L147-L148) · [Before (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/173.js#L205)

```diff
-       return Sr.get(rr)
+       var Ex;
+       return (null !== (Ex = String(xx).split(".")[1]) && void 0 !== Ex ? Ex : "").length
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L209-L218` → after: `L152-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L152-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/173.js#L152-L211) · [Before (L209-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/173.js#L209-L218)

```diff
-       let Wr = performance.now();
-       const or = nr.get(rr.name);
-       nr.delete(rr.name);
-       const mr = !0 === or?.downloaded ? or : void 0;
-       return void 0 !== or && void 0 === mr && or.cancel.abort(), (0, xr.k)(((or, Zr) => {
-         const dr = (mr, xr) => {
-             Sr.set(rr.name, {
-               path: xr,
-               ms: performance.now() - Wr
-             }), or(mr)
+       let {
+         value: Ex,
+         min: Hx,
+         max: vx,
+         step: Bx,
+         onChange: ox,
+         orientation: fx,
+         reverse: cx,
+         setIsChanging: Tx,
+         tooltip: px,
+         labels: Zx,
+         handleLabel: jx,
+         format: dx,
+         onChangeStart: Gx,
+         onChangeComplete: ux,
+         padStep: ax,
+ ... (44 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L221-L229` → after: `L214-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L214-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/173.js#L214-L217) · [Before (L221-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/173.js#L221-L229)

```diff
-             (0, xr.s)(Cr(rr, "load", {}, (() => {
-               (0, Vr.f)() && (Wr = performance.now())
-             })), (rr => {
-               let {
-                 module: Wr,
-                 path: or
-               } = rr;
-               dr(Wr, or)
-             }), Zr)
+             Hx || document.hasFocus() || Kx()
+           },
+           Bx = xx => {
+             Hx || xx.buttons !== 1 << [0, 2, 1][xx.button] || Kx()
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L231-L234` → after: `L219-L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L219-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/173.js#L219-L270) · [Before (L231-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/173.js#L231-L234)

```diff
-         void 0 === mr ? Rr() : (0, xr.s)(mr.compiled, (rr => {
-           dr(rr, "ahead")
-         }), Rr)
-       }))
+         return Ex.addEventListener("touchstart", rx, !0), Ex.addEventListener("touchend", rx, !0), Ex.addEventListener("touchcancel", rx, !0), window.addEventListener("blur", vx), document.addEventListener("mousedown", Bx, !0), () => {
+           Ex.removeEventListener("touchstart", rx, !0), Ex.removeEventListener("touchend", rx, !0), Ex.removeEventListener("touchcancel", rx, !0), window.removeEventListener("blur", vx), document.removeEventListener("mousedown", Bx, !0), document.removeEventListener("mousemove",  … [truncated]
+         }
+       }), []);
+       const Fx = (0, Kx.useRef)(!1);
+       return (0, hx.f)(Ax, {
+         adjust: xx => {
+           if (Rx) return;
+           const Kx = null !== ax && void 0 !== ax ? ax : Math.max(Bx, Math.round((vx - Hx) / 20 / Bx) * Bx),
+             rx = Qx(Ex + xx * Kx * (cx ? -1 : 1));
+           rx !== Ex && (null === Gx || void 0 === Gx || Gx(), ox(rx), null === ux || void 0 === ux || ux())
+         },
+         setFraction: xx => {
+           if (Rx) return;
+           const Kx = Qx(Hx + (cx ? 1 - xx : xx) * (vx - Hx));
+           Kx !== Ex && (Fx.current || (Fx.current = !0, null === Gx || void 0 === Gx || Gx()), ox(Kx))
+ ... (36 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L236-L240` → after: `L272-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L272-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/173.js#L272-L279) · [Before (L236-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/173.js#L236-L240)

```diff
-     async function ar(rr, Wr) {
-       const {
-         module: or
-       } = await Cr(rr, "optional", {
-         retries: Wr
+     async function Gx() {
+       const xx = Tx.NotificationProvider.showPromptPopup({
+         title: "settingsMenu:reloadPagePopupTitle",
+         subtitle: "settingsMenu:reloadPagePopupSubtitle",
+         confirmText: "settingsMenu:reloadPagePopupConfirm",
+         confirmTooltip: "",
+         cancelText: "general:cancel",
+         cancelTooltip: ""
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L242` → after: `L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/173.js#L281) · [Before (L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/173.js#L242)

```diff
-       return or
+       !0 === await xx.getResult() && (0, px.reloadBloxd)()
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L244-L266` → after: `L283-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L283-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/173.js#L283-L306) · [Before (L244-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/173.js#L244-L266)

```diff
-     async function Cr(rr, Wr) {
-       let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
-         mr = arguments.length > 3 ? arguments[3] : void 0;
-       const xr = () => (mr?.(), (0, Rr.c)(rr, (0, Zr.b)(rr.name, Wr), or));
-       return await ("optional" === Wr ? (0, Vr.d)(xr) : (0, Vr.b)(xr))
-     }
-   },
-   42011: (rr, Wr, or) => {
-     or.d(Wr, {
-       b: () => xr,
-       d: () => mr
-     });
-     const mr = {
-       name: "bloxd_wasm_workers",
-       url: function() {
-         return new or.U(or(42014))
- ... (7 more removed lines; see GitHub link above)
+ 
+     function ux(xx) {
+       let {
+         label: Ex,
+         options: Hx,
+         value: Kx,
+         onChange: rx,
+         circleInfoText: vx
+       } = xx;
+       return (0, Px.jsxs)("div", {
+         className: "SettingBox SegmentedSettingRow",
+         children: [(0, Px.jsxs)("div", {
+           className: "SliderText",
+           children: [Ex, vx && (0, Px.jsx)(Bx.d, {
+             className: "SettingsTextInputCircleInfo",
+             hoverInfo: vx
+ ... (8 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L269-L274` → after: `L309-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L309-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/173.js#L309-L311) · [Before (L269-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/173.js#L269-L274)

```diff
-   39543: (rr, Wr, or) => {
-     or.d(Wr, {
-       b: () => Rr,
-       d: () => gr,
-       f: () => Xr,
-       j: () => Vr
+   9081: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       default: () => sx
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L276-L277` → after: `L313-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L313-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/173.js#L313-L340) · [Before (L276-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/173.js#L276-L277)

```diff
-     var mr = or(3063);
-     let xr = null;
+     var Kx = Hx(76),
+       rx = Hx(1857),
+       vx = Hx(8978),
+       Bx = Hx(444),
+       ox = Hx(468),
+       fx = Hx(1873),
+       cx = Hx(1781),
+       Tx = Hx(1845),
+       px = Hx(1772),
+       hx = Hx(1670),
+       Px = Hx(1957),
+       Zx = Hx(4559),
+       jx = Hx(5129),
+       Yx = Hx(6449),
+       Sx = Hx(1326),
+       dx = Hx(1834),
+ ... (12 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L279-L286` → after: `L342-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L342-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/173.js#L342-L366) · [Before (L279-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/173.js#L279-L286)

```diff
-     function Vr() {
-       if (null === xr) {
-         const rr = (0, mr.k)((rr => {
-           rr()
-         }));
-         xr = {
-           core: rr,
-           optional: rr
+     function Dx(xx) {
+       let {
+         details: Ex,
+         owner: Hx,
+         onChanged: rx
+       } = xx;
+       const {
+         t: Bx
+       } = (0, ux.J)(), ox = (0, Tx.useNavigatePreserveSearch)(), {
+         userContext: fx
+       } = (0, Sx.c)(), [hx, Px] = (0, Kx.useState)(!1), [Zx, jx] = (0, Kx.useState)(null), [Yx, Gx] = (0, Kx.useState)(!1), {
+         packId: ax,
+         name: Rx,
+         description: Dx,
+         live: Fx
+       } = Ex;
+ ... (9 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L292-L311` → after: `L516-L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L516-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/173.js#L516-L592) · [Before (L292-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/173.js#L292-L311)

```diff
-       return (0, mr.k)((Wr => {
-         const or = () => {
-           Wr()
-         };
-         (0, mr.s)(rr, or, or)
-       }))
-     }
- 
-     function dr(rr, Wr) {
-       return (0, mr.k)(((or, xr) => {
-         const Vr = () => {
-           let rr;
-           try {
-             rr = Wr()
-           } catch (Vr) {
-             return void xr(Vr)
- ... (4 more removed lines; see GitHub link above)
+       let {
+         item: Ex
+       } = xx;
+       const {
+         t: Hx
+       } = (0, ux.J)(), [rx] = (0, Ix.i)(), [Bx, ox] = (0, Kx.useState)(rx), [fx, cx] = (0, Kx.useState)(!1), [Tx, px] = (0, Kx.useState)(!1), {
+         s3Url: hx
+       } = Vx.clientSideServerUrls, {
+         width: Px,
+         height: Zx
+       } = vx.w.large, jx = (0, vx.z)(hx, Ex, Bx, "large"), {
+         renderVersion: Yx
+       } = Ex;
+       return (0, nx.jsxs)("div", {
+         className: "ShaderPackPreviews",
+         children: [(0, nx.jsx)(yx.e, {
+ ... (61 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L315-L317` → after: `L596-L626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L596-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/173.js#L596-L626) · [Before (L315-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/173.js#L315-L317)

```diff
-       if (null === xr) return rr();
-       const Wr = dr(xr.core, rr);
-       return xr.core = Zr(Wr), Wr
+       let {
+         fullUrl: Ex,
+         largeUrl: Hx,
+         alt: rx,
+         onClose: vx
+       } = xx;
+       const Bx = (0, Kx.useRef)(null);
+       return (0, qx.t)("popup", Bx, vx), (0, Kx.useEffect)((() => {
+         function xx(xx) {
+           "Escape" === xx.key && (xx.stopPropagation(), vx())
+         }
+         return window.addEventListener("keydown", xx, !0), () => {
+           window.removeEventListener("keydown", xx, !0)
+         }
+       }), [vx]), (0, Fx.createPortal)((0, nx.jsxs)("div", {
+         ref: Bx,
+ ... (15 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L321-L343` → after: `L631-L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L631-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/173.js#L631-L641) · [Before (L321-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/173.js#L321-L343)

```diff
-       if (null === xr) return rr();
-       const Wr = xr.optional,
-         or = dr((0, mr.k)((rr => {
-           const or = () => {
-               rr()
-             },
-             Vr = () => {
-               (0, mr.s)((0, mr.k)((rr => {
-                 const Wr = () => {
-                   const or = xr?.core;
-                   if (void 0 === or) return void rr();
-                   const Vr = () => {
-                     xr?.core === or ? rr() : Wr()
-                   };
-                   (0, mr.s)(or, Vr, Vr)
-                 };
- ... (7 more removed lines; see GitHub link above)
+       let {
+         item: Ex,
+         packUrl: Hx,
+         baselineUrl: rx
+       } = xx;
+       const {
+         t: Bx
+       } = (0, ux.J)(), [ox, fx] = (0, Kx.useState)(50), cx = (0, Kx.useRef)(!1), Tx = (0, Kx.useRef)(null), {
+         width: px,
+         height: hx
+       } = vx.w.large;
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L345-L368` → after: `L643-L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L643-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/173.js#L643-L645) · [Before (L345-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/173.js#L345-L368)

```diff
-     function Xr() {
-       return null !== xr
-     }
-   },
-   8829: (rr, Wr, or) => {
-     or.d(Wr, {
-       b: () => Zr
-     });
-     var mr = or(3050);
-     const xr = {
-       bloxd_wasm: () => "a4c8704d29adfe0267e0d96530255885e198ec98940fa77e2aada430fbeacac3",
-       bloxd_wasm_client: () => "f830db2978ff6e58442eac4451b738b397013b41d2ea31cf3e49b66e2805757c",
-       bloxd_wasm_workers: () => "d1c52f34cc3f61aa7fae0ff5a866b0c43048422278f6387b9b910ac365b42b1f",
-       bloxd_wasm_models: () => "cc7a643c5649f6b29d2909e5d466e4576ce85365d3a693d25aa54e80e84a7952",
-       bloxd_wasm_webgpu: () => "a9b512bc8af0c995dd60b7c6475234bc72ddbdb19cc863e7885f074154aa799a",
-       bloxd_wasm_webgl: () => "aab589f7da56b5d09194fde2394bf9858eba8dac450560cf446b6d334cb0810e",
- ... (8 more removed lines; see GitHub link above)
+       function Px(xx) {
+         fx((Ex => (0, Xx.g)(Ex + xx, 0, 100)))
+       }
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L370-L375` → after: `L647-L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L647-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/173.js#L647-L653) · [Before (L370-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/173.js#L370-L375)

```diff
-     function Zr(rr, Wr) {
-       const or = Object.prototype.hasOwnProperty.call(xr, rr) ? xr[rr]() : void 0;
-       if (void 0 !== or) return {
-         sha256: or,
-         onMismatch: () => {
-           (0, Vr.n)(rr, Wr)
+       function Zx(xx) {
+         const Ex = xx.currentTarget.getBoundingClientRect();
+         fx((0, Xx.g)((xx.clientX - Ex.left) / Ex.width * 100, 0, 100))
+       }
+       return (0, gx.f)(Tx, {
+         adjust: xx => {
+           Px(xx * Jx)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L377-L401` → after: `L655-L713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L655-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/173.js#L655-L713) · [Before (L377-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/173.js#L377-L401)

```diff
-         onReloaded: () => {
-           (0, Vr.n)(rr, "reload")
-         }
-       };
-       throw new mr.i(`${rr} has no release digest, so this build refuses it`)
-     }
-   },
-   42037: (rr, Wr, or) => {
-     or.d(Wr, {
-       b: () => Xr,
-       e: () => nr,
-       h: () => gr,
-       k: () => Rr
-     });
-     var mr = or(3054),
-       xr = or(3050),
- ... (9 more removed lines; see GitHub link above)
+         setFraction: xx => {
+           fx(100 * xx)
+         },
+         endDrag: () => {}
+       }), (0, nx.jsxs)(Ux.b, {
+         level: 3,
+         surface: "raised",
+         ref: Tx,
+         className: "ShaderPackCompare",
+         "data-pad-slider": "",
+         "data-pad-focusable": "",
+         role: "slider",
+         tabIndex: 0,
+         "aria-label": Bx("shaderPackListing:compare"),
+         "aria-valuemin": 0,
+         "aria-valuemax": 100,
+ ... (43 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L406-L409` → after: `L718-L730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L718-L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/173.js#L718-L730) · [Before (L406-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/173.js#L406-L409)

```diff
-       const Wr = rr.url();
-       (0, Vr.j)(Wr), Zr.set(Wr.href, {
-         url: Wr,
-         replace: !0
+       let {
+         side: Ex,
+         onClick: Hx,
+         children: Kx
+       } = xx;
+       return (0, nx.jsx)("button", {
+         type: "button",
+         className: `ShaderPackStageButton ${Ex}`,
+         onClick: Hx,
+         children: (0, nx.jsx)("span", {
+           className: "ShaderPackStageButtonFace SmallTextBold",
+           children: Kx
+         })
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L413-L417` → after: `L746-L760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L746-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/173.js#L746-L760) · [Before (L413-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/173.js#L413-L417)

```diff
-     function Xr() {
-       let rr = 0;
-       for (const {
-           url: Wr,
-           replace: or
+     function Nx(xx) {
+       const {
+         userContext: Ex
+       } = (0, Sx.c)(), [rx, vx] = (0, Kx.useState)(null), [Bx, ox] = (0, Kx.useState)(!1), [fx, cx] = (0, Kx.useState)(!1), [Tx, px] = (0, Kx.useState)(null), hx = null === xx || void 0 === xx ? void 0 : xx.packId, Px = null === xx || void 0 === xx ? void 0 : xx.sourceHash;
+       return (0, Kx.useEffect)((() => {
+         if (ox(!1), px(null), void 0 === hx) return;
+         let xx = !1;
+         return Promise.all([(0, Gx.hasUsableWebGpuAdapter)(), (0, ix.g)()]).then((Ex => {
+           let [Hx, Kx] = Ex;
+           var rx;
+           xx || (vx(Hx), ox((null === Kx || void 0 === Kx || null === (rx = Kx.listing) || void 0 === rx ? void 0 : rx.packId) === hx && Kx.listing.sourceHash === Px))
+         })).catch((Ex => {
+           console.error("Failed to check whether this shader pack can be used", Ex), xx || vx(!1)
+         })), () => {
+           xx = !0
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L419-L437` → after: `L762-L769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L762-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/173.js#L762-L769) · [Before (L419-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/173.js#L419-L437)

```diff
-         of Zr.values())(0, Vr.f)(Wr, or) && rr++;
-       return {
-         due: Zr.size - rr,
-         filledBefore: rr
-       }
-     }
- 
-     function nr() {
-       return dr ??= async function() {
-         const rr = {
-           downloaded: 0,
-           failed: 0
-         };
-         for (const [or, {
-             url: dr,
-             replace: Rr
- ... (3 more removed lines; see GitHub link above)
+       }), [hx, Px]), {
+         webGpuUsable: rx,
+         inUse: Bx,
+         busy: fx,
+         errorKey: Tx,
+         use: () => {
+           null !== xx && async function(xx) {
+             cx(!0), px(null);
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L439-L443` → after: `L771-L783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L771-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/173.js#L771-L783) · [Before (L439-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/173.js#L439-L443)

```diff
-               await (0, xr.G)(dr, {
-                 priority: "low",
-                 cache: Rr ? "reload" : "default",
-                 keep: !1
-               })
+               const {
+                 installListedShaderPack: Kx
+               } = await Promise.all([Hx.e(104), Hx.e(174), Hx.e(175), Hx.e(181)]).then((() => Hx(42008))), rx = await Kx({
+                 packId: xx.packId,
+                 sourceHash: xx.sourceHash,
+                 name: xx.name,
+                 ownerName: xx.ownerName,
+                 description: xx.description
+               });
+               if ("failed" === rx.kind) return void px(zx[rx.reason]);
+               ox(!0), dx.d.recordShaderPackDownload(Ex, xx.packId).catch((xx => {
+                 console.error("Failed to count a shader pack's download", xx)
+               })), (0, Lx.k)()
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L445-L446` → after: `L785-L787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L785-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/173.js#L785-L787) · [Before (L445-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/173.js#L445-L446)

```diff
-               console.warn(`Bloxd wasm: ${or} didn't download for the HTTP cache: its next load takes its copy again: ${(0,mr.f)(Wr)}`), rr.failed++;
-               continue
+               console.error("Failed to use the shader pack", Kx), px("shaderPack:unexpectedError")
+             } finally {
+               cx(!1)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L448-L477` → after: `L789-L790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L789-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/173.js#L789-L790) · [Before (L448-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/173.js#L448-L477)

```diff
-             Zr.delete(or), (0, Vr.n)(dr, Rr), rr.downloaded++
-           } return rr
-       }().finally((() => {
-         dr = null
-       })), dr
-     }
-   },
-   42040: (rr, Wr, or) => {
-     or.d(Wr, {
-       e: () => nr,
-       f: () => Nr,
-       j: () => Er,
-       l: () => Sr,
-       n: () => Ur
-     });
-     const mr = "bloxd-wasmDownloaded",
- ... (14 more removed lines; see GitHub link above)
+           }(xx)
+         }
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/173.js` (Changed code · before: `L481-L486` → after: `L794-L826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fdR794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed81d72c21428901ad62e20a981ce6ee72fd8729c2c3638c2f0ddace003b62fd) · [After (L794-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/173.js#L794-L826) · [Before (L481-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/173.js#L481-L486)

```diff
-     function Rr(rr, Wr, or) {
-       try {
-         localStorage.setItem(rr, JSON.stringify(Wr.slice(-Vr)))
-       } catch (mr) {
-         console.warn(`Bloxd wasm: ${or}`, mr)
-       }
+     function Cx(xx) {
+       let {
+         packUse: Ex
+       } = xx;
+       const {
+         t: Hx
+       } = (0, ux.J)(), {
+         webGpuUsable: Kx,
+         inUse: rx,
+         busy: vx,
+         errorKey: Bx,
+         use: ox
+       } = Ex, fx = (0, Wx.d)(), cx = rx && !fx;
+       return (0, nx.jsxs)("div", {
+         className: "ShaderPackUse",
+         children: [(0, nx.jsxs)(px.m, {
+ ... (17 more added lines; see GitHub link above)
```
