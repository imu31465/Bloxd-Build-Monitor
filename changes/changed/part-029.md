# Changed — Bundle Modifications Report (Part 029 / 098)

- **Updated at**: `2026-12-15T01:45 JST`
- **Part**: `29 / 98` (**307** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 028](part-028.md) · [Part 030 →](part-030.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/200.js` (bvbs3a.145410a6 → wzxp2c.0107583b · continued)

- **File**: `bundles/bloxd.io/chunks/js/200.js` (62 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f)

#### 30. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L174-L175` → after: `L397-L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L397-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/200.js#L397-L406) · [Before (L174-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/200.js#L174-L175)

```diff
-     function ux(xx, Ex) {
-       return Rx(xx).some((xx => tx(xx, Ex)))
+     function ip(pp) {
+       let op = () => {};
+       const gp = () => {
+         op = (0, Bp.d)((op => {
+           op.timeRemaining() < jp ? gp() : pp()
+         }))
+       };
+       return gp(), () => {
+         op()
+       }
```

#### 31. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L179` → after: `L410-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L410-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/200.js#L410-L418) · [Before (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/200.js#L179)

```diff
-       return Rx(xx).some((xx => {
+       let gp = () => {},
+         Zp = null;
+       const Tp = () => {
+         gp = pp((() => {
+           const pp = (0, Ip.f)();
+           null !== pp ? (Zp = pp, op(pp)) : gp = (0, Ip.w)(Tp)
+         }))
+       };
+       return Tp(), () => {
```

#### 32. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L181-L182` → after: `L420-L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L420-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/200.js#L420-L421) · [Before (L181-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/200.js#L181-L182)

```diff
-         return xx.getBoundingClientRect().bottom > Ex.top && 0 !== (null === (Hx = xx.closest(`.${ox.h}-exit`)) || void 0 === Hx ? void 0 : Hx.getBoundingClientRect().height) && tx(xx, Ex)
-       }))
+         gp(), null === (pp = Zp) || void 0 === pp || pp()
+       }
```

#### 33. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L185-L186` → after: `L424-L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L424-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/200.js#L424-L438) · [Before (L185-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/200.js#L185-L186)

```diff
-     function Rx(xx) {
-       return Array.from(xx.querySelectorAll(`:scope > .${ox.h} .NotificationToast`))
+     function rp(pp, op) {
+       return Up((op => function(pp, op) {
+         let gp, Zp = !1,
+           Tp = () => {};
+         const zp = () => {
+           if (Zp) return;
+           const Op = pp.pollMsUntilIdle();
+           Op > 0 ? gp = setTimeout(zp, Op) : Tp = (0, Bp.d)((gp => {
+             Zp || (gp.timeRemaining() < jp || pp.pollMsUntilIdle() > 0 ? zp() : op())
+           }))
+         };
+         return zp(), () => {
+           Zp = !0, clearTimeout(gp), Tp()
+         }
+       }(pp, op)), op)
```

#### 34. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L190-L192` → after: `L442-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L442-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/200.js#L442-L511) · [Before (L190-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/200.js#L190-L192)

```diff
-       const Hx = xx.getBoundingClientRect(),
-         Kx = new DOMMatrixReadOnly(getComputedStyle(xx).transform).m41;
-       return Hx.width > 0 && Ex.left < Hx.right - Kx + fx && Ex.right > Hx.left - Kx - fx
+       let {
+         drawsOnShow: gp = !1,
+         keepsWatching: Bp = !1
+       } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const Ip = gp || Bp,
+         lp = (0, Tp.k)(),
+         [bp, jp] = (0, Zp.useState)((() => lp.shown || !Ip && Op.b.get("isAppSkipped"))),
+         [qp, ip] = (0, Zp.useState)(!1);
+       return (0, Zp.useEffect)((() => {
+         if (bp) return;
+         let gp, Zp = !1,
+           Tp = () => {},
+           qp = performance.now(),
+           Up = () => {},
+           dp = !Ip,
+           Vp = null,
+ ... (54 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L194-L198` → after: `L513-L567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L513-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/200.js#L513-L567) · [Before (L194-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/200.js#L194-L198)

```diff
-     const Ax = {
-       top: null,
-       bottom: null,
-       belowToasts: null
-     };
+   },
+   11741: (pp, op, gp) => {
+     gp.d(op, {
+       A: () => bp,
+       B: () => jp,
+       e: () => zp,
+       h: () => Dp,
+       j: () => Bp,
+       k: () => ap,
+       l: () => Op,
+       o: () => Tp,
+       p: () => Zp,
+       t: () => qp,
+       x: () => lp,
+       y: () => Ip
+     });
+ ... (39 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L200-L212` → after: `L569-L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L569-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/200.js#L569-L572) · [Before (L200-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/200.js#L200-L212)

```diff
-     function bx(xx) {
-       let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xx,
-         Hx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-         rx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       const [ox, cx] = (0, Kx.useState)(Ax), Tx = (0, Kx.useRef)(null);
-       return (0, Kx.useLayoutEffect)((() => {
-         if (!xx) return;
-         const Kx = new ResizeObserver((() => {
-           Rx()
-         }));
-         Kx.observe(xx), Ex && Ex !== xx && Kx.observe(Ex);
-         let ox = [],
-           hx = null;
+     function jp() {
+       const pp = (0, Ip.n)("wheelClosedDraw");
+       return "zero" === pp || "off" === pp ? pp : "nearZero"
+     }
```

#### 37. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L214-L218` → after: `L574-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L574-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/200.js#L574-L637) · [Before (L214-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/200.js#L214-L218)

```diff
-         function Sx(xx, Ex, Hx) {
-           cx((Kx => Kx.top === xx && Kx.bottom === Ex && Kx.belowToasts === Hx ? Kx : {
-             top: xx,
-             bottom: Ex,
-             belowToasts: Hx
+     function qp(pp, op) {
+       const [gp, Ip] = (0, Zp.useState)(!1), [qp, Cp] = (0, Zp.useState)(!1), [ip, Up] = (0, Zp.useState)(null), [rp, dp] = (0, Zp.useState)(0), Vp = (0, Zp.useRef)(null), vp = (0, Zp.useRef)(pp);
+       vp.current = pp;
+       const Sp = (0, Zp.useRef)(op);
+       Sp.current = op;
+       const Rp = (0, Zp.useRef)(!1),
+         Fp = (0, Zp.useCallback)((() => {
+           Rp.current && (Rp.current = !1, (0, Bp.k)(vp.current))
+         }), []);
+       (0, Zp.useEffect)((() => Fp), [Fp]);
+       const Ap = (0, Zp.useCallback)((pp => {
+         const op = Vp.current;
+         Rp.current = !0, (0, Bp.u)(pp, vp.current, null !== op), null !== op && (op(), dp((pp => pp + 1))), Ip(!0)
+       }), []);
+       return (0, Zp.useEffect)((() => {
+         const pp = jp();
+ ... (48 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L222` → after: `L660-L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L660-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/200.js#L660-L684) · [Before (L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/200.js#L222)

```diff
-         function ax(xx) {
+     function Op() {
+       const pp = (0, zp.h)("shopInfo"),
+         [, op] = (0, Zp.useState)((() => (0, Tp.d)(pp)));
+       return (0, zp.g)("shopInfo", (pp => {
+         op((0, Tp.d)(pp))
+       })), !(0, Tp.d)(pp)
+     }
+   },
+   11691: (pp, op, gp) => {
+     gp.d(op, {
+       b: () => zp,
+       d: () => Op,
+       g: () => Dp,
+       i: () => Tp
+     });
+     var Zp = gp(11696);
+ ... (9 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L224-L225` → after: `L686-L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L686-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/200.js#L686-L691) · [Before (L224-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/200.js#L224-L225)

```diff
-           const rx = null !== (Hx = null === Ex || void 0 === Ex || null === (Kx = Ex.offsetParent) || void 0 === Kx ? void 0 : Kx.getBoundingClientRect().top) && void 0 !== Hx ? Hx : 0;
-           return Math.ceil(xx + fx / 2) - Math.round(rx)
+           op.push({
+             kind: "customButton",
+             id: zp.id,
+             icon: zp.icon,
+             description: zp.description
+           })
```

#### 40. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L227-L251` → after: `L693-L708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L693-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/200.js#L693-L708) · [Before (L227-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/200.js#L227-L251)

```diff
- 
-         function Rx() {
-           var Ex;
-           const vx = xx.getBoundingClientRect(),
-             Bx = Math.ceil(vx.bottom),
-             cx = function() {
-               var xx, Ex;
-               const Hx = Zx.map((xx => document.querySelector(xx))).filter((xx => null !== xx));
-               hx = rx ? document.querySelector(Yx) : null;
-               const vx = null === (xx = hx) || void 0 === xx ? void 0 : xx.closest(jx),
-                 Bx = null === (Ex = hx) || void 0 === Ex ? void 0 : Ex.closest(`.${px}`);
-               return ox = Gx(Kx, ox, hx && vx && Bx ? [...Hx, hx, vx, Bx] : Hx), Hx
-             }(),
-             Tx = function(xx) {
-               if (!hx) return null;
-               const Ex = hx.getBoundingClientRect();
- ... (9 more removed lines; see GitHub link above)
+         return op
+       },
+       zp = pp => pp.length >= 2,
+       Op = pp => "specialAction" !== pp.kind,
+       Dp = (pp, op) => {
+         if (null === pp || null === op) return pp === op;
+         if (pp.kind !== op.kind) return !1;
+         switch (pp.kind) {
+           case "reload":
+             return !0;
+           case "specialAction":
+             return pp.action === op.action;
+           case "customButton":
+             return pp.id === op.id && pp.icon === op.icon;
+           case "touchButton":
+             return pp.label === op.label
```

#### 41. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L254-L258` → after: `L843-L898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L843-L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/200.js#L843-L898) · [Before (L254-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/200.js#L254-L258)

```diff
-         const tx = setInterval(Rx, dx);
-         Rx(), window.addEventListener("resize", Rx);
-         const Ax = (0, Bx.p)(vx.h, Rx);
-         return () => {
-           Tx.current = null, Kx.disconnect(), clearInterval(tx), window.removeEventListener("resize", Rx), Ax()
+         const zp = (0, Zp.useRef)(null);
+         (0, Zp.useEffect)((() => {
+           const op = pp.current,
+             Zp = zp.current;
+           op !== Zp && (Zp && Tp.get(Zp) === gp && Tp.delete(Zp), zp.current = op, op && Tp.set(op, gp))
+         })), (0, Zp.useEffect)((() => () => {
+           const pp = zp.current;
+           pp && Tp.get(pp) === gp && Tp.delete(pp), zp.current = null
+         }), [])
+       }
+   },
+   11806: (pp, op, gp) => {
+     gp.d(op, {
+       e: () => Op,
+       f: () => ap,
+       j: () => Dp
+ ... (40 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L260-L264` → after: `L900-L931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L900-L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/200.js#L900-L931) · [Before (L260-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/200.js#L260-L264)

```diff
-       }), [xx, Ex, Hx, rx]), (0, Kx.useLayoutEffect)((() => {
-         var xx;
-         null === (xx = Tx.current) || void 0 === xx || xx.call(Tx)
-       }), [ox.top, ox.belowToasts]), ox
-     }
+       },
+       Op = ((pp, op) => {
+         const gp = Zp(pp, "index"),
+           zp = Zp(pp, "id"),
+           Op = Zp(pp, "connected"),
+           Dp = Zp(pp, "mapping"),
+           ap = Zp(pp, "buttons"),
+           Bp = Zp(pp, "axes"),
+           Ip = Zp(op, "pressed"),
+           lp = Zp(op, "value");
+         return gp && zp && Op && Dp && ap && Bp && Ip && lp ? pp => {
+           const op = ap.call(pp),
+             Zp = Bp.call(pp),
+             bp = {
+               index: Number(gp.call(pp)),
+               id: String(zp.call(pp)),
+ ... (16 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L266` → after: `L933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/200.js#L933) · [Before (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/200.js#L266)

```diff
-   11376: (xx, Ex, Hx) => {
+   11094: (pp, op, gp) => {
```

#### 44. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L268-L269` → after: `L935-L976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L935-L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/200.js#L935-L976) · [Before (L268-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/200.js#L268-L269)

```diff
-       b: () => vx,
-       f: () => rx
+       c: () => Tp
+     });
+     const Zp = pp => ({
+         pressed: pp,
+         value: pp ? 1 : 0
+       }),
+       Tp = pp => {
+         const op = op => {
+             var gp;
+             return null !== (gp = pp.buttons[op]) && void 0 !== gp ? gp : Zp(!1)
+           },
+           gp = op => {
+             var gp;
+             return null !== (gp = pp.axes[op]) && void 0 !== gp ? gp : 0
+           },
+           Tp = pp.axes.length > 9,
+ ... (26 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L286` → after: `L993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/200.js#L993) · [Before (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/200.js#L286)

```diff
-   64141: (xx, Ex, Hx) => {
+   11755: (pp, op, gp) => {
```

#### 46. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L296-L298` → after: `L1034-L1068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR1034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L1034-L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/200.js#L1034-L1068) · [Before (L296-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/200.js#L296-L298)

```diff
-     const Kx = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
-       rx = [0, 1, 2, 0, 2, 3],
-       vx = [4, 5];
+     const Zp = "controllerQuickChatWheelOpen",
+       Tp = "controllerQuickChatWheelAim",
+       zp = "controllerQuickChatWheelCommit",
+       Op = "controllerQuickChatWheelClose";
+     let Dp = !1;
+     const ap = () => Dp,
+       Bp = pp => {
+         Dp = pp
+       }
+   },
+   11783: (pp, op, gp) => {
+     gp.d(op, {
+       C: () => rp,
+       D: () => dp,
+       H: () => qp,
+       I: () => Lp,
+ ... (19 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L300-L301` → after: `L1070-L1074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR1070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L1070-L1074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/200.js#L1070-L1074) · [Before (L300-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/200.js#L300-L301)

```diff
-     function Bx(xx, Ex, Hx, Kx, rx) {
-       for (let Bx = 0; Bx < 6; Bx++) vx.includes(Bx) === rx && Px(xx, Ex, Hx, Kx, Bx)
+     function bp() {
+       let pp = 0;
+       return op => {
+         pp >= Dp || (pp++, (0, Op.l)("frame", `${op} at ${(0,zp.d)(performance.now())} ms${pp===Dp?" (last of these lines)":""}`))
+       }
```

#### 48. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L304-L305` → after: `L1077-L1095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR1077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L1077-L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/200.js#L1077-L1095) · [Before (L304-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/200.js#L304-L305)

```diff
-     function ox(xx, Ex, Hx, Kx) {
-       for (let rx = 0; rx < 6; rx++) Px(xx, Ex, Hx, Kx, rx)
+     function jp() {
+       if (lp = 0, ap) return;
+       ap = !0, document.hidden && (Bp = performance.now()), document.addEventListener("visibilitychange", (() => {
+         document.hidden ? (Bp = performance.now(), Ip = null) : Ip = performance.now()
+       }));
+       const pp = bp();
+       Zp.e.subscribe("cameraZoomSet", (op => {
+         0 === lp && op > 0 ? pp(`zoom left first person (to ${op.toFixed(1)})`) : lp > 0 && 0 === op && pp("zoom back to first person"), lp = op
+       }));
+       const op = bp(),
+         gp = {
+           requestEmoteWheelHoldOpen: "held key",
+           requestToggleEmoteWheel: "toggle",
+           requestEmoteWheelPadOpen: "pad",
+           requestEmoteRepeatLast: "pad tap, or the last emote"
+         };
+ ... (3 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L308-L318` → after: `L1098-L1099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR1098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L1098-L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/200.js#L1098-L1099) · [Before (L308-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/200.js#L308-L318)

```diff
-     function fx(xx, Ex, Hx, Kx, rx) {
-       for (let vx = 0; vx < 3; vx++) {
-         const [Bx, fx] = [(vx + 1) % 3, (vx + 2) % 3];
-         for (const cx of [-1, 1])
-           for (const Tx of [-1, 1]) {
-             const px = [Hx[0], Hx[1], Hx[2]];
-             px[Bx] += cx * Kx[Bx] / 2, px[fx] += Tx * Kx[fx] / 2;
-             const hx = [rx, rx, rx];
-             hx[vx] = Kx[vx] + rx, ox(xx, Ex, px, hx)
-           }
-       }
+     function qp(pp, op, gp) {
+       (0, Op.o)("frame") && (0, Op.l)("frame", `${pp} prewarm ${op} after ${Math.round(gp)} ms, at ${(0,zp.d)(performance.now())} ms`)
```

#### 50. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L321-L337` → after: `L1102-L1103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR1102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L1102-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/200.js#L1102-L1103) · [Before (L321-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/200.js#L321-L337)

```diff
-     function cx(xx, Ex, Hx, vx, Bx) {
-       for (let ox = 0; ox < 6; ox++)
-         for (const fx of [0, 1]) {
-           const [cx, Tx, px] = [fx + 2, fx + 1, (fx + 3) % 4], hx = xx.length / 3;
-           for (const [Ex, rx] of [
-               [fx, Tx],
-               [cx, Tx],
-               [cx, px],
-               [fx, px]
-             ])
-             for (let fx = 0; fx < 3; fx++) {
-               const cx = Kx[3 * (4 * ox + Ex) + fx],
-                 Tx = Kx[3 * (4 * ox + rx) + fx];
-               xx.push((cx + (Tx - cx) * Bx) * vx / 2 + Hx[fx])
-             }
-           for (const xx of rx) Ex.push(hx + xx)
- ... (1 more removed lines; see GitHub link above)
+     function Cp(pp, op) {
+       (0, Op.o)("frame") && (0, Op.l)("frame", `chat effect prewarm scope ${pp}, worn in the room: [${op.join(", ")}], at ${(0,zp.d)(performance.now())} ms`)
```

#### 51. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L341-L352` → after: `L1107-L1109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR1107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L1107-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/200.js#L1107-L1109) · [Before (L341-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/200.js#L341-L352)

```diff
-       const Kx = [Ex[0] - xx[0], Ex[1] - xx[1], Ex[2] - xx[2]],
-         rx = [(xx[0] + Ex[0]) / 2, (xx[1] + Ex[1]) / 2, (xx[2] + Ex[2]) / 2],
-         vx = [];
-       for (let Bx = 0; Bx < 3; Bx++) {
-         const ox = (Bx + 1) % 3,
-           fx = (Bx + 2) % 3;
-         for (const cx of [xx[ox], Ex[ox]])
-           for (const Tx of [xx[fx], Ex[fx]]) {
-             const xx = [0, 0, 0],
-               Ex = [Hx, Hx, Hx];
-             xx[Bx] = rx[Bx], Ex[Bx] = Kx[Bx] + Hx, xx[ox] = cx, xx[fx] = Tx, vx.push([xx, Ex])
-           }
+       if ((0, Op.o)("frame")) {
+         const Zp = "menu" === gp ? "for the menu's tiles" : "for a player present";
+         (0, Op.l)("frame", `chat effect prewarm drew ${pp} ${Zp} after ${Math.round(op)} ms, at ${(0,zp.d)(performance.now())} ms`)
```

#### 52. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L358-L382` → after: `L1114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR1114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/200.js#L1114) · [Before (L358-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/200.js#L358-L382)

```diff
-       const Kx = Ex[0][0],
-         rx = [],
-         vx = [];
-       for (const [Bx, fx] of Ex) ox(rx, vx, [Bx[0] - Kx[0], Bx[1] - Kx[1], Bx[2] - Kx[2]], fx);
-       return xx.createGameMesh({
-         positions: rx,
-         indices: vx
-       }, Hx, Kx)
-     }
- 
-     function hx(xx, Ex, Hx, Kx) {
-       const rx = [],
-         vx = [];
-       for (const [Bx, fx, cx, Tx, px, hx] of Ex) ox(rx, vx, [Tx + .5, px + .5, hx + .5], [Bx, fx, cx]);
-       return xx.createGameMesh({
-         positions: rx,
- ... (9 more removed lines; see GitHub link above)
+       (0, Op.o)("frame") && (0, Op.l)("frame", `emote wheel drawn closed (opacity ${gp}) ${pp} after ${Math.round(op)} ms, at ${(0,zp.d)(performance.now())} ms`)
```

#### 53. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L384-L391` → after: `L1116-L1129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR1116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L1116-L1129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/200.js#L1116-L1129) · [Before (L384-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/200.js#L384-L391)

```diff
-   },
-   64291: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       c: () => ox
-     });
-     var Kx = Hx(64284);
-     const rx = 5,
-       vx = [0, 0, 0],
+ 
+     function rp(pp, op, gp) {
+       (0, Op.o)("frame") && (0, Op.l)("frame", `join wait prewarm ${pp} ${op} after ${Math.round(gp)} ms, at ${(0,zp.d)(performance.now())} ms`)
+     }
+ 
+     function dp(pp) {
+       (0, Op.o)("frame") && (0, Op.l)("frame", `join wait prewarm off (${pp}), at ${(0,zp.d)(performance.now())} ms`)
+     }
+ 
+     function Vp() {
+       (0, Op.o)("frame") && (0, Op.l)("frame", `emote wheel closed draw off (wheelClosedDraw=off), at ${(0,zp.d)(performance.now())} ms`)
+     }
+     const vp = 1e3,
+       Sp = 5e3,
```

#### 54. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L393-L395` → after: `L1131-L1133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR1131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L1131-L1133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/200.js#L1131-L1133) · [Before (L393-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/200.js#L393-L395)

```diff
-         x: 0,
-         y: 0,
-         distSq: 0
+         watching: !1,
+         longestMs: 0,
+         frames: 0
```

#### 55. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L398-L404` → after: `L1136-L1200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR1136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L1136-L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/200.js#L1136-L1200) · [Before (L398-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/200.js#L398-L404)

```diff
-     function ox(xx, Ex, Hx, ox, fx, cx) {
-       let [Tx, px, hx] = ox;
-       const Px = (Tx + .5 - Hx[0]) ** 2 + (px - Hx[1]) ** 2 + (hx + .5 - Hx[2]) ** 2;
-       let Zx = null;
-       Px <= cx ** 2 && (vx[0] = Tx + .5, vx[1] = px + fx, vx[2] = hx + .5, Zx = Ex.projectWorldPosToViewport(vx));
-       const jx = null !== Zx && Zx.x > -rx && Zx.x < 100 + rx && Zx.y > -rx && Zx.y < 100 + rx;
-       return (0, Kx.d)(xx, !jx), jx ? (Bx.x = Zx.x, Bx.y = Zx.y, Bx.distSq = Px, Bx) : null
+     function Fp(pp) {
+       var op;
+       Rp.watching && (Rp.frames++, Rp.longestMs = Math.max(Rp.longestMs, pp), null !== (op = sp) && void 0 !== op && op.tailOver && np())
+     }
+     let Ap = "unknown",
+       yp = null,
+       sp = null,
+       Jp = 0;
+ 
+     function Lp(pp) {
+       Ap = pp
+     }
+ 
+     function kp(pp) {
+       return pp.join(",")
+     }
+ ... (49 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L407` → after: `L1203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR1203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L1203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/200.js#L1203) · [Before (L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/200.js#L407)

```diff
-   40256: (xx, Ex, Hx) => {
+   11767: (pp, op, gp) => {
```

#### 57. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L409-L410` → after: `L1205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR1205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L1205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/200.js#L1205) · [Before (L409-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/200.js#L409-L410)

```diff
-       e: () => rx,
-       i: () => vx
+       b: () => bp
```

#### 58. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L412-L433` → after: `L1207-L1255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR1207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L1207-L1255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/200.js#L1207-L1255) · [Before (L412-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/200.js#L412-L433)

```diff
-     var Kx = Hx(76);
-     class rx {
-       constructor() {
-         this.value = null, this.listeners = new Set
-       }
-       set(xx) {
-         if (xx !== this.value) {
-           this.value = xx;
-           for (const xx of this.listeners) xx()
-         }
-       }
-       claim(xx) {
-         return this.set(xx), () => {
-           this.value === xx && this.set(null)
-         }
-       }
- ... (6 more removed lines; see GitHub link above)
+     var Zp = gp(1662),
+       Tp = gp(2353),
+       zp = gp(11087),
+       Op = gp(1928),
+       Dp = gp(11094);
+     const ap = 2e3,
+       Bp = 300,
+       Ip = .25,
+       lp = ["keydown", "keyup", "pointermove", "pointerdown", "pointerup", "pointercancel", "touchstart", "touchmove", "wheel"];
+ 
+     function bp() {
+       let pp = performance.now();
+       const op = new Set,
+         gp = new Set,
+         bp = Zp => {
+           pp = performance.now(), Zp instanceof KeyboardEvent ? "keyup" === Zp.type ? ("Meta" === Zp.key && op.clear(), op.delete(Zp.code)) : Zp.metaKey || op.add(Zp.code) : "pointerdown" === Zp.type ? gp.add(Zp.pointerId) : "pointerup" !== Zp.type && "pointercancel" !== Zp.type  … [truncated]
+ ... (33 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L445` → after: `L1260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR1260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L1260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/200.js#L1260) · [Before (L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/200.js#L445)

```diff
-   64284: (xx, Ex, Hx) => {
+   11716: (pp, op, gp) => {
```

#### 60. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L450` → after: `L1264-L1266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR1264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L1264-L1266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/200.js#L1264-L1266) · [Before (L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/200.js#L450)

```diff
-     const Kx = new WeakMap;
+     var Zp = gp(11718),
+       Tp = gp(776),
+       zp = gp(848);
```

#### 61. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L453-L468` → after: `L1269-L1278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR1269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L1269-L1278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/200.js#L1269-L1278) · [Before (L453-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/200.js#L453-L468)

```diff
-       let Ex = Kx.get(xx);
-       return Ex || (Ex = {
-         hidden: xx.hidden,
-         x: NaN,
-         y: NaN
-       }, Kx.set(xx, Ex)), Ex
-     }
- 
-     function vx(xx, Ex) {
-       const Hx = rx(xx);
-       Hx.hidden !== Ex && (Hx.hidden = Ex, xx.hidden = Ex)
-     }
- 
-     function Bx(xx, Ex, Hx) {
-       const Kx = rx(xx);
-       Kx.x === Ex && Kx.y === Hx || (Kx.x = Ex, Kx.y = Hx, xx.style.translate = `${Ex}vw ${Hx}vh`)
+       var op, gp;
+       if ((0, Tp.G)(pp)) return !0;
+       const Op = null !== (op = null === (gp = zp.siteUsedData[zp.siteUsed]) || void 0 === gp ? void 0 : gp.adConfig.showRewardedAds) && void 0 !== op && op;
+       for (const Tp in pp) {
+         const op = pp[Tp];
+         if (null !== op && void 0 !== op && op.items)
+           for (const pp in op.items)
+             if ((0, Zp.k)(op.items[pp], Op)) return !1
+       }
+       return !0
```

#### 62. `bundles/bloxd.io/chunks/js/200.js` (Changed code · before: `L470` → after: `L1280-L1281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429fR1280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-ac023c0207695d87bb89867f1dfb73b82915a828cf68b3e35b7031704ccc429f) · [After (L1280-L1281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/200.js#L1280-L1281) · [Before (L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/200.js#L470)

```diff
-   }
+   },
+   11799: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/201.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/201.js` (33 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9)

#### 1. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L4-L12` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/201.js#L4-L6) · [Before (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/201.js#L4-L12)

```diff
-   40687: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       d: () => Yx,
-       g: () => dx,
-       h: () => Px,
-       i: () => ux,
-       l: () => hx,
-       n: () => Gx,
-       p: () => Sx
+   37795: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       EverythingMenu: () => RO
```

#### 2. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L14-L22` → after: `L8-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L8-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/201.js#L8-L33) · [Before (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/201.js#L14-L22)

```diff
-     var Kx = Hx(37471),
-       rx = Hx(4058),
-       vx = Hx(4066),
-       Bx = Hx(11376),
-       ox = Hx(1766),
-       fx = Hx(40256),
-       cx = Hx(76),
-       Tx = Hx(89),
-       px = Hx(1482);
+     var Zp = gp(64),
+       Tp = gp(79),
+       zp = gp(1437),
+       Op = gp(1233),
+       Dp = gp(4239),
+       ap = gp(106),
+       Bp = gp(1521),
+       Ip = gp(2611),
+       lp = gp(6611),
+       bp = gp(1903),
+       jp = gp(18),
+       qp = gp(1401),
+       Cp = gp(1415),
+       ip = gp(1946),
+       Up = gp(432),
+       rp = gp(776),
+ ... (10 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L24` → after: `L35-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L35-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/201.js#L35-L40) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/201.js#L24)

```diff
-     function hx() {
+     function Lp(pp) {
+       return Object.keys(pp).some((pp => pp.startsWith("__reactFiber$")))
+     }
+     const kp = ".MenuBarTabs, .MenuBarTabsDropdown, .SegmentedToggle, .MenuSideBarBody, .MenuSideBarTabs";
+ 
+     function Mp(pp) {
```

#### 4. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L26-L27` → after: `L42-L2287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L42-L2287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/201.js#L42-L2287) · [Before (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/201.js#L26-L27)

```diff
-       return (0, ox.j)(rx.i, (0, rx.C)()), (0, px.jsx)(px.Fragment, {
-         children: null === (xx = (0, rx.C)()) || void 0 === xx ? void 0 : xx.content
+       return (null !== (op = pp.textContent) && void 0 !== op ? op : "").replace(/\s+/g, " ").trim()
+     }
+ 
+     function np(pp) {
+       for (const op of function(pp) {
+           const op = new Set;
+           for (const gp of pp.querySelectorAll(".SegmentedToggleOption, [data-pad-tab]")) op.add(gp);
+           for (const gp of [pp, ...pp.querySelectorAll(kp)])
+             for (const pp of gp.children) op.add(pp);
+           return [...op]
+         }(pp))
+         if (!Lp(op) || !op.matches(kp) && sp.test(Mp(op))) return op;
+       return null
+     }
+ 
+     function Xp(pp) {
+ ... (2230 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L34` → after: `L2293-L2299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R2293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L2293-L2299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/201.js#L2293-L2299) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/201.js#L34)

```diff
-         show: Hx
+         icon: op,
+         name: gp,
+         padKey: Zp,
+         className: Tp,
+         analyticsClick: zp,
+         onClick: Op,
+         children: Dp
```

#### 6. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L36-L44` → after: `L2301-L2317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R2301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L2301-L2317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/201.js#L2301-L2317) · [Before (L36-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/201.js#L36-L44)

```diff
-       (0, ox.j)(rx.i, (0, rx.C)());
-       const fx = null === (Ex = (0, rx.C)()) || void 0 === Ex ? void 0 : Ex.menu;
-       return (0, cx.useEffect)((() => {
-         var xx;
-         Hx || (null === fx || void 0 === fx || null === (xx = fx.onClose) || void 0 === xx || xx.call(fx), (0, vx.s)())
-       }), [Hx, fx]), (0, cx.useEffect)((() => Hx ? (0, Bx.f)(vx.z, vx.f) : void 0), [Hx]), (0, px.jsx)(Kx.b, {
-         showing: Hx,
-         globallyUniqueKey: "clientGameMenu",
-         children: null === fx || void 0 === fx ? void 0 : fx.content
+       return (0, fp.jsxs)(Hp.Y, {
+         className: ko()("PauseMenuIconButton", Tp),
+         title: gp,
+         analyticsClick: zp,
+         showPress: !0,
+         touchPressOn: "pointerup",
+         padKey: Zp,
+         onClick: Op,
+         children: [(0, fp.jsx)(Yp.e, {
+           name: op
+         }), gp && (0, fp.jsx)("span", {
+           className: "VisuallyHidden",
+           children: gp
+         }), Dp && (0, fp.jsx)("span", {
+           className: "PauseMenuIconBadges",
+           children: Dp
+ ... (1 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L50-L51` → after: `L2322-L2332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R2322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L2322-L2332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/201.js#L2322-L2332) · [Before (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/201.js#L50-L51)

```diff
-       let Ex = Zx.get(xx);
-       return Ex || (Ex = new fx.e, Zx.set(xx, Ex)), Ex
+       let {
+         page: op,
+         ...gp
+       } = pp;
+       return (0, fp.jsx)(iT, {
+         ...gp,
+         padKey: `pauseMenu-${op}`,
+         onClick: () => {
+           qp.b.openPage(op)
+         }
+       })
```

#### 8. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L56` → after: `L2337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R2337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L2337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/201.js#L2337) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/201.js#L56)

```diff
-         placement: Ex = "bottom"
+         show: op
```

#### 9. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L58-L64` → after: `L2339-L2465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R2339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L2339-L2465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/201.js#L2339-L2465) · [Before (L58-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/201.js#L58-L64)

```diff
-       const Hx = (0, cx.useRef)(null);
-       return (0, cx.useLayoutEffect)((() => jx(Ex).claim(Hx.current)), [Ex]), (0, px.jsx)("div", {
-         ref: Hx,
-         id: `clientGameHud-${Ex}`,
-         style: {
-           display: "contents"
-         }
+       const {
+         t: gp
+       } = (0, Bp.D)(), {
+         gameState: Tp
+       } = (0, jp.m)(["gameState"]), zp = (0, QZ.g)(), Op = (0, Fo.D)(), {
+         view: Ip
+       } = (0, Ug.t)(), lp = (0, lT.z)().length > 0, bp = !!(0, Dp.h)("canCustomiseChar"), Cp = (0, lT.y)(), ip = (0, Dp.h)("lobbyLeaderboardInfo"), rp = (0, Dp.h)("lobbyManage"), dp = (0, lT.x)(), Vp = "dot" === Op || null === Op && "ready" === (null === Ip || void 0 === Ip ? voi … [truncated]
+         page: Up.D,
+         icon: "trophy",
+         className: "PauseMenuAchievements",
+         children: (0, fp.jsx)(Zp.Suspense, {
+           fallback: null,
+           children: (0, fp.jsx)(jT.Label, {})
+         })
+       });
+       return (0, fp.jsx)("div", {
+ ... (111 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L69` → after: `L2866-L2931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R2866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L2866-L2931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/201.js#L2866-L2931) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/201.js#L69)

```diff
-       return (0, fx.i)(jx(xx))
+       let {
+         friends: op,
+         loading: gp,
+         followsLeader: Zp,
+         showHiddenLocationWarning: Tp
+       } = pp;
+       const {
+         t: Op
+       } = (0, Bp.D)(), {
+         userContext: Dp
+       } = (0, zp.d)();
+       return (0, fp.jsxs)(Uz.b, {
+         className: "SocialMenuBox SocialMenuFriends",
+         children: [(0, fp.jsx)(xp.f, {
+           label: (0, fp.jsxs)(fp.Fragment, {
+             children: [(0, fp.jsx)(Yp.e, {
+ ... (50 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L74-L75` → after: `L2937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R2937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L2937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/201.js#L2937) · [Before (L74-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/201.js#L74-L75)

```diff
-         children: Ex,
-         placement: Hx = "bottom"
+         show: op
```

#### 12. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L77-L78` → after: `L2939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R2939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L2939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/201.js#L2939) · [Before (L77-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/201.js#L77-L78)

```diff
-       const Kx = Sx(Hx);
-       return Kx ? (0, Tx.createPortal)(Ex, Kx) : null
+       return op ? (0, fp.jsx)(vz, {}) : null
```

#### 13. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L83-L90` → after: `L2943-L3156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R2943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L2943-L3156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/201.js#L2943-L3156) · [Before (L83-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/201.js#L83-L90)

```diff
-       const xx = (0, fx.i)(Gx);
-       return (0, px.jsx)("div", {
-         className: "ClientGameTopCentre",
-         style: null === xx ? void 0 : {
-           "--top-hud-floor": `${xx}px`
-         },
-         children: (0, px.jsx)(Yx, {
-           placement: "topCentre"
+       const {
+         t: pp
+       } = (0, Bp.D)(), {
+         followsLeader: op,
+         partyInformation: gp
+       } = (0, KT.l)(), {
+         loading: Tp,
+         friends: zp,
+         requests: Op,
+         invites: Dp,
+         sameNetwork: ap
+       } = (0, NT.m)(), {
+         hideSocialLocationFrom: Ip
+       } = (0, jp.m)(["hideSocialLocationFrom"]), lp = iz.k && (0, no.n)(Ip), [bp, qp] = (0, Zp.useState)(Cz.j);
+       (0, Zp.useEffect)((() => {
+         (0, Cz.c)()
+ ... (198 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L94-L100` → after: `L3160-L3167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R3160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L3160-L3167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/201.js#L3160-L3167) · [Before (L94-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/201.js#L94-L100)

```diff
-   },
-   37471: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       b: () => vx
-     });
-     var Kx = Hx(6418),
-       rx = Hx(6404);
+     var Sz = gp(5013),
+       Rz = gp(3158),
+       Fz = gp(5160),
+       Az = gp(38449),
+       yz = gp(38460),
+       sz = gp(1235),
+       Jz = gp(4981),
+       Lz = gp(38451);
```

#### 15. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L104-L109` → after: `L3171-L3172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R3171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L3171-L3172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/201.js#L3171-L3172) · [Before (L104-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/201.js#L104-L109)

```diff
-         children: Ex,
-         showing: Hx,
-         globallyUniqueKey: vx,
-         alwaysMountChildren: Bx = !1,
-         doGameplayStartStopOnShow: ox = !0,
-         keepsMovement: fx = !1
+         view: op,
+         claiming: gp
```

#### 16. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L111` → after: `L3174-L3285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R3174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L3174-L3285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/201.js#L3174-L3285) · [Before (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/201.js#L111)

```diff
-       return (0, rx.b)(!0, Hx, vx, fx), (0, Kx.e)(ox, Hx), Hx || Bx ? Ex : null
+       const {
+         t: Zp
+       } = (0, Bp.D)(), {
+         userContext: Tp
+       } = (0, zp.d)(), {
+         config: Op,
+         state: Dp,
+         tier: ap,
+         xpIntoTier: Ip,
+         xpForNextTier: lp,
+         placeholder: bp
+       } = op, jp = Date.now(), qp = (0, Fz.o)(op, jp), Cp = ap >= Op.tierCount, ip = !bp && qp && !Cp && lp > 0, Up = lp > 0 && !Cp ? Math.min(100, Ip / lp * 100) : 100, rp = (0, Fz.g)(op, jp);
+       return (0, fp.jsxs)("header", {
+         className: "SeasonPassHeader",
+         children: [(0, fp.jsxs)("div", {
+           className: "SeasonPassHeaderTitleBlock",
+ ... (96 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L113-L150` → after: `L3287-L3292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R3287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L3287-L3292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/201.js#L3287-L3292) · [Before (L113-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/201.js#L113-L150)

```diff
-   },
-   11376: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       b: () => vx,
-       f: () => rx
-     });
-     let Kx = null;
-     const rx = function(xx) {
-         const Ex = {
-           cycle: xx,
-           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
-         };
-         return Kx = Ex, () => {
-           Kx === Ex && (Kx = null)
-         }
-       },
- ... (22 more removed lines; see GitHub link above)
+     var Mz = gp(5030),
+       nz = gp(4888),
+       Xz = gp(38462),
+       mz = gp(38476),
+       Wz = gp(4208),
+       cz = gp(38472);
```

#### 18. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L154` → after: `L3296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R3296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L3296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/201.js#L3296) · [Before (L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/201.js#L154)

```diff
-         store: Ex
+         view: op
```

#### 19. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L156-L183` → after: `L3298-L3343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R3298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L3298-L3343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/201.js#L3298-L3343) · [Before (L156-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/201.js#L156-L183)

```diff
-       const Hx = function(xx) {
-           const [Ex, Hx] = (0, Kx.useState)((() => xx.get()));
-           return (0, Kx.useEffect)((() => {
-             const Ex = ox.l.subscribe(Zx.c, (xx => {
-               Hx(xx)
-             }));
-             return Hx(xx.get()), () => {
-               ox.l.unsubscribe(Ex)
-             }
-           }), [xx]), Ex
-         }(Ex),
-         rx = (0, hx.b)(),
-         {
-           openInGameMenuName: vx,
-           openEverythingMenuName: Bx
-         } = (0, Px.j)(["openInGameMenuName", "openEverythingMenuName"]),
- ... (12 more removed lines; see GitHub link above)
+       const {
+         t: gp,
+         selectedLanguage: Tp
+       } = (0, Bp.D)(), {
+         config: zp,
+         state: Op
+       } = op, Dp = zp.tierCount, ap = (0, Fz.o)(op) ? (0, Sz.f)(zp, Op.xp, Dp) : null, [Ip, lp] = (0, Zp.useState)(null), bp = (0, Zp.useRef)(!0);
+       if ((0, Zp.useEffect)((() => (bp.current = !0, () => {
+           bp.current = !1
+         })), []), null === ap && null === Ip) return null;
+       return (0, fp.jsx)("div", {
+         className: "SeasonPassTrackUnlockAll",
+         children: (0, fp.jsx)(pz.d, {
+           tooltipInner: (0, fp.jsx)("div", {
+             className: "CircleInfoTooltip",
+             children: gp(Op.hasHyperRank ? "seasonPass:unlockAllTooltipHyper" : "seasonPass:unlockAllTooltip")
+ ... (30 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L185-L195` → after: `L3345-L3429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R3345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L3345-L3429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/201.js#L3345-L3429) · [Before (L185-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/201.js#L185-L195)

```diff
-         }), Hx.reward && (0, jx.jsxs)(px.b, {
-           level: 3,
-           surface: "hud",
-           className: "Smp2RewardCard",
-           role: "status",
-           style: {
-             "--smp2-reward-show-ms": `${Zx.f}ms`
-           },
-           children: [(0, jx.jsx)("span", {
-             className: "Smp2RewardBurst",
-             "aria-hidden": "true"
+         })
+       })
+     }
+     var wz = gp(38481),
+       Pz = gp(1966),
+       Hz = gp(37868),
+       uz = gp(6818),
+       Yz = gp(38487),
+       xz = gp(38492);
+ 
+     function Qz(pp) {
+       var op, gp;
+       let {
+         view: Tp,
+         claimingKeys: Op,
+         hyperWaitingCount: Dp,
+ ... (69 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L197-L200` → after: `L3431-L3434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R3431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L3431-L3434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/201.js#L3431-L3434) · [Before (L197-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/201.js#L197-L200)

```diff
-             className: "Smp2RewardIcon",
-             children: (0, jx.jsx)(Tx.e, {
-               itemName: Hx.reward.icon,
-               amount: 1
+             className: "SeasonPassTrackLabel SeasonPassTrackLabelFree",
+             children: (0, fp.jsx)(nz.b, {
+               track: "free",
+               name: lp("seasonPass:freeTrack")
```

#### 22. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L202-L207` → after: `L3436-L3498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R3436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L3436-L3498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/201.js#L3436-L3498) · [Before (L202-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/201.js#L202-L207)

```diff
-           }), (0, jx.jsxs)("div", {
-             className: "Smp2RewardText",
-             children: [(0, jx.jsx)("strong", {
-               children: Hx.reward.title
-             }), (0, jx.jsx)("span", {
-               children: Hx.reward.text
+           })]
+         }), (0, fp.jsx)("div", {
+           className: "SeasonPassTrackScroller",
+           ref: bp,
+           onPointerDown: () => {
+             Sp.current = !0
+           },
+           onScroll: pp => {
+             const op = Jp.current,
+               {
+                 scrollLeft: gp,
+                 scrollTop: Zp
+               } = pp.currentTarget;
+             Ap || (null === op || void 0 === op ? void 0 : op.left) === gp && op.top === Zp || sp()
+           },
+           children: (0, fp.jsxs)("div", {
+ ... (47 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L210-L211` → after: `L3554-L3589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R3554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L3554-L3589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/201.js#L3554-L3589) · [Before (L210-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/201.js#L210-L211)

```diff
-         }, Hx.reward.id)]
-       }) : null
+         }), (0, fp.jsx)(fz, {
+           tier: ip,
+           track: "free",
+           reward: Zp ? op.free : null,
+           tileState: ap,
+           claiming: Ip,
+           ownedSuperGems: bp,
+           hyperMark: null,
+           final: gp,
+           onClaim: Cp
+         })]
+       })
+     }));
+ 
+     function tz(pp) {
+       let {
+ ... (20 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L216` → after: `L3594-L3602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R3594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L3594-L3602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/201.js#L3594-L3602) · [Before (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/201.js#L216)

```diff
-         path: Ex
+         tier: op,
+         track: gp,
+         reward: Zp,
+         tileState: Tp,
+         claiming: zp,
+         ownedSuperGems: Op,
+         hyperMark: Dp,
+         final: ap,
+         onClaim: Ip
```

#### 25. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L218-L233` → after: `L3604-L3617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R3604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L3604-L3617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/201.js#L3604-L3617) · [Before (L218-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/201.js#L218-L233)

```diff
-       const Hx = Ex.steps[Ex.step],
-         Kx = (0, Bx.k)(Hx);
-       return (0, jx.jsxs)(px.b, {
-         level: 2,
-         surface: "hud",
-         className: "Smp2PathCard",
-         children: [(0, jx.jsx)("span", {
-           className: "Smp2PathTitle",
-           children: Ex.title
-         }), (0, jx.jsx)("div", {
-           className: "Smp2PathSegments",
-           "aria-hidden": "true",
-           children: Ex.steps.map(((xx, Hx) => (0, jx.jsx)("span", {
-             className: vx()("Smp2PathSegment", {
-               Filled: Hx < Ex.step,
-               Current: Hx === Ex.step
+       const {
+         t: lp
+       } = (0, Bp.D)();
+       return Zp ? (0, fp.jsx)("div", {
+         className: `SeasonPassTrackSlot SeasonPassTrackSlot-${gp}`,
+         children: (0, fp.jsx)(Mz.g, {
+           reward: Zp,
+           tileState: Tp,
+           track: gp,
+           size: "large",
+           onClaim: () => {
+             Ip({
+               tier: op,
+               track: gp
```

#### 26. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L235-L244` → after: `L3619-L3626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R3619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L3619-L3626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/201.js#L3619-L3626) · [Before (L235-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/201.js#L235-L244)

```diff
-           }, xx.key)))
-         }), (0, jx.jsxs)("div", {
-           className: "Smp2PathStep",
-           children: [(0, jx.jsx)(px.b, {
-             level: 2,
-             surface: "tint",
-             className: "Smp2PathStepIcon",
-             children: (0, jx.jsx)(Tx.e, {
-               itemName: Hx.icon,
-               amount: 1
+           },
+           claiming: zp,
+           hyperMark: Dp,
+           ownedSuperGems: Op,
+           onPreview: () => {
+             (0, Xz.m)(Zp, {
+               tier: op,
+               track: gp
```

#### 27. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L246-L253` → after: `L3628-L3882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R3628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L3628-L3882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/201.js#L3628-L3882) · [Before (L246-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/201.js#L246-L253)

```diff
-           }), (0, jx.jsx)("span", {
-             className: "Smp2PathStepText",
-             children: Hx.text
-           }), Kx > 1 && (0, jx.jsxs)("span", {
-             className: "Smp2PathStepProgress",
-             children: [Ex.progress, "/", Kx]
-           })]
-         }, `${Ex.step}`)]
+           },
+           children: ap && (0, fp.jsx)("span", {
+             className: "SeasonPassTrackFinalRibbon",
+             children: lp("seasonPass:finalReward")
+           })
+         })
+       }) : (0, fp.jsx)("div", {
+         className: `SeasonPassTrackSlot SeasonPassTrackSlot-${gp}`
+       })
+     }
+     var Kz = gp(5173),
+       Nz = gp(38495),
+       pO = gp(38516),
+       oO = gp(37855);
+ 
+     function gO(pp) {
+ ... (239 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L257` → after: `L4124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R4124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L4124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/201.js#L4124) · [Before (L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/201.js#L257)

```diff
-   40256: (xx, Ex, Hx) => {
+   38316: (pp, op, gp) => {
```

#### 29. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L260` → after: `L4127-L4133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R4127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L4127-L4133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/201.js#L4127-L4133) · [Before (L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/201.js#L260)

```diff
-       i: () => vx
+       i: () => Ip,
+       j: () => lp,
+       n: () => Bp,
+       p: () => Cp,
+       t: () => jp,
+       v: () => bp,
+       w: () => ip
```

#### 30. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L262-L279` → after: `L4135-L4158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R4135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L4135-L4158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/201.js#L4135-L4158) · [Before (L262-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/201.js#L262-L279)

```diff
-     var Kx = Hx(76);
-     class rx {
-       constructor() {
-         this.value = null, this.listeners = new Set
-       }
-       set(xx) {
-         if (xx !== this.value) {
-           this.value = xx;
-           for (const xx of this.listeners) xx()
-         }
-       }
-       claim(xx) {
-         return this.set(xx), () => {
-           this.value === xx && this.set(null)
-         }
-       }
- ... (2 more removed lines; see GitHub link above)
+     var Zp = gp(767),
+       Tp = gp(812),
+       zp = gp(3257),
+       Op = gp(38319),
+       Dp = gp(6216);
+     const ap = 420,
+       Bp = 200,
+       Ip = .146,
+       lp = 16;
+ 
+     function bp(pp, op) {
+       const gp = (pp - 2 * lp) / Dp.c,
+         Zp = Math.floor(Math.min(op, ap, gp));
+       return Zp >= Bp ? Zp : 0
+     }
+ 
+ ... (8 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L281-L283` → after: `L4160-L4224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R4160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L4160-L4224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/201.js#L4160-L4224) · [Before (L281-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/201.js#L281-L283)

```diff
-       subscribe(xx) {
-         return this.listeners.add(xx), () => {
-           this.listeners.delete(xx)
+       return Tp
+     }
+     const qp = 15;
+ 
+     function Cp(pp) {
+       return pp.some((pp => pp >>> 16 > 0))
+     }
+ 
+     function ip(pp) {
+       return Tp.n.some((op => {
+         var gp, Zp;
+         const Tp = pp[op],
+           Dp = void 0 === Tp || null === (gp = (0, zp.j)(op, Tp)) || void 0 === gp ? void 0 : gp.attachments;
+         return null !== (Zp = null === Dp || void 0 === Dp ? void 0 : Dp.some((pp => {
+           var op;
+           return void 0 !== pp.animation || void 0 !== (0, Op.c)(null !== (op = pp.texture) && void 0 !== op ? op : pp.modelGlb)
+ ... (49 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L285` → after: `L4226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R4226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L4226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/201.js#L4226) · [Before (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/201.js#L285)

```diff
-       }
+       }), [pp, op])
```

#### 33. `bundles/bloxd.io/chunks/js/201.js` (Changed code · before: `L289-L292` → after: `L4237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9R4237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-827f254174f3ab73c430e62d734e25544544413bcdcd6a883478f90a414cf4d9) · [After (L4237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/201.js#L4237) · [Before (L289-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/201.js#L289-L292)

```diff
-       const [Ex, Hx] = (0, Kx.useState)((() => xx.get()));
-       return (0, Kx.useEffect)((() => (Hx(xx.get()), xx.subscribe((() => {
-         Hx(xx.get())
-       })))), [xx]), Ex
+       return (0, Zp.b)(Tp, pp)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/202.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/202.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9)

#### 1. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L4-L57` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/202.js#L4) · [Before (L4-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/202.js#L4-L57)

```diff
-   11451: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       e: () => Bx
-     });
-     var Kx = Hx(11457),
-       rx = Hx(735),
-       vx = Hx(799);
- 
-     function Bx(xx) {
-       var Ex, Hx;
-       if ((0, rx.F)(xx)) return !0;
-       const Bx = null !== (Ex = null === (Hx = vx.siteUsedData[vx.siteUsed]) || void 0 === Hx ? void 0 : Hx.adConfig.showRewardedAds) && void 0 !== Ex && Ex;
-       for (const rx in xx) {
-         const Ex = xx[rx];
-         if (null !== Ex && void 0 !== Ex && Ex.items)
-           for (const xx in Ex.items)
- ... (38 more removed lines; see GitHub link above)
+   41491: (pp, op, gp) => {
```

#### 2. `bundles/bloxd.io/chunks/js/202.js` (Changed code · before: `L62-L63` → after: `L123-L591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-6df7ca8be0f2be12b3c8cc0fb6d591167eed22d92cd8e4fea35383d6cd66d1f9) · [After (L123-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/202.js#L123-L591) · [Before (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/202.js#L62-L63)

```diff
-       m: () => Kx
-     })
+       n: () => ap,
+       o: () => Bp,
+       q: () => Ip,
+       u: () => lp,
+       y: () => dp,
+       z: () => Vp
+     });
+     var Zp = gp(64),
+       Tp = gp(4870),
+       zp = gp(4344),
+       Op = gp(20),
+       Dp = gp(6386);
+     const ap = 8,
+       Bp = "InGameHeaderContainer",
+       Ip = "TopRightElements",
+       lp = "TopRightAlerts";
+ ... (453 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/203.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/203.js` (47 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd)

#### 1. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L4-L18` → after: `L4-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L4-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/203.js#L4-L47) · [Before (L4-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/203.js#L4-L18)

```diff
-   43649: (xx, Ex, Hx) => {
-     var Kx = {
-       "./cape_cow_cream.png": 30732,
-       "./cape_cow_normal.png": 30737,
-       "./cape_creator_level1.png": 30742,
-       "./cape_creator_level2.png": 30750,
-       "./cape_creator_level3.png": 30758,
-       "./cape_gift.png": 30761,
-       "./cape_none.png": 30763,
-       "./cape_pig.png": 30768,
-       "./cape_sheep.png": 30770,
-       "./cape_super.png": 30777,
-       "./cape_super_inverted.png": 30784,
-       "./cape_youtuber.png": 30788
-     };
+   41491: (pp, op, gp) => {
+     gp.d(op, {
+       c: () => ip,
+       f: () => rp,
+       h: () => jp,
+       k: () => Vp,
+       m: () => bp,
+       n: () => dp,
+       q: () => Up
+     });
+     var Zp = gp(38201),
+       Tp = gp(4273),
+       zp = gp(4281),
+       Op = gp(11654),
+       Dp = gp(1946),
+       ap = gp(41109),
+ ... (28 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L21-L22` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/203.js#L50-L51) · [Before (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/203.js#L21-L22)

```diff
-       var Ex = vx(xx);
-       return Hx(Ex)
+       let op = qp.get(pp);
+       return op || (op = new ap.d, qp.set(pp, op)), op
```

#### 3. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L26-L30` → after: `L55-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L55-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/203.js#L55-L65) · [Before (L26-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/203.js#L26-L30)

```diff
-       if (!Hx.o(Kx, xx)) {
-         var Ex = new Error("Cannot find module '" + xx + "'");
-         throw Ex.code = "MODULE_NOT_FOUND", Ex
-       }
-       return Kx[xx]
+       let {
+         placement: op = "bottom"
+       } = pp;
+       const gp = (0, Bp.useRef)(null);
+       return (0, Bp.useLayoutEffect)((() => Cp(op).claim(gp.current)), [op]), (0, lp.jsx)("div", {
+         ref: gp,
+         id: `clientGameHud-${op}`,
+         style: {
+           display: "contents"
+         }
+       })
```

#### 4. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L32-L36` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/203.js#L67) · [Before (L32-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/203.js#L32-L36)

```diff
-     rx.keys = function() {
-       return Object.keys(Kx)
-     }, rx.resolve = vx, xx.exports = rx, rx.id = 43649
-   },
-   43633: (xx, Ex, Hx) => {
+ 
```

#### 5. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L38` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/203.js#L69) · [Before (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/203.js#L38)

```diff
-       return void 0 === xx ? void 0 : [xx[0], xx[1], xx[2]]
+       return (0, ap.e)(Cp(pp))
```

#### 6. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L42-L58` → after: `L73-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L73-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/203.js#L73-L87) · [Before (L42-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/203.js#L42-L58)

```diff
-       const Ex = xx.particles;
-       return {
-         opts: {
-           texture: Ex.texture,
-           capacity: Ex.capacity,
-           minLifeTime: Ex.minLifeTime,
-           maxLifeTime: Ex.maxLifeTime,
-           minSize: Ex.minSize,
-           maxSize: Ex.maxSize,
-           minEmitPower: Ex.minEmitPower,
-           maxEmitPower: Ex.maxEmitPower,
-           emitRate: Ex.emitRate,
-           gravity: Kx(Ex.gravity),
-           dir1: Kx(Ex.dir1),
-           dir2: Kx(Ex.dir2),
-           colorGradients: Ex.colorGradients,
- ... (1 more removed lines; see GitHub link above)
+       let {
+         children: op,
+         placement: gp = "bottom"
+       } = pp;
+       const Zp = Up(gp);
+       return Zp ? (0, Ip.createPortal)(op, Zp) : null
+     }
+     const dp = new ap.d;
+ 
+     function Vp() {
+       const pp = (0, ap.e)(dp);
+       return (0, lp.jsx)("div", {
+         className: "ClientGameTopCentre",
+         style: null === pp ? void 0 : {
+           "--top-hud-floor": `${pp}px`
```

#### 7. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L60-L61` → after: `L89-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L89-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/203.js#L89-L92) · [Before (L60-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/203.js#L60-L61)

```diff
-         half: [Ex.width / 2, Ex.height / 2, Ex.depth / 2]
-       }
+         children: (0, lp.jsx)(ip, {
+           placement: "topCentre"
+         })
+       })
```

#### 8. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L67` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/203.js#L95) · [Before (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/203.js#L67)

```diff
-   43624: (xx, Ex, Hx) => {
+   38201: (pp, op, gp) => {
```

#### 9. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L69-L70` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/203.js#L97) · [Before (L69-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/203.js#L69-L70)

```diff
-       c: () => rx,
-       g: () => Kx
+       e: () => zp
```

#### 10. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L72-L226` → after: `L99-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L99-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/203.js#L99-L112) · [Before (L72-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/203.js#L72-L226)

```diff
-     const Kx = 130,
-       rx = {
-         hat: {
-           hat_0_0: 141,
-           hat_0_1: 141,
-           hat_0_2: 141,
-           hat_0_3: 141,
-           hat_0_4: 141,
-           hat_0_5: 141,
-           hat_0_6: 141,
-           hat_13_0: 148,
-           hat_13_1: 148,
-           hat_13_2: 148,
-           hat_13_3: 148,
-           hat_13_4: 148,
-           hat_13_5: 148,
- ... (139 more removed lines; see GitHub link above)
+     var Zp = gp(6657),
+       Tp = gp(6651);
+ 
+     function zp(pp) {
+       let {
+         children: op,
+         showing: gp,
+         globallyUniqueKey: zp,
+         alwaysMountChildren: Op = !1,
+         doGameplayStartStopOnShow: Dp = !0,
+         keepsMovement: ap = !1
+       } = pp;
+       return (0, Tp.d)(!0, gp, zp, ap), (0, Zp.e)(Dp, gp), gp || Op ? op : null
+     }
```

#### 11. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L228` → after: `L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/203.js#L114) · [Before (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/203.js#L228)

```diff
-   43621: (xx, Ex, Hx) => {
+   38592: (pp, op, gp) => {
```

#### 12. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L232-L233` → after: `L121-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L121-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/203.js#L121-L128) · [Before (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/203.js#L232-L233)

```diff
-       f: () => cx,
-       h: () => hx
+       i: () => Cp,
+       j: () => ip,
+       n: () => ap,
+       o: () => Bp,
+       q: () => Ip,
+       u: () => lp,
+       y: () => dp,
+       z: () => Vp
```

#### 13. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L235-L404` → after: `L130-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L130-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/203.js#L130-L157) · [Before (L235-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/203.js#L235-L404)

```diff
-     var Kx = Hx(142),
-       rx = Hx(3058),
-       vx = Hx(43624);
-     const Bx = {
-         hat: {
-           hat_0_0: 132,
-           hat_0_1: 132,
-           hat_0_2: 132,
-           hat_0_3: 132,
-           hat_0_4: 132,
-           hat_0_5: 132,
-           hat_0_6: 132,
-           hat_13_0: 147,
-           hat_13_1: 147,
-           hat_13_2: 147,
-           hat_13_3: 147,
- ... (154 more removed lines; see GitHub link above)
+     var Zp = gp(64),
+       Tp = gp(4870),
+       zp = gp(4344),
+       Op = gp(20),
+       Dp = gp(6386);
+     const ap = 8,
+       Bp = "InGameHeaderContainer",
+       Ip = "TopRightElements",
+       lp = "TopRightAlerts";
+ 
+     function bp(pp) {
+       const [op] = (0, Tp.c)(), [gp, zp] = (0, Zp.useState)(!1);
+       return (0, Zp.useLayoutEffect)((() => {
+         if (!pp) return;
+         const op = document.querySelector(`.${Bp}`),
+           gp = document.querySelector(`.${Ip}`),
+ ... (12 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L406-L434` → after: `L159-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L159-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/203.js#L159-L166) · [Before (L406-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/203.js#L406-L434)

```diff
-         const Sx = Kx + rx.yawOffset;
-         var dx;
-         return this.started ? Bx.yaw += ((dx = Sx - Bx.yaw) - 2 * Math.PI * Math.round(dx / (2 * Math.PI))) * Math.min(8 * vx, 1) : Bx.yaw = Sx, this.started = !0, Bx.seated = "perched" === px && this.perchLocked, Bx.clip = null === (Ex = rx.clips) || void 0 === Ex ? void 0 : Ex[ … [truncated]
-       }
-       reset() {
-         this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN, this.pose.mode = "flying", this.pose.seated = !1, this.pose.moving = !1
-       }
-       tricking(xx) {
-         return void 0 !== xx.trick && this.trickS < xx.trick.lengthS
-       }
-       stepTrick(xx, Ex, Hx) {
-         var Kx;
-         this.trickS += Hx;
-         const {
-           trick: rx
-         } = xx;
- ... (13 more removed lines; see GitHub link above)
+       }), [pp, op]), gp
+     }
+     const jp = `.InGameUi .${Bp}`,
+       qp = [jp, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
+       Cp = `.InGameUi .${Ip}`,
+       ip = `${Cp} .${Dp.b}`,
+       Up = "cornerPushed",
+       rp = 1e3;
```

#### 15. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L436-L437` → after: `L168-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L168-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/203.js#L168-L171) · [Before (L436-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/203.js#L436-L437)

```diff
-     function cx(xx, Ex) {
-       return xx.bobAmplitude * Math.sin(2 * Math.PI * xx.bobHz * Ex)
+     function dp(pp, op, gp) {
+       for (const Zp of gp) op.includes(Zp) || pp.observe(Zp);
+       for (const Zp of op) gp.includes(Zp) || pp.unobserve(Zp);
+       return gp
```

#### 16. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L441-L448` → after: `L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/203.js#L175) · [Before (L441-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/203.js#L441-L448)

```diff
-       let Hx = vx.g;
-       for (const vx of ox) {
-         const ox = xx[vx];
-         if (void 0 === ox) continue;
-         const fx = (0, Kx.b)(Bx[vx], ox);
-         void 0 !== fx && fx > Hx && !px((0, Kx.b)(rx.e[vx], ox), Ex) && (Hx = fx)
-       }
-       return (Hx - vx.g) / 64
+       return Sp(pp).some((pp => Rp(pp, op)))
```

#### 17. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L452-L456` → after: `L179-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L179-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/203.js#L179-L181) · [Before (L452-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/203.js#L452-L456)

```diff
-       var Hx;
-       const Kx = null !== (Hx = null === xx || void 0 === xx ? void 0 : xx.attachments) && void 0 !== Hx ? Hx : [];
-       return Kx.length > 0 && Kx.every((xx => {
-         var Hx, Kx;
-         return null !== (Hx = null === (Kx = xx.hideOnArmourPartsEquip) || void 0 === Kx ? void 0 : Kx.some(Ex)) && void 0 !== Hx && Hx
+       return Sp(pp).some((pp => {
+         var gp;
+         return pp.getBoundingClientRect().bottom > op.top && 0 !== (null === (gp = pp.closest(`.${Dp.g}-exit`)) || void 0 === gp ? void 0 : gp.getBoundingClientRect().height) && Rp(pp, op)
```

#### 18. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L460-L462` → after: `L185-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L185-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/203.js#L185-L186) · [Before (L460-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/203.js#L460-L462)

```diff
-     function hx(xx, Ex, Hx, Kx, rx) {
-       const [vx, Bx, ox] = Hx;
-       xx[0] = Ex[0] + vx * rx + ox * Kx, xx[1] = Ex[1] + Bx, xx[2] = Ex[2] - vx * Kx + ox * rx
+     function Sp(pp) {
+       return Array.from(pp.querySelectorAll(`:scope > .${Dp.g} .NotificationToast`))
```

#### 19. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L464-L472` → after: `L188-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L188-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/203.js#L188-L198) · [Before (L464-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/203.js#L464-L472)

```diff
-   },
-   42439: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       c: () => rx,
-       f: () => Bx
-     });
-     var Kx = Hx(7195);
-     const rx = "particle-",
-       vx = new Set(Kx.e);
+ 
+     function Rp(pp, op) {
+       const gp = pp.getBoundingClientRect(),
+         Zp = new DOMMatrixReadOnly(getComputedStyle(pp).transform).m41;
+       return gp.width > 0 && op.left < gp.right - Zp + ap && op.right > gp.left - Zp - ap
+     }
+     const Fp = {
+       top: null,
+       bottom: null,
+       belowToasts: null
+     };
```

#### 20. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L475` → after: `L201-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L201-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/203.js#L201-L263) · [Before (L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/203.js#L475)

```diff
-       return vx.has(xx)
+       let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pp,
+         gp = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+         Tp = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       const [Dp, Bp] = (0, Zp.useState)(Fp), Ip = (0, Zp.useRef)(null);
+       return (0, Zp.useLayoutEffect)((() => {
+         if (!pp) return;
+         const Zp = new ResizeObserver((() => {
+           Sp()
+         }));
+         Zp.observe(pp), op && op !== pp && Zp.observe(op);
+         let Dp = [],
+           bp = null;
+ 
+         function Up(pp, op, gp) {
+           Bp((Zp => Zp.top === pp && Zp.bottom === op && Zp.belowToasts === gp ? Zp : {
+             top: pp,
+ ... (47 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L478` → after: `L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/203.js#L266) · [Before (L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/203.js#L478)

```diff
-   11554: (xx, Ex, Hx) => {
+   11654: (pp, op, gp) => {
```

#### 22. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L480-L482` → after: `L268-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L268-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/203.js#L268-L269) · [Before (L480-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/203.js#L480-L482)

```diff
-       d: () => Bx,
-       g: () => fx,
-       i: () => ox
+       c: () => zp,
+       d: () => Tp
```

#### 23. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L484-L490` → after: `L271-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L271-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/203.js#L271-L279) · [Before (L484-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/203.js#L484-L490)

```diff
-     Hx(30);
-     var Kx = Hx(2433),
-       rx = Hx(1729),
-       vx = Hx(1722);
-     const Bx = xx => {
-         var Ex, Hx;
-         return (0, vx.k)() && null !== (Ex = null === (Hx = (0, rx.g)()) || void 0 === Hx ? void 0 : Hx.getGlyphForNoaAction(xx)) && void 0 !== Ex ? Ex : null
+     let Zp = null;
+     const Tp = function(pp) {
+         const op = {
+           cycle: pp,
+           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
+         };
+         return Zp = op, () => {
+           Zp === op && (Zp = null)
+         }
```

#### 24. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L492-L494` → after: `L281-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L281-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/203.js#L281-L284) · [Before (L492-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/203.js#L492-L494)

```diff
-       ox = "controllerGlyph:",
-       fx = xx => xx.startsWith(ox);
-     vx.d, Kx.g, Kx.d
+       zp = () => {
+         var pp;
+         return null !== (pp = Zp) && void 0 !== pp && pp.canCycle() ? Zp.cycle : null
+       }
```

#### 25. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L496-L498` → after: `L286-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L286-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/203.js#L286-L294) · [Before (L496-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/203.js#L496-L498)

```diff
-   43617: (xx, Ex, Hx) => {
-     Hx.r(Ex), Hx.d(Ex, {
-       openCharacterPreview: () => FE
+   65295: (pp, op, gp) => {
+     gp.d(op, {
+       d: () => ap,
+       f: () => Op,
+       j: () => Dp,
+       m: () => Bp,
+       n: () => lp,
+       o: () => bp,
+       r: () => Ip
```

#### 26. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L500-L521` → after: `L296-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L296-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/203.js#L296-L298) · [Before (L500-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/203.js#L500-L521)

```diff
-     var Kx = Hx(42694),
-       rx = Hx(3130),
-       vx = Hx(720),
-       Bx = Hx(40402),
-       ox = Hx(3066),
-       fx = Hx(40411),
-       cx = Hx(41346),
-       Tx = Hx(41626),
-       px = Hx(42637),
-       hx = Hx(41945),
-       Px = Hx(41821),
-       Zx = Hx(41937),
-       jx = Hx(41837),
-       Yx = Hx(43578),
-       Sx = Hx(42656),
-       dx = Hx(43544),
- ... (6 more removed lines; see GitHub link above)
+     const Zp = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
+       Tp = [0, 1, 2, 0, 2, 3],
+       zp = [4, 5];
```

#### 27. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L523-L555` → after: `L300-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L300-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/203.js#L300-L301) · [Before (L523-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/203.js#L523-L555)

```diff
-     function ax() {
-       return Promise.all([Hx.e(306), Hx.e(367), Hx.e(0)]).then((() => Hx(64045)))
-     }
-     var Rx = Hx(42793),
-       tx = Hx(43621),
-       Ax = Hx(43633),
-       bx = Hx(43091);
-     var Qx = Hx(5607),
-       nx = Hx(42983);
-     const wx = [0, 1, 0];
-     class Dx {
-       constructor(xx) {
-         this.node = xx, this.nodesByName = new Map, this.rests = new Map, this.clips = new Map;
-         for (const Ex of xx.getChildTransformNodes()) this.nodesByName.set(Ex.name, Ex), this.rests.set(Ex.name, (0, nx.h)(Ex))
-       }
-       play(xx, Ex) {
- ... (17 more removed lines; see GitHub link above)
+     function Op(pp, op, gp, Zp, Tp) {
+       for (let Op = 0; Op < 6; Op++) zp.includes(Op) === Tp && jp(pp, op, gp, Zp, Op)
```

#### 28. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L558-L560` → after: `L304-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L304-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/203.js#L304-L305) · [Before (L558-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/203.js#L558-L560)

```diff
-     function Fx(xx) {
-       let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-       return new hx.l(xx[0] * Ex, xx[1] * Ex, xx[2] * Ex)
+     function Dp(pp, op, gp, Zp) {
+       for (let Tp = 0; Tp < 6; Tp++) jp(pp, op, gp, Zp, Tp)
```

#### 29. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L679-L691` → after: `L308-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L308-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/203.js#L308-L318) · [Before (L679-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/203.js#L679-L691)

```diff
-     function Ix(xx) {
-       const Ex = [],
-         Hx = [],
-         Kx = [],
-         rx = [],
-         vx = void 0 !== xx.width ? xx.width : void 0 !== xx.size ? xx.size : 1,
-         Bx = void 0 !== xx.height ? xx.height : void 0 !== xx.size ? xx.size : 1,
-         ox = 0 === xx.sideOrientation ? 0 : xx.sideOrientation || gx.e.DEFAULTSIDE,
-         fx = vx / 2,
-         cx = Bx / 2;
-       Hx.push(-fx, -cx, 0), Kx.push(0, 0, -1), rx.push(0, Vx.d ? 1 : 0), Hx.push(fx, -cx, 0), Kx.push(0, 0, -1), rx.push(1, Vx.d ? 1 : 0), Hx.push(fx, cx, 0), Kx.push(0, 0, -1), rx.push(1, Vx.d ? 0 : 1), Hx.push(-fx, cx, 0), Kx.push(0, 0, -1), rx.push(0, Vx.d ? 0 : 1), Ex.push(0) … [truncated]
-       const Tx = new gx.e;
-       return Tx.indices = Ex, Tx.positions = Hx, Tx.normals = Kx, Tx.uvs = rx, Tx
+     function ap(pp, op, gp, Zp, Tp) {
+       for (let zp = 0; zp < 3; zp++) {
+         const [Op, ap] = [(zp + 1) % 3, (zp + 2) % 3];
+         for (const Bp of [-1, 1])
+           for (const Ip of [-1, 1]) {
+             const lp = [gp[0], gp[1], gp[2]];
+             lp[Op] += Bp * Zp[Op] / 2, lp[ap] += Ip * Zp[ap] / 2;
+             const bp = [Tp, Tp, Tp];
+             bp[zp] = Zp[zp] + Tp, Dp(pp, op, lp, bp)
+           }
+       }
```

#### 30. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L694-L738` → after: `L321-L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L321-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/203.js#L321-L336) · [Before (L694-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/203.js#L694-L738)

```diff
-     function lx(xx) {
-       let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
-         Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const Kx = new qx.e(xx, Hx);
-       Ex.sideOrientation = qx.e._GetDefaultSideOrientation(Ex.sideOrientation), Kx._originalBuilderSideOrientation = Ex.sideOrientation;
-       return Ix(Ex).applyToMesh(Kx, Ex.updatable), Ex.sourcePlane && (Kx.translate(Ex.sourcePlane.normal, -Ex.sourcePlane.d), Kx.setDirection(Ex.sourcePlane.normal.scale(-1))), Kx
-     }
-     let yx = !1;
-     yx || (yx = !0, gx.e.CreatePlane = Ix, qx.e.CreatePlane = (xx, Ex, Hx, Kx, rx) => lx(xx, {
-       size: Ex,
-       width: Ex,
-       height: Ex,
-       sideOrientation: rx,
-       updatable: Kx
-     }, Hx));
-     var Ux = Hx(43612),
- ... (29 more removed lines; see GitHub link above)
+     function Bp(pp, op, gp, zp, Op) {
+       for (let Dp = 0; Dp < 6; Dp++)
+         for (const ap of [0, 1]) {
+           const [Bp, Ip, lp] = [ap + 2, ap + 1, (ap + 3) % 4], bp = pp.length / 3;
+           for (const [op, Tp] of [
+               [ap, Ip],
+               [Bp, Ip],
+               [Bp, lp],
+               [ap, lp]
+             ])
+             for (let ap = 0; ap < 3; ap++) {
+               const Bp = Zp[3 * (4 * Dp + op) + ap],
+                 Ip = Zp[3 * (4 * Dp + Tp) + ap];
+               pp.push((Bp + (Ip - Bp) * Op) * zp / 2 + gp[ap])
+             }
+           for (const pp of Tp) op.push(bp + pp)
```

#### 31. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L770-L801` → after: `L339-L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L339-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/203.js#L339-L352) · [Before (L770-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/203.js#L770-L801)

```diff
-     var Ox = Hx(142),
-       Wx = Hx(43624);
-     const ix = 2.2 - .05;
-     class zx {
-       constructor(xx, Ex, Hx) {
-         this.camera = xx, this.scale = Ex, this.pitch = Hx, this.worn = new Map, this.fits = !1, this.nametagRise = 0, this.applied = 0
-       }
-       get rise() {
-         return this.nametagRise
-       }
-       wear(xx, Ex) {
-         this.worn.set(xx, Ex), this.raise()
-       }
-       setFits(xx) {
-         this.fits = xx, this.raise()
-       }
- ... (16 more removed lines; see GitHub link above)
+ 
+     function Ip(pp, op, gp) {
+       const Zp = [op[0] - pp[0], op[1] - pp[1], op[2] - pp[2]],
+         Tp = [(pp[0] + op[0]) / 2, (pp[1] + op[1]) / 2, (pp[2] + op[2]) / 2],
+         zp = [];
+       for (let Op = 0; Op < 3; Op++) {
+         const Dp = (Op + 1) % 3,
+           ap = (Op + 2) % 3;
+         for (const Bp of [pp[Dp], op[Dp]])
+           for (const Ip of [pp[ap], op[ap]]) {
+             const pp = [0, 0, 0],
+               op = [gp, gp, gp];
+             pp[Op] = Tp[Op], op[Op] = Zp[Op] + gp, pp[Dp] = Bp, pp[ap] = Ip, zp.push([pp, op])
+           }
```

#### 32. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L804-L823` → after: `L356-L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L356-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/203.js#L356-L365) · [Before (L804-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/203.js#L804-L823)

```diff
-     var Nx = Hx(43528);
-     const Cx = (sx = 4, xE = Nx.p, sx / (8 * xE));
-     var sx, xE;
-     class EE {
-       constructor(xx, Ex) {
-         this.animator = xx, this.attachments = Ex, this.walk = null, this.cycle = 0, this.shown = !1
-       }
-       set(xx) {
-         xx !== this.walk && (this.release(), this.walk = xx, this.cycle = 0)
-       }
-       write(xx) {
-         const {
-           walk: Ex,
-           animator: Hx
-         } = this;
-         null !== Ex && (Hx.isAnimationPlaying(fx.e.Emote) ? this.release() : (this.cycle = (this.cycle + xx * Cx) % 1, Ex.bodyPose(Hx).apply(Hx, Ex.clipTime(this.cycle), 1, !0), this.attachments.writeWalk(Ex, this.cycle, 1), this.shown = !0))
- ... (4 more removed lines; see GitHub link above)
+ 
+     function lp(pp, op, gp) {
+       const Zp = op[0][0],
+         Tp = [],
+         zp = [];
+       for (const [Op, ap] of op) Dp(Tp, zp, [Op[0] - Zp[0], Op[1] - Zp[1], Op[2] - Zp[2]], ap);
+       return pp.createGameMesh({
+         positions: Tp,
+         indices: zp
+       }, gp, Zp)
```

#### 33. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L825-L838` → after: `L367-L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L367-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/203.js#L367-L375) · [Before (L825-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/203.js#L825-L838)

```diff
-     var HE = Hx(43113),
-       KE = Hx(43541),
-       rE = (Hx(43548), Hx(41986), Hx(43551), Hx(37567)),
-       vE = Hx(39775),
-       BE = Hx(43640);
-     let oE, fE, cE, TE, pE, hE, PE, ZE, jE, YE, SE, dE, GE, uE;
-     const aE = 8.33,
-       RE = document.createElement("canvas");
-     async function tE() {
-       await new Promise((xx => {
-         setTimeout((() => {
-           xx()
-         }), 100)
-       }))
+ 
+     function bp(pp, op, gp, Zp) {
+       const Tp = [],
+         zp = [];
+       for (const [Op, ap, Bp, Ip, lp, bp] of op) Dp(Tp, zp, [Ip + .5, lp + .5, bp + .5], [Op, ap, Bp]);
+       return pp.createGameMesh({
+         positions: Tp,
+         indices: zp
+       }, gp, Zp)
```

#### 34. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L843-L855` → after: `L378-L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L378-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/203.js#L378-L382) · [Before (L843-L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/203.js#L843-L855)

```diff
-     function bE(xx, Ex) {
-       if (!TE) return;
-       const Bx = (0, rx.e)();
-       if (Bx.xI(!1), Kx.c.Player.meshApi.updatePlayerCosmetic(Bx.gM, PE, xx, Ex, !0), dE.wear(xx, Ex), "cape" === xx)
-         if (Ex === vx.f) pE.JQ(!1);
-         else {
-           pE.JQ(!0);
-           pE.material.diffuseTexture = new Yx.e(Hx(43649)(`./cape_${Ex}.png`), pE.r_(), {
-             invertY: !1,
-             samplingMode: Yx.e.NEAREST_NEAREST_MIPLINEAR
-           })
-         }
-       "walk" !== xx ? "pet" === xx ? AE.pet = YE.setPet(Ex) : "aura" === xx ? AE.aura = YE.setAura(Ex) : AE[xx] = jE.update(xx, Ex) : uE.set((0, HE.e)(Ex))
+     function jp(pp, op, gp, zp, Op) {
+       let [Dp, ap, Bp] = gp, [Ip, lp, bp] = zp;
+       const jp = pp.length / 3;
+       for (let Tp = 4 * Op; Tp < 4 * Op + 4; Tp++) pp.push(Zp[3 * Tp] * Ip / 2 + Dp, Zp[3 * Tp + 1] * lp / 2 + ap, Zp[3 * Tp + 2] * bp / 2 + Bp);
+       for (const Zp of Tp) op.push(jp + Zp)
```

#### 35. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L858-L860` → after: `L398-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L398-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/203.js#L398-L404) · [Before (L858-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/203.js#L858-L860)

```diff
-     function QE(xx, Ex) {
-       const [Hx, Kx] = (0, vE.f)(xx, Ex, window.devicePixelRatio);
-       oE.setSize(Math.max(Hx, Math.floor(xx)), Math.max(Kx, Math.floor(Ex)))
+     function Dp(pp, op, gp, Dp, ap, Bp) {
+       let [Ip, lp, bp] = Dp;
+       const jp = (Ip + .5 - gp[0]) ** 2 + (lp - gp[1]) ** 2 + (bp + .5 - gp[2]) ** 2;
+       let qp = null;
+       jp <= Bp ** 2 && (zp[0] = Ip + .5, zp[1] = lp + ap, zp[2] = bp + .5, qp = op.projectWorldPosToViewport(zp));
+       const Cp = null !== qp && qp.x > -Tp && qp.x < 100 + Tp && qp.y > -Tp && qp.y < 100 + Tp;
+       return (0, Zp.d)(pp, !Cp), Cp ? (Op.x = qp.x, Op.y = qp.y, Op.distSq = jp, Op) : null
```

#### 36. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L862` → after: `L406-L412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L406-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/203.js#L406-L412) · [Before (L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/203.js#L862)

```diff
-     let nE = 0;
+   },
+   41109: (pp, op, gp) => {
+     gp.d(op, {
+       d: () => Tp,
+       e: () => zp
+     });
+     var Zp = gp(64);
```

#### 37. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L864-L921` → after: `L414-L415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L414-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/203.js#L414-L415) · [Before (L864-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/203.js#L864-L921)

```diff
-       constructor(xx, Ex) {
-         var Hx;
-         this.framing = Ex, this.ready = GE, this.dev = {
-           canvas: () => RE,
-           captureFrame: xx => (0, BE.d)((() => this.closed ? null : RE), (xx => {
-             const Ex = cE.onAfterRenderObservable.addOnce(xx);
-             return () => {
-               cE.onAfterRenderObservable.remove(Ex)
-             }
-           }), xx),
-           isolateHead(xx) {
-             const Ex = hE.getNodeNames(PE);
-             for (let Hx = 0; Hx < Ex.length; Hx++) "HeadMesh" !== Ex[Hx] && "__root__" !== Ex[Hx] && "TorsoNode" !== Ex[Hx] && hE.setNodeEnabled(PE, Hx, !1);
-             if (xx) {
-               const xx = hE.getNamedNode(PE, "HeadMesh");
-               hE.setNodeDisableColorWrite(PE, xx, !0, (xx => {
- ... (42 more removed lines; see GitHub link above)
+       constructor() {
+         this.value = null, this.listeners = new Set
```

#### 38. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L923-L931` → after: `L417-L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L417-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/203.js#L417-L420) · [Before (L923-L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/203.js#L923-L931)

```diff
-       async untilDrawn(xx) {
-         if (await tE(), "cape" === xx && pE) {
-           const xx = pE.material,
-             Ex = null === xx || void 0 === xx ? void 0 : xx.diffuseTexture;
-           Ex && !Ex.isReady() && (await new Promise((xx => {
-             Ex.onLoadObservable.addOnce((() => {
-               xx()
-             }))
-           })), await tE())
+       set(pp) {
+         if (pp !== this.value) {
+           this.value = pp;
+           for (const pp of this.listeners) pp()
```

#### 39. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L939-L943` → after: `L423-L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L423-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/203.js#L423-L426) · [Before (L939-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/203.js#L939-L943)

```diff
-       setOrbit(xx) {
-         DE(xx)
-       }
-       resetCamera() {
-         fE.inertialAlphaOffset = 0, fE.inertialBetaOffset = 0, fE.inertialRadiusOffset = 0, dE.setFits("player" === this.framing), DE(rE.c[this.framing])
+       claim(pp) {
+         return this.set(pp), () => {
+           this.value === pp && this.set(null)
+         }
```

#### 40. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L945-L946` → after: `L428-L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L428-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/203.js#L428-L429) · [Before (L945-L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/203.js#L945-L946)

```diff
-       resize(xx, Ex) {
-         QE(xx, Ex)
+       get() {
+         return this.value
```

#### 41. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L948-L950` → after: `L431-L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L431-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/203.js#L431-L434) · [Before (L948-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/203.js#L948-L950)

```diff
-       close() {
-         var xx;
-         this.closed || (this.closed = !0, nE--, 0 === nE && (oE.stopRenderLoop(), null === (xx = SE) || void 0 === xx || xx.set(null)))
+       subscribe(pp) {
+         return this.listeners.add(pp), () => {
+           this.listeners.delete(pp)
+         }
```

#### 42. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L955-L991` → after: `L439-L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L439-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/203.js#L439-L442) · [Before (L955-L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/203.js#L955-L991)

```diff
-       let {
-         yaw: Ex,
-         pitch: Hx,
-         radius: Kx,
-         target: rx
-       } = xx;
-       dE.orbit((() => {
-         fE.alpha = Ex, fE.beta = Hx, Kx && (fE.radius = Kx), rx && fE.target.set(rx[0], rx[1], rx[2])
-       }))
-     }
- 
-     function FE(xx, Ex) {
-       return xx.appendChild(RE), oE || function() {
-         oE = new cx.d(RE, !0, {
-           preserveDrawingBuffer: !0
-         });
- ... (21 more removed lines; see GitHub link above)
+       const [op, gp] = (0, Zp.useState)((() => pp.get()));
+       return (0, Zp.useEffect)((() => (gp(pp.get()), pp.subscribe((() => {
+         gp(pp.get())
+       })))), [pp]), op
```

#### 43. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L994-L1027` → after: `L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/203.js#L445) · [Before (L994-L1027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/203.js#L994-L1027)

```diff
-   39819: (xx, Ex, Hx) => {
-     function Kx(xx, Ex, Hx) {
-       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(xx, Ex).getContext("2d", Hx);
-       const Kx = document.createElement("canvas");
-       return Kx.width = xx, Kx.height = Ex, Kx.getContext("2d", Hx)
-     }
- 
-     function rx(xx, Ex) {
-       return xx.getContext("2d", Ex)
-     }
-     Hx.d(Ex, {
-       d: () => rx,
-       h: () => Kx
-     })
-   },
-   43640: (xx, Ex, Hx) => {
- ... (18 more removed lines; see GitHub link above)
+   65455: (pp, op, gp) => {
```

#### 44. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L1037-L1038` → after: `L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/203.js#L450) · [Before (L1037-L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/203.js#L1037-L1038)

```diff
-     const Kx = 4e5,
-       rx = 2;
+     const Zp = new WeakMap;
```

#### 45. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L1040-L1048` → after: `L452-L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L452-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/203.js#L452-L458) · [Before (L1040-L1048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/203.js#L1040-L1048)

```diff
-     function vx(xx, Ex, Hx) {
-       let [vx, Bx] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [xx, Ex], ox = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Kx, fx = Math.min(Number.isFinite(Hx) && Hx > 0 ? Hx : 1, rx);
-       const cx = Math.max(0, vx, xx) * Math.max(0, Bx, Ex) * fx * fx;
-       return cx > ox && (fx *= Math.sqrt(ox / cx)), [Math.max(1, Math.floor(Math.max(0, xx) * fx)), Math.max(1, Math.floor(Math.max(0, Ex) * fx))]
-     }
-   },
-   39904: (xx, Ex, Hx) => {
-     function Kx() {
-       return Hx(39909)
+     function Tp(pp) {
+       let op = Zp.get(pp);
+       return op || (op = {
+         hidden: pp.hidden,
+         x: NaN,
+         y: NaN
+       }, Zp.set(pp, op)), op
```

#### 46. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L1051-L1052` → after: `L461-L463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L461-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/203.js#L461-L463) · [Before (L1051-L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/203.js#L1051-L1052)

```diff
-     function rx() {
-       return Hx(39915)
+     function zp(pp, op) {
+       const gp = Tp(pp);
+       gp.hidden !== op && (gp.hidden = op, pp.hidden = op)
```

#### 47. `bundles/bloxd.io/chunks/js/203.js` (Changed code · before: `L1055-L1056` → after: `L466-L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfdR466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-092169936386edf54fd1d0c786d7745ab95a8b4b2747eb7b140f303e03cc3bfd) · [After (L466-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/203.js#L466-L468) · [Before (L1055-L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/203.js#L1055-L1056)

```diff
-     function vx(xx) {
-       return ["pl", "ru", "tr", "uk", "vi"].includes(xx)
+     function Op(pp, op, gp) {
+       const Zp = Tp(pp);
+       Zp.x === op && Zp.y === gp || (Zp.x = op, Zp.y = gp, pp.style.translate = `${op}vw ${gp}vh`)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/204.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/204.js` (27 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1)

#### 1. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/204.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/204.js#L4)

```diff
-   11598: (xx, Ex, Hx) => {
+   41491: (pp, op, gp) => {
```

#### 2. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L6-L3589` → after: `L6-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L6-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/204.js#L6-L28) · [Before (L6-L3589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/204.js#L6-L3589)

```diff
-       b: () => rx,
-       d: () => Bx,
-       e: () => ox,
-       f: () => fx
-     });
-     var Kx = Hx(30);
-     const rx = "touchSprintChanged";
-     let vx = !0;
- 
-     function Bx() {
-       return vx
-     }
- 
-     function ox(xx) {
-       xx !== vx && (vx = xx, Kx.l.ap(rx, xx))
-     }
- ... (3568 more removed lines; see GitHub link above)
+       c: () => ip,
+       f: () => rp,
+       h: () => jp,
+       k: () => Vp,
+       m: () => bp,
+       n: () => dp,
+       q: () => Up
+     });
+     var Zp = gp(38201),
+       Tp = gp(4273),
+       zp = gp(4281),
+       Op = gp(11654),
+       Dp = gp(1946),
+       ap = gp(41109),
+       Bp = gp(64),
+       Ip = gp(79),
+ ... (7 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L3593-L3688` → after: `L32-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L32-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/204.js#L32-L47) · [Before (L3593-L3688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/204.js#L3593-L3688)

```diff
-       const Ex = (0, vx.dc)(xx);
-       return {
-         [Ex]: {
-           positions: [{
-             block: Ex,
-             x: 0,
-             y: 0,
-             z: 0
-           }, {
-             block: `_${Ex} Top Left`,
-             x: 0,
-             y: 1,
-             z: 0
-           }, {
-             block: `_${Ex} Top Right`,
-             x: -1,
- ... (80 more removed lines; see GitHub link above)
+       var op;
+       let {
+         show: gp
+       } = pp;
+       (0, Dp.h)(Tp.c, (0, Tp.C)());
+       const ap = null === (op = (0, Tp.C)()) || void 0 === op ? void 0 : op.menu;
+       return (0, Bp.useEffect)((() => {
+         var pp;
+         gp || (null === ap || void 0 === ap || null === (pp = ap.onClose) || void 0 === pp || pp.call(ap), (0, zp.p)())
+       }), [gp, ap]), (0, Bp.useEffect)((() => gp ? (0, Op.d)(zp.y, zp.g) : void 0), [gp]), (0, lp.jsx)(Zp.e, {
+         showing: gp,
+         globallyUniqueKey: "clientGameMenu",
+         children: null === ap || void 0 === ap ? void 0 : ap.content
+       })
+     }
+     const qp = new Map;
```

#### 4. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L3691-L3766` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/204.js#L50-L51) · [Before (L3691-L3766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/204.js#L3691-L3766)

```diff
-       const Ex = `_${xx} Back`,
-         Hx = `_${xx} Dish`;
-       return {
-         [xx]: {
-           positions: [{
-             block: xx,
-             x: 0,
-             y: 0,
-             z: 0
-           }, {
-             block: Ex,
-             x: 0,
-             y: 0,
-             z: -1
-           }, {
-             block: Hx,
- ... (60 more removed lines; see GitHub link above)
+       let op = qp.get(pp);
+       return op || (op = new ap.d, qp.set(pp, op)), op
```

#### 5. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L3825-L3826` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/204.js#L56) · [Before (L3825-L3826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/204.js#L3825-L3826)

```diff
-         dx: Ex,
-         dz: Hx
+         placement: op = "bottom"
```

#### 6. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L3828-L3875` → after: `L58-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L58-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/204.js#L58-L63) · [Before (L3828-L3875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/204.js#L3828-L3875)

```diff
-       return [Ex, 0, Hx]
-     }));
- 
-     function ox(xx) {
-       const Ex = Kx.h[xx];
-       return !!Ex && xx !== Kx.d && !Ex.model && !Ex.Th && !1 !== Ex.solid && !Ex.sj
-     }
-     class fx {
-       constructor(xx) {
-         this.model = xx, this.reshapeOffsets = [...Bx, [0, -1, 0]]
-       }
-       handles(xx) {
-         const Ex = Kx.h[xx];
-         return (null === Ex || void 0 === Ex ? void 0 : Ex.model) === this.model && void 0 !== Ex.attachedTop
-       }
-       affects(xx) {
- ... (32 more removed lines; see GitHub link above)
+       const gp = (0, Bp.useRef)(null);
+       return (0, Bp.useLayoutEffect)((() => Cp(op).claim(gp.current)), [op]), (0, lp.jsx)("div", {
+         ref: gp,
+         id: `clientGameHud-${op}`,
+         style: {
+           display: "contents"
```

#### 7. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L3877-L3891` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/204.js#L65) · [Before (L3877-L3891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/204.js#L3877-L3891)

```diff
-       if (Kx.enchantmentData)
-         for (const px in Kx.enchantmentData) {
-           const xx = Kx.enchantmentData[px];
-           if (!xx) continue;
-           if ("object" !== typeof xx) {
-             Kx.enchantmentData[px] = void 0;
-             continue
-           }
-           const Ex = xx.icon,
-             Hx = xx.description;
-           var ox, fx, cx, Tx;
-           if ("string" !== typeof Ex) Kx.enchantmentData[px].icon = null !== (ox = null === Ex || void 0 === Ex || null === (fx = Ex.toString) || void 0 === fx ? void 0 : fx.call(Ex)) && void 0 !== ox ? ox : void 0;
-           if ("string" !== typeof Hx) Kx.enchantmentData[px].description = null !== (cx = null === Hx || void 0 === Hx || null === (Tx = Hx.toString) || void 0 === Tx ? void 0 : Tx.call(Hx)) && void 0 !== cx ? cx : void 0
-         }
-       return Ex.customAttributes = Kx, Ex
+       })
```

#### 8. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L3910` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/204.js#L69) · [Before (L3910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/204.js#L3910)

```diff
-       return Bx <= xx && xx <= ox
+       return (0, ap.e)(Cp(pp))
```

#### 9. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L3919-L4013` → after: `L73-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L73-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/204.js#L73-L78) · [Before (L3919-L4013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/204.js#L3919-L4013)

```diff
-       var Ex, Hx;
-       return "string" === typeof(null === xx || void 0 === xx || null === (Ex = xx.persisted) || void 0 === Ex || null === (Hx = Ex.shared) || void 0 === Hx ? void 0 : Hx.text)
-     }
- 
-     function Sx(xx, Ex) {
-       let [Hx, , Kx] = Ex;
-       const [vx, , Bx] = rx.v[xx][Px];
-       return Hx * vx + Kx * Bx
-     }
- 
-     function dx(xx, Ex, Hx) {
-       return Hx[1] - Ex[1] || Sx(xx, Ex) - Sx(xx, Hx)
-     }
- 
-     function Gx(xx, Ex, Hx, vx, ox) {
-       var fx;
- ... (79 more removed lines; see GitHub link above)
+       let {
+         children: op,
+         placement: gp = "bottom"
+       } = pp;
+       const Zp = Up(gp);
+       return Zp ? (0, Ip.createPortal)(op, Zp) : null
```

#### 10. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L4016-L4034` → after: `L82-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L82-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/204.js#L82-L92) · [Before (L4016-L4034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/204.js#L4016-L4034)

```diff
-     function tx(xx, Ex, Hx, Bx, ox) {
-       if (null !== Hx && fx(Hx)) {
-         const {
-           rootName: xx,
-           rot: Ex
-         } = Kx.h[Hx].meta;
-         if (rx.v[Ex].some((xx => {
-             let [Ex, Hx, Kx] = xx;
-             return Ex === Bx[0] && Hx === Bx[1] && Kx === Bx[2]
-           }))) return {
-           root: xx,
-           rot: Ex
-         }
-       }
-       const [cx, Tx] = rx.l[ox], px = xx(Ex[0] - cx, Ex[1], Ex[2] - Tx);
-       return {
- ... (3 more removed lines; see GitHub link above)
+     function Vp() {
+       const pp = (0, ap.e)(dp);
+       return (0, lp.jsx)("div", {
+         className: "ClientGameTopCentre",
+         style: null === pp ? void 0 : {
+           "--top-hud-floor": `${pp}px`
+         },
+         children: (0, lp.jsx)(ip, {
+           placement: "topCentre"
+         })
+       })
```

#### 11. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L4037` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/204.js#L95) · [Before (L4037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/204.js#L4037)

```diff
-   43304: (xx, Ex, Hx) => {
+   38201: (pp, op, gp) => {
```

#### 12. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L4039` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/204.js#L97) · [Before (L4039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/204.js#L4039)

```diff
-       d: () => Kx
+       e: () => zp
```

#### 13. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L4041-L4078` → after: `L99-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L99-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/204.js#L99-L111) · [Before (L4041-L4078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/204.js#L4041-L4078)

```diff
-     const Kx = {
-       IT: 1,
-       fluidDrag: -1,
-       fluidDragHorizontal: -1,
-       fluidDragVertical: -1,
-       gravityMultiplier: 2,
-       width: .5,
-       height: 1.8,
-       canRun: !0,
-       jumpMultiplier: 1,
-       upwardImpulseOnUse: 0,
-       canAutoStep: !0,
-       canAutoStepByBlock: {},
-       riderOffset: [0, 0, 0],
-       pose: "standing",
-       effect: null,
- ... (22 more removed lines; see GitHub link above)
+     var Zp = gp(6657),
+       Tp = gp(6651);
+ 
+     function zp(pp) {
+       let {
+         children: op,
+         showing: gp,
+         globallyUniqueKey: zp,
+         alwaysMountChildren: Op = !1,
+         doGameplayStartStopOnShow: Dp = !0,
+         keepsMovement: ap = !1
+       } = pp;
+       return (0, Tp.d)(!0, gp, zp, ap), (0, Zp.e)(Dp, gp), gp || Op ? op : null
```

#### 14. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L4081` → after: `L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/204.js#L114) · [Before (L4081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/204.js#L4081)

```diff
-   43297: (xx, Ex, Hx) => {
+   11654: (pp, op, gp) => {
```

#### 15. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L4083-L4087` → after: `L116-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L116-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/204.js#L116-L117) · [Before (L4083-L4087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/204.js#L4083-L4087)

```diff
-       b: () => Mx,
-       f: () => yx,
-       i: () => gx,
-       k: () => Wx,
-       n: () => lx
+       c: () => zp,
+       d: () => Tp
```

#### 16. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L4089-L4218` → after: `L119-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L119-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/204.js#L119-L126) · [Before (L4089-L4218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/204.js#L4089-L4218)

```diff
-     var Kx = Hx(8841),
-       rx = Hx(12047),
-       vx = Hx(43304),
-       Bx = Hx(468);
-     const ox = {
-         IT: .25,
-         fluidDrag: 2,
-         fluidDragHorizontal: 0,
-         fluidDragVertical: 2,
-         gravityMultiplier: 2,
-         width: .5,
-         height: 1.2,
-         canRun: !1,
-         jumpMultiplier: 0,
-         canAutoStep: !1,
-         canAutoStepByBlock: Object.fromEntries(Bx.Cc.map((xx => [xx, !0]))),
- ... (114 more removed lines; see GitHub link above)
+     let Zp = null;
+     const Tp = function(pp) {
+         const op = {
+           cycle: pp,
+           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
+         };
+         return Zp = op, () => {
+           Zp === op && (Zp = null)
```

#### 17. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L4251-L4281` → after: `L129-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L129-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/204.js#L129-L131) · [Before (L4251-L4281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/204.js#L4251-L4281)

```diff
-       [Kx.j.GOLD_MINING_DRILL]: Px("Gold Mining Drill", 5),
-       [Kx.j.IRON_MINING_DRILL]: Px("Iron Mining Drill", 4),
-       [Kx.j.DIAMOND_MINING_DRILL]: Px("Diamond Mining Drill", 6),
-       [Kx.j.MOONSTONE_MINING_DRILL]: Px("Moonstone Mining Drill", 7),
-       [Kx.j.ARMORED_CAR]: {
-         IT: 4.5,
-         gravityMultiplier: 4,
-         jumpMultiplier: 2.5,
-         speedMultiplier: 9,
-         fluidSpeedMultiplier: .4 / 9,
-         riderOffset: [0, .25, -.2],
-         effect: {
-           name: "Driving",
-           icon: "Armored Car"
-         },
-         standingFriction: 1.6,
- ... (15 more removed lines; see GitHub link above)
+       zp = () => {
+         var pp;
+         return null !== (pp = Zp) && void 0 !== pp && pp.canCycle() ? Zp.cycle : null
```

#### 18. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L4283` → after: `L133-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L133-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/204.js#L133-L150) · [Before (L4283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/204.js#L4283)

```diff
-     };
+   },
+   67828: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       Smp2OnboardingUi: () => ip
+     });
+     var Zp = gp(64),
+       Tp = gp(1396),
+       zp = gp.n(Tp),
+       Op = gp(65495),
+       Dp = gp(20),
+       ap = gp(41491),
+       Bp = gp(4015),
+       Ip = gp(2759),
+       lp = gp(1607),
+       bp = gp(5196),
+       jp = gp(1401),
+ ... (2 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L4286-L4295` → after: `L153-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L153-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/204.js#L153-L208) · [Before (L4286-L4295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/204.js#L4286-L4295)

```diff
-       return {
-         model: "cameraDirection",
-         maxSpeed: xx,
-         minSpeed: .5,
-         pitchAcceleration: .0125,
-         friction: 0,
-         impulseDecayTicks: 100,
-         biasMagnitude: 1.5,
-         excessVelocityBleedPerTick: .5
-       }
+       let {
+         store: op
+       } = pp;
+       const gp = function(pp) {
+           const [op, gp] = (0, Zp.useState)((() => pp.get()));
+           return (0, Zp.useEffect)((() => {
+             const op = Dp.e.subscribe(qp.d, (pp => {
+               gp(pp)
+             }));
+             return gp(pp.get()), () => {
+               Dp.e.unsubscribe(op)
+             }
+           }), [pp]), op
+         }(op),
+         Tp = (0, bp.c)(),
+         zp = (0, jp.h)().length > 0,
+ ... (40 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L4365-L4371` → after: `L212-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L212-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/204.js#L212-L251) · [Before (L4365-L4371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/204.js#L4365-L4371)

```diff
-       return {
-         effect: {
-           name: "Floating",
-           icon: `${xx} Balloon`,
-           duration: 16e3
-         }
-       }
+       let {
+         path: op
+       } = pp;
+       const gp = op.steps[op.step],
+         Zp = (0, Op.m)(gp);
+       return (0, Cp.jsxs)(lp.b, {
+         level: 2,
+         surface: "hud",
+         className: "Smp2PathCard",
+         children: [(0, Cp.jsx)("span", {
+           className: "Smp2PathTitle",
+           children: op.title
+         }), (0, Cp.jsx)("div", {
+           className: "Smp2PathSegments",
+           "aria-hidden": "true",
+           children: op.steps.map(((pp, gp) => (0, Cp.jsx)("span", {
+ ... (24 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L4373-L4389` → after: `L253-L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L253-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/204.js#L253-L259) · [Before (L4373-L4389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/204.js#L4373-L4389)

```diff
-     const ax = {
-       [Kx.v.ROTATION_1]: {
-         fixedHeading: 0
-       },
-       [Kx.v.ROTATION_2]: {
-         fixedHeading: Math.PI / 2
-       },
-       [Kx.v.ROTATION_3]: {
-         fixedHeading: Math.PI
-       },
-       [Kx.v.ROTATION_4]: {
-         fixedHeading: -Math.PI / 2
-       }
-     };
-     var Rx = function(xx) {
-       return xx[xx.Unset = 0] = "Unset", xx[xx.Off = 1] = "Off", xx[xx.On = 2] = "On", xx
- ... (1 more removed lines; see GitHub link above)
+   },
+   41109: (pp, op, gp) => {
+     gp.d(op, {
+       d: () => Tp,
+       e: () => zp
+     });
+     var Zp = gp(64);
```

#### 22. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L4391-L4439` → after: `L261-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L261-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/204.js#L261-L262) · [Before (L4391-L4439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/204.js#L4391-L4439)

```diff
-       constructor(xx, Ex) {
-         this.baseSettings = void 0, this.tierSettings = void 0, this.minSettings = void 0, this.maxSettings = void 0, this.baseBlockLookups = void 0, this.tierBlockLookups = void 0, this.baseSettings = {
-           ...vx.d,
-           ...xx
-         };
-         const Hx = {};
-         for (const vx in Ex) {
-           const xx = Number(vx);
-           Hx[xx] = {
-             ...this.baseSettings,
-             ...Ex[xx]
-           }
-         }
-         this.tierSettings = {
-           ...Hx
-         };
- ... (33 more removed lines; see GitHub link above)
+       constructor() {
+         this.value = null, this.listeners = new Set
```

#### 23. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L4441-L4464` → after: `L264-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L264-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/204.js#L264-L267) · [Before (L4441-L4464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/204.js#L4441-L4464)

```diff
-       getAllSettingsForTier(xx) {
-         return null === xx ? this.baseSettings : this.tierSettings[xx]
-       }
-       getBlockLookupsForTier(xx) {
-         return null === xx ? this.baseBlockLookups : this.tierBlockLookups[xx]
-       }
-       getMinSetting(xx) {
-         return this.minSettings[xx]
-       }
-       getMaxSetting(xx) {
-         return this.maxSettings[xx]
-       }
-       buildTierLookups(xx, Ex) {
-         const Hx = xx(this.baseSettings),
-           Kx = Ex(Hx),
-           rx = {};
- ... (8 more removed lines; see GitHub link above)
+       set(pp) {
+         if (pp !== this.value) {
+           this.value = pp;
+           for (const pp of this.listeners) pp()
```

#### 24. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L4467-L4581` → after: `L270-L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L270-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/204.js#L270-L272) · [Before (L4467-L4581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/204.js#L4467-L4581)

```diff
-     }
- 
-     function Ax(xx) {
-       return (0, Bx.Jc)(xx) ? null : (0, Bx.X)(rx.o, (Ex => {
-         var Hx;
-         return null !== (Hx = xx[(0, rx.e)(Ex)]) && void 0 !== Hx ? Hx : 1
-       }), Float64Array)
-     }
- 
-     function bx(xx) {
-       return (0, Bx.Jc)(xx) ? null : (0, Bx.X)(rx.o, (Ex => {
-         const Hx = xx[(0, rx.e)(Ex)];
-         return void 0 === Hx ? Rx.Unset : Hx ? Rx.On : Rx.Off
-       }), Uint8Array)
-     }
-     const Qx = {
- ... (99 more removed lines; see GitHub link above)
+       claim(pp) {
+         return this.set(pp), () => {
+           this.value === pp && this.set(null)
```

#### 25. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L4584-L4962` → after: `L275-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L275-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/204.js#L275-L280) · [Before (L4584-L4962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/204.js#L4584-L4962)

```diff
-     }
-     const gx = {
-       Boat: {
-         meshItemName: "INTERNAL_MESH_Boat",
-         physicsState: {
-           type: Kx.r.BOAT,
-           tier: Kx.h.WOOD
-         },
-         validBlockIds: [nx, wx],
-         meshSize: 1.2,
-         placeSound: "splash1"
-       },
-       "Obsidian Boat": {
-         meshItemName: "INTERNAL_MESH_Obsidian Boat",
-         physicsState: {
-           type: Kx.r.BOAT,
- ... (363 more removed lines; see GitHub link above)
+       get() {
+         return this.value
+       }
+       subscribe(pp) {
+         return this.listeners.add(pp), () => {
+           this.listeners.delete(pp)
```

#### 26. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L4964-L4975` → after: `L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/204.js#L282) · [Before (L4964-L4975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/204.js#L4964-L4975)

```diff
-       };
-     const mx = new Set(Object.values(kx).map((xx => xx.physicsState.type))),
-       Lx = new Set(Object.values(ex).map((xx => xx.physicsState.type)));
- 
-     function Ox(xx) {
-       return xx === Kx.r.DEFAULT || function(xx) {
-         return mx.has(xx) || Lx.has(xx)
-       }(xx)
-     }
- 
-     function Wx(xx) {
-       return !Ox(xx) && xx !== Kx.r.SLEEPING
+       }
```

#### 27. `bundles/bloxd.io/chunks/js/204.js` (Changed code · before: `L4990-L4997` → after: `L286-L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-31fc01294ba2946c332635c1fb834e705c956ff36d6cabaaeb85402d3c60e9f1) · [After (L286-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/204.js#L286-L289) · [Before (L4990-L4997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/204.js#L4990-L4997)

```diff
-       const Ex = xx.indexOf("|");
-       return -1 === Ex ? {
-         item: xx,
-         clientPredictedThrower: null
-       } : {
-         item: xx.slice(0, Ex),
-         clientPredictedThrower: xx.slice(Ex + 1)
-       }
+       const [op, gp] = (0, Zp.useState)((() => pp.get()));
+       return (0, Zp.useEffect)((() => (gp(pp.get()), pp.subscribe((() => {
+         gp(pp.get())
+       })))), [pp]), op
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/205.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/205.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7)

#### 1. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/205.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/205.js#L2)

```diff
- export const ids = [205, 267];
+ export const ids = [205];
```

#### 2. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/205.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/205.js#L4)

```diff
-   40207: (xx, Ex, Hx) => {
+   11716: (pp, op, gp) => {
```

#### 3. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L6-L8` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/205.js#L6) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/205.js#L6-L8)

```diff
-       b: () => Yx,
-       e: () => Px,
-       h: () => jx
+       d: () => Op
```

#### 4. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L10-L18` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/205.js#L8-L10) · [Before (L10-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/205.js#L10-L18)

```diff
-     var Kx = Hx(1311),
-       rx = Hx.n(Kx),
-       vx = Hx(4199),
-       Bx = Hx(40217),
-       ox = Hx(40228),
-       fx = Hx(1391),
-       cx = Hx(40215),
-       Tx = Hx(40225),
-       px = Hx(1482);
+     var Zp = gp(11718),
+       Tp = gp(776),
+       zp = gp(848);
```

#### 5. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L21-L39` → after: `L13-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L13-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/205.js#L13-L36) · [Before (L21-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/205.js#L21-L39)

```diff
-       let {
-         achievementKey: Ex,
-         unlockedAt: Hx
-       } = xx;
-       const {
-         t: Kx,
-         selectedLanguage: rx
-       } = (0, fx.J)(), ox = (0, vx.i)(Ex), hx = Bx.c.getDefinition(Ex);
-       if (!ox || !hx) return null;
-       const Px = null === Hx ? hx.title : `${hx.title}\n${Kx("achievements:unlockedOn",{date:(0,Tx.c)(rx.code,Hx)})}`;
-       return (0, px.jsx)("span", {
-         className: "UnlockedAchievementIcon",
-         title: Px,
-         children: (0, px.jsx)(cx.e, {
-           scope: ox.scope,
-           id: ox.name,
- ... (3 more removed lines; see GitHub link above)
+       var op, gp;
+       if ((0, Tp.G)(pp)) return !0;
+       const Op = null !== (op = null === (gp = zp.siteUsedData[zp.siteUsed]) || void 0 === gp ? void 0 : gp.adConfig.showRewardedAds) && void 0 !== op && op;
+       for (const Tp in pp) {
+         const op = pp[Tp];
+         if (null !== op && void 0 !== op && op.items)
+           for (const pp in op.items)
+             if ((0, Zp.k)(op.items[pp], Op)) return !1
+       }
+       return !0
+     }
+   },
+   65144: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       getClientGameLeaderboardKey: () => Zp.w,
+       getClientGameMapKey: () => Zp.z,
+ ... (8 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L43-L410` → after: `L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/205.js#L40) · [Before (L43-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/205.js#L43-L410)

```diff
-       var Ex;
-       let {
-         unlock: Hx,
-         onPick: Kx
-       } = xx;
-       const {
-         t: rx
-       } = (0, fx.J)(), vx = null === Hx.achKey ? null : Bx.c.getDefinition(Hx.achKey);
-       if (null !== Hx.achKey && !vx) return null;
-       const ox = null !== Hx.achKey ? (0, px.jsx)(hx, {
-         achievementKey: Hx.achKey,
-         unlockedAt: Hx.achUnlockedAt
-       }) : (0, px.jsx)("span", {
-         className: "UnlockedAchievementIcon",
-         title: rx("achievements:secretTitle"),
-         children: (0, px.jsx)(Zx, {
- ... (352 more removed lines; see GitHub link above)
+       return "object" === typeof pp ? pp.option : pp
```

#### 7. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L415` → after: `L45-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L45-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/205.js#L45-L50) · [Before (L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/205.js#L415)

```diff
-       return Ex || (null !== (Hx = xx.achXp) && void 0 !== Hx ? Hx : 0) > 0 || Bx(xx)
+       if ("dropdown" === (null === (gp = pp.userInput) || void 0 === gp ? void 0 : gp.type) && "object" === typeof pp.userInput.dropdownOptions[0]) {
+         for (const gp of pp.userInput.dropdownOptions)
+           if (Tp(gp) === op) return "object" === typeof gp ? gp.cost : pp.cost;
+         console.error("Didn't find matching option for dropdown item. Item:", pp, "input:", op)
+       }
+       return pp.cost
```

#### 8. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L418-L434` → after: `L53-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L53-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/205.js#L53-L56) · [Before (L418-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/205.js#L418-L434)

```diff
-     function fx(xx) {
-       let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Kx.c;
-       const Hx = [],
-         Bx = [];
-       let ox = 0;
-       for (const Kx of xx) {
-         const xx = Ex.getDefinition(Kx);
-         xx && (Ex.isClaimableIn(Kx, []) ? (Hx.push(Kx), ox += (0, rx._)(xx)) : Bx.push((0, vx.i)(Kx).scope))
-       }
-       if (0 === Hx.length && 0 === Bx.length) return null;
-       const fx = new Set(Bx);
-       return {
-         keys: Hx,
-         xp: ox,
-         inGames: Bx.length,
-         inGameScope: 1 === fx.size ? [...fx][0] : null
- ... (1 more removed lines; see GitHub link above)
+     function Op(pp, op, gp) {
+       var Zp;
+       const Tp = null !== (Zp = gp.excludedPlayers) && void 0 !== Zp ? Zp : [op];
+       return pp.filter((pp => !Tp.includes(pp)))
```

#### 9. `bundles/bloxd.io/chunks/js/205.js` (Changed code · before: `L453-L527` → after: `L60-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-2e4362683a0edde846fd7c2bb9b0ea3bd523791d14aeb44a006fd7157bfb88a7) · [After (L60-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/205.js#L60-L62) · [Before (L453-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/205.js#L453-L527)

```diff
-       g: () => fx
-     });
-     var Kx = Hx(25),
-       rx = Hx(1646),
-       vx = Hx(113);
-     const Bx = {
-       blockMined: {
-         pattern: [18],
-         priority: 1,
-         minGapMs: 120
-       },
-       hitLanded: {
-         pattern: [20],
-         priority: 2,
-         minGapMs: 80
-       },
- ... (59 more removed lines; see GitHub link above)
+       d: () => Tp,
+       h: () => Op,
+       k: () => Zp
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/206.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/206.js` (42 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643)

#### 1. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L4-L139` → after: `L4-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L4-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/206.js#L4-L17) · [Before (L4-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/206.js#L4-L139)

```diff
-   11679: (xx, Ex, Hx) => {
-     Hx.r(Ex), Hx.d(Ex, {
-       default: () => gE
-     });
-     var Kx = Hx(1857),
-       rx = Hx(25),
-       vx = Hx(6641),
-       Bx = Hx(76),
-       ox = Hx(1766);
-     var fx = Hx(2437),
-       cx = Hx(1845),
-       Tx = Hx(1662),
-       px = Hx(1391),
-       hx = Hx(11684),
-       Px = Hx(11689),
-       Zx = Hx(11695),
- ... (120 more removed lines; see GitHub link above)
+   44578: (pp, op, gp) => {
+     var Zp = {
+       "./cape_cow_cream.png": 31051,
+       "./cape_cow_normal.png": 31057,
+       "./cape_creator_level1.png": 31064,
+       "./cape_creator_level2.png": 31073,
+       "./cape_creator_level3.png": 31082,
+       "./cape_gift.png": 31085,
+       "./cape_none.png": 31088,
+       "./cape_pig.png": 31093,
+       "./cape_sheep.png": 31102,
+       "./cape_super.png": 31111,
+       "./cape_super_inverted.png": 31117,
+       "./cape_youtuber.png": 31125
```

#### 2. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L144` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/206.js#L21-L22) · [Before (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/206.js#L144)

```diff
-       xx.setGamePackConfirm(Nx), sx = xx
+       var op = zp(pp);
+       return gp(op)
```

#### 3. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L190-L209` → after: `L26-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L26-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/206.js#L26-L28) · [Before (L190-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/206.js#L190-L209)

```diff
-       return jx.c.setupDiscordLobby(xx, "classic").then((() => ({
-         next: "matchmake",
-         discordContext: xx
-       }))).catch((xx => (console.error("Failed to setup discord lobby", xx), {
-         next: "back"
-       })))
-     }
- 
-     function DE(xx) {
-       switch (xx.next) {
-         case "joinWithContext":
-           return wE(xx.discordContext);
-         case "discordLogin":
-           return {
-             next: "discordLogin"
-           };
- ... (4 more removed lines; see GitHub link above)
+       if (!gp.o(Zp, pp)) {
+         var op = new Error("Cannot find module '" + pp + "'");
+         throw op.code = "MODULE_NOT_FOUND", op
```

#### 4. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L212` → after: `L32-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L32-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/206.js#L32-L36) · [Before (L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/206.js#L212)

```diff
- 
+     Tp.keys = function() {
+       return Object.keys(Zp)
+     }, Tp.resolve = zp, pp.exports = Tp, Tp.id = 44578
+   },
+   44564: (pp, op, gp) => {
```

#### 5. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L214-L216` → after: `L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/206.js#L38) · [Before (L214-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/206.js#L214-L216)

```diff
-       if (null === xx || void 0 === xx || !xx.isError()) return !1;
-       const Ex = xx.asError();
-       return Ex.code === Yx.q.REQUEST_TO_MATCHMAKING && !(0, jE.c)(Ex.debugResult.error)
+       return void 0 === pp ? void 0 : [pp[0], pp[1], pp[2]]
```

#### 6. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L220` → after: `L42-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L42-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/206.js#L42-L61) · [Before (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/206.js#L220)

```diff
-       return !0 === (null === xx || void 0 === xx ? void 0 : xx.isError()) && !0 === xx.asError().debugResult.serverWaitEnded
+       const op = pp.particles;
+       return {
+         opts: {
+           texture: op.texture,
+           capacity: op.capacity,
+           minLifeTime: op.minLifeTime,
+           maxLifeTime: op.maxLifeTime,
+           minSize: op.minSize,
+           maxSize: op.maxSize,
+           minEmitPower: op.minEmitPower,
+           maxEmitPower: op.maxEmitPower,
+           emitRate: op.emitRate,
+           gravity: Zp(op.gravity),
+           dir1: Zp(op.dir1),
+           dir2: Zp(op.dir2),
+           colorGradients: op.colorGradients,
+ ... (4 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L222-L284` → after: `L63-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L63-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/206.js#L63-L224) · [Before (L222-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/206.js#L222-L284)

```diff
-     async function qE(xx, Ex, Hx, Kx) {
-       const Bx = (0, hE.K)(Ex);
-       async function ox(xx, Ex, Hx, ox) {
-         if (ox.aborted) return null;
-         null === rx.d.get("gameEntrySource") && (0, rx.i)("directPlayUrl"), (0, ex.loadWasmPlay)().catch((() => {})), rx.d.set({
-           gameState: "findingLobby"
-         }), Gx.l.ap("loadingScreenState", "loadingPage:findingLobby");
-         const cx = await Sx.userContextManager.getCurrentUserContext();
-         cx.markTrafficCodeWanted(), cx.playerHasRank("admin") || fx.gameBridge.send("setRequestedReview", null), fx.gameBridge.send("setRequestedGame", {
-           gameNameWithVariation: Ex,
-           discordContext: xx instanceof lx.h ? xx.getSerialisableParams() : null
-         });
-         const Tx = mx.h.playInputAt();
-         (0, rE.f)(null !== Tx && void 0 !== Tx ? Tx : performance.now()), Kx.fromTap = null !== Tx, Kx.mark("phase_join_started");
-         const px = await async function(xx, Ex, Hx, Kx, rx, Bx, ox) {
-           try {
- ... (47 more removed lines; see GitHub link above)
+     gp.d(op, {
+       c: () => Tp
+     })
+   },
+   44558: (pp, op, gp) => {
+     gp.d(op, {
+       c: () => Tp,
+       d: () => Zp
+     });
+     const Zp = 130,
+       Tp = {
+         hat: {
+           hat_0_0: 141,
+           hat_0_1: 141,
+           hat_0_2: 141,
+           hat_0_3: 141,
+ ... (146 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L286-L325` → after: `L226-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L226-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/206.js#L226-L359) · [Before (L286-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/206.js#L286-L325)

```diff
-       }), (async xx => {
-         var Hx;
-         if (Bx) return;
-         const Kx = (0, bx.H)();
-         null !== Kx && (await Kx, xx.aborted) || (null !== (Hx = Ix.d[Ex]) && void 0 !== Hx && Hx.playAdBeforeMatchmaking ? (mx.h.skipPlayWait(), await new Promise((xx => {
-           (0, bx.ib)((() => {
-             xx(!0)
-           }), "video_start")
-         }))) : (0, bx.ib)((() => {}), "video_start"))
-       }))
-     }
- 
-     function gE() {
-       const {
-         t: xx
-       } = (0, px.J)(), Ex = (0, cx.useNavigatePreserveSearch)(), Hx = (0, Kx.r)(), jx = (0, Kx.w)(), dx = (0, Bx.useRef)({
- ... (24 more removed lines; see GitHub link above)
+       }
+   },
+   44550: (pp, op, gp) => {
+     gp.d(op, {
+       e: () => ap,
+       i: () => Ip,
+       l: () => Bp,
+       p: () => bp
+     });
+     var Zp = gp(133),
+       Tp = gp(3257),
+       zp = gp(44558);
+     const Op = {
+         hat: {
+           hat_0_0: 132,
+           hat_0_1: 132,
+ ... (118 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L327-L422` → after: `L361-L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L361-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/206.js#L361-L375) · [Before (L327-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/206.js#L327-L422)

```diff
-       }), []), (0, Bx.useEffect)((() => {
-         var xx, Ex, Kx, Bx;
-         const ox = Ox.current;
-         Ox.current = !1;
-         const {
-           t: px,
-           navigate: Qx
-         } = dx.current, nx = (0, EE.l)(jx, Hx.search);
-         if (jx.lobbyName && !new URLSearchParams(Hx.search).has("lobby")) return void Qx(bE(nx.gameNameWithVariation, nx.lobbyName, nx.review), {
-           replace: !0
-         });
-         let lx = Promise.resolve({
-           next: "matchmake"
-         });
-         const Ux = (0, EE.d)(Hx.pathname, nx.lobbyName, rx.d.get("discordContext"));
-         if (Hx.pathname === EE.b) {
- ... (80 more removed lines; see GitHub link above)
+       },
+       Dp = ["hat", "head"];
+     class ap {
+       constructor() {
+         let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
+         this.random = pp, this.pose = {
+           pos: [0, 0, 0],
+           yaw: 0,
+           mode: "flying",
+           seated: !1,
+           moving: !1,
+           clip: void 0
+         }, this.wC = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN
+       }
+       step(pp) {
```

#### 10. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L424-L542` → after: `L377-L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L377-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/206.js#L377-L388) · [Before (L424-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/206.js#L424-L542)

```diff
-         const SE = null !== Mx.current;
-         Mx.current = null, (0, fE.j)(null);
-         const dE = () => {
-           ix || fx.gameBridge.latest("connectedGame").review ? (0, cx.navigateToHomePage)() : (Jx.current = SE, Qx(-1))
-         };
-         let GE = !1;
-         const uE = Hx.pathname + Hx.search,
-           aE = () => !GE && gx.current === uE;
-         return (0, cE.d)(lx, PE, (xx => {
-           let {
-             next: Ex,
-             discordContext: Hx
-           } = xx;
-           aE() && (Nx.mark("phase_gate"), "matchmake" === Ex ? qE(null !== Hx && void 0 !== Hx ? Hx : nx.lobbyName, Hx ? "classic" : nx.gameNameWithVariation, nx.directJoinVmUrl, Nx).then((xx => {
-             if (null !== xx && aE())
-               if (xx.isError()) {
- ... (103 more removed lines; see GitHub link above)
+         const {
+           feet: gp,
+           heading: Zp,
+           tuning: Tp
+         } = pp, zp = Math.min(Math.max(pp.dt, 0), .1), {
+           pose: Op,
+           wC: Dp,
+           target: ap
+         } = this;
+         if (this.started && zp > 0) {
+           const pp = Math.hypot(gp[0] - this.lastFeet[0], gp[1] - this.lastFeet[1], gp[2] - this.lastFeet[2]);
+           this.speed += (pp / zp - this.speed) * Math.min(zp / .15, 1)
```

#### 11. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L544-L559` → after: `L390-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L390-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/206.js#L390-L404) · [Before (L544-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/206.js#L544-L559)

```diff
-       }), [jx, Hx.search, Hx.pathname, Wx]), (0, Bx.useEffect)((() => {
-         const xx = "inGame" === lx && (0, nx.j)();
-         Ux.disableFullscreen && (0, Qx.g)() ? (0, Qx.o)() : Ux.disableFullscreen || !(0, Qx.k)() || xx || (0, Qx.v)({
-           automatic: !0
-         })
-       }), [lx, Ux]), (0, Bx.useEffect)((() => {
-         "inGame" === lx && QE()
-       }), [lx, Ux]), (0, Bx.useEffect)((() => {
-         if ("inGame" !== lx) return;
-         const xx = (0, SE.w)(QE),
-           Ex = (0, Gx.p)("appManagerUpdated|isTouchScreen", QE),
-           Hx = ((0, SE.q)() && tE(), (0, SE.w)((xx => {
-             xx && tE()
-           })));
-         return () => {
-           xx(), Ex(), Hx()
+         this.lastFeet[0] = gp[0], this.lastFeet[1] = gp[1], this.lastFeet[2] = gp[2];
+         const Ip = this.speed > .3;
+         this.stillS = Ip ? 0 : this.stillS + zp;
+         const lp = this.stillS >= .6 && !this.tricking(Tp) ? "perched" : "flying";
+         "flying" === lp && "perched" === Op.mode && (this.sinceTakeOffS = 0, this.perchLocked = !1), this.sinceTakeOffS += zp, this.stepTrick(Tp, "flying" === lp && Ip && this.sinceTakeOffS >= .4, zp), Op.mode = lp, Op.moving = Ip;
+         const jp = Math.sin(Zp),
+           qp = Math.cos(Zp);
+         "perched" === lp ? (bp(ap, gp, Tp.perchOffset, jp, qp), ap[1] += pp.headTopY - gp[1]) : (bp(ap, gp, Tp.followOffset, jp, qp), ap[1] += Bp(Tp, pp.timeS));
+         const {
+           pos: Cp
+         } = Op, ip = Math.hypot(ap[0] - Cp[0], ap[1] - Cp[1], ap[2] - Cp[2]);
+         if (!this.started || ip > 8 || "perched" === lp && (this.perchLocked || ip < .05)) this.perchLocked = this.started && "perched" === lp, Cp[0] = ap[0], Cp[1] = ap[1], Cp[2] = ap[2], Dp[0] = Dp[1] = Dp[2] = 0;
+         else {
+           const pp = Tp.followStiffness;
+           for (let op = 0; op < 3; op++) Dp[op] += (pp * pp * (ap[op] - Cp[op]) - 2 * pp * Dp[op]) * zp, Cp[op] += Dp[op] * zp
```

#### 12. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L561-L598` → after: `L406-L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L406-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/206.js#L406-L433) · [Before (L561-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/206.js#L561-L598)

```diff
-       }), [lx]), (0, Bx.useEffect)((() => {
-         "inGame" !== lx && rx.d.set({
-           openInGameMenuName: null
-         })
-       }), [lx]);
-       const zx = function(xx) {
-           const Ex = (0, rx.h)(xx),
-             [Hx, Kx] = (0, Bx.useState)(0),
-             [vx, fx] = (0, Bx.useState)(!1);
-           (0, ox.g)("gameJoined", (() => {
-             (0, rx.h)(rx.d.get("gameState")) && (Kx((xx => xx + 1)), fx(!0))
-           })), (0, Bx.useEffect)((() => {
-             Ex || fx(!1)
-           }), [Ex]);
-           const cx = "inGame" === xx;
-           return {
- ... (22 more removed lines; see GitHub link above)
+         const Up = Zp + Tp.yawOffset;
+         var rp;
+         return this.started ? Op.yaw += ((rp = Up - Op.yaw) - 2 * Math.PI * Math.round(rp / (2 * Math.PI))) * Math.min(8 * zp, 1) : Op.yaw = Up, this.started = !0, Op.seated = "perched" === lp && this.perchLocked, Op.clip = null === (op = Tp.clips) || void 0 === op ? void 0 : op[ … [truncated]
+       }
+       reset() {
+         this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.trickS = 1 / 0, this.untilTrickS = Number.NaN, this.pose.mode = "flying", this.pose.seated = !1, this.pose.moving = !1
+       }
+       tricking(pp) {
+         return void 0 !== pp.trick && this.trickS < pp.trick.lengthS
+       }
+       stepTrick(pp, op, gp) {
+         var Zp;
+         this.trickS += gp;
+         const {
+           trick: Tp
+         } = pp;
+ ... (12 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L621-L651` → after: `L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/206.js#L437) · [Before (L621-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/206.js#L621-L651)

```diff
-       const Hx = !0 === Ex.debugResult.gameRefused,
-         vx = Hx || Ex.code === Kx.q.REQUEST_TO_MATCHMAKING ? (0, Px.q)(Ex.message) : null;
-       if (null !== vx) return ax(xx, xx((0, Px.v)(vx)), xx(Px.t[vx])), !0;
-       if (Hx) return async function(xx) {
-         const {
-           gameNameWithVariation: Ex,
-           lobbyName: Hx,
-           shownLobbyName: Kx
-         } = fx.gameBridge.latest("connectedGame"), rx = "classic" === Ex && (0, ox.x)(Hx) ? Kx : await (0, cx.f)(xx, Ex, Hx);
-         return "" !== rx ? xx("general:cantJoinGame", {
-           game: rx
-         }) : xx("general:cantJoinThisGame")
-       }(xx).then((Hx => {
-         ax(xx, Hx, Ex.message)
-       })), !0;
-       const {
- ... (15 more removed lines; see GitHub link above)
+       return pp.bobAmplitude * Math.sin(2 * Math.PI * pp.bobHz * op)
```

#### 14. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L655-L657` → after: `L441-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L441-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/206.js#L441-L448) · [Before (L655-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/206.js#L655-L657)

```diff
-       !0 !== (null === Ex || void 0 === Ex ? void 0 : Ex.takenDown) ? ax(xx, xx("general:cantJoinThisGame"), rx.e.customGameTakenDown.text) : Gx(xx, "lock", xx("studio:gameTakenDownTitle", {
-         game: Ex.name
-       }), xx("studio:viewInStudio"), Ex.schematicId)
+       let gp = zp.d;
+       for (const zp of Dp) {
+         const Dp = pp[zp];
+         if (void 0 === Dp) continue;
+         const ap = (0, Zp.b)(Op[zp], Dp);
+         void 0 !== ap && ap > gp && !lp((0, Zp.b)(Tp.d[zp], Dp), op) && (gp = ap)
+       }
+       return (gp - zp.d) / 64
```

#### 15. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L660-L676` → after: `L451-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L451-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/206.js#L451-L457) · [Before (L660-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/206.js#L660-L676)

```diff
-     function dx() {
-       return (0, vx.p)(fx.gameBridge.latest("connectedGame").gameNameWithVariation)
-     }
-     async function Gx(xx, Ex, Hx, Kx, rx) {
-       !0 === await px.NotificationProvider.showPromptPopup({
-         icon: Ex,
-         title: Hx,
-         confirmText: Kx,
-         cancelText: xx("general:cancel")
-       }).getResult() && (0, Zx.navigatePreserveSearch)((0, jx.p)((0, Bx.e)(rx), "manage"))
-     }
-     async function ux(xx) {
-       try {
-         return await Tx.d.getGame(await hx.userContextManager.getCurrentUserContext(), xx, !0)
-       } catch (Ex) {
-         return (0, Tx.h)(Ex) || console.error(`Failed to get game ${xx}`, Ex), null
- ... (1 more removed lines; see GitHub link above)
+     function lp(pp, op) {
+       var gp;
+       const Zp = null !== (gp = null === pp || void 0 === pp ? void 0 : pp.attachments) && void 0 !== gp ? gp : [];
+       return Zp.length > 0 && Zp.every((pp => {
+         var gp, Zp;
+         return null !== (gp = null === (Zp = pp.hideOnArmourPartsEquip) || void 0 === Zp ? void 0 : Zp.some(op)) && void 0 !== gp && gp
+       }))
```

#### 16. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L679-L686` → after: `L460-L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L460-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/206.js#L460-L462) · [Before (L679-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/206.js#L679-L686)

```diff
-     function ax(xx, Ex, Hx) {
-       px.NotificationProvider.showPromptPopup({
-         icon: "lock",
-         title: Ex,
-         subtitle: Hx,
-         confirmText: xx("general:ok"),
-         cancelText: ""
-       })
+     function bp(pp, op, gp, Zp, Tp) {
+       const [zp, Op, Dp] = gp;
+       pp[0] = op[0] + zp * Tp + Dp * Zp, pp[1] = op[1] + Op, pp[2] = op[2] - zp * Zp + Dp * Tp
```

#### 17. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L689` → after: `L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/206.js#L465) · [Before (L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/206.js#L689)

```diff
-   11703: (xx, Ex, Hx) => {
+   43266: (pp, op, gp) => {
```

#### 18. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L691-L694` → after: `L467-L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L467-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/206.js#L467-L468) · [Before (L691-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/206.js#L691-L694)

```diff
-       e: () => jx,
-       h: () => Zx,
-       i: () => Px,
-       m: () => hx
+       d: () => Tp,
+       e: () => Op
```

#### 19. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L696-L717` → after: `L470-L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L470-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/206.js#L470-L472) · [Before (L696-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/206.js#L696-L717)

```diff
-     const Kx = {
-       reason: "matchNotKept"
-     };
-     const rx = "replays/m/",
-       vx = "A-Za-z0-9_",
-       Bx = new RegExp(`^${rx.replace(/\//g,"\\/")}\\d{8}\\/[${vx}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
-     var ox = Hx(727),
-       fx = Hx(1834),
-       cx = Hx(127),
-       Tx = Hx(1331),
-       px = Hx(11706);
- 
-     function hx() {
-       const xx = cx.currentUrl.getSearchParam(cx.MATCH_REPLAY_PARAM);
-       return null === xx ? null : (cx.currentUrl.removeSearchParam(cx.MATCH_REPLAY_PARAM), function(xx) {
-         return "string" === typeof xx && Bx.test(xx)
- ... (6 more removed lines; see GitHub link above)
+     var Zp = gp(7465);
+     const Tp = "particle-",
+       zp = new Set(Zp.e);
```

#### 20. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L720-L742` → after: `L475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/206.js#L475) · [Before (L720-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/206.js#L720-L742)

```diff
-       let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Px();
-       if (null === Ex) return xx;
-       const Hx = new URL(xx, window.location.origin);
-       return Hx.searchParams.set(cx.MATCH_REPLAY_PARAM, Ex), Hx.pathname + Hx.search + Hx.hash
-     }
-     async function jx(xx) {
-       (0, px.h)(px.e.matchDownloading);
-       try {
-         return {
-           bytes: await fx.d.getMatchReplay(await Tx.userContextManager.getCurrentUserContext(), xx),
-           source: {
-             fileName: xx.slice(xx.lastIndexOf("/") + 1)
-           }
-         }
-       } catch (Hx) {
-         const xx = Hx instanceof ox.c && 435 === Hx.httpCode && ("object" === typeof(Ex = Hx.responseBody) && null !== Ex && Ex.reason === Kx.reason) ? px.e.matchNotKept : px.e.matchDownloadFailed;
- ... (7 more removed lines; see GitHub link above)
+       return zp.has(pp)
```

#### 21. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L745` → after: `L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/206.js#L478) · [Before (L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/206.js#L745)

```diff
-   11706: (xx, Ex, Hx) => {
+   11806: (pp, op, gp) => {
```

#### 22. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L748-L750` → after: `L481-L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L481-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/206.js#L481-L482) · [Before (L748-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/206.js#L748-L750)

```diff
-       g: () => cx,
-       h: () => Tx,
-       l: () => fx
+       f: () => ap,
+       j: () => Dp
```

#### 23. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L752-L862` → after: `L484-L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L484-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/206.js#L484-L490) · [Before (L752-L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/206.js#L752-L862)

```diff
-     var Kx = Hx(30);
-     const rx = 1500,
-       vx = 1e3,
-       Bx = {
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
- ... (95 more removed lines; see GitHub link above)
+     gp(20);
+     var Zp = gp(2602),
+       Tp = gp(1912),
+       zp = gp(1894);
+     const Op = pp => {
+         var op, gp;
+         return (0, zp.j)() && null !== (op = null === (gp = (0, Tp.f)()) || void 0 === gp ? void 0 : gp.getGlyphForNoaAction(pp)) && void 0 !== op ? op : null
```

#### 24. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L864` → after: `L492-L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L492-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/206.js#L492-L521) · [Before (L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/206.js#L864)

```diff
-       ox = new Set(Object.values(Bx).filter((xx => "Error" === xx.type)).map((xx => xx.text)));
+       Dp = "controllerGlyph:",
+       ap = pp => pp.startsWith(Dp);
+     zp.b, Zp.f, Zp.b
+   },
+   44543: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       openCharacterPreview: () => Xo
+     });
+     var Zp = gp(43603),
+       Tp = gp(3329),
+       zp = gp(756),
+       Op = gp(41198),
+       Dp = gp(3264),
+       ap = gp(41204),
+       Bp = gp(42133),
+       Ip = gp(42425),
+ ... (14 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L866-L867` → after: `L523-L555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L523-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/206.js#L523-L555) · [Before (L866-L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/206.js#L866-L867)

```diff
-     function fx(xx) {
-       return xx instanceof Error && ox.has(xx.message) ? xx.message : void 0
+     function vp() {
+       return Promise.all([gp.e(321), gp.e(390), gp.e(0)]).then((() => gp(65193)))
+     }
+     var Sp = gp(43706),
+       Rp = gp(44550),
+       Fp = gp(44564),
+       Ap = gp(44019);
+     var yp = gp(5932),
+       sp = gp(43906);
+     const Jp = [0, 1, 0];
+     class Lp {
+       constructor(pp) {
+         this.node = pp, this.nodesByName = new Map, this.rests = new Map, this.clips = new Map;
+         for (const op of pp.getChildTransformNodes()) this.nodesByName.set(op.name, op), this.rests.set(op.name, (0, sp.h)(op))
+       }
+       play(pp, op) {
+ ... (17 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L871` → after: `L559-L673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L559-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/206.js#L559-L673) · [Before (L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/206.js#L871)

```diff
-       Kx.l.ap("hideBottomMessage", xx.text)
+       let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+       return new bp.j(pp[0] * op, pp[1] * op, pp[2] * op)
+     }
+     class Mp {
+       constructor(pp, op) {
+         this.ip = pp, this.scale = op, this.petNodes = new Map, this.particleTextures = new Map, this.petName = "pet_none", this.shownPet = null, this.petIsolated = !1, this.auraSeq = 0, this.aura = null, this.auraName = "aura_none", this.auraTuning = null, this.auraDrawn = Promi … [truncated]
+       }
+       async setPet(pp) {
+         var op;
+         this.petName = pp, null === (op = this.shownPet) || void 0 === op || op.node.dF(!1), this.shownPet = null;
+         const gp = (0, Sp.g)(pp);
+         if (!gp) return;
+         let Zp;
+         try {
+           Zp = await this.petNode(gp.model)
+         } catch {
+ ... (99 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L875-L881` → after: `L680-L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L680-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/206.js#L680-L691) · [Before (L875-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/206.js#L875-L881)

```diff
-       var Ex;
-       const Hx = null !== (Ex = xx.timeoutMs) && void 0 !== Ex ? Ex : "Error" === xx.type ? rx : vx;
-       Kx.l.ap("showBottomMessage", {
-         message: xx.text,
-         timeoutLength: Hx,
-         type: xx.type
-       })
+       const op = [],
+         gp = [],
+         Zp = [],
+         Tp = [],
+         zp = void 0 !== pp.width ? pp.width : void 0 !== pp.size ? pp.size : 1,
+         Op = void 0 !== pp.height ? pp.height : void 0 !== pp.size ? pp.size : 1,
+         Dp = 0 === pp.sideOrientation ? 0 : pp.sideOrientation || Xp.e.DEFAULTSIDE,
+         ap = zp / 2,
+         Bp = Op / 2;
+       gp.push(-ap, -Bp, 0), Zp.push(0, 0, -1), Tp.push(0, mp.b ? 1 : 0), gp.push(ap, -Bp, 0), Zp.push(0, 0, -1), Tp.push(1, mp.b ? 1 : 0), gp.push(ap, Bp, 0), Zp.push(0, 0, -1), Tp.push(1, mp.b ? 0 : 1), gp.push(-ap, Bp, 0), Zp.push(0, 0, -1), Tp.push(0, mp.b ? 0 : 1), op.push(0) … [truncated]
+       const Ip = new Xp.e;
+       return Ip.indices = op, Ip.positions = gp, Ip.normals = Zp, Ip.uvs = Tp, Ip
```

#### 28. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L895-L899` → after: `L695-L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L695-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/206.js#L695-L699) · [Before (L895-L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/206.js#L895-L899)

```diff
-       Kx = xx, rx = !1;
-       const Ex = () => {
-         Kx === xx && (rx = !1)
-       };
-       xx.then(Ex, Ex)
+       let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+         gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       const Zp = new np.c(pp, gp);
+       op.sideOrientation = np.c._GetDefaultSideOrientation(op.sideOrientation), Zp._originalBuilderSideOrientation = op.sideOrientation;
+       return Wp(op).applyToMesh(Zp, op.updatable), op.sourcePlane && (Zp.translate(op.sourcePlane.normal, -op.sourcePlane.d), Zp.setDirection(op.sourcePlane.normal.scale(-1))), Zp
```

#### 29. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L901-L903` → after: `L701-L768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L701-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/206.js#L701-L768) · [Before (L901-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/206.js#L901-L903)

```diff
- 
-     function Bx() {
-       return Kx
+     let Gp = !1;
+     Gp || (Gp = !0, Xp.e.CreatePlane = Wp, np.c.CreatePlane = (pp, op, gp, Zp, Tp) => cp(pp, {
+       size: op,
+       width: op,
+       height: op,
+       sideOrientation: Tp,
+       updatable: Zp
+     }, gp));
+     var wp = gp(44536),
+       Pp = gp(44525),
+       Hp = gp(40646),
+       Yp = gp(40668),
+       xp = gp(40728);
+     gp(1521), gp(1574), gp(2787), gp(1890), gp(455);
+     new WeakMap;
+     gp(44153), gp(44539);
+ ... (52 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L905-L907` → after: `L770-L802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L770-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/206.js#L770-L802) · [Before (L905-L907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/206.js#L905-L907)

```diff
- 
-     function ox() {
-       rx = !0
+     var hp = gp(133),
+       tp = gp(44558);
+     const ep = 2.2 - .05;
+     class fp {
+       constructor(pp, op, gp) {
+         this.camera = pp, this.scale = op, this.pitch = gp, this.worn = new Map, this.fits = !1, this.nametagRise = 0, this.applied = 0
+       }
+       get rise() {
+         return this.nametagRise
+       }
+       wear(pp, op) {
+         this.worn.set(pp, op), this.raise()
+       }
+       setFits(pp) {
+         this.fits = pp, this.raise()
+       }
+ ... (17 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L909-L911` → after: `L804-L823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L804-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/206.js#L804-L823) · [Before (L909-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/206.js#L909-L911)

```diff
- 
-     function fx() {
-       return rx
+     var Kp = gp(44451);
+     const Np = (po = 4, oo = Kp.q, po / (8 * oo));
+     var po, oo;
+     class go {
+       constructor(pp, op) {
+         this.animator = pp, this.attachments = op, this.walk = null, this.cycle = 0, this.shown = !1
+       }
+       set(pp) {
+         pp !== this.walk && (this.release(), this.walk = pp, this.cycle = 0)
+       }
+       write(pp) {
+         const {
+           walk: op,
+           animator: gp
+         } = this;
+         null !== op && (gp.isAnimationPlaying(ap.d.Emote) ? this.release() : (this.cycle = (this.cycle + pp * Np) % 1, op.bodyPose(gp).apply(gp, op.clipTime(this.cycle), 1, !0), this.attachments.writeWalk(op, this.cycle, 1), this.shown = !0))
+ ... (4 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L913-L928` → after: `L825-L838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L825-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/206.js#L825-L838) · [Before (L913-L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/206.js#L913-L928)

```diff
-   },
-   11689: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       e: () => vx,
-       f: () => fx,
-       j: () => Bx,
-       m: () => Tx,
-       q: () => px,
-       t: () => Px,
-       v: () => hx
-     });
-     var Kx = Hx(873),
-       rx = Hx(6524);
- 
-     function vx(xx) {
-       return Bx(xx) === Kx.e.gameOrPluginOnPlayerAuthRejected.code
+     var Zo = gp(44037),
+       To = gp(44464),
+       zo = (gp(44471), gp(42812), gp(44475), gp(38399)),
+       Oo = gp(40606),
+       Do = gp(44569);
+     let ao, Bo, Io, bo, jo, qo, Co, io, Uo, ro, Vo, vo, So, Ro;
+     const Fo = 8.33,
+       Ao = document.createElement("canvas");
+     async function yo() {
+       await new Promise((pp => {
+         setTimeout((() => {
+           pp()
+         }), 100)
+       }))
```

#### 33. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L931-L932` → after: `L843-L855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L843-L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/206.js#L843-L855) · [Before (L931-L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/206.js#L931-L932)

```diff
-     function Bx(xx) {
-       return "object" === typeof xx && null !== xx ? xx.code : void 0
+     function Jo(pp, op) {
+       if (!bo) return;
+       const Op = (0, Tp.g)();
+       if (Op.fn(!1), Zp.c.Player.meshApi.updatePlayerCosmetic(Op.dW, Co, pp, op, !0), vo.wear(pp, op), "cape" === pp)
+         if (op === zp.f) jo.dF(!1);
+         else {
+           jo.dF(!0);
+           jo.material.diffuseTexture = new ip.d(gp(44578)(`./cape_${op}.png`), jo.rK(), {
+             invertY: !1,
+             samplingMode: ip.d.NEAREST_NEAREST_MIPLINEAR
+           })
+         }
+       "walk" !== pp ? "pet" === pp ? so.pet = ro.setPet(op) : "aura" === pp ? so.aura = ro.setAura(op) : so[pp] = Uo.update(pp, op) : Ro.set((0, Zo.e)(op))
```

#### 34. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L936-L937` → after: `L858-L860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L858-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/206.js#L858-L860) · [Before (L936-L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/206.js#L936-L937)

```diff
-     function fx(xx) {
-       return "refused" === (null === xx || void 0 === xx ? void 0 : xx.at) && ox.has(xx.code)
+     function Lo(pp, op) {
+       const [gp, Zp] = (0, Oo.g)(pp, op, window.devicePixelRatio);
+       ao.setSize(Math.max(gp, Math.floor(pp)), Math.max(Zp, Math.floor(op)))
```

#### 35. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L940-L942` → after: `L863-L962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L863-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/206.js#L863-L962) · [Before (L940-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/206.js#L940-L942)

```diff
- 
-     function Tx() {
-       return cx++, 1 === cx ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
+     class Mo {
+       constructor(pp, op) {
+         var gp;
+         this.framing = op, this.ready = So, this.dev = {
+           canvas: () => Ao,
+           captureFrame: pp => (0, Do.e)((() => this.closed ? null : Ao), (pp => {
+             const op = Io.onAfterRenderObservable.addOnce(pp);
+             return () => {
+               Io.onAfterRenderObservable.remove(op)
+             }
+           }), pp),
+           isolateHead(pp) {
+             const op = qo.getNodeNames(Co);
+             for (let gp = 0; gp < op.length; gp++) "HeadMesh" !== op[gp] && "__root__" !== op[gp] && "TorsoNode" !== op[gp] && qo.setNodeEnabled(Co, gp, !1);
+             if (pp) {
+               const pp = qo.getNamedNode(Co, "HeadMesh");
+ ... (84 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L946-L947` → after: `L966-L974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L966-L974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/206.js#L966-L974) · [Before (L946-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/206.js#L946-L947)

```diff
-       var Ex;
-       return null !== (Ex = Object.keys(rx.c).find((Ex => rx.c[Ex] === xx))) && void 0 !== Ex ? Ex : null
+       let {
+         yaw: op,
+         pitch: gp,
+         radius: Zp,
+         target: Tp
+       } = pp;
+       vo.orbit((() => {
+         Bo.alpha = op, Bo.beta = gp, Zp && (Bo.radius = Zp), Tp && Bo.target.set(Tp[0], Tp[1], Tp[2])
+       }))
```

#### 37. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L950-L957` → after: `L977-L1002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L977-L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/206.js#L977-L1002) · [Before (L950-L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/206.js#L950-L957)

```diff
-     function hx(xx) {
-       return "notWhitelisted" === xx ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
-     }
-     const Px = {
-       private: "customLobby:cantJoinPrivate",
-       notWhitelisted: "customLobby:cantJoinNotWhitelisted",
-       banned: "customLobby:cantJoinBanned",
-       adminLocked: "customLobby:cantJoinAdminLocked"
+     function Xo(pp, op) {
+       return pp.appendChild(Ao), ao || function() {
+         ao = new Bp.c(Ao, !0, {
+           preserveDrawingBuffer: !0
+         });
+         const pp = (0, Tp.g)();
+         ao.Bx = pp.sl.engine.Bx, Io = new Ip.e(ao), Io.clearColor = new qp.e(0, 0, 0, 0), Io.ambientColor = new qp.c(1, 1, 1), Bo = new lp.b("Xb", 0, 0, 1, bp.j.Zero(), Io), Bo.attachControl(Ao, !0), Bo.panningSensibility = 0, vo = new fp(Bo, Fo, zo.c.player.pitch), So = (0, Zp.o … [truncated]
+           bo = op.meshApi, jo = op.capeMesh, qo = pp.sl.fY, Co = (0, Zp.g)("Player", Fo, !0, !0), qo.setPosition(Co, 0, -Fo, 0);
+           const gp = qo.getNamedNode(Co, "BodyMesh");
+           qo.attachTransformNode(jo, Co, gp), qo.set(Co, "aOpacity", 1), qo.pN(Co, "aOpacity", 1), Uo = new rp.b(Io, qo, Co), ro = new Mp(Io, Fo), Vo = new Ep(Io, Fo), io = new Up.d, io.sb = pp, io.thinInstMgr = qo, io.EY = Co, io.Cx = qo.iG(Co, 0), io.modelLifeformType = "Player … [truncated]
+           const Tp = jo.sK().boundingBox;
+           jo.position.y = ((24 - Tp.maximum.y + Tp.minimum.y) / 2 - 1 / 32) / Fo, jo.position.z = -1 / Fo, jo.rotationQuaternion = null;
+           const zp = Math.PI / 18,
+             Op = Tp.maximum.y / Fo;
+           jo.rotation.x = zp;
+           const Dp = Math.cos(zp),
+ ... (10 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L960-L966` → after: `L1005-L1010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R1005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L1005-L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/206.js#L1005-L1010) · [Before (L960-L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/206.js#L960-L966)

```diff
-   11742: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       b: () => Bx
-     });
-     var Kx = Hx(25),
-       rx = Hx(1118),
-       vx = Hx(113);
+   40646: (pp, op, gp) => {
+     function Zp(pp, op, gp) {
+       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(pp, op).getContext("2d", gp);
+       const Zp = document.createElement("canvas");
+       return Zp.width = pp, Zp.height = op, Zp.getContext("2d", gp)
+     }
```

#### 39. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L968-L970` → after: `L1012-L1013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R1012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L1012-L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/206.js#L1012-L1013) · [Before (L968-L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/206.js#L968-L970)

```diff
-     function Bx() {
-       const xx = Kx.d.get("clientEscMenuOptions");
-       return Kx.d.get("isTouchScreen") || (0, vx.isMobile)() ? (0, rx.s)(xx) : xx.mouseSensitivity
+     function Tp(pp, op) {
+       return pp.getContext("2d", op)
```

#### 40. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L975` → after: `L1016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R1016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L1016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/206.js#L1016) · [Before (L975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/206.js#L975)

```diff
-       c: () => cx,
+       b: () => Tp,
```

#### 41. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L977-L1005` → after: `L1018-L1037`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R1018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L1018-L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/206.js#L1018-L1037) · [Before (L977-L1005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/206.js#L977-L1005)

```diff
-     });
-     var Kx = Hx(468);
- 
-     function rx(xx) {
-       if (!xx.startsWith("{")) return xx;
-       let Ex;
-       try {
-         Ex = JSON.parse(xx)
-       } catch {
-         return xx
-       }
-       return function(xx) {
-         if (null === (0, Kx.ce)(xx)) return !1;
-         const {
-           params: Ex
-         } = xx;
- ... (13 more removed lines; see GitHub link above)
+     })
+   },
+   44569: (pp, op, gp) => {
+     function Zp(pp, op, gp) {
+       return new Promise((Zp => {
+         const Tp = setTimeout((() => {
+             zp(), Zp(null)
+           }), gp),
+           zp = op((() => {
+             clearTimeout(Tp);
+             const op = pp();
+             Zp(null === op ? null : function(pp) {
+               if (0 === pp.width || 0 === pp.height) return null;
+               const op = document.createElement("canvas");
+               op.width = pp.width, op.height = pp.height;
+               const gp = op.getContext("2d");
+ ... (4 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/206.js` (Changed code · before: `L1008-L1015` → after: `L1051-L1054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643R1051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c459209a8add822460db1f9239149419c64e79bc0e3c0c92a3538a19eda24643) · [After (L1051-L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/206.js#L1051-L1054) · [Before (L1008-L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/206.js#L1008-L1015)

```diff
-     function cx(xx) {
-       const Ex = rx(xx);
-       return "string" === typeof Ex ? Ex : ox({
-         translationKey: "moderation:kicked",
-         params: {
-           reason: ox(Ex)
-         }
-       })
+     function zp(pp, op, gp) {
+       let [zp, Op] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [pp, op], Dp = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Zp, ap = Math.min(Number.isFinite(gp) && gp > 0 ? gp : 1, Tp);
+       const Bp = Math.max(0, zp, pp) * Math.max(0, Op, op) * ap * ap;
+       return Bp > Dp && (ap *= Math.sqrt(Dp / Bp)), [Math.max(1, Math.floor(Math.max(0, pp) * ap)), Math.max(1, Math.floor(Math.max(0, op) * ap))]
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/207.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/207.js` (76 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376)

#### 1. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/207.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/207.js#L4)

```diff
-   37620: (xx, Ex, Hx) => {
+   41554: (pp, op, gp) => {
```

#### 2. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L6-L9` → after: `L6-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L6-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/207.js#L6-L56) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/207.js#L6-L9)

```diff
-       d: () => Vx,
-       e: () => Ix,
-       h: () => yx,
-       l: () => lx
+       d: () => Op
+     });
+     var Zp = gp(11669),
+       Tp = gp(2670),
+       zp = gp(1946);
+ 
+     function Op(pp) {
+       (0, Tp.d)("shotDamageToShow", pp);
+       const op = (0, Zp.f)(pp);
+       (0, zp.f)("yourAttackHit", op), (0, zp.f)("localGunHitmarker", pp), (0, zp.f)("damagedByOtherPlayer", op)
+     }
+   },
+   41496: (pp, op, gp) => {
+     gp.d(op, {
+       d: () => ap
+     });
+ ... (35 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L11-L22` → after: `L58-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L58-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/207.js#L58-L109) · [Before (L11-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/207.js#L11-L22)

```diff
-     var Kx = Hx(76),
-       rx = Hx(452),
-       vx = Hx(4028),
-       Bx = Hx(1475),
-       ox = Hx(1772),
-       fx = Hx(1700),
-       cx = Hx(1391),
-       Tx = Hx(25),
-       px = Hx(37629),
-       hx = Hx(37636),
-       Px = Hx(37666);
-     const Zx = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];
+     var Zp = gp(18),
+       Tp = gp(2970),
+       zp = gp(1840),
+       Op = gp(1894),
+       Dp = gp(6407);
+     const ap = async () => {
+       if ((0, Op.j)()) {
+         if (!0 !== await zp.NotificationProvider.showPromptPopup({
+             title: "controller:menusLeaveGameTitle",
+             confirmText: "controller:menusLeaveGameLeave",
+             cancelText: "controller:menusLeaveGameStay",
+             destructive: !0
+           }).getResult() || "inGame" !== Zp.b.get("gameState")) return
+       }
+       const pp = await (0, Dp.e)();
+       "stay" !== pp && "inGame" === Zp.b.get("gameState") && ("save" === pp && (0, Dp.i)(), (0, Tp.g)())
+ ... (36 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L25-L36` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/207.js#L112) · [Before (L25-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/207.js#L25-L36)

```diff
-       const Hx = 0 === xx.kills ? null : Ex(1 === xx.kills && xx.finalKill ? "postMatch:potgFinalKill" : Zx[Math.min(xx.kills, Zx.length - 1)]);
-       if (0 === xx.beds) return null !== Hx && void 0 !== Hx ? Hx : "";
-       if (null === Hx) return 1 === xx.beds ? Ex("postMatch:potgBedBreak") : Ex("postMatch:potgBedBreaks", {
-         count: String(xx.beds)
-       });
-       const Kx = 1 === xx.beds ? Ex("postMatch:potgBedBreakJoined") : Ex("postMatch:potgBedBreaks", {
-         count: String(xx.beds)
-       });
-       return Ex("postMatch:potgKillsAndBeds", {
-         kills: Hx,
-         beds: Kx
-       })
+       return pp(sp["player" === op ? "other" : op])
```

#### 5. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L51-L61` → after: `L116-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L116-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/207.js#L116-L122) · [Before (L51-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/207.js#L51-L61)

```diff
-       (0, Kx.useLayoutEffect)((() => {
-         const Hx = xx.current;
-         if (!Ex || null === Hx) return;
-         const Kx = new ResizeObserver((() => {
-           Bx()
-         }));
-         let rx = [];
- 
-         function vx(xx) {
-           return xx.map((xx => document.querySelector(xx))).filter((xx => null !== xx))
-         }
+       const [, gp, Zp, Tp, zp] = op;
+       return "spectated" === gp ? "" === Tp ? pp(`${yp}matchOver`) : pp(`${yp}teamWins`, {
+         team: (0, Fp.j)(pp, Tp)
+       }) : "win" === gp ? pp(`${yp}victory`) : 0 === Zp || zp.length <= 2 ? pp(`${yp}defeat`) : pp(`${yp}placeTitle`, {
+         place: String(Zp)
+       })
+     }
```

#### 6. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L63-L103` → after: `L124-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L124-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/207.js#L124-L132) · [Before (L63-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/207.js#L63-L103)

```diff
-         function Bx() {
-           var xx;
-           const Ex = function() {
-               const xx = vx(Ax),
-                 Ex = [...xx, ...vx(bx)];
-               for (const Hx of Ex) rx.includes(Hx) || Kx.observe(Hx);
-               for (const Hx of rx) Ex.includes(Hx) || Kx.unobserve(Hx);
-               return rx = Ex, xx
-             }(),
-             Bx = Hx.offsetParent;
-           if (Hx.style.removeProperty(Rx), Hx.removeAttribute(Qx), null === Bx) return;
-           const ox = Hx.getBoundingClientRect(),
-             fx = Bx.getBoundingClientRect(),
-             cx = function(xx, Ex, Hx) {
-               const Kx = Ex.filter((Ex => Ex.height > 0 && Ex.left < xx.right && Ex.right > xx.left));
-               let rx = xx.top,
- ... (25 more removed lines; see GitHub link above)
+     function kp(pp) {
+       var op;
+       const gp = null === (op = (0, Rp.e)(pp, "hud").wire) || void 0 === op ? void 0 : op[0],
+         {
+           wire: Zp,
+           lobbyAt: Tp
+         } = (0, Rp.e)(pp, "roundEnd"),
+         zp = (0, Sp.i)(Tp) > 0;
+       return "ended" === gp && "roundEnd" === Zp[0] && "spectated" !== Zp[1] && zp ? Zp : null
```

#### 7. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L111-L112` → after: `L136-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L136-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/207.js#L136-L156) · [Before (L111-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/207.js#L111-L112)

```diff
-       Dx = xx;
-       for (const Ex of Fx) Ex()
+       let {
+         result: op
+       } = pp;
+       const {
+         t: gp
+       } = (0, rp.D)(), Zp = op[3];
+       return (0, Ap.jsxs)("div", {
+         className: ap()("BedwarsResultHeading", {
+           Won: "win" === op[1]
+         }),
+         children: [(0, Ap.jsx)("div", {
+           className: "BedwarsResultHeadingTitle FullyFancyText",
+           children: Lp(gp, op)
+         }), "" !== Zp && (0, Ap.jsx)("div", {
+           className: "BedwarsResultHeadingWinner SmallTextBold",
+           style: (0, Fp.m)(Zp),
+ ... (5 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L115-L133` → after: `L159-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L159-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/207.js#L159-L172) · [Before (L115-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/207.js#L115-L133)

```diff
-     function qx() {
-       const xx = lx(),
-         Ex = function() {
-           const [xx, Ex] = (0, Kx.useState)(Dx);
-           return (0, Kx.useEffect)((() => {
-             const xx = () => {
-               Ex(Dx)
-             };
-             return Fx.add(xx), xx(), () => {
-               Fx.delete(xx)
-             }
-           }), []), xx
-         }(),
-         Hx = (0, Yx.g)(),
-         rx = (0, px.e)(),
-         {
- ... (3 more removed lines; see GitHub link above)
+     function np(pp) {
+       let {
+         team: op,
+         gone: gp = !1
+       } = pp;
+       return (0, Ap.jsx)("span", {
+         className: ap()("BedwarsBedIcon", {
+           Gone: gp
+         }),
+         children: (0, Ap.jsx)(vp.b, {
+           itemName: (0, Fp.f)(op),
+           amount: 0
+         })
+       })
```

#### 9. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L136` → after: `L175-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L175-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/207.js#L175-L180) · [Before (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/207.js#L136)

```diff
-     function gx() {
+     function Xp(pp) {
+       var op;
+       let {
+         store: gp,
+         titleKey: Zp
+       } = pp;
```

#### 10. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L138-L156` → after: `L182-L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L182-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/207.js#L182-L265) · [Before (L138-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/207.js#L138-L156)

```diff
-         isTouchScreen: xx,
-         openEverythingMenuName: Ex
-       } = (0, Tx.j)(["isTouchScreen", "openEverythingMenuName"]);
-       return !xx && null !== Ex && Ex !== rx.l.SHOP
-     }
-     const Vx = (0, Kx.memo)((function() {
-       const xx = qx(),
-         Ex = gx(),
-         Hx = null !== xx && !Ex,
-         rx = (0, Kx.useRef)(null);
-       return nx(rx, Hx), Hx ? (0, wx.jsx)("div", {
-         ref: rx,
-         className: "MatchReplayCardStandalone",
-         children: (0, wx.jsx)(yx, {
-           offer: xx,
-           escHint: !0,
- ... (3 more removed lines; see GitHub link above)
+         t: Tp
+       } = (0, rp.D)(), Op = (0, Rp.e)(gp, "leaderboard"), Dp = (0, Rp.e)(gp, "spectators"), Ip = (0, Vp.n)(), [, lp = "", qp = "", ip = "", , vp = []] = null !== (op = (0, Rp.e)(gp, "hud").wire) && void 0 !== op ? op : [], Sp = vp.filter((pp => pp[3] > 0)), sp = (0, Fp.A)(Sp, ip) … [truncated]
+       return (0, Ap.jsx)(dp.j, {
+         titleId: "bedwarsBoardTitle",
+         title: Tp(`${yp}${Zp}`),
+         className: ap()("BedwarsBoard", {
+           BedwarsBoardCols3: Wp(vp.length)
+         }),
+         leading: (0, Ap.jsxs)(Up.T, {
+           className: "BedwarsBoardLeave",
+           onClick: () => {
+             (0, jp.e)()
+           },
+           children: [(0, Ap.jsx)(Cp.e, {
+             name: "arrow-left"
+           }), " ", Tp(`${yp}leave`)]
+ ... (68 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L158-L159` → after: `L267-L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L267-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/207.js#L267-L307) · [Before (L158-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/207.js#L158-L159)

```diff
-       }) : null
-     }));
+       }, {
+         key: "kills",
+         header: (0, Ap.jsx)("abbr", {
+           title: Dp(`${yp}kills`),
+           children: Dp(`${yp}killsShort`)
+         })
+       }, {
+         key: "finalKills",
+         header: (0, Ap.jsx)("abbr", {
+           title: Dp(`${yp}finalKills`),
+           children: Dp(`${yp}finalKillsShort`)
+         })
+       }, {
+         key: "beds",
+         header: (0, Ap.jsx)("abbr", {
+           title: Dp(`${yp}bedsBroken`),
+ ... (25 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L161-L172` → after: `L309-L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L309-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/207.js#L309-L377) · [Before (L161-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/207.js#L161-L172)

```diff
-     function Ix() {
-       const xx = qx(),
-         Ex = gx(),
-         {
-           crosshairGameView: Hx
-         } = (0, Tx.j)(["crosshairGameView"]);
-       return null === xx || !Ex || Hx ? null : (0, wx.jsx)("div", {
-         className: "MatchReplayMenuRow",
-         children: (0, wx.jsx)(yx, {
-           offer: xx,
-           close: () => {
-             Xx(xx.key)
+     function Wp(pp) {
+       return 3 === pp || 5 === pp || 6 === pp
+     }
+ 
+     function cp(pp, op) {
+       var gp;
+       if ((null === pp || void 0 === pp ? void 0 : pp.name) !== op) return op;
+       const Zp = null === (gp = pp.cosmetics) || void 0 === gp ? void 0 : gp.nameColour;
+       return (0, Ap.jsx)(ip.d, {
+         text: (0, Ip.m)(pp.ranks, op, Zp === lp.c ? void 0 : Zp)
+       })
+     }
+ 
+     function Gp(pp) {
+       var op, gp;
+       const Zp = null === pp || void 0 === pp || null === (op = pp.values) || void 0 === op ? void 0 : op.rank,
+ ... (53 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L175` → after: `L422-L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L422-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/207.js#L422-L445) · [Before (L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/207.js#L175)

```diff
-       })
+       }
+       receiveEvent(pp) {
+         switch (pp[0]) {
+           case "finalKill":
+             this.set("finalKills", [...this.get("finalKills").slice(-11), this.entry(pp)]);
+             break;
+           case "bedDestroyed":
+             this.set("bedDestroyed", this.entry(pp));
+             break;
+           case "teamEliminated": {
+             const op = this.entry(pp);
+             this.set("teamEliminated", op), this.set("eliminations", [...this.get("eliminations"), op]);
+             break
+           }
+           case "upgrade":
+             this.set("upgrade", this.entry(pp));
+ ... (8 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L178-L180` → after: `L451-L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L451-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/207.js#L451-L474) · [Before (L178-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/207.js#L178-L180)

```diff
-     function lx() {
-       const xx = (0, vx.l)("matchReplay");
-       return null !== xx && (0, hx.d)(xx.key) ? null : xx
+     function hp(pp) {
+       let {
+         store: op,
+         votes: gp,
+         mode: Zp
+       } = pp;
+       const Tp = (0, Rp.e)(op, "lobby");
+       if ("lobby" !== Tp.wire[0]) return null;
+       const zp = Tp.wire;
+       return (0, Ap.jsx)(xp.c, {
+         status: (0, Ap.jsx)(tp, {
+           wire: zp,
+           startsAt: Tp.startsAt
+         }),
+         cards: zp[7].length > 0 && (0, Ap.jsx)(Ep.c, {
+           maps: zp[7],
+ ... (8 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L185-L187` → after: `L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/207.js#L535) · [Before (L185-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/207.js#L185-L187)

```diff
-         offer: Ex,
-         close: Hx,
-         escHint: Kx = !1
+         moments: op
```

#### 16. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L191` → after: `L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/207.js#L539) · [Before (L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/207.js#L191)

```diff
-       } = (0, cx.J)(), vx = (0, Sx.j)("pointerLockUpdate", Boolean(document.pointerLockElement)), {
+       } = (0, rp.D)(), {
```

#### 17. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L193-L227` → after: `L541-L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L541-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/207.js#L541-L561) · [Before (L193-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/207.js#L193-L227)

```diff
-       } = (0, Tx.j)(["isTouchScreen"]);
-       return (0, wx.jsxs)(Bx.b, {
-         level: 2,
-         surface: "hud",
-         className: "MatchReplayCard",
-         children: [null !== Ex.play && (0, wx.jsxs)("div", {
-           className: "MatchReplayCardText",
-           children: [(0, wx.jsx)("div", {
-             className: "MatchReplayCardTitle SmallTextBold",
-             children: rx("postMatch:playOfTheGame", {
-               name: Ex.play.name
-             })
-           }), (0, wx.jsx)("div", {
-             className: "MatchReplayCardPlay SmallTextLight",
-             children: jx(Ex.play, rx)
-           })]
- ... (19 more removed lines; see GitHub link above)
+       } = (0, Kp.m)(["isTouchScreen"]), {
+         bedLost: Tp,
+         stamp: zp
+       } = op;
+       return (0, Ap.jsxs)(Ap.Fragment, {
+         children: [null !== Tp && (0, Ap.jsx)("div", {
+           className: "BedwarsBedLostEdge"
+         }, Tp), null !== zp && (0, Ap.jsx)(Do.d, {
+           place: Zp ? "BelowCrosshair" : "OverHotbar",
+           children: (0, Ap.jsxs)("div", {
+             className: "BedwarsFinalKillStamp",
+             children: [(0, Ap.jsxs)("b", {
+               className: "SmallTextBold",
+               children: [(0, Ap.jsx)(Cp.e, {
+                 name: "skull"
+               }), gp(`${Fp.d}finalKill`)]
+ ... (5 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L246-L265` → after: `L566-L588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L566-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/207.js#L566-L588) · [Before (L246-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/207.js#L246-L265)

```diff
-     function fx() {
-       const [xx, Ex] = (0, Kx.useState)(Bx);
-       return (0, Kx.useEffect)((() => (Ex(Bx), ox.add(Ex))), []), xx
-     }
-     const cx = 800;
- 
-     function Tx(xx) {
-       return function(xx) {
-         const [Ex, Hx] = (0, Kx.useState)((() => performance.now() >= xx));
-         return (0, Kx.useEffect)((() => {
-           const Ex = xx - performance.now();
-           if (Ex <= 0) return void Hx(!0);
-           const Kx = window.setTimeout((() => {
-             Hx(!0)
-           }), Ex);
-           return () => {
- ... (4 more removed lines; see GitHub link above)
+     function Bo(pp) {
+       let {
+         myTeam: op
+       } = pp;
+       const {
+         t: gp
+       } = (0, rp.D)();
+       return (0, Ap.jsxs)("div", {
+         className: "BedwarsBedLostBanner",
+         children: [(0, Ap.jsxs)("div", {
+           className: "BedwarsBedLostTitle FullyFancyText",
+           children: [(0, Ap.jsx)("span", {
+             className: "BedwarsBedLostItem",
+             children: (0, Ap.jsx)(vp.b, {
+               itemName: (0, Fp.f)(op),
+               amount: 0
+ ... (7 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L271-L275` → after: `L592-L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L592-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/207.js#L592-L654) · [Before (L271-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/207.js#L271-L275)

```diff
-       (0, Kx.useEffect)((() => {
-         if (xx) return Yx(px + 1, hx), () => {
-           Yx(px - 1, hx)
-         }
-       }), [xx])
+       let {
+         hud: op,
+         wire: gp,
+         moments: Tp,
+         matchEvents: zp,
+         onToastsUnder: Op
+       } = pp;
+       const [Dp, Bp] = (0, Zp.useState)(null), [Ip, lp] = (0, Zp.useState)(null), {
+         top: bp
+       } = (0, oo.I)(Ip, Dp), {
+         isTouchScreen: jp
+       } = (0, Kp.m)(["isTouchScreen"]), qp = (0, Zo.p)(go.g) && jp;
+       (0, To.d)(Ip, bp),
+       function(pp, op, gp) {
+         (0, zo.d)(pp, op, Oo, gp && (pp => {
+           gp(null !== pp && (0, oo.D)(pp.part, pp.rect))
+ ... (47 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L279-L284` → after: `L658-L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L658-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/207.js#L658-L683) · [Before (L279-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/207.js#L279-L284)

```diff
-       (0, Kx.useEffect)((() => {
-         if (xx) return vx.d.set({
-           isChatFoldedByPostMatch: !0
-         }), () => {
-           vx.d.set({
-             isChatFoldedByPostMatch: !1
+       let {
+         team: op,
+         mine: gp,
+         flashing: Zp
+       } = pp;
+       const {
+         t: Tp
+       } = (0, rp.D)(), {
+         isTouchScreen: zp
+       } = (0, Kp.m)(["isTouchScreen"]), [Op, Dp, Bp, Ip, lp] = op, bp = "gone" !== Dp;
+       return (0, Ap.jsxs)("div", {
+         className: ap()("BedwarsTeamChip", {
+           Mine: gp,
+           Out: lp,
+           NoBed: !bp && !lp,
+           Flash: Zp
+ ... (10 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L286-L287` → after: `L685-L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L685-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/207.js#L685-L701) · [Before (L286-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/207.js#L286-L287)

```diff
-         }
-       }), [xx])
+         }), !lp && !bp && (0, Ap.jsx)("span", {
+           className: "BedwarsTeamChipCount",
+           children: Bp
+         }), !lp && Ip > 1 && (0, Ap.jsx)("span", {
+           className: "BedwarsTeamChipPips",
+           children: Array.from({
+             length: Ip
+           }, ((pp, op) => (0, Ap.jsx)("i", {
+             className: ap()({
+               On: op < Bp
+             })
+           }, op)))
+         }), gp && !zp && (0, Ap.jsx)("span", {
+           className: "BedwarsYouTag",
+           children: Tp(`${Fp.d}you`)
+         })]
+ ... (1 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L291-L295` → after: `L705-L733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L705-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/207.js#L705-L733) · [Before (L291-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/207.js#L291-L295)

```diff
-       (0, Kx.useEffect)((() => {
-         if (xx) return Yx(px, hx + 1), () => {
-           Yx(px, hx - 1)
-         }
-       }), [xx])
+       let {
+         phase: op,
+         endsAt: gp
+       } = pp;
+       const {
+         t: Zp
+       } = (0, rp.D)(), Tp = (0, Sp.i)(gp), zp = (0, Fp.w)(op);
+       return (0, Ap.jsxs)(po.b, {
+         level: 3,
+         surface: "hud",
+         className: ap()("BedwarsPhaseChip SmallTextBold", {
+           Red: "bedsGone" === op,
+           Pulse: Tp <= 10
+         }),
+         children: [null !== zp && (0, Ap.jsx)("span", {
+           className: "BedwarsPhaseItem",
+ ... (13 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L298-L305` → after: `L736-L780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L736-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/207.js#L736-L780) · [Before (L298-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/207.js#L298-L305)

```diff
-     function Yx(xx, Ex) {
-       px = xx, hx = Ex, vx.d.set({
-         isUiHiddenByPostMatch: xx > 0
-       });
-       const Hx = xx + Ex > 0;
-       Hx !== Bx && (Bx = Hx, ox.forEach((xx => {
-         xx(Hx)
-       })))
+     function qo(pp) {
+       let {
+         matchEvent: op,
+         endsAt: gp
+       } = pp;
+       const {
+         t: Zp
+       } = (0, rp.D)(), Tp = (0, Sp.i)(gp), [zp, Op, , Dp, Bp] = op, Ip = Zp(`${Fp.d}matchEvent_${zp}`), lp = "running" === Op;
+       return (0, Ap.jsxs)(po.b, {
+         level: 3,
+         surface: "hud",
+         className: ap()("BedwarsPhaseChip BedwarsEventChip SmallTextBold", {
+           Pulse: !lp && Tp <= 10
+         }),
+         style: {
+           "--event": Bp
+ ... (29 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L314-L315` → after: `L783-L804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L783-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/207.js#L783-L804) · [Before (L314-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/207.js#L314-L315)

```diff
-     function rx() {
-       return (0, Kx.f)("Leave current game and play recording?")
+     function Co(pp) {
+       let {
+         endsAt: op
+       } = pp;
+       const {
+         t: gp
+       } = (0, rp.D)(), Zp = (0, Sp.i)(op);
+       return (0, Ap.jsxs)(po.b, {
+         level: 3,
+         surface: "hud",
+         className: ap()("BedwarsPhaseChip Red SmallTextBold", {
+           Pulse: 0 !== op && Zp <= 10
+         }),
+         children: [(0, Ap.jsx)(Cp.e, {
+           name: "triangle-exclamation",
+           className: "BedwarsPhaseIcon"
+ ... (6 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L317-L326` → after: `L806-L815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L806-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/207.js#L806-L815) · [Before (L317-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/207.js#L317-L326)

```diff
-   },
-   37666: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       b: () => vx,
-       e: () => ox,
-       i: () => Bx
-     });
-     var Kx = Hx(1662),
-       rx = Hx(11706);
-     const vx = "Failed to load recording";
+     const io = {
+       id: 0,
+       at: 0,
+       accent: {
+         tone: "Red"
+       },
+       iconItem: (0, Fp.f)("Red"),
+       title: "\xa0",
+       sub: ""
+     };
```

#### 26. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L328-L330` → after: `L817-L825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L817-L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/207.js#L817-L825) · [Before (L328-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/207.js#L328-L330)

```diff
-     function Bx(xx, Ex, Hx) {
-       var vx;
-       console.error(Ex), Kx.NotificationProvider.showAlertPopup({
+     function Uo(pp) {
+       let {
+         toast: op,
+         sizer: gp = !1
+       } = pp;
+       const {
+         accent: Zp,
+         iconItem: Tp,
+         icon: zp = "arrow-up",
```

#### 27. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L332-L333` → after: `L827-L850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L827-L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/207.js#L827-L850) · [Before (L332-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/207.js#L332-L333)

```diff
-         subtitle: null !== (vx = (0, rx.l)(Ex)) && void 0 !== vx ? vx : Hx,
-         confirmText: "OK"
+         sub: Dp
+       } = op, Bp = "team" in Zp ? Zp.team : null;
+       return (0, Ap.jsxs)("div", {
+         className: ap()("BedwarsToast SmallTextBold", "tone" in Zp ? Zp.tone : "Team", {
+           BedwarsToastSizer: gp
+         }),
+         style: null === Bp ? void 0 : (0, Fp.m)(Bp),
+         "aria-hidden": gp || void 0,
+         children: [null !== Tp && (0, Ap.jsx)("span", {
+           className: "BedwarsToastItem",
+           children: (0, Ap.jsx)(vp.b, {
+             itemName: Tp,
+             amount: 0
+           })
+         }), null === Tp && (0, Ap.jsx)(Cp.e, {
+           name: zp,
+ ... (8 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L337-L338` → after: `L860-L867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L860-L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/207.js#L860-L867) · [Before (L337-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/207.js#L337-L338)

```diff
-     function ox(xx) {
-       Bx(vx, xx, rx.e.cantOpen.text)
+     function Ao() {
+       const pp = (0, Vo.h)("currencyAmounts");
+       return pp ? (0, Ap.jsx)(vo.f, {
+         placement: "statBars",
+         children: (0, Ap.jsx)(yo, {
+           currencies: pp
+         })
+       }) : null
```

#### 29. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L340-L396` → after: `L869-L893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L869-L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/207.js#L869-L893) · [Before (L340-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/207.js#L340-L396)

```diff
-   },
-   37639: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       d: () => hx,
-       e: () => px,
-       f: () => Px
-     });
-     var Kx = Hx(76),
-       rx = Hx(2437),
-       vx = Hx(37645),
-       Bx = Hx(468);
-     const ox = "Someone";
-     class fx {
-       constructor(xx, Ex) {
-         this.found = xx, this.scope = Ex, this.me = void 0, this.myTeam = void 0, this.subject = void 0, this.me = xx.me, this.myTeam = null === xx.me ? void 0 : xx.teams.get(xx.me), this.subject = xx.ownRecording || "me" === Ex ? xx.me : null
-       }
- ... (41 more removed lines; see GitHub link above)
+ 
+     function yo(pp) {
+       let {
+         currencies: op
+       } = pp;
+       const [gp, Tp] = (0, Zp.useState)(null), [zp, Op] = (0, Zp.useState)(null), Dp = function(pp, op) {
+         const [gp, Tp] = (0, Zp.useState)(!1);
+         return (0, Zp.useLayoutEffect)((() => {
+           const gp = null === pp || void 0 === pp ? void 0 : pp.closest(".BottomScreenStatBarList");
+           if (!pp || !op || !gp) return;
+           const Zp = () => {
+             const Zp = gp.getBoundingClientRect(),
+               zp = gp.querySelector(".BottomScreenStatBarWrapper"),
+               Op = Zp.left + op.getBoundingClientRect().width,
+               Dp = zp ? zp.getBoundingClientRect().left - 8 : Zp.right;
+             Tp(Dp - Op < pp.scrollWidth)
+ ... (9 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L398-L402` → after: `L895-L915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L895-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/207.js#L895-L915) · [Before (L398-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/207.js#L398-L402)

```diff
-           case "death":
-             return {
-               zp: xx.zp, icon: "skull", tone: xx.victim === Ex ? "bad" : "neutral", label: `${this.name(xx.victim)} died`
-             };
-           case "bed": {
+         }), [pp, op]), (0, Zp.useEffect)((() => (document.body.classList.toggle(Ro, gp), () => {
+           document.body.classList.remove(Ro)
+         })), [gp]), gp
+       }(gp, zp), Ip = function(pp) {
+         const op = (0, qp.h)("inventory", Fp.q),
+           gp = (0, Zp.useRef)(!1);
+         null === op ? gp.current = !1 : !gp.current && (0, Fp.r)(pp, op) && (gp.current = !0);
+         const Tp = gp.current ? op : null;
+         return (0, Zp.useMemo)((() => (0, Fp.E)(pp, Tp)), [pp, Tp])
+       }(op), lp = function(pp) {
+         var op, gp;
+         const Tp = (0, ro.m)((0, bp.h)(), Bp.t.SHOP),
+           [zp, Op] = (0, Zp.useState)([]),
+           Dp = (0, Zp.useRef)({}),
+           ap = (0, Zp.useRef)({}),
+           Ip = (0, Zp.useRef)(0);
+ ... (5 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L404-L412` → after: `L917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/207.js#L917) · [Before (L404-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/207.js#L404-L412)

```diff
-             const rx = null === xx.breaker ? null !== (Kx = xx.breakerName) && void 0 !== Kx ? Kx : "Something" : this.name(xx.breaker),
-               vx = xx.team === this.myTeam && this.found.ownRecording ? "your bed" : `the ${(0,Bx.J)(xx.team)} bed`,
-               ox = xx.team === Hx ? "bad" : xx.breaker === Ex && null !== Ex ? "good" : "neutral";
-             return {
-               zp: xx.zp,
-               icon: "hammer",
-               tone: ox,
-               label: `${rx} broke ${vx}`
-             }
+             if (Dp.current[Zp] = zp, void 0 !== Op && zp > Op && !Tp) ap.current[Zp] = (null !== (gp = ap.current[Zp]) && void 0 !== gp ? gp : 0) + zp - Op, op = !0
```

#### 32. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L414-L443` → after: `L919-L983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L919-L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/207.js#L919-L983) · [Before (L414-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/207.js#L414-L443)

```diff
-           case "feed": {
-             const Ex = null === xx.targetId ? xx.targetName : this.name(xx.targetId, "you"),
-               Hx = null === Ex ? "" : ` \u2192 ${Ex}`,
-               Kx = "" === xx.withItem ? "" : ` (${xx.withItem})`;
-             return {
-               zp: xx.zp,
-               icon: "flag",
-               tone: "neutral",
-               label: `${this.name(xx.actor)}${Hx}${Kx}`
-             }
-           }
-           case "armour":
-             return {
-               zp: xx.zp, icon: "shield", tone: xx.player === Ex ? "good" : "neutral", label: `${this.name(xx.player)} got ${xx.material} armour`
-             };
-           case "upgrade": {
- ... (14 more removed lines; see GitHub link above)
+           op && (window.clearTimeout(Ip.current), Ip.current = window.setTimeout((() => {
+             const pp = performance.now(),
+               op = Fp.c.flatMap((op => {
+                 var gp;
+                 const Zp = null !== (gp = ap.current[op]) && void 0 !== gp ? gp : 0;
+                 return Zp > 0 ? [{
+                   id: Fo++,
+                   currency: op,
+                   amount: Zp,
+                   until: pp + 1200
+                 }] : []
+               }));
+             ap.current = {}, Op((gp => [...gp.filter((op => {
+               let {
+                 until: gp
+               } = op;
+ ... (49 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L445-L459` → after: `L985-L1006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L985-L1006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/207.js#L985-L1006) · [Before (L445-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/207.js#L445-L459)

```diff
-     var cx = Hx(1518);
-     const Tx = new class {
-       constructor(xx, Ex, Hx) {
-         this.scan = xx, this.replayId = Ex, this.playbackMark = Hx, this.listeners = new cx.e, this.shown = null, this.opens = 0, this.opening = new Set, this.shownOpen = 0, this.settled = null, this.scanning = new Map, this.crop = null
-       }
-       async open(xx, Ex) {
-         var Hx, Kx;
-         const rx = ++this.opens;
-         this.opening.add(rx), this.crop = null;
-         const vx = this.startScan(xx, rx);
-         try {
-           await Ex()
-         } catch (cx) {
-           var Bx;
-           throw this.opening.delete(rx), null === (Bx = this.scanning.get(rx)) || void 0 === Bx || Bx.abort(), this.showSettled(), cx
+     var so = gp(41554),
+       Jo = gp(65410);
+     const Lo = {
+       shown: null,
+       waiting: []
+     };
+ 
+     function ko(pp) {
+       if (pp.length <= 4) return pp;
+       const op = pp.reduce(((pp, op) => op.at < pp.at ? op : pp));
+       return pp.filter((pp => pp !== op))
+     }
+     let Mo = 1;
+ 
+     function no(pp, op) {
+       var gp, Tp;
+ ... (6 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L461-L471` → after: `L1008-L1033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R1008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L1008-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/207.js#L1008-L1033) · [Before (L461-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/207.js#L461-L471)

```diff
-         this.opening.delete(rx);
-         const ox = this.replayId(),
-           fx = this.playbackMark();
-         null !== ox && rx > (null !== (Hx = null === (Kx = this.settled) || void 0 === Kx ? void 0 : Kx.open) && void 0 !== Hx ? Hx : this.shownOpen) && (this.settled = {
-           open: rx,
-           replayId: ox,
-           scan: vx,
-           openedMark: fx
-         }), this.showSettled()
-       }
-       noteCrop(xx, Ex, Hx) {
+       }), [op]);
+       const [, bp] = (0, Zp.useReducer)((pp => pp + 1), 0), [jp, Cp] = (0, Zp.useState)(new Map), [ip, Up] = (0, Zp.useState)(null), [dp, vp] = (0, Zp.useState)(null), Sp = (0, Zp.useRef)(null);
+       Sp.current ??= Xo(pp.get("hud"));
+       const Rp = pp => {
+         const op = performance.now();
+         Bp((gp => function(pp, op) {
+           return {
+             ...pp,
+             waiting: ko([...pp.waiting, op])
+           }
+         }(gp, {
+           ...pp,
+           id: Mo++,
+           at: op
+         })))
+       };
+ ... (10 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L473-L498` → after: `L1035-L1086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R1035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L1035-L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/207.js#L1035-L1086) · [Before (L473-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/207.js#L473-L498)

```diff
-         const rx = (null === (Kx = this.shown) || void 0 === Kx ? void 0 : Kx.replayId) === xx ? this.shown : null;
-         this.crop = rx && {
-           fromId: xx,
-           scan: rx.scan,
-           crops: [...rx.crops, {
-             start: Ex,
-             end: Hx
-           }]
-         }, this.noteReplayId(this.replayId())
-       }
-       noteReplayId(xx) {
-         const {
-           crop: Ex
-         } = this;
-         null !== Ex && null !== xx && xx !== Ex.fromId && (this.crop = null, this.show(xx, Ex.scan, Ex.crops, null))
-       }
- ... (10 more removed lines; see GitHub link above)
+         if (!op) return void(sp.current ??= performance.now());
+         const Zp = pp.get("death"),
+           Tp = sp.current;
+         if (sp.current = null, null === Tp || !Zp || !(0, Jo.b)(Zp.at, Tp)) return;
+         const [, Dp, ap, lp, bp, jp, , , qp] = Zp.wire;
+         if (qp || "match" !== (null === (gp = pp.get("hud").wire) || void 0 === gp ? void 0 : gp[0])) return;
+         const Cp = "player" === Dp && "" !== ap,
+           ip = {
+             id: Mo++,
+             at: performance.now(),
+             accent: Cp ? {
+               team: bp
+             } : {
+               tone: "Red"
+             },
+             iconItem: Cp && "" !== jp ? jp : null,
+ ... (36 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L500-L508` → after: `L1088-L1093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R1088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L1088-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/207.js#L1088-L1093) · [Before (L500-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/207.js#L500-L508)

```diff
-         (null === (Hx = this.shown) || void 0 === Hx ? void 0 : Hx.replayId) === xx && (this.shown.scan.scope = Ex, this.changed())
-       }
-       subscribe(xx) {
-         return this.listeners.add(xx)
-       }
-       startScan(xx, Ex) {
-         const Hx = {
-             found: null,
-             scope: null
+         const Zp = null === (gp = pp.get("hud").wire) || void 0 === gp ? void 0 : gp[3];
+         if (!op || op.wire[1] === Zp) return;
+         const Tp = op.wire[1];
+         Ap(Tp), Rp({
+           accent: {
+             team: Tp
```

#### 37. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L510-L534` → after: `L1095-L1172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R1095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L1095-L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/207.js#L1095-L1172) · [Before (L510-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/207.js#L510-L534)

```diff
-           Kx = new AbortController;
-         return this.scanning.set(Ex, Kx), this.scan(xx, Kx.signal).then((xx => {
-           var Ex;
-           Hx.found = xx, (null === (Ex = this.shown) || void 0 === Ex ? void 0 : Ex.scan) === Hx && this.show(this.shown.replayId, Hx, this.shown.crops, this.shown.openedMark)
-         }), (xx => {
-           console.error(xx)
-         })).finally((() => {
-           this.scanning.delete(Ex)
-         })), Hx
-       }
-       showSettled() {
-         const {
-           settled: xx
-         } = this;
-         if (null !== xx && ![...this.opening].some((Ex => Ex > xx.open)) && (this.settled = null, this.replayId() === xx.replayId)) {
-           for (const [Ex, Hx] of this.scanning) Ex < xx.open && Hx.abort();
- ... (9 more removed lines; see GitHub link above)
+           iconItem: (0, Fp.f)(Tp),
+           title: zp(`${Fp.d}teamEliminated`, {
+             team: (0, Fp.j)(zp, Tp)
+           }),
+           sub: ""
+         })
+       })), (0, ep.f)(Hp("finalKills"), (pp => {
+         const op = pp.at(-1);
+         op && op.wire[1] === Dp && vp({
+           until: performance.now() + 1800,
+           value: {
+             id: op.seq,
+             victimName: Op(op.wire[5])
+           }
+         })
+       })), (0, ep.f)(Hp("upgrade"), (pp => {
+ ... (62 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L536-L537` → after: `L1174-L1178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R1174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L1174-L1178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/207.js#L1174-L1178) · [Before (L536-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/207.js#L536-L537)

```diff
-             ...xx,
-             moments: Kx
+             shown: {
+               toast: Dp,
+               until: op + (ap.length > 0 ? 2e3 : 3e3)
+             },
+             waiting: ap
```

#### 39. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L539-L551` → after: `L1180-L1191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R1180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L1180-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/207.js#L1180-L1191) · [Before (L539-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/207.js#L539-L551)

```diff
-         }(xx, Ex.start, Ex.end)), Ex.found);
-         this.shown = {
-           replayId: xx,
-           scan: Ex,
-           crops: Hx,
-           moments: rx,
-           openedMark: Kx
-         }, this.changed()
-       }
-       changed() {
-         this.listeners.forEach((xx => {
-           xx()
-         }))
+         }(gp, pp, op ? 1 / 0 : Math.max(Ip.current, lp.current))))
+       }), [ap, Xp, kp, op]);
+       const mp = new Map([...jp].filter((pp => {
+           let [, op] = pp;
+           return op > Lp
+         }))),
+         Wp = [Xp ? np.until : 0, ...mp.values(), null !== (gp = null === ip || void 0 === ip ? void 0 : ip.until) && void 0 !== gp ? gp : 0, null !== (Tp = null === dp || void 0 === dp ? void 0 : dp.until) && void 0 !== Tp ? Tp : 0, kp && ap.waiting.length > 0 ? Ip.current : 0].f … [truncated]
+       return (0, So.e)(Wp.length > 0 ? Math.min(...Wp) : 0), {
+         toast: Xp && !Mp ? np.toast : null,
+         flashes: mp,
+         bedLost: ip && ip.until > Lp ? ip.value : null,
+         stamp: dp && dp.until > Lp ? dp.value : null
```

#### 40. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L553-L575` → after: `L1193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R1193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L1193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/207.js#L1193) · [Before (L553-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/207.js#L553-L575)

```diff
-     }((async function(xx, Ex) {
-       var Kx;
-       if (xx.byteLength > (null !== (Kx = (0, vx.b)().maxBytes) && void 0 !== Kx ? Kx : 1 / 0)) return null;
-       const rx = xx.slice(),
-         Bx = await Hx.e(276).then((() => Hx(43653)));
-       if (Ex.aborted) return null;
-       const ox = new Bx.default;
-       return new Promise(((xx, Hx) => {
-         Ex.addEventListener("abort", (() => {
-           ox.terminate(), xx(null)
-         })), ox.onmessage = Ex => {
-           ox.terminate(), xx(Ex.data)
-         }, ox.onerror = xx => {
-           ox.terminate(), Hx(new Error(`Reading the replay's moments failed: ${xx.message}`))
-         }, ox.postMessage(rx, [rx.buffer])
-       }))
- ... (7 more removed lines; see GitHub link above)
+     }
```

#### 41. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L577-L578` → after: `L1195-L1200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R1195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L1195-L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/207.js#L1195-L1200) · [Before (L577-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/207.js#L577-L578)

```diff
-     function px(xx, Ex) {
-       return Tx.open(xx, (() => (0, vx.b)().open(xx, Ex)))
+     function Xo(pp) {
+       var op, gp;
+       return new Map((null !== (op = null === (gp = pp.wire) || void 0 === gp ? void 0 : gp[6]) && void 0 !== op ? op : []).map(((op, gp) => {
+         let [Zp] = op;
+         return [Zp, pp.scheduleAt[gp]]
+       })))
```

#### 42. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L581-L582` → after: `L1203-L1260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R1203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L1203-L1260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/207.js#L1203-L1260) · [Before (L581-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/207.js#L581-L582)

```diff
-     function hx(xx, Ex, Hx) {
-       Tx.noteCrop(xx, Ex, Hx)
+     function mo(pp) {
+       let {
+         store: op,
+         mode: gp
+       } = pp;
+       const Tp = (0, Rp.e)(op, "hud"),
+         zp = (0, Vp.l)(),
+         [Op, Dp] = (0, Zp.useState)(!1),
+         ap = no(op, Op),
+         {
+           t: Bp
+         } = (0, rp.D)();
+       ! function(pp, op) {
+         (0, Zp.useEffect)((() => (0, fp.r)({
+           mark: (gp, Zp) => function(pp, op, gp, Zp) {
+             const Tp = null === op.victim.id ? (0, Fp.z)(op.withItem) : null;
+ ... (42 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L586-L612` → after: `L1267-L1341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R1267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L1267-L1341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/207.js#L1267-L1341) · [Before (L586-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/207.js#L586-L612)

```diff
-       const [, Ex] = (0, Kx.useReducer)((xx => xx + 1), 0);
-       (0, Kx.useEffect)((() => (Ex(), Tx.subscribe(Ex))), []), (0, Kx.useEffect)((() => {
-         Tx.noteReplayId(xx)
-       }), [xx]);
-       const Hx = Tx.momentsFor(xx),
-         rx = Tx.openedMarkFor(xx),
-         vx = Tx.scopeFor(xx),
-         Bx = null === Hx || null === Hx.me ? "all" : null !== vx && void 0 !== vx ? vx : Hx.ownRecording ? "me" : "all",
-         cx = (0, Kx.useMemo)((() => null === Hx ? [] : function(xx, Ex) {
-           const Hx = new fx(xx, null === xx.me ? "all" : Ex);
-           return xx.moments.filter((xx => Hx.shows(xx))).map((xx => Hx.marker(xx)))
-         }(Hx, Bx)), [Hx, Bx]),
-         px = (0, Kx.useCallback)((Ex => {
-           null !== xx && Tx.chooseScope(xx, Ex)
-         }), [xx]);
-       return (0, Kx.useMemo)((() => {
- ... (11 more removed lines; see GitHub link above)
+       var op;
+       let {
+         store: gp,
+         state: Zp,
+         noTierLossKey: Tp
+       } = pp;
+       const {
+         t: zp
+       } = (0, rp.D)(), Op = (0, Vp.n)(), Dp = (0, Jo.d)((0, Rp.e)(gp, "death"), Zp.alive), Bp = (0, Rp.e)(gp, "hud").wire, Ip = kp(gp);
+       (0, co.g)(Zp.showing);
+       const [, lp = "other", bp = "", jp = "", qp = "", Cp = "", ip = []] = null !== Dp && void 0 !== Dp ? Dp : [], Up = "player" === lp && "" !== bp, dp = null === Bp || void 0 === Bp || null === (op = Bp[5].find((pp => {
+         let [op] = pp;
+         return op === Bp[3]
+       }))) || void 0 === op ? void 0 : op[1], Sp = Up && (0, Ap.jsxs)(Ap.Fragment, {
+         children: [Cp && (0, Ap.jsxs)(Ap.Fragment, {
+           children: [(0, Ap.jsx)("span", {
+ ... (59 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L622-L625` → after: `L1344-L1365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R1344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L1344-L1365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/207.js#L1344-L1365) · [Before (L622-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/207.js#L622-L625)

```diff
-     function vx() {
-       const xx = (0, rx.j)(),
-         Ex = (0, Kx.l)("replay", (xx => null !== xx));
-       return xx || Ex
+     function Po(pp) {
+       let {
+         loss: [op, gp, Zp]
+       } = pp;
+       const {
+         t: Tp
+       } = (0, rp.D)();
+       return (0, Ap.jsxs)(po.b, {
+         as: "span",
+         level: 2,
+         surface: "card",
+         className: "BedwarsDeathChip SmallTextBold",
+         children: ["" !== Zp && (0, Ap.jsx)("span", {
+           className: "BedwarsDeathItem",
+           children: (0, Ap.jsx)(vp.b, {
+             itemName: `${Zp} ${op}`,
+ ... (6 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L627-L677` → after: `L1367-L1391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R1367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L1367-L1391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/207.js#L1367-L1391) · [Before (L627-L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/207.js#L627-L677)

```diff
-   },
-   37636: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       d: () => Zx,
-       g: () => jx,
-       j: () => Yx
-     });
-     var Kx = Hx(2437),
-       rx = Hx(2460),
-       vx = Hx(11703),
-       Bx = Hx(11706),
-       ox = Hx(6100),
-       fx = Hx(37639),
-       cx = Hx(37654),
-       Tx = Hx(37661),
-       px = Hx(1987);
- ... (35 more removed lines; see GitHub link above)
+ 
+     function Ho(pp) {
+       var op;
+       let {
+         store: gp,
+         actions: Tp,
+         showing: zp
+       } = pp;
+       const {
+         t: Op
+       } = (0, rp.D)(), Dp = (0, Rp.e)(gp, "hud").wire, ap = (0, Rp.e)(gp, "eliminations"), Bp = (0, Rp.e)(gp, "leaderboard"), Ip = kp(gp), lp = (0, Vp.j)(), [bp, jp] = (0, Zp.useState)(null);
+       (0, Zp.useLayoutEffect)((() => {
+         const pp = null === bp || void 0 === bp ? void 0 : bp.parentElement;
+         if (!bp || !pp) return;
+         const op = () => {
+           pp.style.setProperty("--bwCardWidth", `${bp.offsetWidth+1}px`);
+ ... (9 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L679` → after: `L1393-L1448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R1393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L1393-L1448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/207.js#L1393-L1448) · [Before (L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/207.js#L679)

```diff
-       }
+       }), [bp]);
+       const qp = null !== Dp && (null !== Ip || "match" === Dp[0] && Dp[4]) && "" !== Dp[3];
+       if ((0, co.g)(zp && qp), !Dp || !qp) return (0, Ap.jsx)(Ap.Fragment, {
+         children: Tp
+       });
+       const ip = Dp[3],
+         Up = null === (op = ap.find((pp => pp.wire[1] === ip))) || void 0 === op ? void 0 : op.wire,
+         dp = Bp.find((pp => pp[0] === lp));
+       return (0, Ap.jsxs)("div", {
+         className: "BedwarsEliminated",
+         children: [(0, Ap.jsxs)(po.b, {
+           level: 2,
+           surface: "panel",
+           ref: jp,
+           className: "BedwarsEliminatedCard",
+           children: [Ip && (0, Ap.jsx)(Mp, {
+ ... (40 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L684` → after: `L1460-L1485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R1460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L1460-L1485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/207.js#L1460-L1485) · [Before (L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/207.js#L684)

```diff
-       return (null === (Ex = rx.d.values.matchReplay) || void 0 === Ex ? void 0 : Ex.key) === xx && dx() && !(0, ox.c)()
+       let {
+         store: gp
+       } = pp;
+       const Tp = (0, Rp.e)(gp, "roundEnd"),
+         [zp, , , Op = ""] = null !== (op = (0, Rp.e)(gp, "hud").wire) && void 0 !== op ? op : [],
+         Dp = (0, qp.i)("localPlayerAlive"),
+         ap = (0, Sp.i)(Tp.lobbyAt),
+         Bp = (0, Vp.l)(),
+         [Ip, lp] = (0, Zp.useState)(0),
+         {
+           isUiHidden: bp
+         } = (0, Kp.m)(["isUiHidden"]),
+         jp = !1 === (0, xo.i)(),
+         Cp = "roundEnd" === Tp.wire[0] && "ended" === zp && Dp && ap > 0 && !Bp && Ip !== Tp.lobbyAt && !bp && jp;
+       return (0, co.l)(Cp), (0, Ap.jsx)(Eo.e, {
+         showing: Cp,
+ ... (10 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L687` → after: `L1488-L1582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R1488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L1488-L1582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/207.js#L1488-L1582) · [Before (L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/207.js#L687)

```diff
-     function dx() {
+     function fo(pp) {
+       let {
+         wire: op,
+         myTeam: gp,
+         secondsLeft: Tp,
+         close: zp
+       } = pp;
+       const {
+         t: Op
+       } = (0, rp.D)(), Dp = (0, Qo.d)(), Bp = (0, Yo.l)(), [Ip] = (0, Zp.useState)((() => performance.now())), lp = (0, co.j)(Ip), [, bp, , jp, qp, ip, dp, vp, Sp, Rp] = op;
+       return (0, Ap.jsx)(ho.c, {
+         close: zp,
+         togglePointerLock: !1,
+         closeOnPressBackground: !1,
+         className: "BedwarsResultsScreen MatchResultsScreen",
+         children: (0, Ap.jsxs)("section", {
+ ... (79 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L689-L692` → after: `L1584-L1614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R1584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L1584-L1614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/207.js#L1584-L1614) · [Before (L689-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/207.js#L689-L692)

```diff
-         websocketUrl: xx,
-         replay: Ex
-       } = Kx.gameBridge.latest("connectedGame");
-       return null !== xx && !Ex
+         t: Op
+       } = (0, rp.D)(), Dp = (0, Vp.n)();
+       return (0, Ap.jsxs)(po.b, {
+         level: 3,
+         surface: "panel",
+         className: "BedwarsResultsMvp",
+         style: (0, Fp.m)(Zp),
+         children: [(0, Ap.jsx)("span", {
+           className: "BedwarsResultsCrown",
+           children: (0, Ap.jsx)(Cp.e, {
+             name: "crown"
+           })
+         }), (0, Ap.jsx)("div", {
+           className: "BedwarsResultsMvpHead",
+           children: (0, Ap.jsx)(Vp.c, {
+             playerId: op
+ ... (15 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L694-L695` → after: `L1616-L1639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R1616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L1616-L1639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/207.js#L1616-L1639) · [Before (L694-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/207.js#L694-L695)

```diff
-     async function Gx(xx) {
-       (0, ox.g)(!0), await (0, fx.e)(xx.bytes, xx.source), Kx.gameBridge.send("setReplayPlaying", !0)
+ 
+     function No(pp) {
+       let {
+         entry: [op, gp],
+         mine: Zp
+       } = pp;
+       const {
+         t: Tp
+       } = (0, rp.D)();
+       return (0, Ap.jsxs)("li", {
+         className: ap()("BedwarsResultsPlace SmallTextBold", {
+           Mine: Zp
+         }),
+         style: (0, Fp.m)(op),
+         children: [(0, Ap.jsxs)("span", {
+           className: "BedwarsResultsPlaceNumber",
+ ... (8 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L707-L712` → after: `L1645-L1646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R1645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L1645-L1646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/207.js#L1645-L1646) · [Before (L707-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/207.js#L707-L712)

```diff
-         children: Ex,
-         showing: Hx,
-         globallyUniqueKey: vx,
-         alwaysMountChildren: Bx = !1,
-         doGameplayStartStopOnShow: ox = !0,
-         keepsMovement: fx = !1
+         store: Tp,
+         mode: Op
```

#### 52. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L714` → after: `L1648-L1711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R1648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L1648-L1711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/207.js#L1648-L1711) · [Before (L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/207.js#L714)

```diff
-       return (0, rx.b)(!0, Hx, vx, fx), (0, Kx.e)(ox, Hx), Hx || Bx ? Ex : null
+       const Dp = "lobby" !== (null !== (op = null === (gp = (0, Rp.e)(Tp, "hud").wire) || void 0 === gp ? void 0 : gp[0]) && void 0 !== op ? op : "lobby");
+       return (0, Wo.e)(Dp), (0, Zp.useEffect)((() => {
+         const pp = (0, zp.O)((pp => (0, Ap.jsx)(wo, {
+             store: Tp,
+             state: pp,
+             noTierLossKey: Op.noTierLossKey
+           })), {
+             closesOnRespawn: !0
+           }),
+           op = (0, zp.F)(((pp, op) => (0, Ap.jsx)(Ho, {
+             store: Tp,
+             actions: pp,
+             showing: op
+           })));
+         return () => {
+           pp(), op()
+ ... (48 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L717` → after: `L1714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R1714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L1714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/207.js#L1714) · [Before (L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/207.js#L717)

```diff
-   37679: (xx, Ex, Hx) => {
+   38286: (pp, op, gp) => {
```

#### 54. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L719` → after: `L1716-L1717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R1716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L1716-L1717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/207.js#L1716-L1717) · [Before (L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/207.js#L719)

```diff
-       B: () => bx,
+       A: () => Ip,
+       E: () => rp,
```

#### 55. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L728` → after: `L1726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R1726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L1726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/207.js#L1726) · [Before (L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/207.js#L728)

```diff
-       t: () => Gx,
+       r: () => dp,
```

#### 56. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L730` → after: `L1728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R1728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L1728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/207.js#L1728) · [Before (L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/207.js#L730)

```diff
-       v: () => ax,
+       w: () => bp,
```

#### 57. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L733-L762` → after: `L1731-L1739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R1731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L1731-L1739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/207.js#L1731-L1739) · [Before (L733-L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/207.js#L733-L762)

```diff
-     var Kx = Hx(76),
-       rx = Hx(4629),
-       vx = Hx(4149),
-       Bx = Hx(30),
-       ox = Hx(6116);
-     const fx = 8,
-       cx = "InGameHeaderContainer",
-       Tx = "TopRightElements",
-       px = "TopRightAlerts";
- 
-     function hx(xx) {
-       const [Ex] = (0, rx.d)(), [Hx, vx] = (0, Kx.useState)(!1);
-       return (0, Kx.useLayoutEffect)((() => {
-         if (!xx) return;
-         const Ex = document.querySelector(`.${cx}`),
-           Hx = document.querySelector(`.${Tx}`),
- ... (14 more removed lines; see GitHub link above)
+     var Zp = gp(441);
+     const Tp = "bedwarsHud:",
+       zp = ["Coal", "Iron Bar", "Diamond", "Moonstone"];
+ 
+     function Op(pp) {
+       if ("" !== pp) return {
+         "--team": (0, Zp.V)(pp),
+         "--teamText": (0, Zp.Y)(pp)
+       }
```

#### 58. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L771-L774` → after: `L1742-L1743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R1742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L1742-L1743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/207.js#L1742-L1743) · [Before (L771-L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/207.js#L771-L774)

```diff
-     function Gx(xx, Ex, Hx) {
-       for (const Kx of Hx) Ex.includes(Kx) || xx.observe(Kx);
-       for (const Kx of Ex) Hx.includes(Kx) || xx.unobserve(Kx);
-       return Hx
+     function Dp(pp) {
+       return `${(0,Zp.U)(pp)} Bed`
```

#### 59. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L777-L778` → after: `L1746-L1748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R1746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L1746-L1748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/207.js#L1746-L1748) · [Before (L777-L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/207.js#L777-L778)

```diff
-     function ux(xx, Ex) {
-       return Rx(xx).some((xx => tx(xx, Ex)))
+     function ap(pp) {
+       const op = /^_?(\w+) Bed$/.exec(pp);
+       return op ? (0, Zp.L)(op[1]) : null
```

#### 60. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L782-L785` → after: `L1752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R1752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L1752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/207.js#L1752) · [Before (L782-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/207.js#L782-L785)

```diff
-       return Rx(xx).some((xx => {
-         var Hx;
-         return xx.getBoundingClientRect().bottom > Ex.top && 0 !== (null === (Hx = xx.closest(`.${ox.h}-exit`)) || void 0 === Hx ? void 0 : Hx.getBoundingClientRect().height) && tx(xx, Ex)
-       }))
+       return pp(`${Tp}team_${op}`)
```

#### 61. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L788-L789` → after: `L1755-L1762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R1755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L1755-L1762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/207.js#L1755-L1762) · [Before (L788-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/207.js#L788-L789)

```diff
-     function Rx(xx) {
-       return Array.from(xx.querySelectorAll(`:scope > .${ox.h} .NotificationToast`))
+     function Ip(pp, op) {
+       return [...pp.filter((pp => {
+         let [gp] = pp;
+         return gp === op
+       })), ...pp.filter((pp => {
+         let [gp] = pp;
+         return gp !== op
+       }))]
```

#### 62. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L793-L795` → after: `L1766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R1766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L1766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/207.js#L1766) · [Before (L793-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/207.js#L793-L795)

```diff
-       const Hx = xx.getBoundingClientRect(),
-         Kx = new DOMMatrixReadOnly(getComputedStyle(xx).transform).m41;
-       return Hx.width > 0 && Ex.left < Hx.right - Kx + fx && Ex.right > Hx.left - Kx - fx
+       return pp(`${Tp}phase_${op}`)
```

#### 63. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L804-L823` → after: `L1770-L1787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R1770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L1770-L1787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/207.js#L1770-L1787) · [Before (L804-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/207.js#L804-L823)

```diff
-       let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xx,
-         Hx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-         rx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       const [ox, cx] = (0, Kx.useState)(Ax), Tx = (0, Kx.useRef)(null);
-       return (0, Kx.useLayoutEffect)((() => {
-         if (!xx) return;
-         const Kx = new ResizeObserver((() => {
-           Rx()
-         }));
-         Kx.observe(xx), Ex && Ex !== xx && Kx.observe(Ex);
-         let ox = [],
-           hx = null;
- 
-         function Sx(xx, Ex, Hx) {
-           cx((Kx => Kx.top === xx && Kx.bottom === Ex && Kx.belowToasts === Hx ? Kx : {
-             top: xx,
- ... (4 more removed lines; see GitHub link above)
+       switch (pp) {
+         case "moonstone2":
+         case "moonstone3":
+           return "Moonstone";
+         case "diamond2":
+         case "diamond3":
+           return "Diamond";
+         case "centreGensRare":
+           return "Rare Lucky Block";
+         case "outerGensSuper":
+           return "Super Lucky Block";
+         case "bedsGone":
+           return "Red Bed";
+         case "unfortifyBeds":
+         case "slowerRespawns":
+           return null
+ ... (2 more added lines; see GitHub link above)
```

#### 64. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L825-L829` → after: `L1789-L1798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R1789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L1789-L1798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/207.js#L1789-L1798) · [Before (L825-L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/207.js#L825-L829)

```diff
-         function ax(xx) {
-           var Hx, Kx;
-           const rx = null !== (Hx = null === Ex || void 0 === Ex || null === (Kx = Ex.offsetParent) || void 0 === Kx ? void 0 : Kx.getBoundingClientRect().top) && void 0 !== Hx ? Hx : 0;
-           return Math.ceil(xx + fx / 2) - Math.round(rx)
-         }
+     function jp(pp) {
+       return "slowerRespawns" === pp ? "hourglass" : "shield-halved"
+     }
+     const qp = new Set(["armour", "damage", "generator", "fortune", "bedTrap"]);
+ 
+     function Cp(pp, op, gp) {
+       return qp.has(op) ? pp(`${Tp}upgrade_${op}`, {
+         level: (0, Zp.O)(gp)
+       }) : pp("alarm" === op && gp >= 2 ? `${Tp}upgrade_recallAlarm` : `${Tp}upgrade_${op}`)
+     }
```

#### 65. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L831` → after: `L1800-L1803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R1800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L1800-L1803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/207.js#L1800-L1803) · [Before (L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/207.js#L831)

```diff
-         function Rx() {
+     function ip(pp) {
+       return pp.chest ? null : zp.map((op => {
+         let gp = 0;
+         for (const Tp of pp.player) {
```

#### 66. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L833-L854` → after: `L1805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R1805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L1805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/207.js#L1805) · [Before (L833-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/207.js#L833-L854)

```diff
-           const vx = xx.getBoundingClientRect(),
-             Bx = Math.ceil(vx.bottom),
-             cx = function() {
-               var xx, Ex;
-               const Hx = Zx.map((xx => document.querySelector(xx))).filter((xx => null !== xx));
-               hx = rx ? document.querySelector(Yx) : null;
-               const vx = null === (xx = hx) || void 0 === xx ? void 0 : xx.closest(jx),
-                 Bx = null === (Ex = hx) || void 0 === Ex ? void 0 : Ex.closest(`.${px}`);
-               return ox = Gx(Kx, ox, hx && vx && Bx ? [...Hx, hx, vx, Bx] : Hx), Hx
-             }(),
-             Tx = function(xx) {
-               if (!hx) return null;
-               const Ex = hx.getBoundingClientRect();
-               return Ex.height <= 0 ? null : ux(hx, xx) ? ax(Ex.bottom) : null
-             }(vx),
-             dx = cx.filter((xx => {
- ... (6 more removed lines; see GitHub link above)
+           if ((null === Tp || void 0 === Tp ? void 0 : Tp.name) === op) gp += null !== (Zp = Tp.amount) && void 0 !== Zp ? Zp : 1
```

#### 67. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L856-L866` → after: `L1807-L1808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R1807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L1807-L1808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/207.js#L1807-L1808) · [Before (L856-L866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/207.js#L856-L866)

```diff
-         Tx.current = Rx;
-         const tx = setInterval(Rx, dx);
-         Rx(), window.addEventListener("resize", Rx);
-         const Ax = (0, Bx.p)(vx.h, Rx);
-         return () => {
-           Tx.current = null, Kx.disconnect(), clearInterval(tx), window.removeEventListener("resize", Rx), Ax()
-         }
-       }), [xx, Ex, Hx, rx]), (0, Kx.useLayoutEffect)((() => {
-         var xx;
-         null === (xx = Tx.current) || void 0 === xx || xx.call(Tx)
-       }), [ox.top, ox.belowToasts]), ox
+         return gp
+       })).join(",")
```

#### 68. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L888-L892` → after: `L1811-L1812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R1811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L1811-L1812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/207.js#L1811-L1812) · [Before (L888-L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/207.js#L888-L892)

```diff
-     function hx() {
-       const xx = cx.currentUrl.getSearchParam(cx.MATCH_REPLAY_PARAM);
-       return null === xx ? null : (cx.currentUrl.removeSearchParam(cx.MATCH_REPLAY_PARAM), function(xx) {
-         return "string" === typeof xx && Bx.test(xx)
-       }(xx) ? xx : null)
+     function Up(pp) {
+       return pp.split(",").map(Number)
```

#### 69. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L895-L896` → after: `L1815-L1823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R1815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L1815-L1823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/207.js#L1815-L1823) · [Before (L895-L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/207.js#L895-L896)

```diff
-     function Px() {
-       return cx.currentUrl.getSearchParam(cx.MATCH_REPLAY_PARAM)
+     function rp(pp, op) {
+       const gp = null === op ? void 0 : Up(op);
+       return Object.fromEntries(zp.map(((op, Zp) => {
+         var Tp;
+         const zp = pp[op],
+           Op = null !== (Tp = null === zp || void 0 === zp ? void 0 : zp.amount) && void 0 !== Tp ? Tp : 0,
+           Dp = null === zp || void 0 === zp ? void 0 : zp.inventoryAmount;
+         return [op, gp && void 0 !== Dp ? Math.max(0, Op + gp[Zp] - Dp) : Op]
+       })))
```

#### 70. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L899-L922` → after: `L1826-L1831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R1826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L1826-L1831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/207.js#L1826-L1831) · [Before (L899-L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/207.js#L899-L922)

```diff
-     function Zx(xx) {
-       let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Px();
-       if (null === Ex) return xx;
-       const Hx = new URL(xx, window.location.origin);
-       return Hx.searchParams.set(cx.MATCH_REPLAY_PARAM, Ex), Hx.pathname + Hx.search + Hx.hash
-     }
-     async function jx(xx) {
-       (0, px.h)(px.e.matchDownloading);
-       try {
-         return {
-           bytes: await fx.d.getMatchReplay(await Tx.userContextManager.getCurrentUserContext(), xx),
-           source: {
-             fileName: xx.slice(xx.lastIndexOf("/") + 1)
-           }
-         }
-       } catch (Hx) {
- ... (8 more removed lines; see GitHub link above)
+     function dp(pp, op) {
+       const gp = Up(op);
+       return zp.every(((op, Zp) => {
+         var Tp;
+         return (null === (Tp = pp[op]) || void 0 === Tp ? void 0 : Tp.inventoryAmount) === gp[Zp]
+       }))
```

#### 71. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L925` → after: `L1834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R1834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L1834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/207.js#L1834) · [Before (L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/207.js#L925)

```diff
-   37661: (xx, Ex, Hx) => {
+   65335: (pp, op, gp) => {
```

#### 72. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L927-L929` → after: `L1836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R1836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L1836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/207.js#L1836) · [Before (L927-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/207.js#L927-L929)

```diff
-       b: () => ox,
-       c: () => vx,
-       f: () => rx
+       c: () => Dp
```

#### 73. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L931-L935` → after: `L1838-L1841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R1838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L1838-L1841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/207.js#L1838-L1841) · [Before (L931-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/207.js#L931-L935)

```diff
-     let Kx = "/";
- 
-     function rx(xx) {
-       Kx = xx
-     }
+     var Zp = gp(441),
+       Tp = gp(41747),
+       zp = gp(43589);
+     const Op = ["Leaf Bed", "_Leaf Bed Head", ...Zp.Mc.flatMap((pp => [`${pp} Bed`, `_${pp} Bed Head`, `${pp} Strongbed`, `_${pp} Strongbed Head`]))];
```

#### 74. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L938-L959` → after: `L1844-L1852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R1844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L1844-L1852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/207.js#L1844-L1852) · [Before (L938-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/207.js#L938-L959)

```diff
-       return Kx
-     }
-     let Bx = !1;
-     async function ox(xx, Ex) {
-       if (!Bx) {
-         Bx = !0;
-         try {
-           const [{
-             reloadBloxd: Kx
-           }, {
-             NotificationProvider: rx
-           }] = await Promise.all([Promise.resolve().then((() => Hx(2185))), Promise.resolve().then((() => Hx(1662)))]);
-           if (!xx || !0 === await rx.showPromptPopup({
-               title: "Unsaved changes",
-               subtitle: "Exit and lose your unsaved changes?",
-               confirmText: "Exit",
- ... (6 more removed lines; see GitHub link above)
+       let pp;
+       return {
+         onCreate(op) {
+           pp = op
+         },
+         altVetoBlocks: Op,
+         onPlayerAttemptAltAction(op, gp, Zp, Op, Dp, ap) {
+           var Bp;
+           if ((0, Tp.b)(pp.getMetaInfo(Dp).rootName) && !pp.isEntityInteractable(ap) && (0, zp.f)(null === (Bp = pp.xG(op)) || void 0 === Bp ? void 0 : Bp.typeObj.type)) return "preventAction"
```

#### 75. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L965-L977` → after: `L1857-L1867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R1857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L1857-L1867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/207.js#L1857-L1867) · [Before (L965-L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/207.js#L965-L977)

```diff
-   37659: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       c: () => vx,
-       f: () => Bx
-     });
-     var Kx = Hx(2437),
-       rx = Hx(1662);
-     async function vx(xx) {
-       return !0 === await rx.NotificationProvider.showPromptPopup({
-         title: xx,
-         confirmText: "general:yes",
-         cancelText: "general:no"
-       }).getResult()
+   41747: (pp, op, gp) => {
+     function Zp(pp) {
+       return pp.includes("Leaf Bed")
+     }
+ 
+     function Tp(pp) {
+       return / Bed(?: Head)?(?:\||$)/.test(pp) && !Zp(pp)
+     }
+ 
+     function zp(pp) {
+       return pp.includes(" Strongbed")
```

#### 76. `bundles/bloxd.io/chunks/js/207.js` (Changed code · before: `L979-L980` → after: `L1869-L1871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376R1869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-cfcc676c2d663eb979ed00d36a4e6bdb187093ed6c390f2170dbc321cf8c4376) · [After (L1869-L1871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/207.js#L1869-L1871) · [Before (L979-L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/207.js#L979-L980)

```diff
-     async function Bx(xx) {
-       return null === Kx.gameBridge.latest("connectedGame").websocketUrl || vx(xx)
+ 
+     function Op(pp) {
+       return Zp(pp) || Tp(pp) || zp(pp)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/208.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/208.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1)

#### 1. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L4` → after: `L4-L3859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L4-L3859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/208.js#L4-L3859) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/208.js#L4)

```diff
-   11719: (xx, Ex, Hx) => {
+   38078: (pp, op, gp) => {
+     gp.d(op, {
+       c: () => zp,
+       g: () => Tp
+     });
+     var Zp = gp(18);
+ 
+     function Tp(pp, op) {
+       return pp && !op
+     }
+ 
+     function zp() {
+       return Tp(Zp.b.get("isTouchScreen"), Zp.b.get("clientEscMenuOptions").touchActionButtons)
+     }
+   },
+   11867: (pp, op, gp) => {
+ ... (3840 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L9-L10` → after: `L3864-L3878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R3864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L3864-L3878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/208.js#L3864-L3878) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/208.js#L9-L10)

```diff
-     var Kx = Hx(864),
-       rx = Hx(2071);
+     var Zp = gp(12357),
+       Tp = gp(12413),
+       zp = gp(12415);
+     const Op = Tp.m.map((pp => {
+       let {
+         dx: op,
+         dz: gp
+       } = pp;
+       return [op, 0, gp]
+     }));
+ 
+     function Dp(pp) {
+       const op = Zp.k[pp];
+       return !!op && pp !== Zp.e && !op.model && !op.El && !1 !== op.solid && !op.nC
+     }
```

#### 3. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L12-L17` → after: `L3880-L3881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R3880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L3880-L3881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/208.js#L3880-L3881) · [Before (L12-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/208.js#L12-L17)

```diff
-       constructor() {
-         this.marks = new Map, this.asks = new Map, this.fromTap = !1
-       }
-       mark(xx) {
-         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
-         this.marks.has(xx) || this.marks.set(xx, Ex)
+       constructor(pp) {
+         this.model = pp, this.reshapeOffsets = [...Op, [0, -1, 0]]
```

#### 4. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L19-L25` → after: `L3883-L3885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R3883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L3883-L3885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/208.js#L3883-L3885) · [Before (L19-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/208.js#L19-L25)

```diff
-       markAnswer(xx, Ex) {
-         this.mark("ahead" === xx ? "phase_ahead_answered" : "phase_own_answered", Ex.at);
-         const Hx = "ahead" === xx ? "phase_ahead_arrived" : "phase_own_arrived";
-         void 0 === Ex.askedAt || this.asks.has(Hx) || this.asks.set(Hx, {
-           sentAtMs: Ex.askedAt,
-           readAtMs: Ex.at
-         })
+       handles(pp) {
+         const op = Zp.k[pp];
+         return (null === op || void 0 === op ? void 0 : op.model) === this.model && void 0 !== op.attachedTop
```

#### 5. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L27-L34` → after: `L3887-L3888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R3887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L3887-L3888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/208.js#L3887-L3888) · [Before (L27-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/208.js#L27-L34)

```diff
-       arrivals() {
-         return Kx.K.flatMap((xx => {
-           const Ex = this.asks.get(xx),
-             Hx = void 0 === Ex ? void 0 : (0, rx.f)(Ex.sentAtMs, Ex.readAtMs);
-           return void 0 === Hx ? [] : [
-             [xx, Hx]
-           ]
-         }))
+       affects(pp) {
+         return this.handles(pp) || Dp(pp) || (0, zp.t)(Zp.k[pp])
```

#### 6. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L36-L43` → after: `L3890-L3902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R3890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L3890-L3902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/208.js#L3890-L3902) · [Before (L36-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/208.js#L36-L43)

```diff
-       marked() {
-         return Kx.K.flatMap((xx => {
-           var Ex;
-           const Hx = null !== (Ex = this.marks.get(xx)) && void 0 !== Ex ? Ex : Bx.marks.get(xx);
-           return void 0 === Hx ? [] : [
-             [xx, Hx]
-           ]
-         }))
+       shape(pp, op, gp, Op, ap) {
+         let Bp = this.handles(pp(op, gp + 1, Op)) ? Tp.g : 0;
+         return Tp.m.forEach(((ap, Ip) => {
+           let {
+             dx: lp,
+             dz: bp
+           } = ap;
+           const jp = pp(op + lp, gp, Op + bp);
+           (this.handles(jp) || Dp(jp) || function(pp, op) {
+             const gp = Zp.k[pp];
+             return (0, zp.t)(gp) && (0, zp.p)(gp.meta.rot) === (0 !== Tp.m[op].dx)
+           }(jp, Ip)) && (Bp |= 1 << Ip)
+         })), (0, Zp.m)((0, Tp.k)(Zp.k[ap].meta.rootName, Bp))
```

#### 7. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L46` → after: `L3905-L3951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R3905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L3905-L3951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/208.js#L3905-L3951) · [Before (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/208.js#L46)

```diff
-     const Bx = new vx;
+   },
+   44212: (pp, op, gp) => {
+     function Zp(pp, op) {
+       var gp;
+       op || (op = {});
+       const Zp = null !== (gp = op.customAttributes) && void 0 !== gp ? gp : {};
+       var Tp, zp, Op;
+       "Gun" === (null === pp || void 0 === pp ? void 0 : pp.type) && (Zp.shotsLeft = null !== (Tp = null !== (zp = Zp.shotsLeft) && void 0 !== zp ? zp : null === (Op = Zp.gunStats) || void 0 === Op ? void 0 : Op.clipSize) && void 0 !== Tp ? Tp : pp.clipSize);
+       if (Zp.enchantmentTier && (Zp.enchantmentTier = Zp.enchantmentTier.toString()), Zp.enchantments)
+         for (const lp in Zp.enchantments) {
+           const pp = Zp.enchantments[lp];
+           if ("number" !== typeof pp) {
+             const op = parseInt(pp);
+             isNaN(op) || op < 0 ? Zp.enchantments[lp] = void 0 : Zp.enchantments[lp] = op > 1e9 ? 1e9 : op
+           }
+         }
+ ... (31 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L49` → after: `L3954-L4122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R3954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L3954-L4122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/208.js#L3954-L4122) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/208.js#L49)

```diff
-       Bx.mark(xx)
+       return Op <= pp && pp <= Dp
+     }
+     const Bp = new Uint8Array(Dp - Op + 1);
+     for (let Fp = Op; Fp <= Dp; Fp++) Bp[Fp - Op] = (0, Tp.u)(Zp.k[Fp].meta.metaStr);
+     const Ip = 64,
+       lp = Ip * Ip,
+       [bp, jp, qp, Cp] = [0, 1, 2, 3];
+ 
+     function ip(pp) {
+       var op, gp;
+       return "string" === typeof(null === pp || void 0 === pp || null === (op = pp.persisted) || void 0 === op || null === (gp = op.shared) || void 0 === gp ? void 0 : gp.text)
+     }
+ 
+     function Up(pp, op) {
+       let [gp, , Zp] = op;
+       const [zp, , Op] = Tp.w[pp][jp];
+ ... (153 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L52-L57` → after: `L4125-L4131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R4125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L4125-L4131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/208.js#L4125-L4131) · [Before (L52-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/208.js#L52-L57)

```diff
-   11714: (xx, Ex, Hx) => {
-     Hx.r(Ex), Hx.d(Ex, {
-       importClientLoad: () => px,
-       loadWasmPlay: () => Zx,
-       loadWasmPlayAhead: () => jx,
-       loadWasmPreviews: () => Yx
+   44229: (pp, op, gp) => {
+     gp.d(op, {
+       c: () => Hp,
+       g: () => Gp,
+       h: () => Xp,
+       l: () => tp,
+       m: () => cp
```

#### 10. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L59-L66` → after: `L4133-L4248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R4133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L4133-L4248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/208.js#L4133-L4248) · [Before (L59-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/208.js#L59-L66)

```diff
-     var Kx = Hx(5607),
-       rx = Hx(3005),
-       vx = Hx(2786),
-       Bx = Hx(6606),
-       ox = Hx(4761),
-       fx = Hx(6646),
-       cx = Hx(11719);
-     let Tx = null;
+     var Zp = gp(9068),
+       Tp = gp(12357),
+       zp = gp(44233),
+       Op = gp(441);
+     const Dp = {
+         qa: .25,
+         fluidDrag: 2,
+         fluidDragHorizontal: 0,
+         fluidDragVertical: 2,
+         gravityMultiplier: 2,
+         width: .5,
+         height: 1.2,
+         canRun: !1,
+         jumpMultiplier: 0,
+         canAutoStep: !1,
+         canAutoStepByBlock: Object.fromEntries(Op.wc.map((pp => [pp, !0]))),
+ ... (100 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L68-L69` → after: `L4250-L4264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R4250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L4250-L4264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/208.js#L4250-L4264) · [Before (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/208.js#L68-L69)

```diff
-     function px() {
-       return Promise.all([Hx.e(104), Hx.e(119), Hx.e(279), Hx.e(157), Hx.e(178), Hx.e(177), Hx.e(81)]).then((() => Hx(42151)))
+     function jp(pp, op) {
+       return {
+         ...bp,
+         speedMultiplier: op,
+         fluidSpeedMultiplier: .02,
+         effect: {
+           name: "Driving",
+           icon: pp
+         },
+         horizontalBounciness: 0,
+         steering: {
+           ...lp,
+           turnRate: 1.65
+         }
+       }
```

#### 12. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L72-L73` → after: `L4329-L4339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R4329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L4329-L4339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/208.js#L4329-L4339) · [Before (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/208.js#L72-L73)

```diff
-     function hx() {
-       return Promise.all([Hx.e(100), Hx.e(104), Hx.e(119), Hx.e(279), Hx.e(157), Hx.e(178), Hx.e(258), Hx.e(177), Hx.e(103), Hx.e(282), Hx.e(289), Hx.e(123), Hx.e(315), Hx.e(88)]).then((() => Hx(42209)))
+     function Cp(pp) {
+       return {
+         model: "cameraDirection",
+         maxSpeed: pp,
+         minSpeed: .5,
+         pitchAcceleration: .0125,
+         friction: 0,
+         impulseDecayTicks: 100,
+         biasMagnitude: 1.5,
+         excessVelocityBleedPerTick: .5
+       }
```

#### 13. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L76-L77` → after: `L4408-L4510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R4408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L4408-L4510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/208.js#L4408-L4510) · [Before (L76-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/208.js#L76-L77)

```diff
-     function Px() {
-       Promise.all([Hx.e(97), Hx.e(101), Hx.e(98), Hx.e(100), Hx.e(102), Hx.e(99), Hx.e(119), Hx.e(313), Hx.e(314), Hx.e(118), Hx.e(296), Hx.e(285), Hx.e(123), Hx.e(61)]).then((() => Hx(42405))).catch((() => {}))
+     function Vp(pp) {
+       return {
+         effect: {
+           name: "Floating",
+           icon: `${pp} Balloon`,
+           duration: 16e3
+         }
+       }
+     }
+     const vp = {
+       [Zp.o.ROTATION_1]: {
+         fixedHeading: 0
+       },
+       [Zp.o.ROTATION_2]: {
+         fixedHeading: Math.PI / 2
+       },
+ ... (87 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L80-L90` → after: `L4513-L4517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R4513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L4513-L4517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/208.js#L4513-L4517) · [Before (L80-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/208.js#L80-L90)

```diff
-     function Zx() {
-       return Bx.d.cancelDownloadForJoin(), (0, ox.d)(), (0, rx.g)(), (0, fx.e)(), (0, vx.i)(), Px(), px().then((xx => {
-         let {
-           startJoinLoad: Ex
-         } = xx;
-         Ex()
-       }), (() => {})), Tx ??= hx().then((xx => ((0, cx.f)("phase_chunk"), xx.startWasmPlay(), (0, cx.f)("phase_start"), xx.followPageUiPack((xx => {
-         Kx.d.showGamePack(xx)
-       })), xx)), (xx => {
-         throw Tx = null, xx
-       })), Tx
+     function Fp(pp) {
+       return (0, Op.Ac)(pp) ? null : (0, Op.Z)(Tp.q, (op => {
+         var gp;
+         return null !== (gp = pp[(0, Tp.h)(op)]) && void 0 !== gp ? gp : 1
+       }), Float64Array)
```

#### 15. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L93-L96` → after: `L4520-L4524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R4520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L4520-L4524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/208.js#L4520-L4524) · [Before (L93-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/208.js#L93-L96)

```diff
-     function jx() {
-       return Px(), Hx.e(150).then((() => Hx(42455))).catch((() => {})), hx().then((() => {
-         (0, cx.f)("phase_chunk")
-       }))
+     function Ap(pp) {
+       return (0, Op.Ac)(pp) ? null : (0, Op.Z)(Tp.q, (op => {
+         const gp = pp[(0, Tp.h)(op)];
+         return void 0 === gp ? Sp.Unset : gp ? Sp.On : Sp.Off
+       }), Uint8Array)
```

#### 16. `bundles/bloxd.io/chunks/js/208.js` (Changed code · before: `L99-L102` → after: `L4606-L5041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1R4606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-c4540226abd0c9769e4bcd78826f3be69401913d9cd800f5948997fd1453d8a1) · [After (L4606-L5041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/208.js#L4606-L5041) · [Before (L99-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/208.js#L99-L102)

```diff
-     function Yx() {
-       return hx().then((xx => {
-         xx.startWasmPreviews(), xx.prefetchWasmPreviews()
-       }))
+     function np(pp, op, gp) {
+       return {
+         meshItemName: `INTERNAL_MESH_${pp}`,
+         physicsState: {
+           type: Zp.l.CAR,
+           tier: op
+         },
+         validBlockIds: "solidBlocks",
+         meshSize: 4,
+         placeSound: null,
+         seats: [{
+           role: "driver",
+           localOffset: [0, .25, -.2]
+         }],
+         settings: {
+           effect: {
+ ... (420 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/209.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/209.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9)

#### 1. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/209.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/209.js#L2)

```diff
- export const ids = [208, 209];
+ export const ids = [209, 279];
```

#### 2. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/209.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/209.js#L4)

```diff
-   11719: (xx, Ex, Hx) => {
+   41048: (pp, op, gp) => {
```

#### 3. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L7` → after: `L7-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L7-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/209.js#L7-L8) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/209.js#L7)

```diff
-       f: () => ox
+       f: () => jp,
+       j: () => Cp
```

#### 4. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L9-L24` → after: `L10-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L10-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/209.js#L10-L157) · [Before (L9-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/209.js#L9-L24)

```diff
-     var Kx = Hx(864),
-       rx = Hx(2071);
-     class vx {
-       constructor() {
-         this.marks = new Map, this.asks = new Map, this.fromTap = !1
-       }
-       mark(xx) {
-         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
-         this.marks.has(xx) || this.marks.set(xx, Ex)
-       }
-       markAnswer(xx, Ex) {
-         this.mark("ahead" === xx ? "phase_ahead_answered" : "phase_own_answered", Ex.at);
-         const Hx = "ahead" === xx ? "phase_ahead_arrived" : "phase_own_arrived";
-         void 0 === Ex.askedAt || this.asks.has(Hx) || this.asks.set(Hx, {
-           sentAtMs: Ex.askedAt,
-           readAtMs: Ex.at
+     var Zp = gp(1396),
+       Tp = gp.n(Zp),
+       zp = gp(4400),
+       Op = gp(41060),
+       Dp = gp(41080),
+       ap = gp(1521),
+       Bp = gp(41056),
+       Ip = gp(41077),
+       lp = gp(1620);
+ 
+     function bp(pp) {
+       let {
+         achievementKey: op,
+         unlockedAt: gp
+       } = pp;
+       const {
+ ... (132 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L27-L34` → after: `L160-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L160-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/209.js#L160-L210) · [Before (L27-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/209.js#L27-L34)

```diff
-       arrivals() {
-         return Kx.K.flatMap((xx => {
-           const Ex = this.asks.get(xx),
-             Hx = void 0 === Ex ? void 0 : (0, rx.f)(Ex.sentAtMs, Ex.readAtMs);
-           return void 0 === Hx ? [] : [
-             [xx, Hx]
-           ]
-         }))
+       return (0, Dp.jsxs)("div", {
+         className: "PlayerProfileAchievementsClaim",
+         children: [bp > 0 && (0, Dp.jsx)(Tp.m, {
+           className: "PlayerProfileAchievementsClaimButton",
+           disabled: lp.claiming,
+           onClick: () => {
+             lp.send((() => gp(op.keys)))
+           },
+           children: [1 === bp ? ap("achievements:profileClaimOne") : ap("achievements:profileClaimMany", {
+             count: bp.toLocaleString(Ip)
+           }), ...null === qp ? [] : [qp]].join(" \xb7 ")
+         }), lp.failed && (0, Dp.jsx)("span", {
+           className: "PlayerProfileAchievementsNote",
+           children: ap("achievements:claimFailed")
+         }), null !== Cp && (0, Dp.jsx)("span", {
+           className: "PlayerProfileAchievementsNote",
+ ... (35 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L36-L43` → after: `L212-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L212-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/209.js#L212-L218) · [Before (L36-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/209.js#L36-L43)

```diff
-       marked() {
-         return Kx.K.flatMap((xx => {
-           var Ex;
-           const Hx = null !== (Ex = this.marks.get(xx)) && void 0 !== Ex ? Ex : Bx.marks.get(xx);
-           return void 0 === Hx ? [] : [
-             [xx, Hx]
-           ]
-         }))
+       if (0 === gp.length && 0 === Op.length) return null;
+       const ap = new Set(Op);
+       return {
+         keys: gp,
+         xp: Dp,
+         inGames: Op.length,
+         inGameScope: 1 === ap.size ? [...ap][0] : null
```

#### 7. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L46-L49` → after: `L221-L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L221-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/209.js#L221-L232) · [Before (L46-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/209.js#L46-L49)

```diff
-     const Bx = new vx;
- 
-     function ox(xx) {
-       Bx.mark(xx)
+ 
+     function Bp(pp) {
+       return pp.achSets.filter((pp => pp.achScope !== Tp.kb && pp.achUnlocked > 0)).sort(((pp, op) => op.achUnlocked - pp.achUnlocked || op.achUnlocked / op.achTotal - pp.achUnlocked / pp.achTotal))
+     }
+     const Ip = 4;
+ 
+     function lp(pp) {
+       return pp > Ip + 1 ? Ip : pp
+     }
+ 
+     function bp(pp) {
+       return pp.achRecent.filter((op => null === op.achKey || !pp.achShowcase.includes(op.achKey)))
```

#### 8. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L52` → after: `L235-L459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L235-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/209.js#L235-L459) · [Before (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/209.js#L52)

```diff
-   11728: (xx, Ex, Hx) => {
+   54550: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       LegacyPlayerProfileAchievements: () => Rp,
+       default: () => Sp
+     });
+     gp(54530), gp(41039);
+     var Zp = gp(64),
+       Tp = gp(41099),
+       zp = gp(1521),
+       Op = gp(43423),
+       Dp = gp(43435),
+       ap = gp(43430),
+       Bp = (gp(54539), gp(1840)),
+       Ip = gp(43322),
+       lp = gp(44590),
+       bp = gp(1655),
+ ... (209 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L54-L58` → after: `L461-L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L461-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/209.js#L461-L462) · [Before (L54-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/209.js#L54-L58)

```diff
-       d: () => cx,
-       h: () => vx,
-       j: () => ox,
-       n: () => Bx,
-       r: () => fx
+       b: () => Dp,
+       c: () => ap
```

#### 10. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L60-L69` → after: `L464-L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L464-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/209.js#L464-L513) · [Before (L60-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/209.js#L60-L69)

```diff
-     let Kx = null,
-       rx = 0;
- 
-     function vx(xx, Ex) {
-       return `${Ex}\n${null!==xx&&void 0!==xx?xx:""}`
-     }
- 
-     function Bx(xx) {
-       null === xx && rx++, Kx = xx
-     }
+     var Zp = gp(18),
+       Tp = gp(1817),
+       zp = gp(106);
+     const Op = {
+       blockMined: {
+         pattern: [18],
+         priority: 1,
+         minGapMs: 120
+       },
+       hitLanded: {
+         pattern: [20],
+         priority: 2,
+         minGapMs: 80
+       },
+       damageTaken: {
+         pattern: [45],
+ ... (34 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L72-L88` → after: `L516-L537`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L516-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/209.js#L516-L537) · [Before (L72-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/209.js#L72-L88)

```diff
-       return rx
-     }
- 
-     function fx(xx) {
-       const Ex = Kx;
-       return Kx = null, null !== Ex && Ex.key === xx ? Ex.settled : null
-     }
- 
-     function cx(xx, Ex, Hx, Kx) {
-       let rx = !1;
-       const vx = () => {
-         null !== Ex && !rx && Kx() && (rx = !0, Ex())
-       };
-       null !== Ex && setTimeout(vx, 0), xx.then((xx => {
-         vx(), Hx(xx)
-       }))
- ... (1 more removed lines; see GitHub link above)
+       return (0, zp.isMobile)() && "function" === typeof navigator.vibrate
+     }
+     const ap = new class {
+       constructor(pp) {
+         this.deps = pp, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
+       }
+       play(pp, op) {
+         var gp;
+         if (!this.deps.enabled()) return;
+         const Zp = Op[pp],
+           Tp = null !== op && void 0 !== op ? op : Zp.pattern;
+         if (null === Tp) return void console.warn("No vibration pattern for", pp);
+         const zp = this.deps.now();
+         zp - this.lastAnyAt < 40 && Zp.priority < this.playingPriority || zp - (null !== (gp = this.lastAt.get(pp)) && void 0 !== gp ? gp : -1 / 0) < Zp.minGapMs || zp < this.playingUntil && Zp.priority < this.playingPriority || (this.lastAt.set(pp, zp), this.lastAnyAt = zp, this … [truncated]
+       }
+     }({
+ ... (6 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L90-L95` → after: `L539-L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L539-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/209.js#L539-L541) · [Before (L90-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/209.js#L90-L95)

```diff
-   11714: (xx, Ex, Hx) => {
-     Hx.r(Ex), Hx.d(Ex, {
-       importClientLoad: () => px,
-       loadWasmPlay: () => Zx,
-       loadWasmPlayAhead: () => jx,
-       loadWasmPreviews: () => Yx
+   38460: (pp, op, gp) => {
+     gp.d(op, {
+       c: () => Zp
```

#### 13. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L97-L141` → after: `L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/209.js#L543) · [Before (L97-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/209.js#L97-L141)

```diff
-     var Kx = Hx(5607),
-       rx = Hx(3005),
-       vx = Hx(2786),
-       Bx = Hx(6606),
-       ox = Hx(4761),
-       fx = Hx(6646),
-       cx = Hx(11719);
-     let Tx = null;
- 
-     function px() {
-       return Promise.all([Hx.e(104), Hx.e(119), Hx.e(279), Hx.e(157), Hx.e(178), Hx.e(177), Hx.e(81)]).then((() => Hx(42151)))
-     }
- 
-     function hx() {
-       return Promise.all([Hx.e(100), Hx.e(104), Hx.e(119), Hx.e(279), Hx.e(157), Hx.e(178), Hx.e(258), Hx.e(177), Hx.e(103), Hx.e(282), Hx.e(289), Hx.e(123), Hx.e(315), Hx.e(88)]).then((() => Hx(42209)))
-     }
- ... (29 more removed lines; see GitHub link above)
+     const Zp = 10
```

#### 14. `bundles/bloxd.io/chunks/js/209.js` (Changed code · before: `L143-L277` → after: `L545-L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9R545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-0c6c5c0a643d7bae3891bfda59f0767c3ef54d3fec0320a6c4588dd3b81740f9) · [After (L545-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/209.js#L545-L546) · [Before (L143-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/209.js#L143-L277)

```diff
-   11724: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       e: () => cx,
-       i: () => Tx
-     });
-     var Kx = Hx(727),
-       rx = Hx(2225),
-       vx = Hx(5686),
-       Bx = Hx(6159),
-       ox = Hx(2177);
-     const fx = new WeakSet;
- 
-     function cx(xx) {
-       return !0 !== xx.SK && !(0, ox.c)(xx.error)
-     }
- 
- ... (119 more removed lines; see GitHub link above)
+   54539: () => {},
+   54530: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/210.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/210.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2)

#### 1. `bundles/bloxd.io/chunks/js/210.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/210.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/210.js#L4)

```diff
-   11744: (xx, Ex, Hx) => {
+   11962: (pp, op, gp) => {
```

#### 2. `bundles/bloxd.io/chunks/js/210.js` (Changed code · before: `L6` → after: `L6-L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2) · [After (L6-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/210.js#L6-L690) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/210.js#L6)

```diff
-       pageBody: () => Kx
+       default: () => co
+     });
+     var Zp = gp(2030),
+       Tp = gp(18),
+       zp = gp(6892),
+       Op = gp(64),
+       Dp = gp(1946);
+     var ap = gp(2611),
+       Bp = gp(2023),
+       Ip = gp(1840),
+       lp = gp(1521),
+       bp = gp(11966),
+       jp = gp(11970),
+       qp = gp(11974),
+       Cp = gp(3033),
+       ip = gp(762),
+ ... (669 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/210.js` (Changed code · before: `L9-L41` → after: `L693-L1011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2R693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-93f88a8870b9ed7865d39317c84129021e9ae22ff3e3a0aa83038c48376863e2) · [After (L693-L1011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/210.js#L693-L1011) · [Before (L9-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/210.js#L9-L41)

```diff
-       whatIs: ["Protect your bed, destroy theirs. That's the whole idea of Bedwars, the team PvP strategy mode that's free to play online. Every team starts on its own floating island with a bed to protect. Collect resources, buy gear and team upgrades, then bridge across to the  … [truncated]
-       howToPlay: ["Play Bedwars Solos, Duos, Trios, 4v4, 4v4v4v4 or 1v1. Generators on your island drop Coal, Iron Bars and Diamond. Spend them at the Item Shop on blocks, weapons, armour and tools, or at the Upgrades shopkeeper on team upgrades like Protection, Damage, Feather F … [truncated]
-       features: ["Solos, Duos, Trios, 4v4v4v4 and 4v4", "Ranked Bedwars Lobby", "Team Upgrades: Protection, Damage, Feather Falling, Health Regeneration and Alarm", "Match Modifiers like Lucky Chaos, Weapon Roulette, Treasure Guardians and Specialists", "Dozens of Maps", "Leaderb … [truncated]
-       tips: ["Rush other teams' beds before they can upgrade their defences", "Split up attack and defence with your team", "Upgrade your gear in the shop before leaving your island", "Bridging backwards is faster than ez bridging", "Fight for the centre generators, because Diamo … [truncated]
-       similarGames: ["luckyBedwars", "skywars", "luckyTowers"],
-       faq: [{
-         question: "What is Bedwars?",
-         answer: "Bedwars is a team PvP strategy game where you protect your bed and destroy everyone else's. Bloxd's version adds team upgrades, match modifiers and a Ranked lobby."
-       }, {
-         question: "How do you win Bedwars?",
-         answer: "Be the last team standing. Destroy the other teams' beds so they can't respawn, then eliminate them before the arena shrinks."
-       }, {
-         question: "What happens after your bed is destroyed?",
-         answer: "You can't respawn. If you die after your bed is gone, you become a spectator."
-       }, {
-         question: "What do the Bedwars generators do?",
- ... (17 more removed lines; see GitHub link above)
+       reason: "matchNotKept"
+     };
+     const Tp = "replays/m/",
+       zp = "A-Za-z0-9_",
+       Op = new RegExp(`^${Tp.replace(/\//g,"\\/")}\\d{8}\\/[${zp}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
+     var Dp = gp(762),
+       ap = gp(2011),
+       Bp = gp(120),
+       Ip = gp(1446),
+       lp = gp(11990);
+ 
+     function bp() {
+       const pp = Bp.currentUrl.getSearchParam(Bp.MATCH_REPLAY_PARAM);
+       return null === pp ? null : (Bp.currentUrl.removeSearchParam(Bp.MATCH_REPLAY_PARAM), function(pp) {
+         return "string" === typeof pp && Op.test(pp)
+       }(pp) ? pp : null)
+ ... (303 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/211.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/211.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56)

#### 1. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L4` → after: `L4-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L4-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/211.js#L4-L52) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/211.js#L4)

```diff
-   11747: (xx, Ex, Hx) => {
+   12e3: (pp, op, gp) => {
+     gp.d(op, {
+       d: () => zp,
+       h: () => Dp
+     });
+     var Zp = gp(923),
+       Tp = gp(2233);
+     class zp {
+       constructor() {
+         this.marks = new Map, this.asks = new Map, this.fromTap = !1
+       }
+       mark(pp) {
+         let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
+         this.marks.has(pp) || this.marks.set(pp, op)
+       }
+       markAnswer(pp, op) {
+ ... (33 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L6` → after: `L54-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L54-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/211.js#L54-L57) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/211.js#L6)

```diff
-       pageBody: () => Kx
+       importClientLoad: () => lp,
+       loadWasmPlay: () => qp,
+       loadWasmPlayAhead: () => Cp,
+       loadWasmPreviews: () => ip
```

#### 3. `bundles/bloxd.io/chunks/js/211.js` (Changed code · before: `L8-L32` → after: `L59-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-919a72e442fdd21174983bf5c0e874750d8b2ebb58460e1150db8f6f2ef37a56) · [After (L59-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/211.js#L59-L102) · [Before (L8-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/211.js#L8-L32)

```diff
-     const Kx = {
-       whatIs: ["What if every sword, block and piece of armour came from a Lucky Block? Lucky Bedwars is the Bedwars mode where they do. Four teams of up to four players each get their own base and a bed to protect. Open Lucky Blocks for random weapons, armour, blocks and wild su … [truncated]
-       howToPlay: ["Before the match, your lobby votes on a map. You start with four Lucky Blocks. The first Basic Building and Basic Weapon blocks you open give you team wool and a weapon, so you're ready to go. Generators at your base and in the centre of the map keep the loot c … [truncated]
-       features: ["4 Teams of up to 4 Players", "Building, Weapon, Armour and Food Lucky Blocks in Basic, Rare and Super Rarities", "Evil Lucky Blocks with Nasty Surprises", "Wild Items: Lucky Bombs, Swap Orbs, Fireballs, Iceballs, Toxin Balls and Void Nets", "Random Events: Blood … [truncated]
-       tips: ["Open your four starting Lucky Blocks straight away to get wool and a weapon", "Chip in for the Bed Trap early. Evil Lucky Blocks around your bed can seal raiders in obsidian, poison them or send them home", "Save any Obsidian from Super Building blocks for your bed, … [truncated]
-       similarGames: ["bedwars", "luckyTowers", "skywars"],
-       faq: [{
-         question: "What is Bloxd Lucky Bedwars?",
-         answer: "It's Bedwars with a twist: all your gear comes from Lucky Blocks. Four teams of up to four players defend their beds and try to be the last team standing."
-       }, {
-         question: "How do you play Lucky Bedwars?",
-         answer: "Open Lucky Blocks for weapons, armour and blocks, protect your bed and break the other teams' beds. You respawn while your bed stands. Without it, one death makes you a spectator."
-       }, {
-         question: "How is Lucky Bedwars different from normal Bedwars?",
-         answer: "Your loot comes from Lucky Blocks, so every match is random. You earn Clovers to buy more Lucky Blocks and team upgrades, and random events change up each game."
-       }, {
- ... (9 more removed lines; see GitHub link above)
+     var Zp = gp(5932),
+       Tp = gp(3207),
+       zp = gp(2977),
+       Op = gp(6863),
+       Dp = gp(5043),
+       ap = gp(6898),
+       Bp = gp(12e3);
+     let Ip = null;
+ 
+     function lp() {
+       return Promise.all([gp.e(104), gp.e(119), gp.e(292), gp.e(158), gp.e(179), gp.e(299), gp.e(271), gp.e(178), gp.e(297), gp.e(81)]).then((() => gp(42975)))
+     }
+ 
+     function bp() {
+       return Promise.all([gp.e(100), gp.e(104), gp.e(119), gp.e(292), gp.e(158), gp.e(179), gp.e(270), gp.e(299), gp.e(271), gp.e(178), gp.e(103), gp.e(295), gp.e(304), gp.e(297), gp.e(123), gp.e(331), gp.e(88)]).then((() => gp(43034)))
+     }
+ ... (28 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/212.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/212.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02)

#### 1. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/212.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/212.js#L2)

```diff
- export const ids = [212];
+ export const ids = [211, 212];
```

#### 2. `bundles/bloxd.io/chunks/js/212.js` (Changed code · before: `L4` → after: `L4-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d3a455a1078ab81cbdafc0a03f20664fa3ced0544725ce3621624813cca8cb02) · [After (L4-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/212.js#L4-L90) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/212.js#L4)

```diff
-   11750: (xx, Ex, Hx) => {
+   12e3: (pp, op, gp) => {
+     gp.d(op, {
+       d: () => zp,
+       h: () => Dp
+     });
+     var Zp = gp(923),
+       Tp = gp(2233);
+     class zp {
+       constructor() {
+         this.marks = new Map, this.asks = new Map, this.fromTap = !1
+       }
+       mark(pp) {
+         let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
+         this.marks.has(pp) || this.marks.set(pp, op)
+       }
+       markAnswer(pp, op) {
+ ... (71 more added lines; see GitHub link above)
```
