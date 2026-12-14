# Changed — Bundle Modifications Report (Part 032 / 098)

- **Updated at**: `2026-12-15T01:45 JST`
- **Part**: `32 / 98` (**298** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 031](part-031.md) · [Part 033 →](part-033.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/269.js` (bvbs3a.145410a6 → wzxp2c.0107583b · continued)

- **File**: `bundles/bloxd.io/chunks/js/269.js` (56 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b)

#### 23. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L361-L424` → after: `L330-L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L330-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/269.js#L330-L401) · [Before (L361-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/269.js#L361-L424)

```diff
-       switch (xx.kind) {
-         case "unlock":
-           return [xx.event.key];
-         case "moreUnlocks":
-           return xx.events.map((xx => xx.key));
-         case "backfill":
-           return xx.backfill.keys;
-         case "claimed":
-           return xx.claimed.keys
-       }
-     }
- 
-     function Tx(xx, Ex) {
-       return "moreUnlocks" === xx.kind && "moreUnlocks" === Ex.kind ? {
-         kind: "moreUnlocks",
-         events: [...xx.events, ...Ex.events]
- ... (48 more removed lines; see GitHub link above)
+       const {
+         t: op
+       } = (0, Op.D)(), {
+         userContext: gp,
+         isUserContextUpdating: Tp
+       } = (0, Sp.d)(), zp = Tp ? null : gp.getPlayerName(), Dp = (0, Zp.useRef)(null), [ap, Bp] = (0, Zp.useState)((() => null === zp ? (0, Hp.h)() : null)), [lp, bp] = (0, Zp.useState)(null), [qp, Cp] = (0, Zp.useState)(!1), [ip, Up] = (0, Zp.useState)(!1), rp = (0, Zp.useRef)(" … [truncated]
+         Dp.current && (Dp.current.value = pp), Bp(pp)
+       }, kp = (0, Zp.useRef)(!1);
+       (0, Zp.useEffect)((() => {
+         var pp, op;
+         !ip && kp.current && (kp.current = !1, null === (pp = Dp.current) || void 0 === pp || pp.focus(), null === (op = Dp.current) || void 0 === op || op.select())
+       }), [ip]);
+       const Mp = (0, Zp.useRef)(null);
+       (0, Zp.useEffect)((() => {
+         var pp;
+         null !== lp && (null === (pp = Mp.current) || void 0 === pp || pp.scrollIntoView({
+ ... (56 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L444` → after: `L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/269.js#L490) · [Before (L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/269.js#L444)

```diff
-       return xx.reduce(((xx, Ex) => Sx.d.indexOf(Ex.difficulty) > Sx.d.indexOf(xx.difficulty) ? Ex : xx))
+       return pp < 500
```

#### 25. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L448` → after: `L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/269.js#L494) · [Before (L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/269.js#L448)

```diff
-       return xx.filter((xx => null !== xx && "" !== xx)).join(" \xb7 ")
+       return pp < 320
```

#### 26. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L451-L497` → after: `L497-L503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L497-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/269.js#L497-L503) · [Before (L451-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/269.js#L451-L497)

```diff
-     function gx(xx, Ex, Hx, Kx, rx, vx) {
-       const Bx = Kx.length.toLocaleString(Ex);
-       if ("claimed" === Hx.kind) {
-         const rx = qx((0, Qx.G)(xx, Ex, Hx.claimed.xp, Hx.claimed.rewards)),
-           vx = "" === rx ? null : rx;
-         return 1 === Kx.length ? {
-           name: Kx[0].title,
-           happened: xx("achievements:toastClaimedOne"),
-           gains: vx,
-           description: null
-         } : {
-           name: xx("achievements:toastClaimedMany", {
-             count: Bx
-           }),
-           happened: null,
-           gains: vx,
- ... (31 more removed lines; see GitHub link above)
+     function fp() {
+       const pp = {
+           finished: !1,
+           signIn: !1
+         },
+         op = {
+           press: null
```

#### 27. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L499-L516` → after: `L505-L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L505-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/269.js#L505-L510) · [Before (L499-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/269.js#L499-L516)

```diff
-         const Hx = null === Ex.companion ? xx("achievements:toastUnlocked") : xx("achievements:toastUnlockedWith", {
-           name: Ex.companion
-         });
-         return {
-           name: Ex.title,
-           happened: (0, Dx.jsxs)(Dx.Fragment, {
-             children: [(0, Dx.jsx)(bx.d, {
-               difficulty: Ex.difficulty,
-               labelShown: !1
-             }), Hx]
-           }),
-           gains: cx,
-           description: `${(0,Qx.t)(xx,Ex.scope)} \xb7 ${Ex.description}`
-         }
-       }
-       return {
- ... (2 more removed lines; see GitHub link above)
+       return ap.NotificationProvider.showCustomPopup({
+         body: gp => (0, Fp.jsx)(Kp, {
+           onFinish: op => {
+             pp.finished || ((0, jp.h)(), op && (0, jp.s)(), pp.finished = !0, pp.signIn = op, gp())
+           },
+           doneRef: op
```

#### 28. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L518-L530` → after: `L512-L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L512-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/269.js#L512-L516) · [Before (L518-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/269.js#L518-L530)

```diff
-         happened: null,
-         gains: cx,
-         description: null
-       }
-     }
- 
-     function Vx(xx, Ex) {
-       return "claimed" !== xx.kind && cx(xx).some((xx => Ex.claimable.includes(xx)))
-     }
- 
-     function Ix(xx) {
-       const Ex = function(xx, Ex) {
-         const Hx = cx(xx).flatMap((xx => {
+         middleScreenPopupClassName: "OnboardingPopup",
+         disableExitButton: !0,
+         ignoreBackgroundPress: !0,
+         aboveTouchKeyboard: !0,
+         dismiss: () => {
```

#### 29. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L532-L537` → after: `L518-L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L518-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/269.js#L518-L522) · [Before (L532-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/269.js#L532-L537)

```diff
-           return Ex.claimable.includes(xx) && null !== (Hx = Fx(xx, Ex)) && void 0 !== Hx ? Hx : []
-         }));
-         return Hx.length > 0 ? Xx(Hx).key : null
-       }(xx, Bx.achievementClientState.getSnapshot());
-       null !== Ex && (0, Rx.k)(Ex), vx.d.set({
-         openEverythingMenuName: rx.t
+           null === (pp = op.press) || void 0 === pp || pp.call(op)
+         },
+         onClose: () => {
+           pp.finished || (0, jp.e)(), pp.signIn && (0, Bp.f)()
+         }
```

#### 30. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L710` → after: `L526-L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L526-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/269.js#L526-L530) · [Before (L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/269.js#L710)

```diff
-     function Ux() {
+     function Kp(pp) {
+       let {
+         onFinish: op,
+         doneRef: gp
+       } = pp;
```

#### 31. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L712-L714` → after: `L532-L594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L532-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/269.js#L532-L594) · [Before (L712-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/269.js#L712-L714)

```diff
-         openEverythingMenuName: xx,
-         loadingOverlayVisible: Ex
-       } = (0, vx.j)(["openEverythingMenuName", "loadingOverlayVisible"]), Hx = xx === rx.t;
+         t: Tp
+       } = (0, Op.D)(), [ap, Bp] = (0, Zp.useState)(!1), qp = (0, Zp.useRef)(!1), Cp = hp((() => {
+         op(qp.current)
+       })), ip = pp => {
+         qp.current = pp, Bp(pp), Cp.submit()
+       };
+       (0, Zp.useEffect)((() => {
+         !Cp.busy && ap && Bp(!1)
+       }), [Cp.busy, ap]);
+       const Up = Cp.busy ? ap ? "signIn" : "done" : null,
+         rp = pp => ({
+           loading: Up === pp,
+           disabled: !Cp.ready || null !== Up && Up !== pp
+         }),
+         dp = Cp.ready && !Cp.busy ? () => {
+           ip(!1)
+ ... (47 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L716-L719` → after: `L596-L633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L596-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/269.js#L596-L633) · [Before (L716-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/269.js#L716-L719)

```diff
-         yx.setHeld(Ex || Hx)
-       }), [Ex, Hx]), (0, Kx.useEffect)((() => yx.attach(Bx.achievementClientState)), []), (0, Kx.useEffect)((() => {
-         Hx && yx.achievementsMenuOpened()
-       }), [Hx]), null
+         (0, jp.n)()
+       }), []), (0, Fp.jsxs)("div", {
+         className: zp()("Onboarding", {
+           OnboardingShort: Jp
+         }),
+         children: [(0, Fp.jsx)(lp.b, {
+           children: Tp("homePage:onboardingTitle")
+         }), (0, Fp.jsxs)("div", {
+           className: "OnboardingBody",
+           ref: Lp,
+           children: [Cp.field, (0, Fp.jsx)(mp, {
+             moreOptions: Ap,
+             onToggleMoreOptions: Mp,
+             moreOptionsBelowPresets: !kp
+           })]
+         }), Vp && !kp && (0, Fp.jsx)(Pp, {
+ ... (22 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L722` → after: `L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/269.js#L636) · [Before (L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/269.js#L722)

```diff
-   42499: (xx, Ex, Hx) => {
+   38470: (pp, op, gp) => {
```

#### 34. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L724-L726` → after: `L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/269.js#L638) · [Before (L724-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/269.js#L724-L726)

```diff
-       d: () => px,
-       f: () => cx,
-       j: () => Px
+       c: () => Op
```

#### 35. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L728-L755` → after: `L640-L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L640-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/269.js#L640-L641) · [Before (L728-L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/269.js#L728-L755)

```diff
-     var Kx = Hx(76),
-       rx = Hx(42469);
- 
-     function vx(xx) {
-       let {
-         achRarities: Ex
-       } = xx;
-       return new Map(Object.entries(Ex).map((xx => {
-         let [Ex, {
-           achPercent: Hx,
-           achTier: Kx
-         }] = xx;
-         return [Ex, {
-           percent: Hx,
-           tier: Kx
-         }]
- ... (12 more removed lines; see GitHub link above)
+     var Zp = gp(2611),
+       Tp = gp(2011);
```

#### 36. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L757-L759` → after: `L643-L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L643-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/269.js#L643-L644) · [Before (L757-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/269.js#L757-L759)

```diff
-       constructor(xx) {
-         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
-         this.fetchRarities = xx, this.now = Ex, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
+       constructor() {
+         this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
```

#### 37. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L761-L762` → after: `L646-L655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L646-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/269.js#L646-L655) · [Before (L761-L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/269.js#L761-L762)

```diff
-       get() {
-         return this.rarities
+       save(pp, op) {
+         pp !== this.userContext && this.sendHeld(), this.userContext = pp;
+         for (const [Zp, Tp] of op) this.pending.set(Zp, Tp);
+         if (null !== this.timer) return;
+         const gp = this.lastSentAt + 1100 - Date.now();
+         gp <= 0 ? this.send(pp) : (this.timer = setTimeout((() => {
+           this.sendHeld()
+         }), gp), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
+           "hidden" === document.visibilityState && this.sendHeld()
+         }))))
```

#### 38. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L764-L780` → after: `L657-L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L657-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/269.js#L657-L658) · [Before (L764-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/269.js#L764-L780)

```diff
-       subscribe(xx) {
-         return this.listeners.add(xx), () => {
-           this.listeners.delete(xx)
-         }
-       }
-       load() {
-         const xx = this.now();
-         this.mocked || this.fetching || null !== this.fetchedAtMs && xx - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = xx, this.fetchRarities().then((xx => {
-           this.mocked || this.set(vx(xx))
-         }), (xx => {
-           console.error("Failed to load achievement rarities", xx)
-         })).finally((() => {
-           this.fetching = !1
-         })))
-       }
-       setMock(xx) {
- ... (1 more removed lines; see GitHub link above)
+       sendHeld() {
+         null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
```

#### 39. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L782-L784` → after: `L660-L670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L660-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/269.js#L660-L670) · [Before (L782-L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/269.js#L782-L784)

```diff
-       set(xx) {
-         this.rarities = xx;
-         for (const Ex of this.listeners) Ex()
+       send(pp) {
+         const op = Array.from(this.pending, (pp => {
+           let [op, gp] = pp;
+           return {
+             bZ: op,
+             jZ: gp
+           }
+         }));
+         this.pending.clear(), this.lastSentAt = Date.now(), Tp.d.updateCosmetics(pp, op).catch((pp => {
+           console.error("Failed to update cosmetics", pp)
+         }))
```

#### 40. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L786-L794` → after: `L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/269.js#L672) · [Before (L786-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/269.js#L786-L794)

```diff
-     }((async () => Bx.d.makeSocialApiRequest("/social/get-achievement-rarity", await ox.userContextManager.getCurrentUserContext())));
- 
-     function px() {
-       const [xx, Ex] = (0, Kx.useState)((() => Tx.get()));
-       return (0, Kx.useEffect)((() => (Tx.load(), Ex(Tx.get()), Tx.subscribe((() => {
-         Ex(Tx.get())
-       })))), []), xx
-     }
-     const hx = (0, Kx.createContext)(null);
+     };
```

#### 41. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L796-L804` → after: `L674-L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L674-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/269.js#L674-L681) · [Before (L796-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/269.js#L796-L804)

```diff
-     function Px() {
-       const xx = (0, Kx.useContext)(hx),
-         {
-           gameState: Ex
-         } = (0, fx.j)(["gameState"]),
-         {
-           hasRecord: Hx
-         } = cx();
-       return null !== xx && void 0 !== xx ? xx : "inGame" === Ex && Hx
+     function Op(pp, op) {
+       for (const [gp, Zp] of op) pp.setPlayerCosmetics(gp, Zp);
+       if (null === Zp.gameBridge.latest("connectedGame").websocketUrl) zp.save(pp, op);
+       else
+         for (const [gp, Tp] of op) Zp.gameBridge.send("updateMyCosmetic", {
+           bZ: gp,
+           jZ: Tp
+         })
```

#### 42. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L807` → after: `L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/269.js#L684) · [Before (L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/269.js#L807)

```diff
-   40225: (xx, Ex, Hx) => {
+   37906: (pp, op, gp) => {
```

#### 43. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L819-L825` → after: `L688-L689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L688-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/269.js#L688-L689) · [Before (L819-L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/269.js#L819-L825)

```diff
-       i: () => Zx,
-       m: () => tx,
-       o: () => dx,
-       p: () => Gx,
-       t: () => Bx,
-       v: () => Yx,
-       z: () => Rx
+       h: () => Cp,
+       k: () => qp
```

#### 44. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L827-L833` → after: `L691-L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L691-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/269.js#L691-L695) · [Before (L827-L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/269.js#L827-L833)

```diff
-     var Kx = Hx(4202),
-       rx = Hx(4199),
-       vx = Hx(4727);
- 
-     function Bx(xx, Ex) {
-       return xx(`achievements:set_${Ex}`)
-     }
+     var Zp = gp(762),
+       Tp = gp(1597),
+       zp = gp(1531),
+       Op = gp(1446),
+       Dp = gp(2339);
```

#### 45. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L835-L841` → after: `L697-L700`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L697-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/269.js#L697-L700) · [Before (L835-L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/269.js#L835-L841)

```diff
-       anyLobby: "achievements:countsInAnyLobby",
-       publicLobbies: "achievements:countsInPublicLobbies",
-       publicGames: "achievements:countsInPublicGames",
-       publicNonCreativeGames: "achievements:countsInPublicNonCreativeGames",
-       publicGameVisits: "achievements:countsInPublicGameVisits",
-       publicGamesPlayed: "achievements:countsInPublicGamesPlayed",
-       everywhere: "achievements:countsEverywhere"
+       offline: "homePage:onboardingNameNoAccount",
+       outdated: "general:updatedReloading",
+       busy: "homePage:changeNameTooFast",
+       server: "homePage:changeNameFailed"
```

#### 46. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L844-L870` → after: `L703-L704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L703-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/269.js#L703-L704) · [Before (L844-L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/269.js#L844-L870)

```diff
-     function fx(xx, Ex, Hx) {
-       let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
-       const vx = xx(ox[Ex], {
-         game: Bx(xx, Hx),
-         minutes: Kx.m
-       });
-       return null === rx ? vx : xx("achievements:countsInWithMaxPerMinute", {
-         where: vx,
-         max: rx
-       })
-     }
- 
-     function cx(xx, Ex, Hx, vx) {
-       const ox = vx.filter((xx => {
-         var Ex;
-         return (null === (Ex = (0, rx.i)(xx)) || void 0 === Ex ? void 0 : Ex.scope) === Hx
- ... (11 more removed lines; see GitHub link above)
+     function Bp(pp) {
+       return ap[pp]
```

#### 47. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L873-L879` → after: `L707-L708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L707-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/269.js#L707-L708) · [Before (L873-L879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/269.js#L873-L879)

```diff
-     function Tx(xx, Ex, Hx) {
-       const Kx = Hx.amount.toLocaleString(Ex);
-       return 1 === Hx.amount ? xx(`achievements:reward_${Hx.currency}_one`, {
-         count: Kx
-       }) : xx(`achievements:reward_${Hx.currency}_many`, {
-         count: Kx
-       })
+     function Ip(pp) {
+       return (0, Dp.d)(pp) ? "outdated" : pp instanceof Zp.b ? 429 === pp.httpCode ? "busy" : "server" : "offline"
```

#### 48. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L883-L906` → after: `L712-L717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L712-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/269.js#L712-L717) · [Before (L883-L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/269.js#L883-L906)

```diff
-       let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Date.now();
-       return Hx <= 0 || null === (0, vx.c)(Kx) ? null : xx("achievements:seasonPassXp", {
-         xp: Hx.toLocaleString(Ex)
-       })
-     }
- 
-     function hx(xx, Ex, Hx, Kx) {
-       const rx = px(xx, Ex, Hx),
-         vx = null === rx ? [] : [rx];
-       for (const Bx of Kx) vx.push(Tx(xx, Ex, Bx));
-       return vx
-     }
- 
-     function Px(xx, Ex, Hx, Kx, rx) {
-       const vx = hx(xx, Ex, Hx, Kx);
-       if (0 === vx.length) return null;
- ... (8 more removed lines; see GitHub link above)
+       return (0, Op.postJsonWithMetricsCookiesAndJsonResponse)(`${zp.clientSideServerUrls.indexUrl}${op}`, gp, {
+         retries: 3
+       }, pp.getMetricsCookies()).catch((pp => (console.error("Bad response from the server when trying to change name:", op, pp), {
+         outcome: "failed",
+         failure: Ip(pp)
+       })))
```

#### 49. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L909-L910` → after: `L720-L721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L720-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/269.js#L720-L721) · [Before (L909-L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/269.js#L909-L910)

```diff
-     function Zx(xx, Ex) {
-       return xx(`achievements:difficulty_${Ex}`)
+     function bp(pp) {
+       return "outcome" in pp && "failed" === pp.outcome
```

#### 50. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L913-L914` → after: `L724-L728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L724-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/269.js#L724-L728) · [Before (L913-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/269.js#L913-L914)

```diff
-     function jx(xx, Ex) {
-       return Ex.hidden ? xx("achievements:secretTitle") : Ex.definition.title
+     function jp(pp) {
+       return console.error("Error when trying to get with new name from DB", pp), {
+         outcome: "refused",
+         message: pp
+       }
```

#### 51. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L916-L919` → after: `L730-L734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L730-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/269.js#L730-L734) · [Before (L916-L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/269.js#L916-L919)

```diff
- 
-     function Yx(xx, Ex) {
-       return xx("achievements:tier", {
-         tier: `${Ex.index}/${Ex.count}`
+     async function qp(pp) {
+       const op = await lp(pp, "/index/name/random", {});
+       return bp(op) ? op : "err" in op ? jp(op.err) : (pp.setPlayerName(op.name), {
+         outcome: "changed",
+         name: op.name
```

#### 52. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L922-L936` → after: `L737-L739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L737-L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/269.js#L737-L739) · [Before (L922-L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/269.js#L922-L936)

```diff
- 
-     function Sx(xx, Ex) {
-       return Ex.hidden ? Ex.definition.hint ? xx("achievements:secretHint", {
-         hint: Ex.definition.hint
-       }) : "" : Ex.definition.description
-     }
- 
-     function dx(xx, Ex) {
-       return null !== Ex.unlockedAt || Ex.hidden || null === Ex.progressLimit ? null : xx(`achievements:progressLimit_${Ex.progressLimit}`)
-     }
- 
-     function Gx(xx, Ex, Hx) {
-       const Kx = xx(`achievements:rarity_${Hx.tier}`);
-       if (Hx.percent > 0 && Hx.percent < .1) return xx("achievements:rarityUnderTenth", {
-         tier: Kx
+     async function Cp(pp, op) {
+       const gp = await lp(pp, "/index/name/update", {
+         name: op
```

#### 53. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L938-L971` → after: `L741-L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L741-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/269.js#L741-L745) · [Before (L938-L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/269.js#L938-L971)

```diff
-       const rx = Hx.percent < 1 ? 1 : 0;
-       return xx("achievements:rarityLine", {
-         tier: Kx,
-         percent: (Math.floor(Hx.percent * 10 ** rx) / 10 ** rx).toLocaleString(Ex, {
-           maximumFractionDigits: rx
-         })
-       })
-     }
- 
-     function ux(xx, Ex) {
-       return new Date(1e3 * Ex).toLocaleDateString(xx, {
-         day: "numeric",
-         month: "short",
-         year: "numeric"
-       })
-     }
- ... (18 more removed lines; see GitHub link above)
+       return bp(gp) ? gp : "err" in gp ? jp(gp.err) : gp.nameExists ? {
+         outcome: "taken"
+       } : (pp.setPlayerName(op), {
+         outcome: "changed",
+         name: op
```

#### 54. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L1019-L1022` → after: `L750-L762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L750-L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/269.js#L750-L762) · [Before (L1019-L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/269.js#L1019-L1022)

```diff
-       let Hx = 0;
-       for (const vx in xx.unlocks) {
-         var rx;
-         (null === (rx = (0, Kx.i)(vx)) || void 0 === rx ? void 0 : rx.scope) === Ex && Hx++
+       let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
+       const Zp = 1 === op ? 1 : 10 ** (op - 1),
+         zp = String(Zp + Math.floor(gp() * (10 ** op - Zp)));
+       return `${pp.slice(0,Tp.i-op)}${zp}`
+     }
+     const Up = [1, 2, 3, 4];
+     async function rp(pp, op) {
+       const gp = await Cp(pp, op);
+       if ("taken" !== gp.outcome) return gp;
+       for (const Zp of Up) {
+         const gp = ip(op, Zp),
+           Tp = await Cp(pp, gp);
+         if ("taken" !== Tp.outcome) return Tp
```

#### 55. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L1024-L1059` → after: `L764-L765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L764-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/269.js#L764-L765) · [Before (L1024-L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/269.js#L1024-L1059)

```diff
-       return Hx
-     }
- 
-     function vx(xx) {
-       const {
-         creatorSet: Ex
-       } = xx, Hx = [];
-       if (Ex) {
-         const {
-           scope: vx,
-           name: Bx
-         } = Ex.game, ox = Ex.achievements.map((Ex => {
-           const Hx = (0, Kx.f)(vx, Ex.id),
-             rx = Object.hasOwn(xx.unlocks, Hx) ? xx.unlocks[Hx] : null,
-             Bx = Object.hasOwn(xx.counters, Hx) ? xx.counters[Hx] : 0;
-           return {
- ... (20 more removed lines; see GitHub link above)
+       return {
+         outcome: "taken"
```

#### 56. `bundles/bloxd.io/chunks/js/269.js` (Changed code · before: `L1081-L1088` → after: `L768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15bR768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5ed2d05b74f1b93f906cd50769eb83b9db93e11ec995920cae9065596f51f15b) · [After (L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/269.js#L768) · [Before (L1081-L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/269.js#L1081-L1088)

```diff
-   },
-   37593: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       c: () => Kx
-     });
-     const Kx = 10
-   },
-   42570: () => {}
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/270.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/270.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3)

#### 1. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/270.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/270.js#L2)

```diff
- export const ids = [267, 270];
+ export const ids = [270];
```

#### 2. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L4-L7` → after: `L4-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L4-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/270.js#L4-L16) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/270.js#L4-L7)

```diff
-   53027: (xx, Ex, Hx) => {
-     Hx.r(Ex), Hx.d(Ex, {
-       GameAchievementsPanel: () => Fx,
-       default: () => Dx
+   38046: (pp, op, gp) => {
+     gp.d(op, {
+       d: () => bo,
+       h: () => Wo,
+       i: () => No,
+       l: () => Ko,
+       n: () => og,
+       p: () => ko,
+       r: () => Xo,
+       t: () => mo,
+       v: () => Go,
+       z: () => pg,
+       C: () => co
```

#### 3. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L9-L29` → after: `L18-L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L18-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/270.js#L18-L345) · [Before (L9-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/270.js#L9-L29)

```diff
-     Hx(40204);
-     var Kx = Hx(76),
-       rx = Hx(1311),
-       vx = Hx.n(rx),
-       Bx = Hx(1273),
-       ox = Hx(40217),
-       fx = Hx(42484),
-       cx = Hx(1391),
-       Tx = Hx(42474),
-       px = Hx(1475),
-       hx = Hx(1772),
-       Px = Hx(1700),
-       Zx = Hx(42499),
-       jx = Hx(42558),
-       Yx = (Hx(42570), Hx(4202)),
-       Sx = Hx(40215),
- ... (5 more removed lines; see GitHub link above)
+     var Zp = gp(976),
+       Tp = gp(18),
+       zp = gp(106),
+       Op = gp(2147),
+       Dp = gp(6613),
+       ap = gp(5707),
+       Bp = gp(5716),
+       Ip = gp(5840),
+       lp = gp(5832),
+       bp = gp(33);
+     const {
+       windows: jp,
+       target: qp,
+       stepDown: Cp,
+       stepUp: ip,
+       noGain: Up,
+ ... (312 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L33-L34` → after: `L349-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L349-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/270.js#L349-L350) · [Before (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/270.js#L33-L34)

```diff
-         view: Ex,
-         className: Hx
+         fps: op,
+         targetFps: gp
```

#### 5. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L37-L45` → after: `L354-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L354-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/270.js#L354-L358) · [Before (L37-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/270.js#L37-L45)

```diff
-         t: Kx
-       } = (0, cx.J)(), rx = (0, ax.o)(Kx, Ex);
-       return null !== rx && (0, Rx.jsx)("span", {
-         className: vx()("AchievementProgressNote", Hx),
-         title: Kx("achievements:progressLimitDetail"),
-         children: rx
-       })
-     }
-     var Ax = Hx(42517);
+         cleanShare: Zp,
+         dropShare: Tp
+       } = Bp.d.target;
+       return op >= gp * Zp ? "fps at target" : op < gp * Tp ? "fps dropping" : "fps near target"
+     }
```

#### 6. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L49-L50` → after: `L362-L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L362-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/270.js#L362-L363) · [Before (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/270.js#L49-L50)

```diff
-         view: Ex,
-         context: Hx
+         dpr: op,
+         displayScale: gp
```

#### 7. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L52-L62` → after: `L365-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L365-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/270.js#L365-L642) · [Before (L52-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/270.js#L52-L62)

```diff
-       const {
-         t: Kx,
-         selectedLanguage: rx
-       } = (0, cx.J)(), Bx = null === Ex.unlockedAt, ox = (0, ax.g)(Kx, Ex), fx = Bx || Ex.toClaim ? (0, ax.I)(Kx, rx.code, Ex.xp) : null, Tx = Hx.rarities.get(Ex.key), hx = (0, Gx.k)(Kx, rx.code, Ex, Date.now()), Zx = null === Hx.claims && Ex.scope !== Yx.eb ? Kx("achievements:cl … [truncated]
-         game: (0, ax.t)(Kx, Ex.scope)
-       }) : Kx("achievements:toClaimTag");
-       return (0, Rx.jsxs)(px.b, {
-         level: 2,
-         surface: Bx ? "panel" : "card",
-         className: vx()("AchievementRow", (0, dx.f)(Ex.difficulty), {
-           Locked: Bx
+       return null === gp ? "display scale none" : Math.abs(op - gp) < .001 ? "display scale same" : "display scale zoomed"
+     }
+ 
+     function xp() {
+       var pp, op;
+       if ("undefined" === typeof document) return !1;
+       const gp = document;
+       return null !== (null !== (pp = null !== (op = gp.fullscreenElement) && void 0 !== op ? op : gp.webkitFullscreenElement) && void 0 !== pp ? pp : null) || "function" === typeof window.matchMedia && window.matchMedia("(display-mode: fullscreen)").matches
+     }
+     const Qp = new class {
+       constructor() {
+         this.sent = new Set, this.governorSent = 0
+       }
+       take(pp) {
+         const op = !Gp.includes(pp);
+         return !(this.sent.has(pp) || op && this.governorSent >= 3) && (this.sent.add(pp), op && this.governorSent++, !0)
+ ... (262 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L64-L117` → after: `L644-L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L644-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/270.js#L644-L800) · [Before (L64-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/270.js#L64-L117)

```diff
-         children: [(0, Rx.jsx)(Sx.e, {
-           className: "AchievementRowIcon",
-           scope: Ex.scope,
-           id: Ex.id,
-           locked: Bx,
-           hidden: Ex.hidden
-         }), (0, Rx.jsxs)("div", {
-           className: "AchievementRowBody",
-           children: [(0, Rx.jsxs)("div", {
-             className: "AchievementRowHeading",
-             children: [(0, Rx.jsxs)("span", {
-               className: "AchievementRowTitle",
-               children: [(0, ax.C)(Kx, Ex), Ex.tier && (0, Rx.jsx)("span", {
-                 className: "AchievementRowTier",
-                 title: (0, ax.v)(Kx, Ex.tier),
-                 children: `${(0,Ax.z)(Ex.tier.index)}/${(0,Ax.z)(Ex.tier.count)}`
- ... (38 more removed lines; see GitHub link above)
+         function(pp) {
+           const op = {
+             get step() {
+               return pp.currentStep()
+             },
+             get n() {
+               var pp;
+               return null !== (pp = ko()) && void 0 !== pp ? pp : Mo()
+             },
+             get scale() {
+               var pp;
+               return (0, ap.n)(oo())[0] / (null !== (pp = ko()) && void 0 !== pp ? pp : Mo())
+             },
+             get msaaOff() {
+               return bo()
+             },
+ ... (141 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L120-L164` → after: `L803-L836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L803-L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/270.js#L803-L836) · [Before (L120-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/270.js#L120-L164)

```diff
- 
-     function Qx(xx) {
-       let {
-         secrets: Ex
-       } = xx;
-       const {
-         t: Hx,
-         selectedLanguage: Kx
-       } = (0, cx.J)();
-       return (0, Rx.jsxs)(px.b, {
-         level: 2,
-         surface: "panel",
-         className: "AchievementRow Locked AchievementSecretsRow",
-         children: [(0, Rx.jsx)(Sx.e, {
-           className: "AchievementRowIcon",
-           scope: Ex[0].scope,
- ... (29 more removed lines; see GitHub link above)
+     let ho = 0,
+       to = 0,
+       eo = 0,
+       fo = !1;
+ 
+     function Ko() {
+       ho++
+     }
+ 
+     function No(pp, op, gp) {
+       let Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+       if (uo(), null === Fo) return;
+       pp - eo >= 1e3 && (fo = ho - to > Bp.d.sceneChange.meshesPerSecond, to = ho, eo = pp);
+       const Tp = Co(),
+         zp = Yo.lastAuto();
+       null !== zp && Tp !== zp && Qo("chosen", xo()), ep.c.isHeld() || tp.b.isHeld() ? Fo.paused(pp) : Fo.frame(pp, op, gp && !document.hidden && Tp, fo || Zp > 0 || (0, Op.r)())
+ ... (18 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L166-L259` → after: `L838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/270.js#L838) · [Before (L166-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/270.js#L166-L259)

```diff
-       let {
-         gameNameWithVariation: Hx,
-         inEventPanel: Kx
-       } = xx;
-       const rx = function(xx) {
-           var Ex;
-           return null !== (Ex = ox.c.getAchievementSetsForGame((0, Bx.h)(xx, !0))[0]) && void 0 !== Ex ? Ex : null
-         }(Hx),
-         vx = (0, nx.h)(rx && {
-           achScope: rx.scope
-         }),
-         cx = "loaded" === vx.status ? vx.response : null;
-       return rx && null !== (null === cx || void 0 === cx ? void 0 : cx.achView) && (0, fx.j)(null !== (Ex = null === cx || void 0 === cx ? void 0 : cx.achReleasedScopes) && void 0 !== Ex ? Ex : fx.c.releasedSets, rx.scope) ? (0, Rx.jsx)(Fx, {
-         set: rx,
-         response: cx,
-         inEventPanel: Kx
- ... (78 more removed lines; see GitHub link above)
+       null === (pp = Fo) || void 0 === pp || pp.resized(performance.now())
```

#### 11. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L262` → after: `L841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/270.js#L841) · [Before (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/270.js#L262)

```diff
-   37593: (xx, Ex, Hx) => {
+   38054: (pp, op, gp) => {
```

#### 12. `bundles/bloxd.io/chunks/js/270.js` (Changed code · before: `L266` → after: `L845-L871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3R845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d68f446d813800c689b219f055f38aa2d272bda212fdf1f0c0dd8d42d1ca53b3) · [After (L845-L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/270.js#L845-L871) · [Before (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/270.js#L266)

```diff
-     const Kx = 10
+     var Zp = gp(106),
+       Tp = gp(843);
+ 
+     function zp(pp, op, gp) {
+       if ("webgpu" === pp) return gp ? ((0, Zp.seedGpuVendor)(gp), {
+         vendor: gp,
+         renderer: ""
+       }) : null;
+       try {
+         const gp = function(pp, op) {
+           if ("transferControlToOffscreen" in op) return "webgl" === pp ? op.getContext("webgl2") : op.getContext("webgl");
+           return op.getContext("webgl2")
+         }(pp, op);
+         "webgl" === pp && gp && (0, Tp.G)(gp);
+         const zp = null === gp || void 0 === gp ? void 0 : gp.getExtension("WEBGL_debug_renderer_info");
+         if (gp && zp) {
+ ... (11 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/271.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/271.js` (52 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c)

#### 1. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/271.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/271.js#L4-L6)

```diff
-   53365: (xx, Ex, Hx) => {
-     Hx.r(Ex), Hx.d(Ex, {
-       CharacterCustomisationUI: () => dE
+   40790: (pp, op, gp) => {
+     gp.d(op, {
+       c: () => Zp,
+       f: () => Tp
```

#### 2. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L8-L47` → after: `L9-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L9-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/271.js#L9-L104) · [Before (L8-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/271.js#L8-L47)

```diff
-     var Kx = Hx(76),
-       rx = Hx(3741),
-       vx = Hx(5966),
-       Bx = Hx(5945),
-       ox = Hx(1326),
-       fx = Hx(1331),
-       cx = Hx(1311),
-       Tx = Hx.n(cx),
-       px = Hx(759),
-       hx = Hx(720),
-       Px = Hx(707),
-       Zx = Hx(452),
-       jx = Hx(1391),
-       Yx = Hx(3058),
-       Sx = Hx(1891),
-       dx = Hx(4293),
- ... (24 more removed lines; see GitHub link above)
+     const Zp = "renderer",
+       Tp = "bloxdRenderer"
+   },
+   40781: (pp, op, gp) => {
+     gp.d(op, {
+       A: () => to,
+       Ab: () => To,
+       C: () => Po,
+       Db: () => Qo,
+       E: () => Ho,
+       Gb: () => Ro,
+       H: () => ho,
+       Ib: () => Yp,
+       Kb: () => xp,
+       L: () => Eo,
+       M: () => pg,
+ ... (80 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L49-L50` → after: `L106-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L106-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/271.js#L106-L116) · [Before (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/271.js#L49-L50)

```diff
-       moveTo(xx) {
-         null !== xx && xx !== this.accountId && (null !== this.accountId && this.slots.size > 0 && (console.warn("saved_outfits_dropped_on_account_switch", this.slots.size), this.slots.clear()), null !== this.accountId && this.before.clear(), this.accountId = xx)
+       return op
+     }
+ 
+     function xp(pp) {
+       let op;
+       try {
+         op = pp.getContext("webgl", {
+           powerPreference: Ap.d
+         })
+       } catch {
+         op = null
```

#### 4. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L52-L53` → after: `L118-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L118-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/271.js#L118-L124) · [Before (L52-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/271.js#L52-L53)

```diff
-       isFor(xx) {
-         return null === this.accountId || this.accountId === xx
+       if (null === op) return null;
+       let gp = null;
+       try {
+         const pp = op.getParameter(op.MAX_TEXTURE_SIZE);
+         gp = "number" === typeof pp && pp > 0 ? pp : null
+       } catch {
+         gp = null
```

#### 5. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L55-L57` → after: `L126-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L126-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/271.js#L126-L275) · [Before (L55-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/271.js#L55-L57)

```diff
-       overlay(xx) {
-         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new Map;
-         return xx.map(((xx, Hx) => {
+       try {
+         var Zp;
+         null === (Zp = op.getExtension("WEBGL_lose_context")) || void 0 === Zp || Zp.loseContext()
+       } catch {}
+       return gp
+     }
+     const Qp = new Set(["android_arm", "chromeos_other", "chromeos_intel", "windows_intel_low", "ios"]),
+       Ep = "mali_valhall",
+       hp = "mali_bifrost",
+       tp = "adreno_6",
+       ep = new Map([
+         ["intel_gen11", "gen11_low_webgl2"],
+         ["intel_xe_lp", "n100_webgl2"]
+       ]);
+     const fp = new Set(["nvidia_pre_turing"]),
+       Kp = new Set(["intel_gen7_8"]),
+ ... (134 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L59-L60` → after: `L277-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L277-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/271.js#L277-L296) · [Before (L59-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/271.js#L59-L60)

```diff
-           return null !== (Kx = null !== (rx = this.slots.get(Hx)) && void 0 !== rx ? rx : Ex.get(Hx)) && void 0 !== Kx ? Kx : xx
-         }))
+           const gp = qo();
+           return bo ??= null !== (pp = null === gp || void 0 === gp ? void 0 : gp.from) && void 0 !== pp ? pp : null, null !== (op = null === gp || void 0 === gp ? void 0 : gp.asked) && void 0 !== op ? op : null
+         },
+         claimed: () => {
+           const pp = Uo((0, Bp.g)());
+           return "webgpu" === pp && (0, Sp.h)() ? null : pp
+         },
+         webGpuSetting: () => {
+           if ((0, Sp.h)()) return null;
+           const pp = Up.j.getItem(Tp.mc);
+           return "boolean" === typeof pp ? pp : null
+         },
+         heldBack: () => vp.g,
+         storeHoldbackSpared: pp => {
+           Up.j.setItem(dp.E, pp)
+         },
+ ... (4 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L63-L77` → after: `L299-L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L299-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/271.js#L299-L332) · [Before (L63-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/271.js#L63-L77)

```diff
-     class Ux extends Vx.c {
-       constructor() {
-         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new yx;
-         super("saved outfits", (async Ex => {
-           const Hx = xx.isFor(Ex.whamm),
-             Kx = new Map(xx.slots),
-             rx = await Ix.d.getSavedOutfits(Ex);
-           return Hx ? xx.overlay(rx, Kx) : rx
-         })), this.unsaved = xx, this.started = !1, this.sending = !1
-       }
-       ensureLoaded() {
-         if (this.started) {
-           if (!this.getState().failed) return
-         } else this.started = !0, this.watchAccount();
-         this.refresh()
+ 
+     function Io() {
+       var pp, op;
+       return null !== (pp = null === (op = qo(!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0])) || void 0 === op ? void 0 : op.asked) && void 0 !== pp ? pp : null
+     }
+     let bo = null;
+ 
+     function jo() {
+       return bo
+     }
+ 
+     function qo() {
+       let pp = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
+       if ((0, ap.o)("render") && "webgl1" === (0, ap.n)("renderer")) return {
+         asked: "webgl1",
+         from: "debug"
+ ... (18 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L79-L82` → after: `L334-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L334-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/271.js#L334-L341) · [Before (L79-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/271.js#L79-L82)

```diff
-       save(xx, Ex) {
-         var Hx, Kx;
-         (this.unsaved.moveTo(this.getState().accountId), this.unsaved.before.has(xx)) || this.unsaved.before.set(xx, null !== (Hx = null === (Kx = this.getState().data) || void 0 === Kx ? void 0 : Kx[xx]) && void 0 !== Hx ? Hx : {});
-         this.unsaved.slots.set(xx, Ex), this.update((Hx => Hx.map(((Hx, Kx) => Kx === xx ? Ex : Hx)))), this.sending || this.sendUnsaved()
+       return null
+     }
+ 
+     function Co(pp) {
+       try {
+         return pp()
+       } catch {
+         return null
```

#### 9. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L84-L85` → after: `L343-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L343-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/271.js#L343-L349) · [Before (L84-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/271.js#L84-L85)

```diff
-       clear(xx) {
-         this.save(xx, {})
+     }
+ 
+     function io(pp) {
+       try {
+         return pp()
+       } catch {
+         return !1
```

#### 10. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L87-L121` → after: `L351-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L351-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/271.js#L351-L379) · [Before (L87-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/271.js#L87-L121)

```diff
-       async sendUnsaved() {
-         this.sending = !0;
-         let xx = !1;
-         for (; this.unsaved.slots.size > 0;) {
-           const Hx = new Map(this.unsaved.slots);
-           let Kx = this.getState().accountId;
-           try {
-             const xx = await fx.userContextManager.getCurrentUserContext();
-             if (Kx = xx.whamm, this.unsaved.moveTo(xx.whamm), 0 === this.unsaved.slots.size) {
-               this.refresh();
-               break
-             }
-             const {
-               accountId: Ex,
-               data: rx
-             } = this.getState();
- ... (19 more removed lines; see GitHub link above)
+     }
+ 
+     function Uo(pp) {
+       return "lite" === pp ? "webgpu" : "webgl2" === pp || "babylon" === pp ? "webgl" : null
+     }
+ 
+     function ro(pp) {
+       return "none" === pp || "compatibility_mode" === pp
+     }
+     async function Vo() {
+       let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Bo();
+       const op = await async function(pp) {
+         var op, gp, Zp;
+         const Tp = Ro(pp),
+           {
+             source: zp
+ ... (13 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L123-L124` → after: `L381-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L381-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/271.js#L381-L413) · [Before (L123-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/271.js#L123-L124)

```diff
-           }
-           for (const [xx, Ex] of Hx) this.unsaved.slots.get(xx) === Ex && this.unsaved.slots.delete(xx)
+           };
+         if (!("gpu" in Tp)) return Bp(Tp.refused);
+         let Ip;
+         try {
+           Ip = await (0, Lp.m)((0, yp.i)(Tp.gpu, {
+             compatibility: So(pp, Tp)
+           }), Ko, `requestAdapter didn't settle in ${Ko/1e3} s`)
+         } catch {
+           return Bp("adapter_error")
+         }
+         if ("string" === typeof Ip) return Bp(Ip);
+         const {
+           adapter: lp,
+           compatibility: bp
+         } = Ip, jp = (0, yp.b)(lp);
+         if ((0, yp.e)(lp)) return Bp("software_adapter", jp);
+ ... (17 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L126` → after: `L415-L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L415-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/271.js#L415-L435) · [Before (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/271.js#L126)

```diff
-         this.sending = !1, xx && this.refresh()
+       }(pp);
+       if (ro(op.reason)) return {
+         backend: "webgpu",
+         ...op
+       };
+       const gp = "webgl1" === pp.override(),
+         Zp = "not_requested" === op.reason && ("override" === op.source || "claim" === op.source),
+         Tp = !gp && !Zp && pp.webgl1First();
+       if (!gp && !Tp && pp.webgl2()) return {
+         backend: "webgl",
+         ...op
+       };
+       const zp = pp.webgl1();
+       return 0 === zp.length ? {
+         backend: "webgl1",
+         ...op
+ ... (5 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L133` → after: `L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/271.js#L439) · [Before (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/271.js#L133)

```diff
-     function ex(xx) {
+     function vo(pp, op, gp) {
```

#### 14. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L135-L136` → after: `L441-L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L441-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/271.js#L441-L443) · [Before (L135-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/271.js#L135-L136)

```diff
-         wornOutfit: Ex,
-         onApply: Hx
+         intelGen9: Zp,
+         webGlArm: Tp,
+         webGlDefaultFamily: zp
```

#### 15. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L138-L147` → after: `L445-L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L445-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/271.js#L445-L515) · [Before (L138-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/271.js#L138-L147)

```diff
-       const {
-         t: rx
-       } = (0, jx.J)(), {
-         accountId: vx,
-         data: Bx
-       } = (0, Vx.j)(kx, !1), {
-         userContext: fx
-       } = (0, ox.c)();
- 
-       function cx(xx) {
+       return "default" !== pp ? null : Zp && gp.intelGen9OnWebGl() ? "intel_gen9" : null !== Tp && gp.gpuClassOnWebGl(Tp) ? "gpu_class_webgl" : zp ? "gpu_wasm_arm" : null
+     }
+ 
+     function So(pp, op) {
+       let {
+         source: gp
+       } = op;
+       return "pack" === gp || "claim" === gp ? void 0 : (0, mp.e)(gp, pp.defaultCompatibility)
+     }
+ 
+     function Ro(pp) {
+       const op = pp.override(),
+         gp = pp.webGpuSetting(),
+         Zp = null === op && !0 !== gp && pp.jb(),
+         Tp = null !== op || null !== gp || Zp ? null : pp.claimed(),
+         zp = null !== op ? "override" : !0 === gp ? "setting" : Zp ? "pack" : !1 === gp ? "setting" : null !== Tp ? "claim" : "default",
+ ... (55 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L149-L151` → after: `L517-L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L517-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/271.js#L517-L522) · [Before (L149-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/271.js#L149-L151)

```diff
-         (0, Gx.e)(null !== (Hx = kx.getState().data) && void 0 !== Hx ? Hx : [], Ex, xx) ? lx.l.showMessage({
-           translationKey: "homePage:outfitAlreadySaved"
-         }): kx.save(xx, Ex)
+         const pp = await (0, Lp.m)(gp.requestAdapter({
+           powerPreference: "low-power"
+         }).then((async pp => (null !== pp && await (0, yp.d)(pp), pp))), Ko, `the low-power requestAdapter didn't settle in ${Ko/1e3} s`);
+         return (0, dp.w)(null !== (zp = null === pp || void 0 === pp ? void 0 : pp.info) && void 0 !== zp ? zp : {}, Zp)
+       } catch (Op) {
+         return Op instanceof Lp.f
```

#### 17. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L153-L230` → after: `L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/271.js#L524) · [Before (L153-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/271.js#L153-L230)

```diff
-       return (0, Kx.useEffect)((() => {
-         kx.ensureLoaded()
-       }), []), null === Bx || vx !== fx.whamm ? null : (0, Jx.jsxs)("div", {
-         className: "CharCustomisationGroup SavedOutfits",
-         children: [(0, Jx.jsx)("div", {
-           className: "CharCustomisationGroupLabel",
-           children: rx("homePage:myOutfits")
-         }), (0, Jx.jsx)("div", {
-           className: "CharacterPresetsGrid SavedOutfitsGrid",
-           children: Bx.map(((xx, Kx) => {
-             const Bx = (0, Gx.k)(xx);
-             return (0, Jx.jsxs)("div", {
-               className: Tx()("SavedOutfitSlot", {
-                 SavedOutfitSlotFilled: !Bx
-               }),
-               children: [(0, Jx.jsxs)("div", {
- ... (62 more removed lines; see GitHub link above)
+     }
```

#### 18. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L232-L237` → after: `L526-L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L526-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/271.js#L526-L530) · [Before (L232-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/271.js#L232-L237)

```diff
-     function Wx() {
-       (0, Ox.t)({
-         mode: "self",
-         source: "characterCustomisation",
-         openItem: "superRank"
-       })
+     function so(pp, op, gp) {
+       let Zp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, jp.pageOperatingSystem)();
+       if ("webgpu" !== pp.backend) return !1;
+       const Tp = wo(pp, op, "terrainFetch", "texture", "storage");
+       return null !== Tp ? Tp : null !== pp.adapter && ((0, dp.m)(pp.adapter, gp) || (0, dp.l)(pp.adapter, Zp))
```

#### 19. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L240-L313` → after: `L533-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L533-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/271.js#L533-L536) · [Before (L240-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/271.js#L240-L313)

```diff
-     function ix(xx) {
-       let {
-         nH: Ex,
-         wH: Hx,
-         missingRanks: Kx,
-         playerRanks: rx,
-         canBuy: vx,
-         closePopup: Bx
-       } = xx;
-       const {
-         t: ox
-       } = (0, jx.J)(), fx = (0, tx.r)(Date.now()), cx = Px.p.find((xx => rx.includes(xx.rank))), Tx = ox((void 0 === cx ? fx : (0, tx.l)(cx.id)).nameKey), {
-         title: px,
-         subtitle: Zx,
-         textOpts: Yx,
-         soldRankUnlocks: Sx
- ... (58 more removed lines; see GitHub link above)
+     function Jo(pp, op) {
+       if ("webgpu" !== pp.backend) return !1;
+       const gp = wo(pp, op, "skyOrder", "early", "last");
+       return null !== gp ? gp : null !== pp.adapter && (0, Op.l)(pp.adapter.vendor, pp.adapter.architecture) === Ep
```

#### 20. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L315-L316` → after: `L538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/271.js#L538) · [Before (L315-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/271.js#L315-L316)

```diff
-     var zx = Hx(37602),
-       Nx = Hx(4278);
+     const Lo = new Set(["android", "chrome_os", "linux"]);
```

#### 21. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L319-L320` → after: `L541-L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L541-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/271.js#L541-L554) · [Before (L319-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/271.js#L319-L320)

```diff
-       const Hx = (0, Yx.m)(xx, Ex);
-       return void 0 === (null === Hx || void 0 === Hx ? void 0 : Hx.colourGroup) ? null : `${Hx.cosmeticPack}_${xx}_${Hx.colourGroup}`
+       let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, jp.pageOperatingSystem)();
+       if ("webgpu" !== pp.backend) return !1;
+       const Zp = wo(pp, op, "uploadCopies", "off", "on");
+       return null !== Zp ? Zp : !("compatibility_mode" !== pp.reason || null === gp || !Lo.has(gp)) || null !== pp.adapter && "powervr_rogue" === (0, Op.l)(pp.adapter.vendor, pp.adapter.architecture)
+     }
+ 
+     function Mo(pp, op, gp) {
+       if ("webgpu" !== pp.backend) return !1;
+       const Zp = wo(pp, op, "sceneDepth", "off", "on");
+       return null !== Zp ? Zp : null !== pp.adapter && (0, dp.o)(pp.adapter, gp)
+     }
+ 
+     function no(pp, op) {
+       return "webgl" === pp.backend ? wo(pp, op, "instancedTerrain", "1", "0") : null
```

#### 22. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L324-L328` → after: `L558-L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L558-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/271.js#L558-L565) · [Before (L324-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/271.js#L324-L328)

```diff
-       const Hx = new Set,
-         Kx = new Set;
-       for (const rx of Object.keys(Yx.e[xx])) {
-         const vx = Cx(xx, rx);
-         null !== vx && ((0, Nx.w)(xx, rx, Ex) ? Kx : Hx).add(vx)
+       return "webgl" === pp.backend ? wo(pp, op, "lifeformFold", "1", "0") : null
+     }
+ 
+     function mo(pp, op) {
+       if ("webgl" === pp.backend) {
+         const gp = !0 === wo(pp, op, "glFenceTrim", "on", "off"),
+           Zp = !0 === wo(pp, op, "constantArrays", "on", "off");
+         return (gp ? Xp.g : 0) | (Zp ? Xp.d : 0)
```

#### 23. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L330` → after: `L567-L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L567-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/271.js#L567-L570) · [Before (L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/271.js#L330)

```diff
-       return new Set([...Hx].filter((xx => Kx.has(xx))))
+       if ("webgpu" === pp.backend) {
+         return (!0 === wo(pp, op, "gpuWorkDoneTrim", "on", "off") ? Xp.k : 0) | ("vega_webgpu_pacing" === pp.vegaArm ? Xp.l : 0)
+       }
+       return 0
```

#### 24. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L333-L338` → after: `L573-L579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L573-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/271.js#L573-L579) · [Before (L333-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/271.js#L333-L338)

```diff
-     function xE(xx, Ex, Hx) {
-       var Kx;
-       const rx = (0, Yx.m)(xx, Ex);
-       if (void 0 === (null === rx || void 0 === rx ? void 0 : rx.colourGroup)) return null;
-       const vx = null === (Kx = Qx.c[rx.cosmeticPack].colourGroups) || void 0 === Kx ? void 0 : Kx[rx.colourGroup];
-       return !0 !== (null === vx || void 0 === vx ? void 0 : vx.showSwatchSelector) || Hx.has(Cx(xx, Ex)) ? null : vx
+     function Wo(pp, op) {
+       let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, jp.pageOperatingSystem)();
+       if ("webgl" !== pp.backend) return 0;
+       const Zp = wo(pp, op, "vaoPool", "1", "0");
+       if (!(null !== Zp && void 0 !== Zp ? Zp : "ios" === gp)) return 0;
+       const Tp = !0 === wo(pp, op, "vaoPoolSize", "256", "64");
+       return Xp.p | (Tp ? Xp.m : 0)
```

#### 25. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L341-L344` → after: `L582-L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L582-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/271.js#L582-L583) · [Before (L341-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/271.js#L341-L344)

```diff
-     function EE(xx, Ex, Hx, Kx) {
-       const rx = (0, Yx.q)(xx, Ex),
-         vx = (0, nx.A)(xx, Ex, Hx);
-       return !(rx.purchasable && !vx && !Kx) && (rx.clientSelectable || vx)
+     function co(pp, op) {
+       return "webgpu" !== pp.backend || op && (null === pp.adapter || !(0, rp.T)(pp.adapter))
```

#### 26. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L348-L373` → after: `L587-L589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L587-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/271.js#L587-L589) · [Before (L348-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/271.js#L348-L373)

```diff
-       const rx = sx(xx, Ex),
-         vx = [],
-         Bx = Object.keys(Yx.e[xx]).sort(((Ex, Hx) => {
-           var Kx, rx, vx, Bx;
-           return (null !== (Kx = null === (rx = (0, Yx.m)(xx, Ex)) || void 0 === rx ? void 0 : rx.clientIdx) && void 0 !== Kx ? Kx : 0) - (null !== (vx = null === (Bx = (0, Yx.m)(xx, Hx)) || void 0 === Bx ? void 0 : Bx.clientIdx) && void 0 !== vx ? vx : 0)
-         }));
-       for (const fx of Bx) {
-         var ox;
-         if (!EE(xx, fx, Ex, Hx)) continue;
-         const Bx = xE(xx, fx, rx),
-           cx = (0, Yx.i)(fx);
-         if (null === Bx || !cx) {
-           vx.push({
-             wH: fx,
-             hasColours: !1
-           });
- ... (10 more removed lines; see GitHub link above)
+       const Tp = new URLSearchParams(op).get(gp),
+         zp = null !== Tp && void 0 !== Tp ? Tp : null === pp ? null : (0, Bp.d)(gp);
+       return null !== zp && Zp(zp) ? (Fo ||= null === Tp && "webgpu" === (null === pp || void 0 === pp ? void 0 : pp.backend), zp) : null
```

#### 27. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L377-L386` → after: `L592-L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L592-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/271.js#L592-L595) · [Before (L377-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/271.js#L377-L386)

```diff
-     function rE(xx, Ex, Hx) {
-       const rx = (0, Kx.useRef)(null),
-         vx = (0, Kx.useRef)(new Map),
-         Bx = (0, Kx.useRef)(null),
-         ox = (0, Kx.useRef)(null),
-         [fx, cx] = (0, Kx.useState)(new Set);
- 
-       function Tx() {
-         null !== ox.current && (cancelAnimationFrame(ox.current), ox.current = null)
-       }
+     function wo(pp, op, gp, Zp, Tp) {
+       const zp = Go(pp, op, gp, (pp => pp === Zp || pp === Tp));
+       return null === zp ? null : zp === Zp
+     }
```

#### 28. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L388-L445` → after: `L597-L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L597-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/271.js#L597-L620) · [Before (L388-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/271.js#L388-L445)

```diff
-       function px(xx, Ex, Hx) {
-         if (0 === Hx) return void(ox.current = null);
-         const Kx = rx.current,
-           vx = Kx.scrollTop;
-         Kx.scrollTop += xx.getBoundingClientRect().top - Kx.getBoundingClientRect().top;
-         const Bx = Kx.scrollTop === vx ? Ex + 1 : 0;
-         ox.current = Bx > 2 ? null : requestAnimationFrame((() => {
-           px(xx, Bx, Hx - 1)
-         }))
-       }
-       return (0, Kx.useEffect)((() => {
-         if (KE) return;
-         const xx = new Map;
-         for (const [Hx, Kx] of vx.current) xx.set(Kx, Hx);
-         const Ex = new IntersectionObserver((Ex => {
-           const Hx = Ex.filter((xx => xx.isIntersecting));
- ... (42 more removed lines; see GitHub link above)
+     function Po(pp) {
+       return null !== pp && "missing" in pp
+     }
+ 
+     function Ho(pp) {
+       return 1 === pp.missing.length && pp.missing[0] === wp
+     }
+ 
+     function uo(pp) {
+       let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : !Qo(),
+         gp = arguments.length > 2 ? arguments[2] : void 0;
+       return op ? function(pp) {
+         let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Dp.b,
+           gp = arguments.length > 2 ? arguments[2] : void 0;
+         try {
+           const Zp = "start_failed" === pp || "pipeline_failed" === pp,
+ ... (8 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L454-L461` → after: `L641-L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L641-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/271.js#L641-L644) · [Before (L454-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/271.js#L454-L461)

```diff
-       let {
-         emotes: Ex,
-         equippedEmoteIds: Hx,
-         ownedPacks: Kx,
-         onUpdateLoadout: rx,
-         onEmoteSelected: vx,
-         onEquipPreviewSkin: Bx
-       } = xx;
+       return !!ho(pp) || pp instanceof Error && !(pp instanceof WebAssembly.RuntimeError) && pp.message.startsWith(`${sp.l.RenderSurfaceUnusable}:`)
+     }
+ 
+     function ho(pp) {
```

#### 30. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L463-L545` → after: `L646-L650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L646-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/271.js#L646-L650) · [Before (L463-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/271.js#L463-L545)

```diff
-         t: ox
-       } = (0, jx.J)(), fx = new Set(Hx), cx = Hx.length >= px.k;
-       return (0, Jx.jsxs)(Jx.Fragment, {
-         children: [!1, (0, Jx.jsxs)("div", {
-           className: "EmoteLoadoutSummary",
-           children: [(0, Jx.jsx)("span", {
-             className: "EmoteLoadoutSummaryText SmallTextBold",
-             children: ox("emotes:equippedCount", {
-               count: Hx.length,
-               max: px.k
-             })
-           }), (0, Jx.jsx)("span", {
-             className: "EmoteLoadoutSummaryHint SmallTextLight",
-             children: ox("emotes:loadoutHint")
-           })]
-         }), (0, Jx.jsx)("div", {
- ... (67 more removed lines; see GitHub link above)
+         name: op,
+         message: gp
+       } = null !== pp && void 0 !== pp ? pp : {};
+       return "InvalidStateError" === op && "string" === typeof gp && gp.startsWith("GPUDevice.")
+     }
```

#### 31. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L548-L573` → after: `L653-L667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L653-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/271.js#L653-L667) · [Before (L548-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/271.js#L548-L573)

```diff
-       var Ex;
-       let {
-         nH: Hx,
-         wH: Kx,
-         colourGroup: rx,
-         onPickColour: vx
-       } = xx;
-       const Bx = null === (Ex = (0, Yx.i)(Kx)) || void 0 === Ex ? void 0 : Ex[1].toString(),
-         ox = rx.colours.map(((xx, Ex) => ({
-           colour: xx,
-           index: Ex
-         }))).sort(((xx, Ex) => xx.colour.order - Ex.colour.order));
-       return (0, Jx.jsxs)(cE.b, {
-         level: 3,
-         size: "medium",
-         surface: "panel",
- ... (10 more removed lines; see GitHub link above)
+       const op = pp;
+       return "function" === typeof op.K4 && "function" === typeof op.p_ ? op : null
+     }
+ 
+     function eo(pp) {
+       return "function" === typeof pp.Gb ? pp : null
+     }
+     const fo = "openRenderer";
+     const Ko = 5e3,
+       No = 15e3;
+     async function pg(pp, op, gp, Zp, Tp, zp) {
+       const Op = () => (0, Lp.m)(function(pp, op, gp, Zp, Tp, zp) {
+           const Op = (0, kp.e)(pp, op, (() => pp.Gb(gp, Zp, Tp, zp.indirectHangs, zp.storagePullBreaks, zp.splitPassBreaks, zp.earlySky, zp.instancedTerrain, zp.cellLight, zp.framesAhead, zp.webGpuRestores, zp.bufferCopiesCrash, zp.khrWarmLinks, zp.heldFrames, zp.lifeformFold, zp … [truncated]
+             {
+               firstVertex: Dp
```

#### 32. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L575-L594` → after: `L669-L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L669-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/271.js#L669-L702) · [Before (L575-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/271.js#L575-L594)

```diff
-             return (0, Jx.jsx)("button", {
-               type: "button",
-               "data-pad-focusable": !0,
-               "aria-label": `${Hx+1}`,
-               className: Tx()("CosmeticColorOption", {
-                 CosmeticColorOptionSelected: Bx === Hx.toString()
-               }),
-               style: {
-                 backgroundColor: `rgb(${Ex.rbg.join(",")})`
-               },
-               onClick: () => {
-                 vx(Hx)
-               }
-             }, Ex.rbg.join())
-           }))
-         })]
- ... (4 more removed lines; see GitHub link above)
+           return void 0 === Dp ? Op : Op.then((pp => ((0, np.c)(gp, Dp), pp)))
+         }(pp, op, gp, Zp, Tp, zp), No, `${sp.l.RenderSurfaceUnusable}: the renderer didn't open in ${No/1e3} s`, gg),
+         Dp = new Mp.i(gp);
+       try {
+         return await Op()
+       } catch (ap) {
+         if (!(0, Mp.m)(ap)) throw ap;
+         const pp = await Dp.waitForRestore();
+         if ("restored" !== pp) throw ap.message += "not_restored" === pp ? `; not restored in ${Mp.e/1e3} s` : "; no loss event", ap;
+         return console.info("[bloxd-wasm-client] the WebGL context was handed over lost and the browser restored it: opening again"), await Op()
+       } finally {
+         Dp.stop()
+       }
+     }
+     async function og(pp, op, gp, Zp, Tp, zp) {
+       if ("function" !== typeof pp.spp) throw new Error("this core has no set_renderer");
+ ... (18 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L596-L613` → after: `L704-L723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L704-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/271.js#L704-L723) · [Before (L596-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/271.js#L596-L613)

```diff
-       skin: "homePage:getTriedOnSkin",
-       hat: "homePage:getTriedOnHat",
-       head: "homePage:getTriedOnHead",
-       eyebrows: "homePage:getTriedOnEyebrows",
-       eyes: "homePage:getTriedOnEyes",
-       back: "homePage:getTriedOnBack",
-       body: "homePage:getTriedOnBody",
-       legs: "homePage:getTriedOnLegs",
-       shoes: "homePage:getTriedOnShoes",
-       cape: "homePage:getTriedOnCape",
-       nameColour: "homePage:getTriedOnNameColour",
-       profileEffect: "homePage:getTriedOnProfileEffect",
-       emote: "homePage:getTriedOnEmote",
-       pet: "homePage:getTriedOnPet",
-       aura: "homePage:getTriedOnAura",
-       hands: "homePage:getTriedOnHands",
- ... (2 more removed lines; see GitHub link above)
+       extensions: ["ANGLE_instanced_arrays", "OES_vertex_array_object", "OES_element_index_uint", "OES_standard_derivatives"],
+       limits: {
+         MAX_VERTEX_ATTRIBS: 16,
+         MAX_TEXTURE_SIZE: 2048,
+         MAX_TEXTURE_IMAGE_UNITS: 8,
+         MAX_VARYING_VECTORS: 8,
+         MAX_VERTEX_UNIFORM_VECTORS: 128,
+         MAX_FRAGMENT_UNIFORM_VECTORS: 34
+       },
+       vertexHighFloatBits: 23
+     }
+   },
+   40802: (pp, op, gp) => {
+     gp.d(op, {
+       e: () => Zp,
+       i: () => Op,
+ ... (4 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L616-L635` → after: `L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/271.js#L726) · [Before (L616-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/271.js#L616-L635)

```diff
-       let {
-         get: {
-           kind: Ex,
-           pack: Hx
-         }
-       } = xx;
-       const {
-         t: Kx
-       } = (0, jx.J)();
-       return (0, Jx.jsxs)(Rx.T, {
-         className: "CharCustomisationGet",
-         onClick: () => {
-           (0, pE.e)(Hx, "triedOnGet")
-         },
-         children: [(0, Jx.jsx)(Fx.c, {
-           name: "store"
- ... (4 more removed lines; see GitHub link above)
+       return pp instanceof Error && /GPU device creation failed: the WebGL[12]? context is lost/.test(pp.message)
```

#### 35. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L640-L646` → after: `L730-L793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L730-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/271.js#L730-L793) · [Before (L640-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/271.js#L640-L646)

```diff
-       let {
-         locked: Ex,
-         children: Hx
-       } = xx;
-       return Ex ? (0, Jx.jsx)(SE, {
-         children: Hx
-       }) : Hx
+       return pp instanceof Error && /^\d+: (GPU device creation failed: the WebGL[12]? context is lost|no GPU adapter: the browser has no WebGL[12]? \(a new canvas has one\))/.test(pp.message)
+     }
+     class Op {
+       constructor(pp) {
+         var op, gp;
+         this.lossSeen = !1, this.restoredSeen = !1, this.wake = null, this.target = void 0, this.onLost = pp => {
+           var op;
+           pp.preventDefault(), this.lossSeen = !0, this.restoredSeen = !1, null === (op = this.wake) || void 0 === op || op.call(this)
+         }, this.onRestored = () => {
+           var pp;
+           this.restoredSeen = !0, null === (pp = this.wake) || void 0 === pp || pp.call(this)
+         };
+         const Zp = pp;
+         this.target = "function" === typeof(null === Zp || void 0 === Zp ? void 0 : Zp.addEventListener) && "function" === typeof Zp.removeEventListener ? Zp : null, null === (op = this.target) || void 0 === op || op.addEventListener("webglcontextlost", this.onLost), null === (gp … [truncated]
+       }
+       waitForRestore() {
+ ... (48 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L651-L701` → after: `L798-L850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L798-L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/271.js#L798-L850) · [Before (L651-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/271.js#L651-L701)

```diff
-       let {
-         children: Hx
-       } = xx;
-       const {
-         t: Kx
-       } = (0, jx.J)(), {
-         userContext: rx
-       } = (0, ox.c)(), vx = null !== (Ex = rx.dailyDrop) && void 0 !== Ex && Ex.hidden ? Kx("dailyDrop:lockedFromHidden") : Kx("dailyDrop:lockedFrom");
-       return (0, Jx.jsx)(oE.g, {
-         tooltipInner: (0, Jx.jsx)(Jx.Fragment, {
-           children: vx
-         }),
-         children: Hx
-       })
-     }
-     const dE = (0, Kx.memo)((function(xx) {
- ... (35 more removed lines; see GitHub link above)
+       const gp = (0, Tp.pageOperatingSystem)();
+       return null !== (op = function(pp, op, gp, Zp) {
+         if ("android" === op && !gp) return "flush" === Zp ? "webgl" === pp ? zp : void 0 : "pause_compiles" !== Zp || "webgl" !== pp && "webgpu" !== pp ? void 0 : Op
+       }(pp, gp, (0, Tp.isMobileApp)(), Zp.c.android_held_frames_v1)) && void 0 !== op ? op : function(pp, op, gp) {
+         return "windows" !== op || "webgl" !== pp && "webgpu" !== pp || "capped" !== gp ? void 0 : Dp
+       }(pp, gp, Zp.c.cpu_warm_links_v1)
+     }
+   },
+   40776: (pp, op, gp) => {
+     gp.d(op, {
+       e: () => zo,
+       g: () => Kp,
+       j: () => bo,
+       n: () => tp,
+       r: () => qo,
+       t: () => Bo,
+ ... (37 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L703-L716` → after: `L852-L893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L852-L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/271.js#L852-L893) · [Before (L703-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/271.js#L703-L716)

```diff
-       function DE(xx, Ex, Hx) {
-         var Kx;
-         PE.current = {
-           ...PE.current,
-           [xx]: Ex
-         }, kx(), Hx && (0, zx.d)(yx, [
-           [xx, Ex]
-         ]);
-         const rx = (0, Yx.i)(Ex),
-           vx = Cx(xx, Ex);
-         rx && null !== vx && BE((xx => ({
-           ...xx,
-           [vx]: parseInt(rx[1])
-         }))), null !== (Kx = dE.current) && void 0 !== Kx && Kx.isReady() && dE.current.updateCosmetic(xx, Ex)
+     function Rp(pp) {
+       return function(pp, op, gp, Zp) {
+         if ("webgl" !== pp || "windows" !== op) return;
+         const Tp = Zp();
+         return null !== Tp && (Vp.has(Tp) || vp.has(Tp) && "capped" === gp) ? dp : void 0
+       }(pp.backend, (0, Op.pageOperatingSystem)(), Up.c.khr_warm_links_v1, (() => (0, rp.b)(pp)))
+     }
+ 
+     function Fp(pp) {
+       return function(pp, op, gp) {
+         if ("android" === op) return !1;
+         if ("webgl" !== pp || "windows" !== op) return;
+         const Zp = gp();
+         return (null === Zp || !Sp.has(Zp)) && void 0
+       }(pp.backend, (0, Op.pageOperatingSystem)(), (() => (0, rp.b)(pp)))
+     }
+ ... (26 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L719-L722` → after: `L897-L913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L897-L913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/271.js#L897-L913) · [Before (L719-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/271.js#L719-L722)

```diff
-       function FE(xx) {
-         EE((Ex => {
-           const Hx = {
-             ...Ex
+     function Xp() {
+       let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
+           ...(0, jp.j)(),
+           override: () => (0, jp.T)(!1)
+         },
+         op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : np;
+       try {
+         const gp = op();
+         if (null === gp) return !1;
+         const Zp = (0, jp.Gb)(pp);
+         if (!("gpu" in Zp) || Zp.heldBack && (!pp.windows() || !(0, jp.w)(gp.family))) return !1;
+         if ("windows" === gp.os && "qualcomm" === gp.vendor && void 0 === (0, jp.m)(pp, Zp)) return !1;
+         const Tp = "windows" === gp.os && "intel_gen9" === gp.family,
+           zp = {
+             intelGen9: Tp,
+             webGlArm: Tp ? null : (0, jp.u)(gp.gpuClass, gp.family, Lp.siteUsed),
+ ... (1 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L724-L725` → after: `L915-L917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L915-L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/271.js#L915-L917) · [Before (L724-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/271.js#L724-L725)

```diff
-           return delete Hx[xx], Hx
-         }))
+         return null === (0, jp.p)(Zp.source, zp, pp)
+       } catch (gp) {
+         return console.warn("[bloxd-wasm-client] the WebGPU guess failed: guessing WebGL2", gp), !1
```

#### 40. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L728-L759` → after: `L924-L936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L924-L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/271.js#L924-L936) · [Before (L728-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/271.js#L728-L759)

```diff
-       function XE(xx) {
-         Object.keys(Ox).length > 0 && EE({});
-         const Ex = (0, Nx.n)(xx, PE.current, qE, VE);
-         for (const [Hx, Kx] of Ex) DE(Hx, Kx, !1);
-         Ex.length > 0 && (0, zx.d)(yx, Ex)
-       }(0, ax.d)("cosmeticsUpdated", (xx => {
-         let Ex = !1;
-         for (const {
-             local: Hx,
-             nH: Kx,
-             wH: rx
-           }
-           of xx) {
-           if (!Hx) return;
-           Ex = !0, SE.current || DE(Kx, rx, !1), kx()
-         }
- ... (16 more removed lines; see GitHub link above)
+     function Gp(pp, op) {
+       let gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
+       switch (pp) {
+         case "override":
+           return `override:${null!==op&&void 0!==op?op:"unknown"}`;
+         case "setting":
+           return `setting:${(0,cp.h)(!1,gp)}`;
+         case "claim":
+           return "claim:diag";
+         case "pack":
+         case "default":
+           return pp;
+         default:
```

#### 41. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L805-L886` → after: `L946-L949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L946-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/271.js#L946-L949) · [Before (L805-L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/271.js#L805-L886)

```diff
-       function NE(xx, Ex) {
-         let Hx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         const Kx = Ex === PE.current[xx],
-           rx = Ox[xx] === Ex,
-           vx = (0, Nx.w)(xx, Ex, qE),
-           Bx = !vx && (0, jE.h)(gE, xx, Ex),
-           ox = vx || Bx,
-           fx = ox || Kx ? [] : function(xx, Ex, Hx) {
-             if ("cape" === xx) {
-               const {
-                 needsSuperRankPerks: xx,
-                 rank: Kx
-               } = hx.g[Ex];
-               return [...xx && !(0, Px.c)(Hx) ? [Px.r.rank] : [], ...void 0 === Kx || Hx.includes(Kx) ? [] : [Kx]]
-             }
-             return "nameColour" !== xx || (0, mx.Bd)(Hx, Ex) ? [] : [Px.r.rank]
- ... (66 more removed lines; see GitHub link above)
+     function Qp(pp) {
+       xp = pp
+     }
+     let Ep = !1;
```

#### 42. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L888-L950` → after: `L951-L953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L951-L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/271.js#L951-L953) · [Before (L888-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/271.js#L888-L950)

```diff
-       function CE() {
-         return (0, Jx.jsxs)(Jx.Fragment, {
-           children: [!1, (0, Jx.jsx)(ex, {
-             wornOutfit: (0, Gx.l)(PE.current),
-             onApply: xx => {
-               XE(xx)
-             }
-           }), (0, Jx.jsx)("div", {
-             className: "CharacterPresetsGrid",
-             children: JE.map((xx => {
-               let [Ex, Hx] = xx;
-               const {
-                 cosmetics: Kx
-               } = Hx, rx = (0, Sx.e)(Hx), vx = (0, Nx.z)(Kx, qE), Bx = !vx && function(xx, Ex) {
-                 return Object.entries(Ex).some((Ex => {
-                   let [Hx, Kx] = Ex;
- ... (47 more removed lines; see GitHub link above)
+     function hp() {
+       Ep = !0
+     }
```

#### 43. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L952-L1002` → after: `L955-L1008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L955-L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/271.js#L955-L1008) · [Before (L952-L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/271.js#L952-L1002)

```diff
-       function sE(xx) {
-         return (0, Jx.jsxs)(Jx.Fragment, {
-           children: [("cape" === xx || "nameColour" === xx) && !(0, Px.c)(yE) && (0, Jx.jsxs)("div", {
-             className: "CharCustomisationBodyHeader",
-             children: [(0, Jx.jsx)(tx.h, {}), lx((0, tx.r)(Date.now()).unlockWithKey), IE && (0, Jx.jsx)(Rx.m, {
-               onClick: () => {
-                 Wx()
-               },
-               children: lx("general:getItNow")
-             })]
-           }), "characters" === xx && CE(), "emote" === xx && (0, Jx.jsx)(fE, {
-             emotes: lE.get("emote"),
-             equippedEmoteIds: (0, Nx.r)(PE.current.emote, qE, VE),
-             ownedPacks: qE,
-             onUpdateLoadout: xx => {
-               const Ex = (0, dx.m)(xx);
- ... (35 more removed lines; see GitHub link above)
+     function tp() {
+       return Ep
+     }
+     let ep = !1;
+ 
+     function fp() {
+       ep = !0
+     }
+ 
+     function Kp() {
+       return ep
+     }
+ 
+     function Np() {
+       return xp
+     }
+ ... (38 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L1004-L1075` → after: `L1010-L1100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR1010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L1010-L1100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/271.js#L1010-L1100) · [Before (L1004-L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/271.js#L1004-L1075)

```diff
-       return (0, Jx.jsx)("div", {
-         className: "CharCustomisationBody",
-         children: (0, Jx.jsxs)("div", {
-           className: "CharCustomisationBodyInner",
-           children: [(0, Jx.jsx)("div", {
-             ref: GE,
-             className: "CharCustomisPartSelectorWrapper",
-             ...uE,
-             children: cx.map((xx => (0, Jx.jsxs)("section", {
-               ref: RE(xx),
-               className: Tx()("CharCustomisationSection", {
-                 CharCustomisationSectionPending: !aE(xx)
-               }),
-               children: [(0, Jx.jsxs)("h3", {
-                 className: "CharCustomisationSectionHeading SmallTextBold",
-                 children: [(0, Jx.jsx)(Fx.c, {
- ... (56 more removed lines; see GitHub link above)
+       return Hp
+     }
+ 
+     function ao() {
+       return Yp
+     }
+ 
+     function Bo(pp) {
+       return pp ? pp.load() : Promise.resolve().then((function() {
+         var pp = new Error("Cannot find module '@bloxd/wasm/client'");
+         throw pp.code = "MODULE_NOT_FOUND", pp
+       })).then((pp => pp.bloxdWasmClient))
+     }
+ 
+     function Io(pp) {
+       Ip.j.setItem(Pp, pp)
+ ... (75 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L1077` → after: `L1102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR1102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/271.js#L1102) · [Before (L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/271.js#L1077)

```diff
-   37602: (xx, Ex, Hx) => {
+   40811: (pp, op, gp) => {
```

#### 46. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L1079` → after: `L1104-L1105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR1104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L1104-L1105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/271.js#L1104-L1105) · [Before (L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/271.js#L1079)

```diff
-       d: () => Bx
+       c: () => Dp,
+       f: () => zp
```

#### 47. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L1081-L1096` → after: `L1107-L1137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR1107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L1107-L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/271.js#L1107-L1137) · [Before (L1081-L1096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/271.js#L1081-L1096)

```diff
-     var Kx = Hx(2437),
-       rx = Hx(1834);
-     const vx = new class {
-       constructor() {
-         this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
-       }
-       save(xx, Ex) {
-         xx !== this.userContext && this.sendHeld(), this.userContext = xx;
-         for (const [Kx, rx] of Ex) this.pending.set(Kx, rx);
-         if (null !== this.timer) return;
-         const Hx = this.lastSentAt + 1100 - Date.now();
-         Hx <= 0 ? this.send(xx) : (this.timer = setTimeout((() => {
-           this.sendHeld()
-         }), Hx), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
-           "hidden" === document.visibilityState && this.sendHeld()
-         }))))
+     var Zp = gp(976);
+     const Tp = "provokingVertex";
+ 
+     function zp(pp, op) {
+       if ("webgl" !== pp) return;
+       const gp = new URLSearchParams(op).get(Tp);
+       return "first" === gp || "last" !== gp && null
+     }
+     const Op = new WeakSet;
+ 
+     function Dp(pp, op) {
+       var gp, Tp;
+       let zp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (gp = null === (Tp = globalThis.navigator) || void 0 === Tp ? void 0 : Tp.userAgent) && void 0 !== gp ? gp : "";
+       try {
+         !1 === op || Op.has(pp) || (Op.add(pp), pp.addEventListener("webglcontextrestored", (() => {
+           Dp(pp, op, zp)
+ ... (15 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L1098-L1099` → after: `L1139-L1163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR1139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L1139-L1163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/271.js#L1139-L1163) · [Before (L1098-L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/271.js#L1098-L1099)

```diff
-       sendHeld() {
-         null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
+     }
+   },
+   40828: (pp, op, gp) => {
+     gp.d(op, {
+       c: () => Bp,
+       g: () => Dp,
+       k: () => Ip,
+       l: () => Op
+     });
+     var Zp = gp(1077),
+       Tp = gp(1092);
+     let zp;
+ 
+     function Op(pp) {
+       var op;
+       const gp = zp;
+ ... (9 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L1101-L1106` → after: `L1165-L1209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR1165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L1165-L1209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/271.js#L1165-L1209) · [Before (L1101-L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/271.js#L1101-L1106)

```diff
-       send(xx) {
-         const Ex = Array.from(this.pending, (xx => {
-           let [Ex, Hx] = xx;
-           return {
-             nH: Ex,
-             wH: Hx
+     }
+ 
+     function ap(pp) {
+       var op;
+       const gp = null === pp || void 0 === pp || null === (op = pp.b_) || void 0 === op ? void 0 : op.call(pp),
+         Zp = null === pp || void 0 === pp ? void 0 : pp.l_();
+       if (void 0 === Zp) return;
+       const Tp = new Error(Zp);
+       return void 0 !== gp && (Tp.reason = gp), Tp
+     }
+ 
+     function Bp(pp) {
+       return pp instanceof Error ? pp : void 0
+     }
+ 
+     function Ip(pp, op) {
+ ... (29 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L1108-L1111` → after: `L1211-L1280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR1211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L1211-L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/271.js#L1211-L1280) · [Before (L1108-L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/271.js#L1108-L1111)

```diff
-         }));
-         this.pending.clear(), this.lastSentAt = Date.now(), rx.d.updateCosmetics(xx, Ex).catch((xx => {
-           console.error("Failed to update cosmetics", xx)
-         }))
+         }(), (await gp.e(8).then((() => gp(45292)))).bloxdWasmWebgpu),
+         webgl: async () => (await gp.e(6).then((() => gp(45301)))).bloxdWasmWebgl,
+         webgl1: async () => (await gp.e(7).then((() => gp(45308)))).bloxdWasmWebgl1
+       },
+       Op = async () => (await gp.e(5).then((() => gp(45322)))).compileAnimationPackInWasm
+   },
+   40850: (pp, op, gp) => {
+     gp.d(op, {
+       b: () => Bp
+     });
+     var Zp = gp(976),
+       Tp = gp(106),
+       zp = gp(843);
+     const Op = new Set(["android", "ios"]);
+     let Dp = null;
+ 
+ ... (54 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L1113` → after: `L1282-L1284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR1282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L1282-L1284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/271.js#L1282-L1284) · [Before (L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/271.js#L1113)

```diff
-     };
+       const gp = (0, Zp.u)();
+       return null !== gp && pp.has(gp) ? pp => (0, Zp.t)((0, zp.b)(pp).vendor, gp) : void 0
+     }
```

#### 52. `bundles/bloxd.io/chunks/js/271.js` (Changed code · before: `L1116-L1122` → after: `L1287-L1335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020cR1287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1a5b76c6cc63359b4795ea24010aa48b2a7e2b5952490553b256f3c4d5f8020c) · [After (L1287-L1335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/271.js#L1287-L1335) · [Before (L1116-L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/271.js#L1116-L1122)

```diff
-       for (const [Hx, Kx] of Ex) xx.setPlayerCosmetics(Hx, Kx);
-       if (null === Kx.gameBridge.latest("connectedGame").websocketUrl) vx.save(xx, Ex);
-       else
-         for (const [Hx, rx] of Ex) Kx.gameBridge.send("updateMyCosmetic", {
-           nH: Hx,
-           wH: rx
-         })
+       return "override" === pp ? () => !0 : op()
+     }
+     async function Ip() {
+       try {
+         const pp = ap(),
+           op = navigator.gpu;
+         if (void 0 === pp || void 0 === op) return !1;
+         const gp = await (0, zp.i)(op, {
+           seed: !1,
+           compatibility: pp
+         });
+         return "string" !== typeof gp && gp.compatibility && !(0, zp.e)(gp.adapter)
+       } catch (pp) {
+         return console.error("WebGPU compatibility-mode adapter request failed.", pp), !1
+       }
+     }
+ ... (33 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/272.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/272.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf)

#### 1. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/272.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/272.js#L4)

```diff
-   37696: (xx, Ex, Hx) => {
+   38201: (pp, op, gp) => {
```

#### 2. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L6` → after: `L6-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L6-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/272.js#L6-L176) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/272.js#L6)

```diff
-       b: () => rx,
+       e: () => zp
+     });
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
+ ... (155 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L9-L22` → after: `L179-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L179-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/272.js#L179-L446) · [Before (L9-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/272.js#L9-L22)

```diff
-     var Kx = Hx(5694);
- 
-     function rx() {
-       if ("undefined" === typeof BroadcastChannel) return null;
-       const xx = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
-       try {
-         const Ex = new BroadcastChannel(Kx.h);
-         Ex.postMessage({
-           stored: xx
-         }), Ex.close()
-       } catch {
-         return null
-       }
-       return xx
+     var Zp = gp(64),
+       Tp = gp(1620);
+     const zp = (0, Zp.memo)((function(pp) {
+       let {
+         controller: op
+       } = pp;
+       return (0, Tp.jsxs)("div", {
+         className: "DamageFeedback",
+         ref: op.bindElement,
+         children: [(0, Tp.jsx)("div", {
+           className: "DamageFeedbackLow",
+           children: (0, Tp.jsx)("div", {
+             className: "DamageFeedbackShade"
+           })
+         }), (0, Tp.jsx)("div", {
+           className: "DamageFeedbackArcs"
+ ... (252 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L26-L117` → after: `L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/272.js#L450) · [Before (L26-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/272.js#L26-L117)

```diff
-       const Ex = "object" === typeof xx && null !== xx ? xx.stored : null;
-       return "string" === typeof Ex ? Ex : null
-     }
-   },
-   37690: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       c: () => Bx,
-       e: () => rx,
-       g: () => vx
-     });
-     var Kx = Hx(5694);
-     async function rx(xx, Ex, Hx) {
-       let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
-       const vx = Bx(await xx.getItem(Kx.e, Ex));
-       if (null === vx || rx()) return null;
-       const ox = await xx.getItem(Kx.g, Ex);
- ... (76 more removed lines; see GitHub link above)
+       return Math.max(0, Math.min(1, pp))
```

#### 5. `bundles/bloxd.io/chunks/js/272.js` (Changed code · before: `L121-L457` → after: `L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cfR454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-fb0bc6bb354a41e2ce2e31b44d113e183770a071cc159addd416a170227e74cf) · [After (L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/272.js#L454) · [Before (L121-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/272.js#L121-L457)

```diff
-       if (null === xx || "player" === Ex || !Zx(xx)) return xx;
-       const Hx = {
-         ...xx
-       };
-       return xx.textureOverrides && (Hx.textureOverrides = Sx(xx.textureOverrides, vx, "texture")), xx.modelOverrides && (Hx.modelOverrides = Sx(xx.modelOverrides, vx, "model")), xx.skyBoxes && (Hx.skyBoxes = Sx(xx.skyBoxes, Bx, "sky")), xx.customCss && (Hx.customCss = function(x … [truncated]
-         const Ex = xx => Sx(xx, (xx => "string" === typeof xx && !Px(xx)), "CSS"),
-           {
-             fontFaces: Hx,
-             classStyles: Kx
-           } = Yx(xx) ? xx : {},
-           rx = {};
-         for (const [vx, Bx] of Object.entries(Yx(Kx) ? Kx : {})) rx[vx] = Ex(Bx);
-         return {
-           fontFaces: (Array.isArray(Hx) ? Hx : []).map(Ex),
-           classStyles: rx
-         }
- ... (321 more removed lines; see GitHub link above)
+       const gp = pp.indexOf(op); - 1 !== gp && pp.splice(gp, 1)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/273.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/273.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325)

#### 1. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L4-L16` → after: `L4-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L4-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/273.js#L4-L30) · [Before (L4-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/273.js#L4-L16)

```diff
-   37712: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       b: () => jx,
-       d: () => Zx,
-       g: () => Sx,
-       j: () => Bx,
-       l: () => ox,
-       m: () => vx,
-       o: () => Yx,
-       q: () => hx,
-       s: () => Px,
-       u: () => fx,
-       v: () => px
+   38252: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       MAX_BLOCK_ID: () => Zp,
+       armourReductionOf: () => Yp,
+       clipSizeOf: () => Hp,
+       creativeAltNames: () => Bo,
+       creativeCategoryOf: () => oo,
+       creativeItemCategories: () => Dp,
+       creativeItemCategoryIcons: () => ap,
+       creativeItemIds: () => po,
+       dashImpulseOf: () => xp,
+       descriptionOf: () => Gp,
+       displayNameOf: () => cp,
+       dropsNothing: () => hp,
+       enchantmentPerksOf: () => Kp,
+       gunTypeOf: () => Ep,
+ ... (11 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L18-L22` → after: `L32-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L32-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/273.js#L32-L58) · [Before (L18-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/273.js#L18-L22)

```diff
-     const Kx = 1179937895,
-       rx = 1313821514;
-     class vx extends Error {
-       constructor(xx) {
-         super(`GLB refused: it ${xx}`), this.reason = xx, this.name = "GlbRefused"
+     const Zp = 8826,
+       Tp = "''WL&M3GT%cM)MK$YE1aM2'I+F+O_*c^*=%'%%%%%%%K>F>%%)K=H=%%[*W5_5['[R$ZW$S%[X&NH&L5C$W$5,KS&%]]&I%^Z&NM&b7TK$Y6G,Y>%M%M7P6$WD%Vc$LZ$OY$%+Q[&;S$/G$N&W%F$W%F$S$N&G'.F$c%`'1+%)41(1(+49$(2=b$/`N,RN,K/CO-%%%HK1Q0EC$O(''P`&O$%-%%^R2-*)&%;NV/ZT%IT%3XM$%%%%%_U$%b73.%%`-T-%%%%%%L … [truncated]
+       zp = "S-$SW$$R&$KX2$)$'$)$4$)$X*$I6$-$%$%$ZT1$OU1$%%%$]5$b7$JY4$%$%$%$%$%$%$%$%$%$)$N+$EG&$ZT%$IT%$3$XM$$%$%$%$%$%$Z1$Y[$$GP1$'$'$'$-&+&%&)&4&1&(&1*(*+&4&9&$&(&2&=&E$&'&%&%&%&1%_%$LG4$%$D.$$$Uc&$S$$S$$S$$S$$S$$S$$S$&S$&S$$S$$S$$S$$S$$S$$S$$S$$^1$S$$]I($%$M/$+$N-$%$Z$$%$I6$3 … [truncated]
+       Op = "Crafting Table|Cauldron|Sign|Iron Nugget|Gold Nugget|Diamond Nugget|Moonstone Nugget|Iron Ingot|Gold Ingot|Draugr Knight Sword|Cooked Potato|Cooked Beef|Raw Lamb|Cooked Lamb|Gold Watermelon Stag Antlers|Bear Fur|Cave Golem Eye|Frost Golem Eye|Draugr Knight Heart|Fur B … [truncated]
+       Dp = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"],
+       ap = {
+         building: "Stone Bricks",
+         colours: "Magenta Wool",
+         nature: "Grass Block",
+         decoration: "Lantern",
+         utility: "Workbench",
+         tools: "Iron Pickaxe",
+         combat: "Iron Sword",
+         food: "Apple",
+         mobs: "Pig Spawn Orb",
+         materials: "Iron Bar",
+ ... (11 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L25-L27` → after: `L61-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L61-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/273.js#L61-L68) · [Before (L25-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/273.js#L25-L27)

```diff
-     class Bx extends Error {
-       constructor(xx) {
-         super(xx), this.name = "GlbError"
+ 
+     function jp(pp, op, gp) {
+       const Zp = bp(pp);
+       let Tp = null,
+         zp = [];
+       return pp => {
+         const Op = Zp(pp);
+         if (0 !== Op) return null === Tp && (Tp = op.split(Ip.p), zp = new Array(Tp.length)), zp[Op - 1] ??= gp(Tp[Op - 1])
```

#### 4. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L30-L33` → after: `L71-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L71-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/273.js#L71-L73) · [Before (L30-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/273.js#L30-L33)

```diff
-     class ox extends Bx {
-       constructor(xx, Ex, Hx) {
-         super(`fetching ${xx} failed: ${0===Ex?Hx:`${Ex} ${Hx}`}`), this.status = Ex
-       }
+ 
+     function qp(pp) {
+       return pp
```

#### 5. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L37` → after: `L77-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L77-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/273.js#L77-L88) · [Before (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/273.js#L37)

```diff
-       return Reflect.get(xx, "scene")
+       return pp === Ip.e ? null : (0, Ip.z)(pp)
+     }
+     const ip = jp("T$$#&#$T'#$F$#$$%$B#$>#$##=$$1$.)$*#$(&$)#)$N$#$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$+##$&#$$%$*/$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$T$&$($$$*$(#$$1$$1$$1$$1$$1$$1$$)$$)$$)$$)$$)$*)$N2#$.($$1$$)$T$$$,#$4#$)##$V'#$)#[$$+#$#$($$'#%$&$$N)*$4#$ … [truncated]
+       Up = jp("$J$#$&$$F&$23$$J$$$A$$c$$,^'$&H2$$'$$'$$0$*9$$R$#49$$($$&$$%$$$#,C(##$$#$&U)#$#$$($B+#2R$$1#7$%#+$6#$$)$J$O$#*-$1#M1$$a$$&'#%$&)$$4$.&$(;$*%$$$$$#$$#$,Z/$$T&$&V$$$Z-$###$%/V$O$$&2$*5#X$#$V%.$&2$&#$*&$$5$$E$#c2R1$&$$cc$c]$$$R%$*G=$]/=$2:$J5-$b*#G$$*T+$+#%$+##$#4+#+# … [truncated]
+       rp = new Map,
+       dp = new Map;
+     let Vp = -1;
+ 
+     function vp(pp, op, gp) {
+       Vp !== (0, Bp.i)() && (Vp = (0, Bp.i)(), rp.clear(), dp.clear());
+       let Zp = pp.get(op);
+       return void 0 === Zp && (Zp = gp(), void 0 !== Zp && pp.set(op, Zp)), Zp
```

#### 6. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L39-L40` → after: `L90-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L90-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/273.js#L90-L103) · [Before (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/273.js#L39-L40)

```diff
-     const cx = 5130562,
-       Tx = "is not a binary glTF 2.0 file";
+     const Sp = jp("_$^V+###Y$#b'#%$=%/#I'%##7%))+%[%(#%9##%)(#%9(#%?(I$%'('%%('%%('%%('%#(%%%('%%('%%('%#(%%%('%#('%%('%%('%%('%%('%#(%%#(%%#(%%%('%#(%%%(#%I%##%%)M&%A)A%A)b&%b&(Q.%)(#%)(W%%#(1%#(-%#(#%#(Q$%#(G(%/(#%1('%I%$O&%+$+&3(-$%%+$+&3(-$%%+$+&3(-$%%+$+&3(-$?&#%#$3(-$+&#%#$ … [truncated]
+       Rp = jp("J,##O$##$#%/$#%/$#%/$-%9$1%#$)%A$#%b&$1%-$[+%S%$%%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%9$M2#+%-$#%/$#%/$#%/$#%%$-&/$-%+$9%3$-%E$$b%%I%$A%#$%%=$b(&-$-&#%/$#%/$#%/$#%%$-&)%'$-%#$7%M'$E+%#$%%#$?%K)$5%#$-&#%%$#%+$#%/$#%/$#%/$#%%$-&Q$%#$-& … [truncated]
+       Fp = jp(".CE,#%#%#%#%#%#%#%#%%%#%#%#%%%#%#%#", "30|20|16|1|2|5|7|12|8|100|21|24|22|75", Number),
+       Ap = jp("&]W+#####%####################$#%#,#%#####,%&#)#,#.#%#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1$HD$'#*#/#,#&$8'#*#/#,#&$8'#*#/#,#&$8'#*#/#,#&$1'#*# … [truncated]
+       yp = jp("$NY,#######%#$J&($<($<($<($A($7($7($7(", "18|20|22|25|28", Number),
+       sp = jp(">CE,#%#)$)%9$", "none|sniper", qp),
+       Jp = jp("*CE,#%#%#%#%$%#)&%(%%%$%%)$)'%&", "semi_automatic|submachine|rifle|pistol|shotgun", qp),
+       Lp = bp("]%X_+#c&M.$4E2$44$44$44$49$4/$4/$4/$"),
+       kp = bp("$a&#$9$Z$K?$&;$$[($(c($6Y&$$)$$$$&G%$*$$$*$(V*$Z$V$$$#$$#$&+$$#$$%$$$$$$$$$$&$$$#$$($,E0$$T&$&V$$D$`-$(%$6*$$%$T$M$$$L%$6;$$$$$2$$W:$*D^%$$N%$BB$BB$BB$BB$BB$BB$BB$BB$BB$BB$BB$2O'$2*$2*$2*$2*$2*$2*$2*$2*$2*$:*$0=$&^$$$N$$(Q$$$]$$.#$&6$$K%$:.$*I$$*&$*S+$V$,$H&&$"),
+       Mp = jp("$PW+#######%#$ZD$$#%#&#'%(#$#%#&#'%(#$#%#&#'%(#$#%#&#'%(#$#%#&#'%(#$#%#&#'%($]$(.1($'(.1($'(.1($'(.1($2(.+($((.+($((.+($((.+($C&($@$", "1|2|3|4|5", (pp => "" === pp ? null : Number(pp))),
+       np = jp("$F(#$%$$&#$)%$)%$0$$,$$%$$&$$6$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$@$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$'$$I$%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$.#$'&$'&$'&$'&$'&$'&$'&$'&$'&$'&$' … [truncated]
+       Xp = jp(",^V+####$/#+#+###+#4####1+##S(+$$#2A#$H%#$%0$%0$%0$%0$%0$%0$%0$%0$%0$U.0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0:C/(:.($Y$$#&#'#(#*++#0$%0&&(&$($$$#&#'#(#*++#0$%0&&(&$($$$#&#'#(#*++#0$%0&&(&$($$$#&#'#(#*++#0$%0&&(&$(?+$#(#0$%0&&(&#(,#+$#(#0$%0&&(&#(,#+$#(#0$%0 … [truncated]
+       mp = jp(",$#0#$-#-$&#%2#%(#$$$$'%B$##%b$&)$$#$#%A&$&#)%,$%#$#%$&%###%:#$$$$##$%)$%%#)$1).)$$#)$))%$#)$%$$&)B%&#)#&$%&$%&$%&$%&$%&$%&$%&$%&$%&$%&$%&$%&$%&$%&$%&$%$$'$&#$$%%$/)$))$))$))$))$))$))$))$))$))$))$))$))$))$))$))&)$#)$%%#$,#%2%%($$$*$$#%#$#)$1)$1)$1)$1)$1)$1)$))$))$) … [truncated]
+       Wp = jp("$b&#$R)#$)%$)%$)%$)%$1%$)%$)%$)%$)%$)%$)%$)%$)%$)%$_7%$'%$'%$'%$'%$'%$'%$-%$'%$'%$'%$'%$'%$'%$'%$a$#$T%%$)%$)%$)%$)%$1%$)%$)%$)%$)%$)%$)%$)%$)%$)%$>#B#'$V$&4%'$%'6%'$)#$b%#$%)$G$%$'%$'%$'%$'%$'%$'%$-%$'%$'%$'%$'%$'%$'%$'%$'%$'%$'%$'%$'%$'%$'%$-%$'%$'%$'%$'%$'%$'%$' … [truncated]
```

#### 7. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L43-L89` → after: `L106-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L106-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/273.js#L106-L110) · [Before (L43-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/273.js#L43-L89)

```diff
-       var Ex;
-       const Hx = xx instanceof Uint8Array ? xx : new Uint8Array(xx),
-         Bx = function(xx) {
-           const Ex = new DataView(xx.buffer, xx.byteOffset, xx.byteLength);
-           if (xx.byteLength < 20 || Ex.getUint32(0, !0) !== Kx || 2 !== Ex.getUint32(4, !0)) return null;
-           const Hx = Math.min(Ex.getUint32(8, !0), xx.byteLength),
-             vx = Ex.getUint32(12, !0);
-           if (Ex.getUint32(16, !0) !== rx || 20 + vx > Hx) return null;
-           let Bx;
-           try {
-             Bx = JSON.parse((new TextDecoder).decode(xx.subarray(20, 20 + vx)))
-           } catch {
-             return null
-           }
-           return "object" === typeof Bx && null !== Bx ? {
-             json: Bx,
- ... (31 more removed lines; see GitHub link above)
+       const op = ip(pp);
+       return null !== op ? op : vp(rp, pp, (() => {
+         const op = (0, Bp.f)(pp);
+         return void 0 === op ? void 0 : (0, Ip.D)(op)
+       }))
```

#### 8. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L93-L99` → after: `L114-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L114-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/273.js#L114-L118) · [Before (L93-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/273.js#L93-L99)

```diff
-       const Ex = xx.slice(xx.indexOf(",") + 1),
-         Hx = Uint8Array.fromBase64;
-       if (Hx) return Hx(Ex).buffer;
-       const Kx = atob(Ex),
-         rx = new Uint8Array(Kx.length);
-       for (let vx = 0; vx < Kx.length; vx++) rx[vx] = Kx.charCodeAt(vx);
-       return rx.buffer
+       const op = Up(pp);
+       return null !== op ? op : vp(dp, pp, (() => {
+         var op;
+         return null !== (op = (0, Ip.B)(cp(pp))) && void 0 !== op ? op : void 0
+       }))
```

#### 9. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L101-L110` → after: `L120-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L120-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/273.js#L120-L122) · [Before (L101-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/273.js#L101-L110)

```diff
-     async function Px(xx) {
-       if (xx.startsWith("data:")) return hx(xx);
-       const Ex = await fetch(xx);
-       if (!Ex.ok) throw new ox(xx, Ex.status, Ex.statusText);
-       try {
-         return await Ex.arrayBuffer()
-       } catch (Hx) {
-         if (Hx instanceof TypeError) throw new ox(xx, 0, `its download was cut off: ${Hx.message}`);
-         throw Hx
-       }
+ 
+     function wp(pp) {
+       return Sp(pp)
```

#### 10. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L167-L240` → after: `L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/273.js#L126) · [Before (L167-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/273.js#L167-L240)

```diff
-       const Ex = new DataView(xx.buffer, xx.byteOffset, xx.byteLength);
-       let Hx = 0;
-       const Kx = () => {
-           if (Hx >= xx.byteLength) throw new RangeError("past the stream");
-           return xx[Hx++]
-         },
-         rx = () => {
-           if (Hx + 4 > xx.byteLength) throw new RangeError("past the stream");
-           const Kx = Ex.getUint32(Hx, !0);
-           return Hx += 4, Kx
-         },
-         px = () => {
-           let xx = 0;
-           for (let Ex = 0; Ex < 35; Ex += 7) {
-             const Hx = Kx();
-             if (xx += (127 & Hx) * 2 ** Ex, 0 === (128 & Hx)) return xx
- ... (58 more removed lines; see GitHub link above)
+       return Rp(pp)
```

#### 11. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L243-L264` → after: `L129-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L129-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/273.js#L129-L130) · [Before (L243-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/273.js#L243-L264)

```diff
-     function hx(xx, Ex, Hx) {
-       var Kx, rx;
-       if (null === (Kx = null === (rx = xx.extensionsUsed) || void 0 === rx ? void 0 : rx.includes("KHR_draco_mesh_compression")) || void 0 === Kx || !Kx) return null;
-       for (const jx of null !== (vx = xx.meshes) && void 0 !== vx ? vx : []) {
-         var vx;
-         for (const Kx of jx.primitives) {
-           var Bx, ox, fx, cx, Tx, hx;
-           const rx = null === (Bx = Kx.extensions) || void 0 === Bx ? void 0 : Bx.KHR_draco_mesh_compression;
-           if ("object" !== typeof rx || null === rx) continue;
-           const vx = null === (ox = xx.bufferViews) || void 0 === ox ? void 0 : ox[rx.bufferView];
-           if (null === Ex || void 0 === vx) return Px;
-           const jx = null !== (fx = vx.byteOffset) && void 0 !== fx ? fx : 0,
-             Yx = px(Ex.subarray(jx, jx + vx.byteLength));
-           if (null === Yx && !Hx) continue;
-           const Sx = null !== (cx = xx.accessors) && void 0 !== cx ? cx : [],
-             dx = null === (Tx = Sx[Kx.attributes.POSITION]) || void 0 === Tx ? void 0 : Tx.count,
- ... (6 more removed lines; see GitHub link above)
+     function Hp(pp) {
+       return Fp(pp)
```

#### 12. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L270-L271` → after: `L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/273.js#L134) · [Before (L270-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/273.js#L270-L271)

```diff
-       var Ex;
-       return null !== (Ex = xx.name) && void 0 !== Ex ? Ex : xx.fromFolderName || xx.id
+       return Ap(pp)
```

#### 13. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L274-L275` → after: `L137-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L137-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/273.js#L137-L138) · [Before (L274-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/273.js#L274-L275)

```diff
-     function Yx(xx, Ex, Hx) {
-       return `Texture pack "${xx}": model "${Ex}" was not loaded because it ${Hx}. The default model is used instead.`
+     function xp(pp) {
+       return yp(pp)
```

#### 14. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L278-L297` → after: `L141-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L141-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/273.js#L141-L180) · [Before (L278-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/273.js#L278-L297)

```diff
-     function Sx(xx, Ex, Hx) {
-       let {
-         strictDraco: vx = !1
-       } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
-       const Bx = {};
-       for (const [ox, fx] of Object.entries(Ex)) {
-         let Ex;
-         if (fx.startsWith("data:")) try {
-           const xx = new Uint8Array((0, rx.q)(fx));
-           if (Ex = (0, Kx.d)(xx), null === Ex) {
-             const {
-               json: Hx,
-               bin: Kx
-             } = (0, rx.v)(xx);
-             Ex = hx(Hx, Kx, vx)
-           }
- ... (4 more removed lines; see GitHub link above)
+     function Qp(pp) {
+       return sp(pp)
+     }
+ 
+     function Ep(pp) {
+       return Jp(pp)
+     }
+ 
+     function hp(pp) {
+       return 0 !== kp(pp)
+     }
+ 
+     function tp(pp) {
+       return Mp(pp)
+     }
+ 
+ ... (24 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/273.js` (Changed code · before: `L303-L307` → after: `L190-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-8143f3622ffb04b52efdc0dfb9f8652e0d3cf5d832aae90ef8b72ec5d7159325) · [After (L190-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/273.js#L190-L231) · [Before (L303-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/273.js#L303-L307)

```diff
-       const Hx = Object.keys(Ex);
-       if (0 === Hx.length) return null;
-       if (1 === Hx.length) return Yx(xx, Hx[0], Ex[Hx[0]]);
-       const Kx = Hx.map((xx => `"${xx}" ${Ex[xx]}`)).join("; ");
-       return `Texture pack "${xx}": ${Hx.length} models were not loaded (${Kx}). The default models are used instead.`
+       var gp;
+       return 0 !== ((null !== (gp = Wp(pp)) && void 0 !== gp ? gp : 0) & op)
+     }
+ 
+     function Zo(pp) {
+       return go(pp, Ip.b.OnlyInSearch)
+     }
+ 
+     function To(pp) {
+       return go(pp, Ip.b.OnlyInCategory)
+     }
+ 
+     function zo(pp) {
+       return go(pp, Ip.b.DevOnly)
+     }
+ 
+ ... (26 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/274.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/274.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3)

#### 1. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L4` → after: `L4-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L4-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/274.js#L4-L254) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/274.js#L4)

```diff
-   37709: (xx, Ex, Hx) => {
+   40615: (pp, op, gp) => {
+     gp.d(op, {
+       b: () => Rp,
+       c: () => Fp,
+       g: () => yp
+     });
+     var Zp = gp(40600),
+       Tp = gp(6216),
+       zp = gp(40619),
+       Op = gp(6225);
+     const Dp = new(gp(40621).d)(new URL(gp.p + gp.u(44), gp.b), {
+       name: "figurePictureWorker",
+       type: "module"
+     });
+     var ap = gp(1190),
+       Bp = gp(106);
+ ... (235 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L7-L8` → after: `L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/274.js#L257) · [Before (L7-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/274.js#L7-L8)

```diff
-       g: () => Fx,
-       h: () => Dx
+       f: () => Bp
```

#### 3. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L10` → after: `L259-L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L259-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/274.js#L259-L523) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/274.js#L10)

```diff
-     var Kx = Hx(37712);
+     var Zp = gp(2073),
+       Tp = gp(38399);
+ 
+     function zp(pp) {
+       var op;
+       return {
+         ...Tp.c.store,
+         yaw: Tp.c.store.yaw + (null !== (op = Zp.d[pp].previewYaw) && void 0 !== op ? op : 0)
+       }
+     }
+ 
+     function Op(pp, op) {
+       pp instanceof Promise ? pp.then(op).catch((pp => {
+         console.error("Couldn't open the preview", pp)
+       })) : op(pp)
+     }
+ ... (249 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L12-L21` → after: `L525-L528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L525-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/274.js#L525-L528) · [Before (L12-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/274.js#L12-L21)

```diff
-         fileBytes: 4194304,
-         vertices: 65535,
-         indices: 196608,
-         accessorElements: 196608,
-         primitives: 64,
-         nodes: 128,
-         meshes: 64,
-         materials: 8,
-         images: 8,
-         imageSide: 1024
+       wait: function(pp) {
+         return new Promise((op => {
+           setTimeout(op, pp)
+         }))
```

#### 5. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L23-L212` → after: `L530-L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L530-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/274.js#L530-L592) · [Before (L23-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/274.js#L23-L212)

```diff
-       vx = {
-         items: 1024,
-         perFile: 1024,
-         surfaces: 256,
-         few: 64,
-         bounds: 16,
-         attributeMembers: 32
-       },
-       Bx = 1048576,
-       ox = "is not a binary glTF 2.0 file",
-       fx = "loads data from outside the file",
-       cx = new Set(["KHR_draco_mesh_compression", "KHR_materials_unlit", "KHR_texture_transform", "KHR_materials_specular", "KHR_materials_ior", "KHR_materials_anisotropy"]),
-       Tx = {
-         POSITION: "VEC3",
-         NORMAL: "VEC3",
-         TEXCOORD_0: "VEC2",
- ... (174 more removed lines; see GitHub link above)
+       stallMs: 2e4
+     };
+     class Tp {
+       constructor(pp) {
+         let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+           gp = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Zp;
+         this.url = pp, this.options = op, this.timing = gp, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = pp
+       }
+       ready() {
+         if (null === this.fetched) {
+           const pp = new AbortController;
+           this.fetchAbort = pp, this.fetched = this.fetchWithRetries(pp.signal).then((op => (this.fetchAbort === pp && (this.fetchAbort = null), op)))
+         }
+         return this.fetched
+       }
+       cancel() {
+ ... (47 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/274.js` (Changed code · before: `L214-L394` → after: `L594-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3R594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-55324bedea79be5cc3f28dcb36c61ab0776a908e63b78933313dffc93f19a3b3) · [After (L594-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/274.js#L594-L598) · [Before (L214-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/274.js#L214-L394)

```diff
-           if (null !== (px = xx.animations) && void 0 !== px && px.length) return "has animations";
-           if (null !== (Yx = xx.skins) && void 0 !== Yx && Yx.length) return "uses skins";
-           const Ox = null !== (Gx = xx.buffers) && void 0 !== Gx ? Gx : [];
-           for (const [Kx, rx] of Ox.entries()) {
-             if (void 0 !== rx.uri) return fx;
-             if (Kx > 0 || !Ex) return ox
-           }
-           for (const [Kx, rx] of(null !== (Wx = xx.bufferViews) && void 0 !== Wx ? Wx : []).entries()) {
-             var Wx;
-             if (!nx(xx, Ex, Kx) || !Qx(rx)) return ox
-           }
-           const ix = null !== (Dx = xx.accessors) && void 0 !== Dx ? Dx : [];
-           for (const Kx of ix) {
-             if (void 0 !== Kx.sparse) return "uses sparse accessors";
-             const Ex = Number.isInteger(Kx.count) ? Sx(Kx.count, rx.accessorElements, "elements in an accessor") : null;
-             if (Ex) return Ex;
- ... (165 more removed lines; see GitHub link above)
+         } catch {
+           return !1
+         } finally {
+           clearTimeout(Zp), op.removeEventListener("abort", zp)
+         }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/275.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/275.js` (54 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a)

#### 1. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L5-L6614` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/275.js#L4) · [Before (L5-L6614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/275.js#L5-L6614)

```diff
-   41010: (xx, Ex, Hx) => {
-     function Kx() {
-       return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
-     }
- 
-     function rx(xx) {
-       return xx instanceof Uint8Array && (!Kx() || !Buffer.isBuffer(xx))
-     }
- 
-     function vx(xx) {
-       return xx instanceof ArrayBuffer
-     }
- 
-     function Bx(xx) {
-       return !!Kx() && Buffer.isBuffer(xx)
-     }
- ... (6594 more removed lines; see GitHub link above)
+   41209: (pp, op, gp) => {
```

#### 2. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L6619-L6693` → after: `L8-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L8-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/275.js#L8-L26) · [Before (L6619-L6693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/275.js#L6619-L6693)

```diff
-     var Kx = Hx(41168);
-     const rx = new Uint8Array(0);
-     class vx {
-       constructor(xx, Ex, Hx, Kx) {
-         let vx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : -1,
-           Bx = arguments.length > 5 ? arguments[5] : void 0,
-           ox = arguments.length > 6 ? arguments[6] : void 0;
-         if (this.data = xx, this.type = Ex, this.timestamp = Hx, this.duration = Kx, this.sequenceNumber = vx, xx === rx && void 0 === Bx) throw new Error("Internal error: byteLength must be explicitly provided when constructing metadata-only packets.");
-         if (void 0 === Bx && (Bx = xx.byteLength), !(xx instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
-         if ("key" !== Ex && "delta" !== Ex) throw new TypeError('type must be either "key" or "delta".');
-         if (!Number.isFinite(Hx)) throw new TypeError("timestamp must be a number.");
-         if (!Number.isFinite(Kx) || Kx < 0) throw new TypeError("duration must be a non-negative number.");
-         if (!Number.isFinite(vx)) throw new TypeError("sequenceNumber must be a number.");
-         if (!Number.isInteger(Bx) || Bx < 0) throw new TypeError("byteLength must be a non-negative integer.");
-         if (void 0 !== ox && ("object" !== typeof ox || !ox)) throw new TypeError("sideData, when provided, must be an object.");
-         if (void 0 !== ox?.alpha && !(ox.alpha instanceof Uint8Array)) throw new TypeError("sideData.alpha, when provided, must be a Uint8Array.");
- ... (59 more removed lines; see GitHub link above)
+     var Zp = gp(64),
+       Tp = gp(5545);
+ 
+     function zp(pp, op, gp) {
+       const zp = (0, Zp.useRef)(null),
+         {
+           width: Op,
+           height: Dp
+         } = (0, Tp.c)(pp);
+       (0, Zp.useEffect)((() => {
+         const gp = op(pp.current);
+         return zp.current = gp, () => {
+           gp.close(), zp.current = null
+         }
+       }), [pp, op]), (0, Zp.useEffect)((() => {
+         Op <= 0 || Dp <= 0 || zp.current.resize(Op, Dp)
+ ... (3 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L6696` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/275.js#L29) · [Before (L6696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/275.js#L6696)

```diff
-   41242: (xx, Ex, Hx) => {
+   41184: (pp, op, gp) => {
```

#### 4. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L6698-L6702` → after: `L31-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L31-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/275.js#L31-L33) · [Before (L6698-L6702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/275.js#L6698-L6702)

```diff
-       b: () => Xx,
-       f: () => Px,
-       j: () => kx,
-       k: () => yx,
-       m: () => ax
+       c: () => bp,
+       e: () => lp,
+       i: () => ap
```

#### 5. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L6704-L6755` → after: `L35-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L35-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/275.js#L35-L44) · [Before (L6704-L6755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/275.js#L6704-L6755)

```diff
-     var Kx = Hx(41168),
-       rx = Hx(41197),
-       vx = function(xx, Ex, Hx) {
-         if (null !== Ex && void 0 !== Ex) {
-           if ("object" !== typeof Ex && "function" !== typeof Ex) throw new TypeError("Object expected.");
-           var Kx, rx;
-           if (Hx) {
-             if (!Symbol.asyncDispose) throw new TypeError("Symbol.asyncDispose is not defined.");
-             Kx = Ex[Symbol.asyncDispose]
-           }
-           if (void 0 === Kx) {
-             if (!Symbol.dispose) throw new TypeError("Symbol.dispose is not defined.");
-             Kx = Ex[Symbol.dispose], Hx && (rx = Kx)
-           }
-           if ("function" !== typeof Kx) throw new TypeError("Object not disposable.");
-           rx && (Kx = function() {
- ... (36 more removed lines; see GitHub link above)
+     var Zp = gp(41198),
+       Tp = gp(41189);
+ 
+     function zp(pp, op) {
+       let [gp, Zp, Tp] = pp;
+       return [0, .5, 1].map((pp => ({
+         timeFraction: pp,
+         rotation: {
+           oO: "catmull-rom-spline",
+           point: [gp, Zp, Tp + (.5 === pp ? op : 0)]
```

#### 6. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L6757-L6772` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/275.js#L46) · [Before (L6757-L6772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/275.js#L6757-L6772)

```diff
-       }("function" === typeof SuppressedError ? SuppressedError : function(xx, Ex, Hx) {
-         var Kx = new Error(Hx);
-         return Kx.name = "SuppressedError", Kx.error = xx, Kx.suppressed = Ex, Kx
-       });
-     (0, Kx.uc)();
-     let ox = -1 / 0,
-       fx = -1 / 0,
-       cx = null;
-     "undefined" !== typeof FinalizationRegistry && (cx = new FinalizationRegistry((xx => {
-       const Ex = performance.now();
-       "video" === xx.type ? (Ex - ox >= 1e3 && (rx.d._error("A VideoSample was garbage collected without first being closed. For proper resource management, make sure to call close() on all your VideoSamples as soon as you're done using them."), ox = Ex), "undefined" !== typeof V … [truncated]
-     })));
-     class Tx {
-       constructor() {
-         this._referenceCount = 0, this._lastAllocationBuffer = null
-       }
+       })))
```

#### 7. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L6774-L7063` → after: `L48-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L48-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/275.js#L48-L59) · [Before (L6774-L7063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/275.js#L6774-L7063)

```diff
-     const px = ["I420", "I420P10", "I420P12", "I420A", "I420AP10", "I420AP12", "I422", "I422P10", "I422P12", "I422A", "I422AP10", "I422AP12", "I444", "I444P10", "I444P12", "I444A", "I444AP10", "I444AP12", "NV12", "RGBA", "RGBX", "BGRA", "BGRX"],
-       hx = new Set(px);
-     class Px {
-       get codedWidth() {
-         return this.visibleRect.width
-       }
-       get codedHeight() {
-         return this.visibleRect.height
-       }
-       get displayWidth() {
-         return this.rotation % 180 === 0 ? this.squarePixelWidth : this.squarePixelHeight
-       }
-       get displayHeight() {
-         return this.rotation % 180 === 0 ? this.squarePixelHeight : this.squarePixelWidth
-       }
-       get microsecondTimestamp() {
- ... (274 more removed lines; see GitHub link above)
+ 
+     function Op(pp, op, gp) {
+       return {
+         ez: 3200,
+         loop: !0,
+         Kz: {
+           Root: {
+             timeline: [0, .5, 1].map((pp => ({
+               timeFraction: pp,
+               position: {
+                 oO: "catmull-rom-spline",
+                 point: [0, .5 === pp ? .18 : 0, 0]
```

#### 8. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L7065-L7260` → after: `L61-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L61-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/275.js#L61-L73) · [Before (L7065-L7260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/275.js#L7065-L7260)

```diff
-               Kx && (rx[Ex + 3] = 255)
-             }
-         }
-         return cx
-       }
-       toVideoFrame() {
-         if (this._closed) throw new Error("VideoSample is closed.");
-         if ((0, Kx.K)(null !== this._data), this._data instanceof Tx) {
-           if (null === this.format) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if format is null.");
-           const xx = this._data.getDataPlanes();
-           if ((0, Kx.Sb)(xx)) throw new Error("Cannot convert a VideoSampleResource-backed VideoSample to VideoFrame if getDataPlanes() returns a promise.");
-           const Ex = xx.reduce(((xx, Ex) => xx + Ex.data.byteLength), 0),
-             Hx = new Uint8Array(Ex);
-           let rx = 0;
-           const vx = [];
-           for (const Kx of xx) Hx.set(Kx.data, rx), vx.push(rx), rx += Kx.data.byteLength;
- ... (180 more removed lines; see GitHub link above)
+             })))
+           },
+           HeadMesh: {
+             timeline: [0, .25, .75, 1].map((pp => ({
+               timeFraction: pp,
+               rotation: {
+                 oO: "catmull-rom-spline",
+                 point: [0, .25 === pp ? .12 : .75 === pp ? -.12 : 0, 0]
+               }
+             })))
+           },
+           ArmLeftMesh: {
+             timeline: zp(pp, gp)
```

#### 9. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L7262-L7266` → after: `L75-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L75-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/275.js#L75-L77) · [Before (L7262-L7266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/275.js#L7262-L7266)

```diff
-           alpha: xx.alpha ?? "keep"
-         };
-         for (const Px of Zx) {
-           let xx = Px(this, hx);
-           if ((0, Kx.Sb)(xx) && (xx = await xx), null !== xx) return xx
+           ArmRightMesh: {
+             timeline: zp(op, -gp)
+           }
```

#### 10. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L7310-L7324` → after: `L81-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L81-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/275.js#L81-L109) · [Before (L7310-L7324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/275.js#L7310-L7324)

```diff
-     const Zx = [],
-       jx = [];
-     let Yx = 0;
-     const Sx = (xx, Ex) => {
-       for (const Kx of jx)
-         if (Kx.canvas.width === xx && Kx.canvas.height === Ex) return Kx.age = Yx++, {
-           canvas: Kx.canvas,
-           context: Kx.context,
-           isNew: !1
-         };
-       let Hx;
-       if ("undefined" !== typeof OffscreenCanvas) Hx = new OffscreenCanvas(xx, Ex);
-       else {
-         if ("undefined" === typeof window || "undefined" === typeof document) throw new Error("Cannot transform VideoSamples in this environment. Either run in an environment with OffscreenCanvas or HTMLCanvasElement, or supply a custom VideoSample transformer using registerVideo … [truncated]
-         Hx = document.createElement("canvas"), Hx.width = xx, Hx.height = Ex
+     const Dp = Op([0, 0, 0], [0, 0, 0], .07),
+       ap = (0, Tp.d)((0, Zp.h)(Dp), "mobIdle"),
+       Bp = Op([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
+       Ip = Op([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
+       lp = (0, Tp.d)((0, Zp.h)(Bp), "gunReady"),
+       bp = (0, Tp.d)((0, Zp.h)(Ip), "gunAimed")
+   },
+   38399: (pp, op, gp) => {
+     gp.d(op, {
+       c: () => zp
+     });
+     const Zp = {
+         yaw: .61 * Math.PI,
+         pitch: Math.PI / 2.05,
+         radius: 30,
+         target: [0, 0, 0]
+ ... (13 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L7326-L7338` → after: `L111-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L111-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/275.js#L111-L140) · [Before (L7326-L7338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/275.js#L7326-L7338)

```diff
-       const rx = Hx.getContext("2d", {
-         alpha: !0,
-         willReadFrequently: !1
-       });
-       if (!rx) throw new Error("The '2d' canvas context is required to transform VideoSamples. Register a custom transformer using registerVideoSampleTransformer to work around this limitation.");
-       return jx.length >= 3 && jx.splice((0, Kx.G)(jx, (xx => xx.age)), 1), jx.push({
-         canvas: Hx,
-         context: rx,
-         age: Yx++
-       }), {
-         canvas: Hx,
-         context: rx,
-         isNew: !0
+   },
+   41189: (pp, op, gp) => {
+     gp.d(op, {
+       d: () => Tp,
+       h: () => zp
+     });
+     const Zp = new WeakMap;
+ 
+     function Tp(pp, op) {
+       return Zp.set(pp, op), pp
+     }
+ 
+     function zp(pp) {
+       var op;
+       return null !== (op = Zp.get(pp)) && void 0 !== op ? op : null
+     }
+ ... (14 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L7340` → after: `L142-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L142-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/275.js#L142-L148) · [Before (L7340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/275.js#L7340)

```diff
-     };
+     }
+ 
+     function Op(pp, op) {
+       pp instanceof Promise ? pp.then(op).catch((pp => {
+         console.error("Couldn't open the preview", pp)
+       })) : op(pp)
+     }
```

#### 13. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L7343-L7353` → after: `L151-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L151-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/275.js#L151-L153) · [Before (L7343-L7353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/275.js#L7343-L7353)

```diff
-         if (void 0 !== xx) {
-           if (!xx || "object" !== typeof xx) throw new TypeError("init.colorSpace, when provided, must be an object.");
-           const Ex = Object.keys(Kx.g);
-           if (null != xx.primaries && !Ex.includes(xx.primaries)) throw new TypeError(`init.colorSpace.primaries, when provided, must be one of ${Ex.join(", ")}.`);
-           const Hx = Object.keys(Kx.y);
-           if (null != xx.transfer && !Hx.includes(xx.transfer)) throw new TypeError(`init.colorSpace.transfer, when provided, must be one of ${Hx.join(", ")}.`);
-           const rx = Object.keys(Kx.r);
-           if (null != xx.matrix && !rx.includes(xx.matrix)) throw new TypeError(`init.colorSpace.matrix, when provided, must be one of ${rx.join(", ")}.`);
-           if (null != xx.fullRange && "boolean" !== typeof xx.fullRange) throw new TypeError("init.colorSpace.fullRange, when provided, must be a boolean.")
-         }
-         this.primaries = xx?.primaries ?? null, this.transfer = xx?.transfer ?? null, this.matrix = xx?.matrix ?? null, this.fullRange = xx?.fullRange ?? null
+         this.opened = null, this.view = null, this.size = null, this.closed = !1, Op(pp, (pp => {
+           this.closed ? pp.close() : (this.opened = pp, null !== this.size && pp.resize(this.size.width, this.size.height), null !== this.view && pp.show(this.view))
+         }))
```

#### 14. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L7355-L7361` → after: `L155-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L155-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/275.js#L155-L157) · [Before (L7355-L7361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/275.js#L7355-L7361)

```diff
-       toJSON() {
-         return {
-           primaries: this.primaries,
-           transfer: this.transfer,
-           matrix: this.matrix,
-           fullRange: this.fullRange
-         }
+       show(pp) {
+         var op;
+         this.view = pp, null === (op = this.opened) || void 0 === op || op.show(pp)
```

#### 15. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L7363-L7372` → after: `L159-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L159-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/275.js#L159-L161) · [Before (L7363-L7372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/275.js#L7363-L7372)

```diff
-     }
-     const Gx = xx => "undefined" !== typeof VideoFrame && xx instanceof VideoFrame,
-       ux = (xx, Ex, Hx) => {
-         const rx = Math.min(xx.left, Ex),
-           vx = Math.min(xx.top, Hx),
-           Bx = Math.min(xx.width, Ex - rx),
-           ox = Math.min(xx.height, Hx - vx);
-         return (0, Kx.K)(Bx >= 0), (0, Kx.K)(ox >= 0), {
-           left: rx,
-           top: vx,
+       resize(pp, op) {
+         var gp;
+         this.size = {
```

#### 16. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L7375-L7579` → after: `L164-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L164-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/275.js#L164-L168) · [Before (L7375-L7579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/275.js#L7375-L7579)

```diff
-         }
-       },
-       ax = (xx, Ex) => {
-         if (!xx || "object" !== typeof xx) throw new TypeError(Ex + "crop, when provided, must be an object.");
-         if (!Number.isInteger(xx.left) || xx.left < 0) throw new TypeError(Ex + "crop.left must be a non-negative integer.");
-         if (!Number.isInteger(xx.top) || xx.top < 0) throw new TypeError(Ex + "crop.top must be a non-negative integer.");
-         if (!Number.isInteger(xx.width) || xx.width < 0) throw new TypeError(Ex + "crop.width must be a non-negative integer.");
-         if (!Number.isInteger(xx.height) || xx.height < 0) throw new TypeError(Ex + "crop.height must be a non-negative integer.")
-       },
-       Rx = xx => {
-         if (!xx || "object" !== typeof xx) throw new TypeError("options must be an object.");
-         if (void 0 !== xx.colorSpace && !["display-p3", "srgb"].includes(xx.colorSpace)) throw new TypeError("options.colorSpace, when provided, must be 'display-p3' or 'srgb'.");
-         if (void 0 !== xx.format && "string" !== typeof xx.format) throw new TypeError("options.format, when provided, must be a string.");
-         if (void 0 !== xx.layout) {
-           if (!Array.isArray(xx.layout)) throw new TypeError("options.layout, when provided, must be an array.");
-           for (const Ex of xx.layout) {
- ... (189 more removed lines; see GitHub link above)
+         }, null === (gp = this.opened) || void 0 === gp || gp.resize(pp, op)
+       }
+       close() {
+         var pp;
+         this.closed = !0, null === (pp = this.opened) || void 0 === pp || pp.close(), this.opened = null
```

#### 17. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L7590-L7609` → after: `L173-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L173-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/275.js#L173-L174) · [Before (L7590-L7609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/275.js#L7590-L7609)

```diff
-         if (this._closed = !1, lx(xx)) {
-           if (null === xx.format) throw new TypeError("AudioData with null format is not supported.");
-           this._data = xx, this.format = xx.format, this.sampleRate = xx.sampleRate, this.numberOfFrames = xx.numberOfFrames, this.numberOfChannels = xx.numberOfChannels, this.timestamp = xx.timestamp / 1e6, this.duration = xx.numberOfFrames / xx.sampleRate
-         } else if (xx instanceof Fx) {
-           if (this._data = xx, xx._referenceCount++, this.format = xx.getFormat(), !Dx.has(this.format)) throw new TypeError("getFormat() must return an AudioSampleFormat.");
-           if (this.sampleRate = xx.getSampleRate(), !Number.isInteger(this.sampleRate) || this.sampleRate <= 0) throw new TypeError("getSampleRate() must return a positive integer.");
-           if (this.numberOfFrames = xx.getNumberOfFrames(), !Number.isInteger(this.numberOfFrames) || this.numberOfFrames < 0) throw new TypeError("getNumberOfFrames() must return a non-negative integer.");
-           if (this.numberOfChannels = xx.getNumberOfChannels(), !Number.isInteger(this.numberOfChannels) || this.numberOfChannels <= 0) throw new TypeError("getNumberOfChannels() must return a positive integer.");
-           if (this.timestamp = xx.getTimestamp(), !Number.isFinite(this.timestamp)) throw new TypeError("getTimestamp() must return a finite number.");
-           this.duration = this.numberOfFrames / this.sampleRate
-         } else {
-           if (!xx || "object" !== typeof xx) throw new TypeError("Invalid AudioDataInit: must be an object.");
-           if (!Dx.has(xx.format)) throw new TypeError("Invalid AudioDataInit: invalid format.");
-           if (!Number.isFinite(xx.sampleRate) || xx.sampleRate <= 0) throw new TypeError("Invalid AudioDataInit: sampleRate must be > 0.");
-           if (!Number.isInteger(xx.numberOfChannels) || 0 === xx.numberOfChannels) throw new TypeError("Invalid AudioDataInit: numberOfChannels must be an integer > 0.");
-           if (!Number.isFinite(xx?.timestamp)) throw new TypeError("init.timestamp must be a number.");
- ... (4 more removed lines; see GitHub link above)
+         this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(pp).then((pp => pp.ready)), Op(pp, (pp => {
+           if (this.closed) pp.close();
```

#### 18. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L7611-L7612` → after: `L176-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L176-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/275.js#L176-L178) · [Before (L7611-L7612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/275.js#L7611-L7612)

```diff
-             if (!ArrayBuffer.isView(xx.data)) throw new TypeError("Invalid AudioDataInit: data is not a BufferSource.");
-             Hx = new Uint8Array(xx.data.buffer, xx.data.byteOffset, xx.data.byteLength)
+             this.opened = pp, null !== this.size && pp.resize(...this.size);
+             for (const [op, gp] of this.cosmetics) pp.setCosmetic(op, gp);
+             null !== this.armour && pp.setArmour(this.armour), this.still && pp.setStill(!0), this.parked && pp.setParked(!0)
```

#### 19. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L7614-L7621` → after: `L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/275.js#L180) · [Before (L7614-L7621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/275.js#L7614-L7621)

```diff
-           const Kx = this.numberOfFrames * this.numberOfChannels * qx(this.format);
-           if (Hx.byteLength < Kx) throw new TypeError("Invalid AudioDataInit: insufficient data size.");
-           this._data = Hx
-         }
-         cx?.register(this, {
-           type: "audio",
-           data: this._data
-         }, this)
+         }))
```

#### 20. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L7623-L7639` → after: `L182-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L182-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/275.js#L182-L183) · [Before (L7623-L7639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/275.js#L7623-L7639)

```diff
-       allocationSize(xx) {
-         if (!xx || "object" !== typeof xx) throw new TypeError("options must be an object.");
-         if (!Number.isInteger(xx.planeIndex) || xx.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
-         if (void 0 !== xx.format && !Dx.has(xx.format)) throw new TypeError("Invalid format.");
-         if (void 0 !== xx.frameOffset && (!Number.isInteger(xx.frameOffset) || xx.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
-         if (void 0 !== xx.frameCount && (!Number.isInteger(xx.frameCount) || xx.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
-         if (this._closed) throw new Error("AudioSample is closed.");
-         const Ex = xx.format ?? this.format,
-           Hx = xx.frameOffset ?? 0;
-         if (Hx >= this.numberOfFrames) throw new RangeError("frameOffset out of range");
-         const Kx = void 0 !== xx.frameCount ? xx.frameCount : this.numberOfFrames - Hx;
-         if (Kx > this.numberOfFrames - Hx) throw new RangeError("frameCount out of range");
-         const rx = qx(Ex),
-           vx = gx(Ex);
-         if (vx && xx.planeIndex >= this.numberOfChannels) throw new RangeError("planeIndex out of range");
-         if (!vx && 0 !== xx.planeIndex) throw new RangeError("planeIndex out of range");
- ... (1 more removed lines; see GitHub link above)
+       get dev() {
+         return this.opened.dev
```

#### 21. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L7641-L7738` → after: `L185-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L185-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/275.js#L185-L187) · [Before (L7641-L7738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/275.js#L7641-L7738)

```diff
-       copyTo(xx, Ex) {
-         if (!(0, Kx.Ab)(xx)) throw new TypeError("destination must be an ArrayBuffer or an ArrayBuffer view.");
-         if (!Ex || "object" !== typeof Ex) throw new TypeError("options must be an object.");
-         if (!Number.isInteger(Ex.planeIndex) || Ex.planeIndex < 0) throw new TypeError("planeIndex must be a non-negative integer.");
-         if (void 0 !== Ex.format && !Dx.has(Ex.format)) throw new TypeError("Invalid format.");
-         if (void 0 !== Ex.frameOffset && (!Number.isInteger(Ex.frameOffset) || Ex.frameOffset < 0)) throw new TypeError("frameOffset must be a non-negative integer.");
-         if (void 0 !== Ex.frameCount && (!Number.isInteger(Ex.frameCount) || Ex.frameCount < 0)) throw new TypeError("frameCount must be a non-negative integer.");
-         if (this._closed) throw new Error("AudioSample is closed.");
-         const {
-           format: Hx,
-           frameCount: rx,
-           frameOffset: vx
-         } = Ex;
-         let {
-           planeIndex: Bx
-         } = Ex, ox = this.format;
- ... (82 more removed lines; see GitHub link above)
+       isReady() {
+         var pp, op;
+         return null !== (pp = null === (op = this.opened) || void 0 === op ? void 0 : op.isReady()) && void 0 !== pp && pp
```

#### 22. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L7740-L7757` → after: `L189-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L189-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/275.js#L189-L191) · [Before (L7740-L7757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/275.js#L7740-L7757)

```diff
-       clone() {
-         if (this._closed) throw new Error("AudioSample is closed.");
-         if (this._data instanceof Fx) {
-           const xx = new Xx(this._data);
-           return xx.setTimestamp(this.timestamp), xx
-         }
-         if (lx(this._data)) {
-           const xx = new Xx(this._data.clone());
-           return xx.setTimestamp(this.timestamp), xx
-         }
-         return new Xx({
-           format: this.format,
-           sampleRate: this.sampleRate,
-           numberOfFrames: this.numberOfFrames,
-           numberOfChannels: this.numberOfChannels,
-           timestamp: this.timestamp,
- ... (2 more removed lines; see GitHub link above)
+       setCosmetic(pp, op) {
+         var gp;
+         this.cosmetics.set(pp, op), null === (gp = this.opened) || void 0 === gp || gp.setCosmetic(pp, op)
```

#### 23. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L7759-L7791` → after: `L193-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L193-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/275.js#L193-L195) · [Before (L7759-L7791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/275.js#L7759-L7791)

```diff
-       trim(xx) {
-         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.numberOfFrames;
-         if (!Number.isInteger(xx) || xx < 0) throw new TypeError("startFrame must be a non-negative integer.");
-         if (!Number.isInteger(Ex) || Ex < 0) throw new TypeError("endFrame must be a non-negative integer.");
-         if (xx > this.numberOfFrames) throw new RangeError("startFrame out of range.");
-         if (Ex > this.numberOfFrames) throw new RangeError("endFrame out of range.");
-         if (Ex < xx) throw new RangeError("endFrame must not be less than startFrame.");
-         if (this._closed) throw new Error("AudioSample is closed.");
-         const Hx = Ex - xx,
-           Kx = qx(this.format);
-         let rx;
-         if (gx(this.format)) {
-           const Ex = Hx * Kx;
-           if (rx = new Uint8Array(Ex * this.numberOfChannels), Hx > 0)
-             for (let Kx = 0; Kx < this.numberOfChannels; Kx++) this.copyTo(rx.subarray(Kx * Ex, (Kx + 1) * Ex), {
-               planeIndex: Kx,
- ... (17 more removed lines; see GitHub link above)
+       setNametag(pp) {
+         var op;
+         null === (op = this.opened) || void 0 === op || op.setNametag(pp)
```

#### 24. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L7793-L7794` → after: `L197-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L197-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/275.js#L197-L199) · [Before (L7793-L7794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/275.js#L7793-L7794)

```diff
-       close() {
-         this._closed || (cx?.unregister(this), this._data instanceof Fx ? (this._data._referenceCount--, 0 === this._data._referenceCount && this._data.close()) : lx(this._data) ? this._data.close() : this._data = new Uint8Array(0), this._closed = !0)
+       playEmote(pp) {
+         var op;
+         null === (op = this.opened) || void 0 === op || op.playEmote(pp)
```

#### 25. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L7796-L7805` → after: `L201-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L201-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/275.js#L201-L203) · [Before (L7796-L7805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/275.js#L7796-L7805)

```diff
-       toAudioData() {
-         if (this._closed) throw new Error("AudioSample is closed.");
-         return this._data instanceof Fx ? this._createAudioDataFromData() : lx(this._data) ? this._data.timestamp === this.microsecondTimestamp ? this._data.clone() : this._createAudioDataFromData() : new AudioData({
-           format: this.format,
-           sampleRate: this.sampleRate,
-           numberOfFrames: this.numberOfFrames,
-           numberOfChannels: this.numberOfChannels,
-           timestamp: this.microsecondTimestamp,
-           data: this._data.buffer instanceof ArrayBuffer ? this._data.buffer : this._data.slice()
-         })
+       setArmour(pp) {
+         var op;
+         this.armour = pp, null === (op = this.opened) || void 0 === op || op.setArmour(pp)
```

#### 26. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L7807-L7842` → after: `L205-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L205-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/275.js#L205-L207) · [Before (L7807-L7842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/275.js#L7807-L7842)

```diff
-       _createAudioDataFromData() {
-         if (gx(this.format)) {
-           const xx = this.allocationSize({
-               planeIndex: 0,
-               format: this.format
-             }),
-             Ex = new ArrayBuffer(xx * this.numberOfChannels);
-           for (let Hx = 0; Hx < this.numberOfChannels; Hx++) this.copyTo(new Uint8Array(Ex, Hx * xx, xx), {
-             planeIndex: Hx,
-             format: this.format
-           });
-           return new AudioData({
-             format: this.format,
-             sampleRate: this.sampleRate,
-             numberOfFrames: this.numberOfFrames,
-             numberOfChannels: this.numberOfChannels,
- ... (20 more removed lines; see GitHub link above)
+       setParked(pp) {
+         var op;
+         this.parked = pp, null === (op = this.opened) || void 0 === op || op.setParked(pp)
```

#### 27. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L7844-L7859` → after: `L209-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L209-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/275.js#L209-L211) · [Before (L7844-L7859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/275.js#L7844-L7859)

```diff
-       toAudioBuffer() {
-         if (this._closed) throw new Error("AudioSample is closed.");
-         const xx = new AudioBuffer({
-             numberOfChannels: this.numberOfChannels,
-             length: this.numberOfFrames,
-             sampleRate: this.sampleRate
-           }),
-           Ex = new Float32Array(this.allocationSize({
-             planeIndex: 0,
-             format: "f32-planar"
-           }) / 4);
-         for (let Hx = 0; Hx < this.numberOfChannels; Hx++) this.copyTo(Ex, {
-           planeIndex: Hx,
-           format: "f32-planar"
-         }), xx.copyToChannel(Ex, Hx);
-         return xx
+       setStill(pp) {
+         var op;
+         this.still = pp, null === (op = this.opened) || void 0 === op || op.setStill(pp)
```

#### 28. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L7861-L7865` → after: `L213-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L213-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/275.js#L213-L215) · [Before (L7861-L7865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/275.js#L7861-L7865)

```diff
-       setTimestamp(xx) {
-         if (!Number.isFinite(xx)) throw new TypeError("newTimestamp must be a number.");
-         this.timestamp = xx
-       } [Symbol.dispose]() {
-         this.close()
+       setOrbit(pp) {
+         var op;
+         null === (op = this.opened) || void 0 === op || op.setOrbit(pp)
```

#### 29. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L7867-L7887` → after: `L217-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L217-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/275.js#L217-L219) · [Before (L7867-L7887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/275.js#L7867-L7887)

```diff
-       static * _fromAudioBuffer(xx, Ex) {
-         if (!(xx instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
-         const Hx = xx.numberOfChannels,
-           Kx = xx.sampleRate,
-           rx = xx.length,
-           vx = Math.floor(24e4 / Hx);
-         let Bx = 0,
-           ox = rx;
-         for (; ox > 0;) {
-           const rx = Math.min(vx, ox),
-             fx = new Float32Array(Hx * rx);
-           for (let Ex = 0; Ex < Hx; Ex++) xx.copyFromChannel(fx.subarray(Ex * rx, (Ex + 1) * rx), Ex, Bx);
-           yield new Xx({
-             format: "f32-planar",
-             sampleRate: Kx,
-             numberOfFrames: rx,
- ... (5 more removed lines; see GitHub link above)
+       resetCamera() {
+         var pp;
+         null === (pp = this.opened) || void 0 === pp || pp.resetCamera()
```

#### 30. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L7889-L7912` → after: `L221-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L221-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/275.js#L221-L223) · [Before (L7889-L7912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/275.js#L7889-L7912)

```diff
-       static fromAudioBuffer(xx, Ex) {
-         if (!(xx instanceof AudioBuffer)) throw new TypeError("audioBuffer must be an AudioBuffer.");
-         const Hx = xx.numberOfChannels,
-           Kx = xx.sampleRate,
-           rx = xx.length,
-           vx = Math.floor(24e4 / Hx);
-         let Bx = 0,
-           ox = rx;
-         const fx = [];
-         for (; ox > 0;) {
-           const rx = Math.min(vx, ox),
-             cx = new Float32Array(Hx * rx);
-           for (let Ex = 0; Ex < Hx; Ex++) xx.copyFromChannel(cx.subarray(Ex * rx, (Ex + 1) * rx), Ex, Bx);
-           const Tx = new Xx({
-             format: "f32-planar",
-             sampleRate: Kx,
- ... (8 more removed lines; see GitHub link above)
+       setZoom(pp) {
+         var op;
+         null === (op = this.opened) || void 0 === op || op.setZoom(pp)
```

#### 31. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L7914-L8068` → after: `L225-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L225-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/275.js#L225-L227) · [Before (L7914-L8068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/275.js#L7914-L8068)

```diff
-     }
-     const qx = xx => {
-         switch (xx) {
-           case "u8":
-           case "u8-planar":
-             return 1;
-           case "s16":
-           case "s16-planar":
-             return 2;
-           case "s32":
-           case "s32-planar":
-           case "f32":
-           case "f32-planar":
-             return 4;
-           default:
-             throw new Error("Unknown AudioSampleFormat")
- ... (139 more removed lines; see GitHub link above)
+       async untilDrawn(pp) {
+         var op;
+         await this.ready, await (null === (op = this.opened) || void 0 === op ? void 0 : op.untilDrawn(pp))
```

#### 32. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L8070-L8083` → after: `L229-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L229-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/275.js#L229-L231) · [Before (L8070-L8083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/275.js#L8070-L8083)

```diff
-   },
-   41205: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       e: () => Bx,
-       g: () => cx,
-       i: () => vx,
-       j: () => fx
-     });
-     const Kx = /(?:(.+?)\n)?((?:\d{2}:)?\d{2}:\d{2}.\d{3})\s+-->\s+((?:\d{2}:)?\d{2}:\d{2}.\d{3})/g,
-       rx = /^WEBVTT(.|\n)*?\n{2}/,
-       vx = /<(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})>/g;
-     class Bx {
-       constructor(xx) {
-         this.preambleText = null, this.preambleEmitted = !1, this.options = xx
+       resize() {
+         for (var pp, op = arguments.length, gp = new Array(op), Zp = 0; Zp < op; Zp++) gp[Zp] = arguments[Zp];
+         this.size = gp, null === (pp = this.opened) || void 0 === pp || pp.resize(...gp)
```

#### 33. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L8085-L8117` → after: `L233-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L233-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/275.js#L233-L235) · [Before (L8085-L8117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/275.js#L8085-L8117)

```diff
-       parse(xx) {
-         let Ex;
-         if (xx = xx.replaceAll("\r\n", "\n").replaceAll("\r", "\n"), Kx.lastIndex = 0, !this.preambleText) {
-           if (!rx.test(xx)) throw new Error("WebVTT preamble incorrect.");
-           Ex = Kx.exec(xx);
-           const Hx = xx.slice(0, Ex?.index ?? xx.length).trimEnd();
-           if (!Hx) throw new Error("No WebVTT preamble provided.");
-           this.preambleText = Hx, Ex && (xx = xx.slice(Ex.index), Kx.lastIndex = 0)
-         }
-         for (; Ex = Kx.exec(xx);) {
-           const Hx = xx.slice(0, Ex.index),
-             rx = Ex[1],
-             vx = Ex.index + Ex[0].length,
-             Bx = xx.indexOf("\n", vx) + 1,
-             ox = xx.slice(vx, Bx).trim();
-           let cx = xx.indexOf("\n\n", vx); - 1 === cx && (cx = xx.length);
- ... (17 more removed lines; see GitHub link above)
+       close() {
+         var pp;
+         this.closed = !0, null === (pp = this.opened) || void 0 === pp || pp.close(), this.opened = null
```

#### 34. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L8120-L8145` → after: `L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/275.js#L238) · [Before (L8120-L8145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/275.js#L8120-L8145)

```diff
-     const ox = /(?:(\d{2}):)?(\d{2}):(\d{2}).(\d{3})/,
-       fx = xx => {
-         const Ex = ox.exec(xx);
-         if (!Ex) throw new Error("Expected match.");
-         return 36e5 * Number(Ex[1] || "0") + 6e4 * Number(Ex[2]) + 1e3 * Number(Ex[3]) + Number(Ex[4])
-       },
-       cx = xx => {
-         const Ex = Math.floor(xx / 36e5),
-           Hx = Math.floor(xx % 36e5 / 6e4),
-           Kx = Math.floor(xx % 6e4 / 1e3),
-           rx = xx % 1e3;
-         return Ex.toString().padStart(2, "0") + ":" + Hx.toString().padStart(2, "0") + ":" + Kx.toString().padStart(2, "0") + "." + rx.toString().padStart(3, "0")
-       }
-   },
-   41213: (xx, Ex, Hx) => {
-     var Kx;
- ... (10 more removed lines; see GitHub link above)
+     const Bp = new class {
```

#### 35. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L8147-L8150` → after: `L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/275.js#L240) · [Before (L8147-L8150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/275.js#L8147-L8150)

```diff
-         super(...arguments), this._writerAcquired = !1, this._monotonicity = null, this.onwrite = null
-       }
-       _setMonotonicity(xx) {
-         !1 !== this._monotonicity && (this._monotonicity = xx)
+         this.host = null, this.makeDefault = null
```

#### 36. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L8152-L8156` → after: `L242-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L242-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/275.js#L242-L243) · [Before (L8152-L8156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/275.js#L8152-L8156)

```diff
-       _dispatchWrite(xx, Ex) {
-         this.onwrite?.(xx, Ex), this._emit("write", {
-           start: xx,
-           end: Ex
-         })
+       setHost(pp) {
+         this.host = pp
```

#### 37. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L8158-L8177` → after: `L245-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L245-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/275.js#L245-L246) · [Before (L8158-L8177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/275.js#L8158-L8177)

```diff
-       slice(xx) {
-         if (!Number.isInteger(xx) || xx < 0) throw new TypeError("offset must be a non-negative integer.");
-         return new px(this, xx)
-       }
-     }
-     const ox = 65536,
-       fx = 2 ** 32;
-     class cx extends Bx {
-       constructor() {
-         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-         if (super(), this.buffer = null, this._maxPos = 0, !xx || "object" !== typeof xx) throw new TypeError("BufferTarget options, when provided, must be an object.");
-         if (void 0 !== xx.onFinalize && "function" !== typeof xx.onFinalize) throw new TypeError("options.onFinalize, when provided, must be a function.");
-         if (this._options = xx, this._supportsResize = "resize" in new ArrayBuffer(0), this._supportsResize) try {
-           this._buffer = new ArrayBuffer(ox, {
-             maxByteLength: fx
-           })
- ... (4 more removed lines; see GitHub link above)
+       setDefaultHost(pp) {
+         this.makeDefault = pp
```

#### 38. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L8179-L8189` → after: `L248-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L248-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/275.js#L248-L251) · [Before (L8179-L8189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/275.js#L8179-L8189)

```diff
-       _ensureSize(xx) {
-         let Ex = this._buffer.byteLength;
-         for (; Ex < xx;) Ex *= 2;
-         if (Ex !== this._buffer.byteLength) {
-           if (Ex > fx) throw new Error("ArrayBuffer exceeded maximum size of 4294967296 bytes. Please consider using another target.");
-           if (this._supportsResize) this._buffer.resize(Ex);
-           else {
-             const xx = new ArrayBuffer(Ex),
-               Hx = new Uint8Array(xx);
-             Hx.set(this._bytes, 0), this._buffer = xx, this._bytes = Hx
-           }
+       current() {
+         if (null === this.host) {
+           if (null === this.makeDefault) throw new Error("no preview host");
+           this.host = this.makeDefault()
```

#### 39. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L8192-L8198` → after: `L255-L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L255-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/275.js#L255-L256) · [Before (L8192-L8198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/275.js#L8192-L8198)

```diff
-       _start() {}
-       _write(xx, Ex) {
-         this._ensureSize(Ex + xx.byteLength), this._bytes.set(xx, Ex), this._maxPos = Math.max(this._maxPos, Ex + xx.byteLength), this._dispatchWrite(Ex, Ex + xx.byteLength)
-       }
-       async _flush() {}
-       async _finalize() {
-         this.buffer = this._buffer.slice(0, this._maxPos), this._options.onFinalize && await this._options.onFinalize(this.buffer), this._emit("finalized")
+       openMob(pp) {
+         return new Dp(this.current().openMob(pp))
```

#### 40. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L8200-L8202` → after: `L258-L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L258-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/275.js#L258-L259) · [Before (L8200-L8202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/275.js#L8200-L8202)

```diff
-       async _close() {}
-       _getSlice(xx, Ex) {
-         return this._bytes.slice(xx, Ex)
+       openPet(pp) {
+         return new Dp(this.current().openPet(pp))
```

#### 41. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L8204-L8218` → after: `L261-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L261-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/275.js#L261-L262) · [Before (L8204-L8218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/275.js#L8204-L8218)

```diff
-     }
-     class Tx extends Bx {
-       _start() {}
-       _write(xx, Ex) {
-         this._dispatchWrite(Ex, Ex + xx.byteLength)
-       }
-       async _flush() {}
-       async _finalize() {
-         this._emit("finalized")
-       }
-       async _close() {}
-     }
-     class px extends Bx {
-       constructor(xx, Ex) {
-         super(), this._baseTarget = xx, this._offset = Ex
+       openMobLineup(pp) {
+         return new Dp(this.current().openMobLineup(pp))
```

#### 42. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L8220-L8222` → after: `L264-L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L264-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/275.js#L264-L265) · [Before (L8220-L8222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/275.js#L8220-L8222)

```diff
-       _start() {}
-       _write(xx, Ex) {
-         this._baseTarget._write(xx, this._offset + Ex), this._dispatchWrite(Ex, Ex + xx.byteLength)
+       client() {
+         return this.current().client
```

#### 43. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L8224-L8225` → after: `L267-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L267-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/275.js#L267-L268) · [Before (L8224-L8225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/275.js#L8224-L8225)

```diff
-       _flush() {
-         return this._baseTarget._flush()
+       sharesCharacter() {
+         return !0 === this.current().sharesCharacter
```

#### 44. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L8227-L8238` → after: `L270-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L270-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/275.js#L270-L271) · [Before (L8227-L8238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/275.js#L8227-L8238)

```diff
-       async _finalize() {
-         this._emit("finalized")
-       }
-       async _close() {}
-       _setMonotonicity(xx) {
-         super._setMonotonicity(xx), this._baseTarget._setMonotonicity(xx)
-       }
-     }
-     class hx {
-       constructor(xx, Ex) {
-         if (this.rootPath = xx, this.getTarget = Ex, "string" !== typeof xx) throw new TypeError("rootPath must be a string.");
-         if ("function" !== typeof Ex) throw new TypeError("getTarget must be a function.")
+       openCharacter(pp, op) {
+         return new ap(this.current().openCharacter(pp, op))
```

#### 45. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L8242` → after: `L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/275.js#L275) · [Before (L8242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/275.js#L8242)

```diff
-   41203: (xx, Ex, Hx) => {
+   38382: (pp, op, gp) => {
```

#### 46. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L8244-L8250` → after: `L277-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L277-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/275.js#L277-L279) · [Before (L8244-L8250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/275.js#L8244-L8250)

```diff
-       e: () => Kx
-     });
-     const Kx = "Mediabunny v1.61.3"
-   },
-   41209: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       c: () => rx
+       c: () => Zp.d,
+       f: () => Op,
+       j: () => Zp.f
```

#### 47. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L8252` → after: `L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/275.js#L281) · [Before (L8252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/275.js#L8252)

```diff
-     var Kx = Hx(41168);
+     var Zp = gp(38390);
```

#### 48. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L8254-L8265` → after: `L283-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L283-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/275.js#L283-L284) · [Before (L8254-L8265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/275.js#L8254-L8265)

```diff
-       constructor(xx, Ex) {
-         if (this.finalized = !1, this.started = !1, this.pos = 0, this.trackedWrites = null, this.trackedStart = -1, this.trackedEnd = -1, xx._writerAcquired) throw new Error("Can't have multiple Writers for the same Target.");
-         this.target = xx, xx._setMonotonicity(Ex), xx._writerAcquired = !0
-       }
-       start() {
-         (0, Kx.K)(!this.started), this.target._start(), this.started = !0
-       }
-       write(xx) {
-         (0, Kx.K)(this.started && !this.finalized), this.maybeTrackWrites(xx), this.target._write(xx, this.pos), this.pos += xx.byteLength
-       }
-       seek(xx) {
-         this.pos = xx
+       constructor(pp) {
+         this.load = pp, this.loaded = null, this.loading = null
```

#### 49. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L8267-L8268` → after: `L286-L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L286-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/275.js#L286-L289) · [Before (L8267-L8268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/275.js#L8267-L8268)

```diff
-       getPos() {
-         return this.pos
+       run(pp) {
+         return null !== this.loaded ? pp(this.loaded) : (this.loading ??= this.load().then((pp => (this.loaded = pp, pp)), (pp => {
+           throw this.loading = null, pp
+         })), this.loading.then(pp))
```

#### 50. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L8270-L8271` → after: `L291-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L291-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/275.js#L291-L294) · [Before (L8270-L8271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/275.js#L8270-L8271)

```diff
-       async flush() {
-         return (0, Kx.K)(this.started && !this.finalized), this.target._flush()
+     }
+     class zp {
+       constructor() {
+         this.client = "js", this.sharesCharacter = !0, this.mobScene = new Tp((() => Promise.all([gp.e(132), gp.e(97), gp.e(98), gp.e(101), gp.e(100), gp.e(102), gp.e(99), gp.e(344), gp.e(320), gp.e(319), gp.e(104), gp.e(241), gp.e(130), gp.e(308), gp.e(247), gp.e(155), gp.e(208) … [truncated]
```

#### 51. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L8273-L8274` → after: `L296-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L296-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/275.js#L296-L297) · [Before (L8273-L8274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/275.js#L8273-L8274)

```diff
-       async finalize() {
-         (0, Kx.K)(this.started && !this.finalized), await this.target._finalize(), this.finalized = !0
+       openMob(pp) {
+         return this.mobScene.run((op => op.openMobPreview(pp)))
```

#### 52. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L8276-L8290` → after: `L299-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L299-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/275.js#L299-L300) · [Before (L8276-L8290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/275.js#L8276-L8290)

```diff
-       maybeTrackWrites(xx) {
-         if (!this.trackedWrites) return;
-         let Ex = this.getPos();
-         if (Ex < this.trackedStart) {
-           if (Ex + xx.byteLength <= this.trackedStart) return;
-           xx = xx.subarray(this.trackedStart - Ex), Ex = 0
-         }
-         const Hx = Ex + xx.byteLength - this.trackedStart;
-         let Kx = this.trackedWrites.byteLength;
-         for (; Kx < Hx;) Kx *= 2;
-         if (Kx !== this.trackedWrites.byteLength) {
-           const xx = new Uint8Array(Kx);
-           xx.set(this.trackedWrites, 0), this.trackedWrites = xx
-         }
-         this.trackedWrites.set(xx, Ex - this.trackedStart), this.trackedEnd = Math.max(this.trackedEnd, Ex + xx.byteLength)
+       openPet(pp) {
+         return this.mobScene.run((op => op.openPetPreview(pp)))
```

#### 53. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L8292-L8293` → after: `L302-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L302-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/275.js#L302-L303) · [Before (L8292-L8293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/275.js#L8292-L8293)

```diff
-       startTrackingWrites() {
-         this.trackedWrites = new Uint8Array(1024), this.trackedStart = this.getPos(), this.trackedEnd = this.trackedStart
+       openMobLineup(pp) {
+         return this.mobScene.run((op => op.openMobLineupPreview(pp)))
```

#### 54. `bundles/bloxd.io/chunks/js/275.js` (Changed code · before: `L8295-L8302` → after: `L305-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758aR305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-3d5ad1b459855a55e84a626ab2a73103b2e62959e6670c592e93835e2598758a) · [After (L305-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/275.js#L305-L306) · [Before (L8295-L8302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/275.js#L8295-L8302)

```diff
-       stopTrackingWrites() {
-         if (!this.trackedWrites) throw new Error("Internal error: Can't get tracked writes since nothing was tracked.");
-         const xx = {
-           data: this.trackedWrites.subarray(0, this.trackedEnd - this.trackedStart),
-           start: this.trackedStart,
-           end: this.trackedEnd
-         };
-         return this.trackedWrites = null, xx
+       openCharacter(pp, op) {
+         return this.characterScene.run((gp => gp.openCharacterPreview(pp, op)))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/276.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/276.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6)

#### 1. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/276.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/276.js#L4)

```diff
-   43653: (xx, Ex, Hx) => {
+   67839: (pp, op, gp) => {
```

#### 2. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/276.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/276.js#L6)

```diff
-       default: () => vx
+       MobPreview: () => lp
```

#### 3. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L8-L9` → after: `L8-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/276.js#L8-L14) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/276.js#L8-L9)

```diff
-     var Kx = Hx(39733),
-       rx = Hx.n(Kx);
+     var Zp = gp(64),
+       Tp = gp(1396),
+       zp = gp.n(Tp),
+       Op = gp(41209),
+       Dp = gp(38382),
+       ap = gp(41184),
+       Bp = gp(1620);
```

#### 4. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L11-L12` → after: `L16-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/276.js#L16-L17) · [Before (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/276.js#L11-L12)

```diff
-     function vx() {
-       return rx()('/*! For license information please see replayMoments.worker.7b4f77c1.worker.js.LICENSE.txt */\n(()=>{var xx={11:(xx,Ex,Hx)=>{var Kx=Hx(16),rx=Hx(27);xx.exports={Protocol:Kx.Service,assemble:Kx.assembleProtocol},rx.copyOwnProperties(Kx,xx.exports)},16:(xx,Ex,Hx) … [truncated]
+     function Ip(pp) {
+       return Dp.j.openMob(pp)
```

#### 5. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L15-L24` → after: `L38-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L38-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/276.js#L38-L196) · [Before (L15-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/276.js#L15-L24)

```diff
-   39733: xx => {
-     xx.exports = function(xx, Ex, Hx, Kx) {
-       var rx = self || window;
-       try {
-         try {
-           var vx;
-           try {
-             vx = new rx.Blob([xx])
-           } catch (cx) {
-             (vx = new(rx.BlobBuilder || rx.WebKitBlobBuilder || rx.MozBlobBuilder || rx.MSBlobBuilder)).append(xx), vx = vx.getBlob()
+   41209: (pp, op, gp) => {
+     gp.d(op, {
+       e: () => zp
+     });
+     var Zp = gp(64),
+       Tp = gp(5545);
+ 
+     function zp(pp, op, gp) {
+       const zp = (0, Zp.useRef)(null),
+         {
+           width: Op,
+           height: Dp
+         } = (0, Tp.c)(pp);
+       (0, Zp.useEffect)((() => {
+         const gp = op(pp.current);
+         return zp.current = gp, () => {
+ ... (143 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L26-L31` → after: `L198-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L198-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/276.js#L198-L269) · [Before (L26-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/276.js#L26-L31)

```diff
-           var Bx = rx.URL || rx.webkitURL,
-             ox = Bx.createObjectURL(vx),
-             fx = new rx[Ex](ox, Hx);
-           return Bx.revokeObjectURL(ox), fx
-         } catch (cx) {
-           return new rx[Ex]("data:application/javascript,".concat(encodeURIComponent(xx)), Hx)
+         }))
+       }
+       get dev() {
+         return this.opened.dev
+       }
+       isReady() {
+         var pp, op;
+         return null !== (pp = null === (op = this.opened) || void 0 === op ? void 0 : op.isReady()) && void 0 !== pp && pp
+       }
+       setCosmetic(pp, op) {
+         var gp;
+         this.cosmetics.set(pp, op), null === (gp = this.opened) || void 0 === gp || gp.setCosmetic(pp, op)
+       }
+       setNametag(pp) {
+         var op;
+         null === (op = this.opened) || void 0 === op || op.setNametag(pp)
+ ... (56 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/276.js` (Changed code · before: `L33-L35` → after: `L271-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-5d460e1bdb8ab5539fe91ab6489b5cebef06c588574614f9da5cb8423d27e6b6) · [After (L271-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/276.js#L271-L277) · [Before (L33-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/276.js#L33-L35)

```diff
-       } catch (cx) {
-         if (!Kx) throw Error("Inline worker is not supported");
-         return new rx[Ex](Kx, Hx)
+         return this.host
+       }
+       openMob(pp) {
+         return new Dp(this.current().openMob(pp))
+       }
+       openPet(pp) {
+         return new Dp(this.current().openPet(pp))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/277.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/277.js` (56 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410)

#### 1. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/277.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/277.js#L4)

```diff
-   64029: (xx, Ex, Hx) => {
+   54572: (pp, op, gp) => {
```

#### 2. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/277.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/277.js#L6-L7)

```diff
-       loadGlbAsset: () => QE,
-       loadGlbTree: () => bE
+       CharacterPreview: () => Up
```

#### 3. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L9-L11` → after: `L8-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/277.js#L8-L17) · [Before (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/277.js#L9-L11)

```diff
-     var Kx = Hx(41574),
-       rx = Hx(799),
-       vx = Hx(1407);
+     var Zp = gp(64),
+       Tp = gp(5545),
+       zp = gp(812),
+       Op = gp(4494),
+       Dp = gp(38399),
+       ap = gp(38382),
+       Bp = gp(5504),
+       Ip = gp(4674),
+       lp = gp(1682),
+       bp = gp(1620);
```

#### 4. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L13-L48` → after: `L19-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L19-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/277.js#L19-L22) · [Before (L13-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/277.js#L13-L48)

```diff
-     function Bx(xx) {
-       return (0, rx.isThroughDiscordProxy)() ? `https://${vx.b.discordDomain}/${xx.href}` : xx.href
-     }
-     const ox = {
-       scriptUrl: Bx(new Hx.U(Hx(64033))),
-       wasmBinaryUrl: Bx(new Hx.U(Hx(64040)))
-     };
-     var fx = Hx(3148),
-       cx = Hx(39733),
-       Tx = Hx.n(cx);
- 
-     function px() {
-       return Tx()('(()=>{class xx extends Error{}function Ex(Ex,Hx){const Kx=Ex._malloc(Hx);if(0===Kx)throw new xx(`Draco: the decoder\'s heap refused ${Hx} bytes`);return Kx}function Hx(Hx,Kx,rx,vx){let Bx=null,ox=null,fx=null;try{Bx=new Hx.Decoder,ox=new Hx.DecoderBuffer,ox.Ini … [truncated]
-     }
-     var hx = Hx(113),
-       Px = Hx(6315),
- ... (20 more removed lines; see GitHub link above)
+     function jp(pp, op, gp) {
+       let {
+         framing: Zp,
+         owner: Tp
```

#### 5. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L50-L78` → after: `L24-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L24-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/277.js#L24-L34) · [Before (L50-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/277.js#L50-L78)

```diff
-       return dx ??= (0, fx.F)(Ex), dx.catch((() => {
-         dx = null
-       })), Rx.workersStarted++, Promise.all([dx, (0, Zx.k)()]).then((Ex => {
-         let [Hx] = Ex;
-         return new Promise(((Ex, Kx) => {
-           const rx = new px;
-           rx.onerror = xx => {
-             rx.onmessage = null, rx.onerror = null, rx.terminate(), Kx(new Error("Draco: the decode worker failed to start" + (xx.message ? `: ${xx.message}` : " (its script did not load)")))
-           }, rx.onmessage = xx => {
-             let {
-               data: Hx
-             } = xx;
-             rx.onmessage = null, rx.onerror = null, "initDone" === Hx.id ? Ex(rx) : (rx.terminate(), Kx(new Error(`Draco: ${"initError"===Hx.id?Hx.message:"the worker did not start"}`)))
-           };
-           const vx = Hx.slice().buffer,
-             Bx = {
- ... (13 more removed lines; see GitHub link above)
+       try {
+         (0, lp.logClientErrorFromEveryPage)(op, {
+           site: "characterPreview",
+           step: pp,
+           framing: Zp,
+           owner: Tp,
+           client: ap.j.client()
+         })
+       } catch (zp) {
+         console.warn("Failed to log the character preview's failure", zp)
+       }
```

#### 6. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L80-L112` → after: `L36-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L36-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/277.js#L36-L65) · [Before (L80-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/277.js#L80-L112)

```diff
- 
-     function Qx(xx, Ex) {
-       xx.busy = !0, xx.releaseTimer && (clearTimeout(xx.releaseTimer), xx.releaseTimer = null);
-       xx.worker.then((Hx => {
-         const Kx = ax++;
-         Hx.onmessage = rx => {
-           let {
-             data: vx
-           } = rx;
-           if (("decoded" === vx.id || "decodeError" === vx.id) && vx.seq === Kx) {
-             if (Hx.onmessage = null, Hx.onerror = null, "decoded" === vx.id) return Rx.decodes++, Ex.resolve({
-               indices: vx.indices,
-               attributes: vx.attributes,
-               totalVertices: vx.totalVertices
-             }), void(() => {
-               const Ex = ux.shift();
- ... (17 more removed lines; see GitHub link above)
+     let qp = null;
+     const Cp = [],
+       ip = .6 * Math.PI,
+       Up = (0, Zp.memo)((0, Zp.forwardRef)((function(pp, op) {
+         let {
+           onReady: gp,
+           onDrawn: lp,
+           onSetupFailed: Up,
+           owner: rp = "other",
+           framing: dp = "player",
+           forcedCosmetics: Vp,
+           vD: vp,
+           emotePlaySeq: Sp,
+           turntableFromYaw: Rp = null,
+           nametag: Fp,
+           zoom: Ap,
+ ... (14 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L114-L131` → after: `L67-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L67-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/277.js#L67-L111) · [Before (L114-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/277.js#L114-L131)

```diff
-         Hx.postMessage(rx, [Ex.data.buffer])
-       }), (Hx => {
-         Ex.reject(Hx instanceof Error ? Hx : new Error(String(Hx))), bx(xx)
-       }))
-     }
- 
-     function nx(xx) {
-       const Ex = Gx.find((xx => !xx.busy));
-       if (Ex) Qx(Ex, xx);
-       else {
-         if (tx ??= (0, Px.f)() ? 1 : function(xx, Ex) {
-             const Hx = xx ? Math.max(1, Math.min(Math.floor(.5 * xx), 4)) : 1;
-             return Ex ? Math.min(Hx, jx) : Hx
-           }("object" === typeof navigator ? navigator.hardwareConcurrency : void 0, (0, hx.isMobile)()), Gx.length < tx) {
-           const Ex = {
-             worker: Ax(),
- ... (2 more removed lines; see GitHub link above)
+         const Mp = (0, Zp.useRef)(null),
+           np = (0, Zp.useRef)({}),
+           Xp = (0, Zp.useRef)({}),
+           [mp, Wp] = (0, Zp.useState)(!1),
+           cp = (0, Zp.useRef)(gp);
+         cp.current = gp;
+         const Gp = (0, Zp.useRef)(lp);
+         Gp.current = lp;
+         const wp = (0, Zp.useRef)(Up);
+         wp.current = Up;
+         const Pp = (0, Zp.useRef)(null),
+           Hp = (0, Zp.useRef)(!1),
+           Yp = (0, Zp.useRef)(Fp);
+         Yp.current = Fp;
+         const xp = (0, Zp.useRef)(Ap);
+         xp.current = Ap;
+ ... (29 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L133-L191` → after: `L113-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L113-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/277.js#L113-L116) · [Before (L133-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/277.js#L133-L191)

```diff
-           return Gx.push(Ex), Rx.mostWorkers = Math.max(Rx.mostWorkers, Gx.length), void Qx(Ex, xx)
-         }
-         ux.push(xx)
-       }
-     }
- 
-     function wx(xx, Ex, Hx) {
-       return new Promise(((Kx, rx) => {
-         nx({
-           data: new Int8Array(xx.buffer, xx.byteOffset, xx.byteLength).slice(),
-           attributeIds: Ex,
-           expected: Hx,
-           resolve: Kx,
-           reject: rx
-         })
-       }))
- ... (43 more removed lines; see GitHub link above)
+           return {
+             updateCosmetic: pp,
+             setAllCosmetics(op) {
+               for (const Zp of zp.n) {
```

#### 9. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L193-L205` → after: `L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/277.js#L118) · [Before (L193-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/277.js#L193-L205)

```diff
-                 const rx = xx.accessors[Ex];
-                 Hx = {
-                   index: Ex,
-                   count: rx.count,
-                   type: rx.type,
-                   numComponents: Xx.o[rx.type],
-                   componentType: rx.componentType,
-                   normalized: null !== (Kx = rx.normalized) && void 0 !== Kx && Kx,
-                   byteOffset: rx.byteOffset,
-                   bufferView: void 0 === rx.bufferView ? null : dx(rx.bufferView),
-                   min: rx.min,
-                   max: rx.max
-                 }, Gx.set(Ex, Hx)
+                 pp(Zp, null !== (gp = op[Zp]) && void 0 !== gp ? gp : (0, Op.c)(Zp))
```

#### 10. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L209-L262` → after: `L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/277.js#L121) · [Before (L209-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/277.js#L209-L262)

```diff
-             ax = null !== (Hx = null === (Kx = xx.extensionsUsed) || void 0 === Kx ? void 0 : Kx.includes("KHR_draco_mesh_compression")) && void 0 !== Hx && Hx,
-             Rx = (null !== (rx = xx.meshes) && void 0 !== rx ? rx : []).map(((Ex, Hx) => {
-               const Kx = Ex.primitives.map(((Ex, Hx) => {
-                 var Kx, rx, vx;
-                 const Bx = ax ? null === (Kx = Ex.extensions) || void 0 === Kx ? void 0 : Kx.KHR_draco_mesh_compression : void 0;
-                 let ox = null;
-                 const fx = [];
-                 if (Bx) {
-                   const Hx = {
-                     vertices: xx.accessors[Ex.attributes.POSITION].count,
-                     indices: void 0 === Ex.indices ? 0 : xx.accessors[Ex.indices].count,
-                     components: {}
-                   };
-                   ox = {
-                     bufferView: dx(Bx.bufferView),
-                     attributeIds: {},
- ... (38 more removed lines; see GitHub link above)
+             isReady() {
```

#### 11. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L264-L317` → after: `L123-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L123-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/277.js#L123-L153) · [Before (L264-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/277.js#L264-L317)

```diff
-               return {
-                 index: Ex,
-                 name: xx.name,
-                 children: null !== (Hx = xx.children) && void 0 !== Hx ? Hx : [],
-                 mesh: null !== (Kx = xx.mesh) && void 0 !== Kx ? Kx : null,
-                 translation: xx.translation,
-                 rotation: xx.rotation,
-                 scale: xx.scale,
-                 hasCamera: void 0 !== xx.camera,
-                 extras: xx.extras
-               }
-             })),
-             Ax = null !== (Bx = null === (ox = xx.extensionsUsed) || void 0 === ox ? void 0 : ox.includes("KHR_materials_unlit")) && void 0 !== Bx && Bx,
-             bx = null !== (fx = null === (cx = xx.extensionsUsed) || void 0 === cx ? void 0 : cx.includes("KHR_texture_transform")) && void 0 !== fx && fx,
-             Qx = (null !== (Tx = xx.materials) && void 0 !== Tx ? Tx : []).map(((xx, Ex) => {
-               var Hx, Kx, rx, vx;
- ... (38 more removed lines; see GitHub link above)
+               return null !== (pp = null === (op = Mp.current) || void 0 === op ? void 0 : op.isReady()) && void 0 !== pp && pp
+             },
+             resetCamera() {
+               var pp;
+               null === (pp = Mp.current) || void 0 === pp || pp.resetCamera()
+             },
+             setOrbit(pp) {
+               var op;
+               null === (op = Mp.current) || void 0 === op || op.setOrbit(pp)
+             },
+             turnCamera(pp) {
+               var op;
+               const gp = Dp.c[dp];
+               null === (op = Mp.current) || void 0 === op || op.setOrbit({
+                 ...gp,
+                 yaw: gp.yaw + pp
+ ... (15 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L319-L334` → after: `L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/277.js#L155) · [Before (L319-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/277.js#L319-L334)

```diff
-             })),
-             wx = (null !== (hx = xx.images) && void 0 !== hx ? hx : []).map(((xx, Ex) => ({
-               index: Ex,
-               name: xx.name,
-               mimeType: xx.mimeType,
-               bufferView: dx(xx.bufferView)
-             }))),
-             Dx = null !== (Px = (0, Xx.u)(xx)) && void 0 !== Px ? Px : 0;
-           return {
-             json: xx,
-             rootNodes: null !== (Zx = null === (jx = xx.scenes) || void 0 === jx || null === (Yx = jx[Dx]) || void 0 === Yx ? void 0 : Yx.nodes) && void 0 !== Zx ? Zx : [],
-             nodes: tx,
-             meshes: Rx,
-             materials: Qx,
-             textures: nx,
-             images: wx
+             }
```

#### 13. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L336-L410` → after: `L157-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L157-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/277.js#L157-L198) · [Before (L336-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/277.js#L336-L410)

```diff
-         }(Hx, Kx)
-       } catch (vx) {
-         throw vx instanceof Xx.j ? vx : new Xx.j(`reading the GLB failed: ${vx instanceof Error?vx.message:String(vx)}`)
-       }
-     }
-     async function Ix(xx, Ex) {
-       var Hx, Kx;
-       const rx = xx.draco;
-       if (!rx) throw new Xx.j("not a Draco primitive");
-       let vx;
-       try {
-         vx = await Ex(rx.bufferView.bytes, rx.attributeIds, rx.expected)
-       } catch (cx) {
-         throw new Xx.j(`Draco decoding failed: ${cx instanceof Error?cx.message:String(cx)}`)
-       }
-       const {
- ... (59 more removed lines; see GitHub link above)
+         }), [Vp, dp, ep]), (0, Zp.useEffect)((() => {
+           const pp = Bp.e.register(rp);
+           let op = !0;
+           const gp = pp => {
+             const gp = Mp.current,
+               Zp = ap.j.openCharacter(sp.current, dp);
+             if (Mp.current = Zp, qp = Zp, gp) {
+               gp.close();
+               const {
+                 width: pp,
+                 height: op
+               } = kp.current;
+               pp > 0 && op > 0 && Zp.resize(pp, op)
+             }
+             Xp.current = {}, Wp(!1), Zp.ready.then((() => {
+               if (op && Mp.current === Zp)
+ ... (26 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L413-L421` → after: `L201-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L201-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/277.js#L201-L217) · [Before (L413-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/277.js#L413-L421)

```diff
-           const ox = null !== (Ex = vx.byteStride) && void 0 !== Ex ? Ex : Bx * Xx.b[rx.componentType];
-           return {
-             kind: Kx,
-             data: vx.bytes,
-             offset: null !== (Hx = rx.byteOffset) && void 0 !== Hx ? Hx : 0,
-             stride: ox,
-             components: Bx,
-             glType: rx.componentType,
-             isNormalized: rx.normalized
+         }), []), (0, Zp.useEffect)((() => {
+           Mp.current.setStill(yp)
+         }), [yp]), (0, Zp.useEffect)((() => {
+           Jp <= 0 || Lp <= 0 || Mp.current.resize(Jp, Lp)
+         }), [Jp, Lp]), (0, Zp.useEffect)((() => {
+           const pp = ap.j.sharesCharacter() && qp !== Mp.current;
+           if (!mp || Qp.current === Ap || pp) return;
+           Qp.current = Ap;
+           const op = Mp.current;
+           void 0 === Ap ? (op.resetCamera(), op.setOrbit(Dp.c[dp])) : op.setZoom(Ap)
+         }), [Ap, mp, dp]), (0, Zp.useEffect)((() => {
+           if (!mp) return;
+           const pp = Xp.current;
+           for (const op of zp.n) {
+             const gp = null === Vp || void 0 === Vp ? void 0 : Vp[op],
+               Zp = pp[op];
+ ... (1 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L423-L466` → after: `L219-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L219-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/277.js#L219-L261) · [Before (L423-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/277.js#L423-L466)

```diff
-         })),
-         Hx = xx.indices,
-         Kx = Hx && yx(Hx, Ux),
-         rx = xx.position;
-       return new Fx.e(Ex, Kx, rx.count, ...kx(rx, Ex))
-     }
-     const Jx = [Int8Array, Uint8Array, Int16Array, Uint16Array, Int32Array, Uint32Array, Float32Array];
- 
-     function ex(xx, Ex) {
-       const Hx = Ex.attributes.map((xx => {
-         let {
-           kind: Ex,
-           data: Hx,
-           size: Kx,
-           byteOffset: rx,
-           byteStride: vx,
- ... (28 more removed lines; see GitHub link above)
+           Xp.current = {
+             ...Vp
+           }, hp.current = !0, ep()
+         }), [Vp, mp, ep]), (0, Zp.useEffect)((() => {
+           mp && Mp.current.playEmote(null !== vp && void 0 !== vp ? vp : null)
+         }), [vp, Sp, mp]), (0, Zp.useEffect)((() => {
+           mp && 0 === Ep.current && Mp.current.setNametag(null !== Fp && void 0 !== Fp ? Fp : null)
+         }), [Fp, mp]), (0, Zp.useEffect)((() => {
+           if (!mp || null === Rp) return;
+           const pp = Mp.current,
+             {
+               pitch: op,
+               radius: gp
+             } = Dp.c[dp];
+           if ((0, Ip.b)()) return pp.setOrbit({
+             yaw: Rp + ip,
+ ... (27 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L468-L469` → after: `L263-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L263-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/277.js#L263-L266) · [Before (L468-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/277.js#L468-L469)

```diff
-         rotation: [0, 1, 0, 0],
-         scale: [1, 1, -1]
+         yaw: .61 * Math.PI,
+         pitch: Math.PI / 2.05,
+         radius: 30,
+         target: [0, 0, 0]
```

#### 17. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L472-L476` → after: `L269-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L269-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/277.js#L269-L271) · [Before (L472-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/277.js#L472-L476)

```diff
-         9728: 12,
-         9729: 2,
-         9984: 9,
-         9985: 11,
-         9986: 10
+         ...Zp,
+         radius: 33,
+         target: [0, 3.9, 0]
```

#### 18. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L479-L495` → after: `L274-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L274-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/277.js#L274-L288) · [Before (L479-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/277.js#L479-L495)

```diff
-         9728: 1,
-         9729: 7,
-         9984: 4,
-         9985: 5,
-         9986: 8,
-         9987: 6
-       };
- 
-     function Nx(xx) {
-       var Ex, Hx, Kx, rx;
-       const vx = null !== (Ex = xx.minFilter) && void 0 !== Ex ? Ex : 9987;
-       return 9729 === (null !== (Hx = xx.magFilter) && void 0 !== Hx ? Hx : 9729) ? null !== (Kx = ix[vx]) && void 0 !== Kx ? Kx : 3 : null !== (rx = zx[vx]) && void 0 !== rx ? rx : 4
-     }
-     const Cx = {
-       33071: 0,
-       33648: 2
- ... (1 more removed lines; see GitHub link above)
+         player: Zp,
+         store: Tp,
+         showcase: {
+           ...Tp,
+           target: [0, 1.9, 0]
+         }
+       }
+   },
+   38390: (pp, op, gp) => {
+     gp.d(op, {
+       d: () => zp,
+       f: () => Bp
+     });
+     var Zp = gp(2073),
+       Tp = gp(38399);
```

#### 19. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L499-L512` → after: `L292-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L292-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/277.js#L292-L294) · [Before (L499-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/277.js#L499-L512)

```diff
-       return null !== (Ex = Cx[null !== xx && void 0 !== xx ? xx : 10497]) && void 0 !== Ex ? Ex : 1
-     }
- 
-     function xE(xx) {
-       return 9728 === xx.minFilter || 9729 === xx.minFilter
-     }
- 
-     function EE(xx) {
-       var Ex, Hx, Kx;
-       const rx = Float64Array.from(null !== (Ex = xx.scale) && void 0 !== Ex ? Ex : [1, 1, 1]);
-       return xx.hasCamera && (rx[0] = -1), {
-         translation: Float64Array.from(null !== (Hx = xx.translation) && void 0 !== Hx ? Hx : [0, 0, 0]),
-         rotation: Float64Array.from(null !== (Kx = xx.rotation) && void 0 !== Kx ? Kx : [0, 0, 0, 1]),
-         scale: rx
+       return {
+         ...Tp.c.store,
+         yaw: Tp.c.store.yaw + (null !== (op = Zp.d[pp].previewYaw) && void 0 !== op ? op : 0)
```

#### 20. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L517-L523` → after: `L299-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L299-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/277.js#L299-L301) · [Before (L517-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/277.js#L517-L523)

```diff
-       let {
-         translation: Hx,
-         rotation: Kx,
-         scale: rx
-       } = xx;
-       const vx = new Float32Array(16);
-       return (0, Dx.d)(rx, 0, Kx, 0, Hx, 0, vx), Ex && (0, Dx.j)(vx, Ex, 0, vx), vx
+       pp instanceof Promise ? pp.then(op).catch((pp => {
+         console.error("Couldn't open the preview", pp)
+       })) : op(pp)
```

#### 21. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L526-L552` → after: `L304-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L304-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/277.js#L304-L306) · [Before (L526-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/277.js#L526-L552)

```diff
-       constructor(xx, Ex, Hx, Kx) {
-         this.model = xx, this.decode = Ex, this.fileInfo = Hx, this.uniqueRootUrl = Kx, this.primitives = void 0, this.parents = new Map, this.uses = new Map, this.own = new Map;
-         const rx = new Set,
-           vx = (Ex, Hx) => {
-             const Kx = xx.nodes[Ex];
-             if (this.parents.has(Kx)) throw new Xx.j(`/nodes/${Ex}: Invalid recursive node hierarchy`);
-             this.parents.set(Kx, Hx);
-             const Bx = null === Kx.mesh ? [] : xx.meshes[Kx.mesh].primitives,
-               ox = Bx.map((xx => {
-                 const Ex = Bx.length > 1;
-                 return {
-                   name: Ex ? `${Ox(Kx)}_primitive${xx.index}` : Ox(Kx),
-                   node: Kx,
-                   primitive: xx,
-                   part: Ex,
-                   geometry: null
- ... (11 more removed lines; see GitHub link above)
+       constructor(pp) {
+         this.opened = null, this.view = null, this.size = null, this.closed = !1, Op(pp, (pp => {
+           this.closed ? pp.close() : (this.opened = pp, null !== this.size && pp.resize(this.size.width, this.size.height), null !== this.view && pp.show(this.view))
```

#### 22. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L555-L565` → after: `L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/277.js#L309) · [Before (L555-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/277.js#L555-L565)

```diff
-       decodeGeometries() {
-         const xx = new Map;
-         return Promise.all(this.primitives.map((async Ex => {
-           const {
-             primitive: Hx
-           } = Ex, Kx = Hx.draco;
-           let rx = Kx ? xx.get(Kx.bufferView.index) : Promise.resolve(Mx(Hx));
-           rx || (rx = Ix(Hx, this.decode).then((xx => ex(Hx, xx))), xx.set(Kx.bufferView.index, rx)), Ex.geometry = await rx
-         })))
-       }
-       parentOf(xx) {
+       show(pp) {
```

#### 23. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L567` → after: `L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/277.js#L311) · [Before (L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/277.js#L567)

```diff
-         return null !== (Ex = this.parents.get(xx)) && void 0 !== Ex ? Ex : null
+         this.view = pp, null === (op = this.opened) || void 0 === op || op.show(pp)
```

#### 24. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L569-L577` → after: `L313-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L313-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/277.js#L313-L318) · [Before (L569-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/277.js#L569-L577)

```diff
-       meshesUnder(xx) {
-         const Ex = this.model.nodes.filter((xx => this.uses.has(xx)));
-         for (const Kx of Ex) {
-           const Ex = this.uses.get(Kx),
-             Hx = Ex.find((Ex => Ex.name === xx));
-           if (Hx) return 1 === Ex.length ? this.subtree(Kx) : this.own.get(Kx).includes(Hx) ? [Hx] : []
-         }
-         const Hx = Ex.find((Ex => 1 !== this.uses.get(Ex).length && Ox(Ex) === xx));
-         return Hx ? this.subtree(Hx) : null
+       resize(pp, op) {
+         var gp;
+         this.size = {
+           width: pp,
+           height: op
+         }, null === (gp = this.opened) || void 0 === gp || gp.resize(pp, op)
```

#### 25. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L579-L580` → after: `L320-L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L320-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/277.js#L320-L322) · [Before (L579-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/277.js#L579-L580)

```diff
-       subtree(xx) {
-         return [...this.own.get(xx), ...xx.children.flatMap((xx => this.subtree(this.model.nodes[xx])))]
+       close() {
+         var pp;
+         this.closed = !0, null === (pp = this.opened) || void 0 === pp || pp.close(), this.opened = null
```

#### 26. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L582-L588` → after: `L324-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L324-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/277.js#L324-L334) · [Before (L582-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/277.js#L582-L588)

```diff
-       worldMatrix(xx, Ex, Hx) {
-         let Kx = HE(EE(Ex ? Wx : {}), null);
-         const rx = [];
-         for (let Bx = xx.part ? xx.node : this.parentOf(xx.node); Bx; Bx = this.parentOf(Bx)) rx.unshift(Bx);
-         for (const Bx of rx) Kx = HE(EE(Bx), Kx);
-         const vx = EE(xx.part ? {} : xx.node);
-         return void 0 !== Hx && vx.scale.fill(Hx), HE(vx, Kx)
+     }
+     class ap {
+       constructor(pp) {
+         this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(pp).then((pp => pp.ready)), Op(pp, (pp => {
+           if (this.closed) pp.close();
+           else {
+             this.opened = pp, null !== this.size && pp.resize(...this.size);
+             for (const [op, gp] of this.cosmetics) pp.setCosmetic(op, gp);
+             null !== this.armour && pp.setArmour(this.armour), this.still && pp.setStill(!0), this.parked && pp.setParked(!0)
+           }
+         }))
```

#### 27. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L590-L595` → after: `L336-L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L336-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/277.js#L336-L337) · [Before (L590-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/277.js#L590-L595)

```diff
-       floats(xx) {
-         const {
-           vertexAttributes: Ex,
-           vertexCount: Hx
-         } = xx.geometry;
-         return new Map(Ex.map((xx => [xx.kind, (0, Fx.g)(xx, Hx)])))
+       get dev() {
+         return this.opened.dev
```

#### 28. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L597-L603` → after: `L339-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L339-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/277.js#L339-L341) · [Before (L597-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/277.js#L597-L603)

```diff
-       imageUrl(xx) {
-         return function(xx, Ex, Hx) {
-           let {
-             name: Kx
-           } = Ex;
-           return `data:${xx}${Kx}#image${Hx}`
-         }(this.uniqueRootUrl, this.fileInfo, xx)
+       isReady() {
+         var pp, op;
+         return null !== (pp = null === (op = this.opened) || void 0 === op ? void 0 : op.isReady()) && void 0 !== pp && pp
```

#### 29. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L605` → after: `L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/277.js#L343) · [Before (L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/277.js#L605)

```diff
-       textureDesc(xx, Ex) {
+       setCosmetic(pp, op) {
```

#### 30. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L607-L694` → after: `L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/277.js#L345) · [Before (L607-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/277.js#L607-L694)

```diff
-         let {
-           texture: Kx,
-           transform: rx
-         } = xx;
-         const {
-           sampler: vx,
-           image: Bx
-         } = this.model.textures[Kx], {
-           bufferView: ox,
-           mimeType: fx,
-           name: cx
-         } = this.model.images[Bx], Tx = rx && {
-           ...rx.offset ? {
-             uOffset: rx.offset[0],
-             vOffset: rx.offset[1]
-           } : {},
- ... (72 more removed lines; see GitHub link above)
+         this.cosmetics.set(pp, op), null === (gp = this.opened) || void 0 === gp || gp.setCosmetic(pp, op)
```

#### 31. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L696-L715` → after: `L347-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L347-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/277.js#L347-L349) · [Before (L696-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/277.js#L696-L715)

```diff
-     }
-     var vE = Hx(42952),
-       BE = Hx(42866),
-       oE = Hx(43208);
- 
-     function fE(xx) {
-       if (null === xx || void 0 === xx || !xx.min || !xx.max) return null;
-       const [Ex, Hx, Kx] = xx.min, [rx, vx, Bx] = xx.max, {
-         BoundingInfo: ox,
-         bD: fx
-       } = (0, vE.c)();
-       return new ox(new fx(Ex, Hx, Kx), new fx(rx, vx, Bx))
-     }
- 
-     function cE(xx) {
-       (0, BE.e)(xx) || (xx.geometry && xx.geometry.useBoundingInfoFromGeometry ? xx._updateBoundingInfo() : xx.refreshBoundingInfo(!0, !0))
- ... (4 more removed lines; see GitHub link above)
+       setNametag(pp) {
+         var op;
+         null === (op = this.opened) || void 0 === op || op.setNametag(pp)
```

#### 32. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L717-L719` → after: `L351-L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L351-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/277.js#L351-L353) · [Before (L717-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/277.js#L717-L719)

```diff
-       viewBytes(xx) {
-         let Ex = this.viewData.get(xx.index);
-         return Ex || (Ex = this.bufferData.then((() => xx.bytes)), this.viewData.set(xx.index, Ex)), Ex
+       playEmote(pp) {
+         var op;
+         null === (op = this.opened) || void 0 === op || op.playEmote(pp)
```

#### 33. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L721-L723` → after: `L355-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L355-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/277.js#L355-L357) · [Before (L721-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/277.js#L721-L723)

```diff
-       viewBuffer(xx) {
-         let Ex = this.viewBuffers.get(xx.index);
-         return Ex || (Ex = this.viewBytes(xx).then((xx => new((0, vE.c)().Rp)(this.xx.bS(), xx, !1))), this.viewBuffers.set(xx.index, Ex)), Ex
+       setArmour(pp) {
+         var op;
+         this.armour = pp, null === (op = this.opened) || void 0 === op || op.setArmour(pp)
```

#### 34. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L725-L735` → after: `L359-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L359-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/277.js#L359-L361) · [Before (L725-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/277.js#L725-L735)

```diff
-       vertexBuffer(xx, Ex) {
-         const {
-           kind: Hx,
-           data: Kx
-         } = Ex, rx = `${xx.index}:${Hx}`;
-         let vx = this.vertexBuffers.get(rx);
-         if (!vx) {
-           const Bx = xx.bufferView;
-           vx = Bx ? this.viewBuffer(Bx).then((xx => this.layoutVertexBuffer(xx, Ex))) : Promise.resolve(Kx).then((xx => new((0, vE.c)().VertexBuffer)(this.xx.bS(), xx, Hx, !1))), this.vertexBuffers.set(rx, vx)
-         }
-         return vx
+       setParked(pp) {
+         var op;
+         this.parked = pp, null === (op = this.opened) || void 0 === op || op.setParked(pp)
```

#### 35. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L737-L747` → after: `L363-L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L363-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/277.js#L363-L365) · [Before (L737-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/277.js#L737-L747)

```diff
-       layoutVertexBuffer(xx, Ex) {
-         let {
-           kind: Hx,
-           offset: Kx,
-           stride: rx,
-           components: vx,
-           glType: Bx,
-           isNormalized: ox
-         } = Ex;
-         const fx = this.xx.bS();
-         return new((0, vE.c)().VertexBuffer)(fx, xx, Hx, !1, void 0, rx, void 0, Kx, vx, Bx, ox, !0, void 0, !0)
+       setStill(pp) {
+         var op;
+         this.still = pp, null === (op = this.opened) || void 0 === op || op.setStill(pp)
```

#### 36. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L749-L794` → after: `L367-L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L367-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/277.js#L367-L369) · [Before (L749-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/277.js#L749-L794)

```diff
-       load(xx, Ex, Hx) {
-         const Kx = (0, BE.e)(Hx),
-           rx = xx => {
-             Kx || (Hx._delayInfo = Hx._delayInfo || [], -1 === Hx._delayInfo.indexOf(xx) && Hx._delayInfo.push(xx))
-           },
-           vx = Ex.draco;
-         if (vx) {
-           for (const xx in vx.attributeIds) rx(xx);
-           let Bx = this.dracoGeometry.get(vx.bufferView.index);
-           return Bx || (Bx = this.viewBytes(vx.bufferView).then((async () => {
-             let rx;
-             try {
-               rx = await Ix(Ex, this.decode)
-             } catch (fx) {
-               throw new Xx.j(`${xx}: ${fx instanceof Error?fx.message:String(fx)}`)
-             }
- ... (30 more removed lines; see GitHub link above)
+       setOrbit(pp) {
+         var op;
+         null === (op = this.opened) || void 0 === op || op.setOrbit(pp)
```

#### 37. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L796-L815` → after: `L371-L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L371-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/277.js#L371-L373) · [Before (L796-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/277.js#L796-L815)

```diff
-     }
-     var pE, hE = Hx(42805),
-       PE = Hx(41945),
-       ZE = Hx(43127),
-       jE = Hx(42729),
-       YE = Hx(42790),
-       SE = Hx(3130),
-       dE = Hx(42756);
- 
-     function GE(xx, Ex) {
-       xx.metadata = xx.metadata || {};
-       const Hx = xx._internalMetadata = xx._internalMetadata || {},
-         Kx = Hx.pU = Hx.pU || {};
-       (Kx.pointers = Kx.pointers || []).push(Ex)
-     }
- 
- ... (4 more removed lines; see GitHub link above)
+       resetCamera() {
+         var pp;
+         null === (pp = this.opened) || void 0 === pp || pp.resetCamera()
```

#### 38. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L817-L835` → after: `L375-L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L375-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/277.js#L375-L377) · [Before (L817-L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/277.js#L817-L835)

```diff
-     }
- 
-     function aE(xx, Ex) {
-       Ex.position = xx.translation ? PE.l.FromArray(xx.translation) : PE.l.Zero(), Ex.rotationQuaternion = xx.rotation ? PE.e.FromArray(xx.rotation) : PE.e.Identity(), Ex.mp = xx.scale ? PE.l.FromArray(xx.scale) : PE.l.One()
-     }
-     class RE {
-       constructor(xx, Ex) {
-         if (this.xx = xx, this.meshes = [], this.transformNodes = [], this.geometries = [], this.materials = [], this.textures = [], this.rootNodes = [], this.release = null, Ex) {
-           const Ex = xx.bS(),
-             Hx = xx.h_.add((() => {
-               this.dispose()
-             })),
-             Kx = Ex.uHx.add((() => {
-               for (const xx of [...this.geometries, ...this.meshes, ...this.textures]) xx._rebuild()
-             }));
-           this.release = () => {
- ... (3 more removed lines; see GitHub link above)
+       setZoom(pp) {
+         var op;
+         null === (op = this.opened) || void 0 === op || op.setZoom(pp)
```

#### 39. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L837-L838` → after: `L379-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L379-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/277.js#L379-L381) · [Before (L837-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/277.js#L837-L838)

```diff
-       getNodes() {
-         return [...this.meshes, ...this.transformNodes]
+       async untilDrawn(pp) {
+         var op;
+         await this.ready, await (null === (op = this.opened) || void 0 === op ? void 0 : op.untilDrawn(pp))
```

#### 40. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L840-L848` → after: `L383-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L383-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/277.js#L383-L385) · [Before (L840-L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/277.js#L840-L848)

```diff
-       addAllToScene() {
-         if (this.release) {
-           this.release(), this.release = null;
-           for (const xx of this.meshes) this.xx.tHx(xx);
-           for (const xx of this.materials) this.xx.addMaterial(xx);
-           for (const xx of this.geometries) this.xx.addGeometry(xx);
-           for (const xx of this.transformNodes) this.xx.addTransformNode(xx);
-           for (const xx of this.textures) this.xx.addTexture(xx)
-         }
+       resize() {
+         for (var pp, op = arguments.length, gp = new Array(op), Zp = 0; Zp < op; Zp++) gp[Zp] = arguments[Zp];
+         this.size = gp, null === (pp = this.opened) || void 0 === pp || pp.resize(...gp)
```

#### 41. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L850` → after: `L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/277.js#L387) · [Before (L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/277.js#L850)

```diff
-       dispose() {
+       close() {
```

#### 42. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L852-L856` → after: `L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/277.js#L389) · [Before (L852-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/277.js#L852-L856)

```diff
-         for (const Ex of [this.meshes, this.materials, this.geometries, this.transformNodes, this.textures]) {
-           for (const xx of Ex.slice()) xx.dispose();
-           Ex.length = 0
-         }
-         null === (xx = this.release) || void 0 === xx || xx.call(this), this.release = null
+         this.closed = !0, null === (pp = this.opened) || void 0 === pp || pp.close(), this.opened = null
```

#### 43. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L859-L861` → after: `L392-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L392-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/277.js#L392-L394) · [Before (L859-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/277.js#L859-L861)

```diff
-     class tE {
-       constructor(xx, Ex, Hx, Kx, rx, vx, Bx) {
-         this.asset = xx, this.xx = Ex, this.tree = Hx, this.geometryData = rx, this.materials = vx, this.lite = Bx, this.container = void 0, this.root = null, this.nodeObjects = new Map, this.nodePrimitives = new Map, this.materialData = new Map, this.container = Kx ? Hx : null
+     const Bp = new class {
+       constructor() {
+         this.host = null, this.makeDefault = null
```

#### 44. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L863-L872` → after: `L396-L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L396-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/277.js#L396-L397) · [Before (L863-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/277.js#L863-L872)

```diff
-       create(xx) {
-         if (this.lite) return xx();
-         const Ex = this.xx;
-         Ex._blockEntityCollection = !!this.container;
-         try {
-           const Ex = xx();
-           return this.container && (Ex._parentContainer = this.container), Ex
-         } finally {
-           Ex._blockEntityCollection = !1
-         }
+       setHost(pp) {
+         this.host = pp
```

#### 45. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L874-L875` → after: `L399-L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L399-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/277.js#L399-L400) · [Before (L874-L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/277.js#L874-L875)

```diff
-       node(xx, Ex) {
-         return this.create((() => this.lite ? Ex ? (0, ZE.b)(this.lite, xx) : (0, ZE.j)(this.lite, xx) : Ex ? new((0, vE.c)().Mesh)(xx, this.xx) : new((0, vE.c)().TransformNode)(xx, this.xx)))
+       setDefaultHost(pp) {
+         this.makeDefault = pp
```

#### 46. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L877-L903` → after: `L402-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L402-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/277.js#L402-L405) · [Before (L877-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/277.js#L877-L903)

```diff
-       async load() {
-         var xx;
-         this.asset.model.json.nodes && this.createRoot();
-         const Ex = this.lite ? null : this.xx,
-           Hx = null !== (xx = null === Ex || void 0 === Ex ? void 0 : Ex.blockMaterialDirtyMechanism) && void 0 !== xx && xx;
-         let Kx;
-         Ex && (Ex.blockMaterialDirtyMechanism = !0);
-         try {
-           Kx = this.loadScene()
-         } finally {
-           null === Ex || void 0 === Ex || Ex._forceBlockMaterialDirtyMechanism(Hx)
-         }
-         await Kx;
-         const {
-           root: rx,
-           tree: vx
- ... (11 more removed lines; see GitHub link above)
+       current() {
+         if (null === this.host) {
+           if (null === this.makeDefault) throw new Error("no preview host");
+           this.host = this.makeDefault()
```

#### 47. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L906-L908` → after: `L409-L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L409-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/277.js#L409-L410) · [Before (L906-L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/277.js#L906-L908)

```diff
-       createRoot() {
-         const xx = this.node("__root__", !0);
-         this.root = xx, xx.JQ(!1), this.xx.useRightHandedSystem || aE(Wx, xx)
+       openMob(pp) {
+         return new Dp(this.current().openMob(pp))
```

#### 48. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L910-L947` → after: `L412-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L412-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/277.js#L412-L413) · [Before (L910-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/277.js#L910-L947)

```diff
-       loadScene() {
-         const xx = [];
-         for (const Ex of this.asset.model.rootNodes) xx.push(this.loadNode(this.asset.model.nodes[Ex], (xx => {
-           xx.parent = this.root
-         })));
-         return xx.push(Promise.resolve()), Promise.all(xx).then((() => {}))
-       }
-       loadNode(xx, Ex) {
-         const Hx = `/nodes/${xx.index}`,
-           Kx = [],
-           rx = rx => {
-             if (GE(rx, Hx), aE(xx, rx), xx.hasCamera && !this.xx.useRightHandedSystem) {
-               const {
-                 mp: xx
-               } = rx;
-               xx.set(-1, xx.y, xx.z)
- ... (22 more removed lines; see GitHub link above)
+       openPet(pp) {
+         return new Dp(this.current().openPet(pp))
```

#### 49. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L949-L967` → after: `L415-L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L415-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/277.js#L415-L416) · [Before (L949-L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/277.js#L949-L967)

```diff
-       loadMesh(xx, Ex, Hx, Kx) {
-         const rx = [],
-           vx = Ox(Ex);
-         if (1 === Hx.primitives.length) {
-           const Kx = Hx.primitives[0];
-           rx.push(this.loadPrimitive(`${xx}/primitives/${Kx.index}`, vx, Kx, (xx => {
-             this.nodeObjects.set(Ex.index, xx), this.nodePrimitives.set(Ex.index, [xx])
-           })))
-         } else {
-           const Kx = this.node(vx, !1);
-           this.nodeObjects.set(Ex.index, Kx);
-           const Bx = [];
-           this.nodePrimitives.set(Ex.index, Bx);
-           for (const Ex of Hx.primitives) rx.push(this.loadPrimitive(`${xx}/primitives/${Ex.index}`, `${vx}_primitive${Ex.index}`, Ex, (xx => {
-             xx.parent = Kx, Bx.push(xx)
-           })))
- ... (3 more removed lines; see GitHub link above)
+       openMobLineup(pp) {
+         return new Dp(this.current().openMobLineup(pp))
```

#### 50. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L969-L985` → after: `L418-L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L418-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/277.js#L418-L419) · [Before (L969-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/277.js#L969-L985)

```diff
-       loadPrimitive(xx, Ex, Hx, Kx) {
-         const rx = [],
-           vx = this.node(Ex, !0);
-         if (vx.sideOrientation = this.xx.useRightHandedSystem ? jE.b.CounterClockWiseSideOrientation : jE.b.ClockWiseSideOrientation, rx.push(this.geometryData.load(xx, Hx, vx).then((xx => {
-             if ((0, BE.e)(vx)) {
-               var Ex, Hx;
-               const Kx = xx;
-               vx.replaceModel(Kx, Int32Array.of(0, null !== (Ex = null === (Hx = Kx.indexData) || void 0 === Hx ? void 0 : Hx.length) && void 0 !== Ex ? Ex : Kx.vertexCount, 0, Kx.vertexCount))
-             } else this.create((() => (xx.applyToMesh(vx), xx)))
-           }))), this.materials) {
-           const xx = 0 === Hx.mode ? jE.b.PointListDrawMode : jE.b.TriangleFillMode,
-             Ex = null === Hx.material ? null : this.asset.model.materials[Hx.material];
-           rx.push(this.loadMaterial(Ex, xx, (xx => {
-             vx.material = xx
-           })))
-         }
- ... (1 more removed lines; see GitHub link above)
+       client() {
+         return this.current().client
```

#### 51. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L987-L991` → after: `L421-L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L421-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/277.js#L421-L422) · [Before (L987-L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/277.js#L987-L991)

```diff
-       loadMaterial(xx, Ex, Hx) {
-         var Kx;
-         const rx = `${null!==(Kx=null===xx||void 0===xx?void 0:xx.index)&&void 0!==Kx?Kx:"default"}:${Ex}`;
-         let vx = this.materialData.get(rx);
-         return vx || (vx = this.createMaterial(xx, Ex), this.materialData.set(rx, vx)), Hx(vx.material), vx.promise
+       sharesCharacter() {
+         return !0 === this.current().sharesCharacter
```

#### 52. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L993-L1026` → after: `L424-L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L424-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/277.js#L424-L425) · [Before (L993-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/277.js#L993-L1026)

```diff
-       createMaterial(xx, Ex) {
-         const Hx = xx ? xx.name || `material${xx.index}` : "__GLTFLoader._default",
-           {
-             style: Kx,
-             unlit: rx
-           } = this.materials;
-         let vx;
-         const Bx = this.create((() => {
-           const Bx = (0, dE.d)({
-             name: Hx,
-             xx: this.xx,
-             sets: {
-               ...(0, oE.c)(this.asset, xx, Kx, rx),
-               fillMode: Ex
-             },
-             unrendered: !0
- ... (18 more removed lines; see GitHub link above)
+       openCharacter(pp, op) {
+         return new ap(this.current().openCharacter(pp, op))
```

#### 53. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L1029-L1044` → after: `L428-L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L428-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/277.js#L428-L438) · [Before (L1029-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/277.js#L1029-L1044)

```diff
- 
-     function AE() {
-       hE.h.dracoDecodes = Rx.decodes, hE.h.dracoWorkersStarted = Rx.workersStarted, hE.h.dracoMostWorkers = Rx.mostWorkers
-     }
-     async function bE(xx, Ex, Hx, rx, vx) {
-       try {
-         return await async function(xx, Ex, Hx, rx, vx, Bx) {
-           var ox;
-           let fx;
-           const cx = null === (ox = (0, SE.e)()) || void 0 === ox ? void 0 : ox.Op,
-             Tx = null !== cx && void 0 !== cx && cx.oq && Ex === cx.r_() ? cx : null,
-             px = vx && !Tx;
-           return await rE(xx, Ex, Hx, rx, Kx.c, (xx => (fx = new RE(Ex, px), new tE(xx, Ex, fx, px, new TE(Ex, rx), Bx, Tx).load())), !vx), fx
-         }(xx, Ex, Hx, wx, rx, vx)
-       } finally {
-         AE()
+   },
+   38382: (pp, op, gp) => {
+     gp.d(op, {
+       c: () => Zp.d,
+       f: () => Op,
+       j: () => Zp.f
+     });
+     var Zp = gp(38390);
+     class Tp {
+       constructor(pp) {
+         this.load = pp, this.loaded = null, this.loading = null
```

#### 54. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L1046-L1051` → after: `L440-L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L440-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/277.js#L440-L443) · [Before (L1046-L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/277.js#L1046-L1051)

```diff
-     }
-     async function QE(xx, Ex, Hx, rx) {
-       try {
-         return await rE(xx, Ex, Hx, wx, Kx.c, (xx => rx(xx, new TE(Ex, wx))))
-       } finally {
-         AE()
+       run(pp) {
+         return null !== this.loaded ? pp(this.loaded) : (this.loading ??= this.load().then((pp => (this.loaded = pp, pp)), (pp => {
+           throw this.loading = null, pp
+         })), this.loading.then(pp))
```

#### 55. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L1054-L1079` → after: `L446-L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L446-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/277.js#L446-L460) · [Before (L1054-L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/277.js#L1054-L1079)

```diff
-     pE = ox, Sx || (Sx = {
-       scriptUrl: new URL(pE.scriptUrl, location.href).href,
-       wasmBinaryUrl: new URL(pE.wasmBinaryUrl, location.href).href
-     })
-   },
-   39733: xx => {
-     xx.exports = function(xx, Ex, Hx, Kx) {
-       var rx = self || window;
-       try {
-         try {
-           var vx;
-           try {
-             vx = new rx.Blob([xx])
-           } catch (cx) {
-             (vx = new(rx.BlobBuilder || rx.WebKitBlobBuilder || rx.MozBlobBuilder || rx.MSBlobBuilder)).append(xx), vx = vx.getBlob()
-           }
- ... (10 more removed lines; see GitHub link above)
+     class zp {
+       constructor() {
+         this.client = "js", this.sharesCharacter = !0, this.mobScene = new Tp((() => Promise.all([gp.e(132), gp.e(97), gp.e(98), gp.e(101), gp.e(100), gp.e(102), gp.e(99), gp.e(344), gp.e(320), gp.e(319), gp.e(104), gp.e(241), gp.e(130), gp.e(308), gp.e(247), gp.e(155), gp.e(208) … [truncated]
+       }
+       openMob(pp) {
+         return this.mobScene.run((op => op.openMobPreview(pp)))
+       }
+       openPet(pp) {
+         return this.mobScene.run((op => op.openPetPreview(pp)))
+       }
+       openMobLineup(pp) {
+         return this.mobScene.run((op => op.openMobLineupPreview(pp)))
+       }
+       openCharacter(pp, op) {
+         return this.characterScene.run((gp => gp.openCharacterPreview(pp, op)))
```

#### 56. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L1082-L1087` → after: `L463-L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L463-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/277.js#L463-L467) · [Before (L1082-L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/277.js#L1082-L1087)

```diff
-   },
-   64040: (xx, Ex, Hx) => {
-     xx.exports = Hx.p + "static/media/draco_decoder_gltf_v2_1.1207caa8c6e38dc2aa04.wasm"
-   },
-   64033: (xx, Ex, Hx) => {
-     xx.exports = Hx.p + "static/media/draco_wasm_wrapper_gltf_v2_1.8b33994b6159ad3fc976.js"
+ 
+     function Op(pp) {
+       return Zp.f.openMobLineup(pp)
+     }
+     Zp.f.setDefaultHost((() => new zp))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/278.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/278.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0)

#### 1. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/278.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/278.js#L4)

```diff
-   64043: (xx, Ex, Hx) => {
+   41138: (pp, op, gp) => {
```

#### 2. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L8-L9` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/278.js#L8-L12) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/278.js#L8-L9)

```diff
-     var Kx = Hx(39733),
-       rx = Hx.n(Kx);
+     var Zp = gp(64);
+     const Tp = "newPlayerDeal",
+       zp = 36e5,
+       Op = [4, 12, 20, 20, 30];
+     const Dp = 12 * zp;
```

#### 3. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L11-L12` → after: `L14-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/278.js#L14-L15) · [Before (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/278.js#L11-L12)

```diff
-     function vx() {
-       return rx()('/*! For license information please see bvbs3a.procGen.worker.f3ffd7d5.worker.js.LICENSE.txt */\n(()=>{var xx={60:xx=>{const Ex="object"===typeof performance&&performance&&"function"===typeof performance.now?performance:Date,Hx=()=>Ex.now(),Kx=xx=>xx===1/0||(xx= … [truncated]
+     function ap(pp) {
+       return pp - Dp
```

#### 4. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L14-L17` → after: `L17-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L17-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/278.js#L17-L198) · [Before (L14-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/278.js#L14-L17)

```diff
-   },
-   39733: xx => {
-     xx.exports = function(xx, Ex, Hx, Kx) {
-       var rx = self || window;
+ 
+     function Bp(pp, op, gp) {
+       const Zp = ap(gp);
+       return op >= Zp && op < gp && (null === pp.lastShownAt || pp.lastShownAt < Zp)
+     }
+ 
+     function Ip(pp, op) {
+       const {
+         arrival: gp,
+         now: Zp,
+         endsAt: Tp,
+         playedOnDevice: Dp
+       } = op;
+       return !(Zp >= Tp || !Dp) && (!(!Bp(pp, Zp, Tp) && 0 !== pp.shownCount && null !== pp.lastShownAt) || "open" === gp && Zp - pp.lastShownAt >= (ap = pp.shownCount, Op[Math.min(Math.max(ap, 1), Op.length) - 1] * zp));
+       var ap
+     }
+ ... (166 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L19-L24` → after: `L200-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L200-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/278.js#L200-L211) · [Before (L19-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/278.js#L19-L24)

```diff
-         try {
-           var vx;
-           try {
-             vx = new rx.Blob([xx])
-           } catch (cx) {
-             (vx = new(rx.BlobBuilder || rx.WebKitBlobBuilder || rx.MozBlobBuilder || rx.MSBlobBuilder)).append(xx), vx = vx.getBlob()
+         Tp = await async function(pp) {
+           const {
+             newPlayerDeal: op,
+             counted: gp
+           } = await (0, Vp.postJsonWithMetricsCookiesAndJsonResponse)(`${dp.clientSideServerUrls.indexUrl}/index/new-player-deal/shown`, {
+             shownCount: pp
+           }, {
+             retries: 1
+           });
+           return {
+             newPlayerDeal: op,
+             counted: !0 === gp
```

#### 6. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L26-L32` → after: `L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/278.js#L213) · [Before (L26-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/278.js#L26-L32)

```diff
-           var Bx = rx.URL || rx.webkitURL,
-             ox = Bx.createObjectURL(vx),
-             fx = new rx[Ex](ox, Hx);
-           return Bx.revokeObjectURL(ox), fx
-         } catch (cx) {
-           return new rx[Ex]("data:application/javascript,".concat(encodeURIComponent(xx)), Hx)
-         }
+         }(op.shownCount)
```

#### 7. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L34-L35` → after: `L215-L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L215-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/278.js#L215-L678) · [Before (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/278.js#L34-L35)

```diff
-         if (!Kx) throw Error("Inline worker is not supported");
-         return new rx[Ex](Kx, Hx)
+         return console.error("New player deal: counting a showing of its popup failed", zp), !1
+       } finally {
+         Kp = !1
+       }
+       return (0, kp.P)(gp, Tp.newPlayerDeal), Tp.counted && null !== Tp.newPlayerDeal && (Np = {
+         accountId: Zp,
+         shownCount: Tp.newPlayerDeal.shownCount
+       }, "landingPage" === jp.b.get("gameState") && oo(pp, Tp.newPlayerDeal, Zp)), !0
+     }
+     let Zo = null;
+ 
+     function To(pp, op, gp, Tp, zp) {
+       var Op;
+       const {
+         gameState: Dp
+       } = (0, jp.m)(["gameState"]), bp = "landingPage" === Dp, {
+ ... (448 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L38` → after: `L681-L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L681-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/278.js#L681-L682) · [Before (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/278.js#L38)

```diff
-   }
+   },
+   38435: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/279.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/279.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae)

#### 1. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L4-L13` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/279.js#L4) · [Before (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/279.js#L4-L13)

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
+   38460: (pp, op, gp) => {
```

#### 2. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L15-L21` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/279.js#L6) · [Before (L15-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/279.js#L15-L21)

```diff
-       d: () => rx,
-       h: () => Kx
-     })
-   },
-   40062: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       d: () => ox
+       c: () => Zp
```

#### 3. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L23-L950` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/279.js#L8) · [Before (L23-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/279.js#L23-L950)

```diff
-     const Kx = 1 << 20,
-       rx = 1 << 21,
-       vx = 1024,
-       Bx = 2048;
- 
-     function ox(xx, Ex, Hx) {
-       const ox = xx + Kx,
-         fx = Ex + vx,
-         cx = Hx + Kx;
-       return ox < 0 || ox >= rx || cx < 0 || cx >= rx || fx < 0 || fx >= Bx ? -1 : (ox * rx + cx) * Bx + fx
-     }
-   },
-   40059: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       d: () => Kx,
-       f: () => Bx,
- ... (912 more removed lines; see GitHub link above)
+     const Zp = 10
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/280.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/280.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db)

#### 1. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/280.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/280.js#L2)

```diff
- export const ids = [280];
+ export const ids = [279, 280];
```

#### 2. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L4` → after: `L4-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L4-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/280.js#L4-L131) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/280.js#L4)

```diff
-   39761: (xx, Ex, Hx) => {
+   41048: (pp, op, gp) => {
+     gp.d(op, {
+       d: () => ip,
+       f: () => jp,
+       j: () => Cp
+     });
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
+ ... (112 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L6-L16` → after: `L133-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L133-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/280.js#L133-L245) · [Before (L6-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/280.js#L6-L16)

```diff
-       ITEM_FILES_WITHOUT_SPRITE: () => ox,
-       ITEM_SPRITES: () => vx,
-       ITEM_SPRITES_WITHOUT_FILE: () => Bx,
-       ITEM_SPRITE_RUNS: () => rx,
-       MAX_SPRITE_ITEM_ID: () => Kx
-     });
-     const Kx = 10217,
-       rx = "$######$################################################%=####################################################################################################################################################$########################################$#################### … [truncated]
-       vx = "unloaded|dirt|coarse_dirt|sand|clay|gravel|snow|log_maple|log_pine|log_plum|log_cedar|log_aspen|log_jungle|planks_maple|planks_aspen|planks_plum|planks_jungle|planks_pine|planks_cedar|stripped_maple_log|stripped_aspen_log|stripped_plum_log|stripped_jungle_log|stripped … [truncated]
-       Bx = "############################################################################################################################################4+##&###############%####$##3########################0######&#####&####$%###############<#####$#&###%##########'*######G%#####-$ … [truncated]
-       ox = "amethite_armour_2|astral_armour_2|beetroot_plant_stage0|beetroot_plant_stage1|beetroot_plant_stage2|berry_bush_stage0|book_page|camel_painting_option2|carrot_plant_stage0|carrot_plant_stage1|carrot_plant_stage2|crimson_trapdoor|cursemetal_armour_2|date_pudding_option2 … [truncated]
+       ProfileCardAchievements: () => bp,
+       default: () => lp
+     });
+     gp(41039);
+     var Zp = gp(41099),
+       Tp = gp(1521),
+       zp = gp(1875),
+       Op = gp(41048),
+       Dp = gp(41077),
+       ap = gp(41085),
+       Bp = gp(41094),
+       Ip = gp(1620);
+ 
+     function lp(pp) {
+       let {
+         player: op
+ ... (97 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/281.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/281.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696)

#### 1. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/281.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/281.js#L2)

```diff
- export const ids = [281];
+ export const ids = [279, 281];
```

#### 2. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L4-L207` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/281.js#L4) · [Before (L4-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/281.js#L4-L207)

```diff
-   39798: (xx, Ex, Hx) => {
-     Hx.r(Ex), Hx.d(Ex, {
-       rasterNametag: () => Bx
-     });
-     var Kx = Hx(39806),
-       rx = Hx(39810),
-       vx = Hx(39893);
-     async function Bx(xx) {
-       var Ex;
-       await vx.j.load();
-       const Hx = {
-           name: xx.name,
-           info: null,
-           colour: null !== (Ex = xx.nameColour) && void 0 !== Ex ? Ex : "default",
-           ranks: xx.ranks,
-           effects: [],
- ... (188 more removed lines; see GitHub link above)
+   43401: (pp, op, gp) => {
```

#### 3. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L210-L213` → after: `L7-L842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L7-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/281.js#L7-L842) · [Before (L210-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/281.js#L210-L213)

```diff
-       f: () => vx
-     });
-     const Kx = 4e5,
-       rx = 2;
+       d: () => jp
+     });
+     gp(43406);
+     var Zp = gp(64),
+       Tp = gp(1396),
+       zp = gp.n(Tp),
+       Op = gp(1521),
+       Dp = gp(1607),
+       ap = gp(41056),
+       Bp = gp(43388),
+       Ip = gp(41077),
+       lp = gp(43411),
+       bp = gp(1620);
+ 
+     function jp() {
+       const {
+ ... (820 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L216-L220` → after: `L845-L1088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L845-L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/281.js#L845-L1088) · [Before (L216-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/281.js#L216-L220)

```diff
-       let [vx, Bx] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [xx, Ex], ox = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Kx, fx = Math.min(Number.isFinite(Hx) && Hx > 0 ? Hx : 1, rx);
-       const cx = Math.max(0, vx, xx) * Math.max(0, Bx, Ex) * fx * fx;
-       return cx > ox && (fx *= Math.sqrt(ox / cx)), [Math.max(1, Math.floor(Math.max(0, xx) * fx)), Math.max(1, Math.floor(Math.max(0, Ex) * fx))]
-     }
-   }
+       let Tp = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
+       const zp = pp(Dp[op], {
+         game: Op(pp, gp),
+         minutes: Zp.l
+       });
+       return null === Tp ? zp : pp("achievements:countsInWithMaxPerMinute", {
+         where: zp,
+         max: Tp
+       })
+     }
+ 
+     function Bp(pp, op, gp, zp) {
+       const Dp = zp.filter((pp => {
+         var op;
+         return (null === (op = (0, Tp.o)(pp)) || void 0 === op ? void 0 : op.scope) === gp
+       })).length;
+ ... (228 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/282.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/282.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8)

#### 1. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/282.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/282.js#L2)

```diff
- export const ids = [282];
+ export const ids = [279, 282];
```

#### 2. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L4` → after: `L4-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L4-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/282.js#L4-L262) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/282.js#L4)

```diff
-   42365: (xx, Ex, Hx) => {
+   54237: (pp, op, gp) => {
+     gp.r(op), gp.d(op, {
+       GameAchievementsPanel: () => kp,
+       default: () => Lp
+     });
+     gp(41039);
+     var Zp = gp(64),
+       Tp = gp(1396),
+       zp = gp.n(Tp),
+       Op = gp(1362),
+       Dp = gp(41060),
+       ap = gp(43315),
+       Bp = gp(1521),
+       Ip = gp(43301),
+       lp = gp(1607),
+       bp = gp(1954),
+ ... (243 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L6-L7` → after: `L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/282.js#L264) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/282.js#L6-L7)

```diff
-       c: () => Bx,
-       d: () => vx
+       c: () => Zp
```

#### 4. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L9-L938` → after: `L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/282.js#L266) · [Before (L9-L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/282.js#L9-L938)

```diff
-     var Kx = Hx(2801),
-       rx = Hx(742);
- 
-     function vx(xx, Ex) {
-       return null !== xx.gameSource && (0, Kx.i)(Ex, xx.gameSource)
-     }
- 
-     function Bx(xx, Ex) {
-       if (null === xx.gameSource || "" === xx.gameSource || null === Ex) return !0;
-       const Hx = (0, rx.l)(Ex) ? (0, rx.p)(Ex) : null;
-       return null !== Hx && vx(xx, Hx)
-     }
-   },
-   42315: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       d: () => ox
- ... (914 more removed lines; see GitHub link above)
+     const Zp = 10
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/283.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/283.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e)

#### 1. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L4-L6` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/283.js#L4-L8) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/283.js#L4-L6)

```diff
-   39798: (xx, Ex, Hx) => {
-     Hx.r(Ex), Hx.d(Ex, {
-       rasterNametag: () => Bx
+   38476: (pp, op, gp) => {
+     gp.d(op, {
+       e: () => Vp,
+       f: () => vp,
+       h: () => dp
```

#### 2. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L8-L11` → after: `L10-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L10-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/283.js#L10-L314) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/283.js#L8-L11)

```diff
-     var Kx = Hx(39806),
-       rx = Hx(39810),
-       vx = Hx(39893);
-     async function Bx(xx) {
+     var Zp = gp(1396),
+       Tp = gp.n(Zp),
+       zp = gp(2082),
+       Op = gp(738),
+       Dp = gp(4157),
+       ap = gp(1521),
+       Bp = gp(2707),
+       Ip = gp(1954),
+       lp = gp(2784),
+       bp = gp(3170),
+       jp = gp(3279),
+       qp = gp(4570),
+       Cp = gp(3978),
+       ip = gp(4739),
+       Up = gp(5153),
+       rp = gp(1620);
+ ... (289 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L13-L33` → after: `L316-L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L316-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/283.js#L316-L434) · [Before (L13-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/283.js#L13-L33)

```diff
-       await vx.j.load();
-       const Hx = {
-           name: xx.name,
-           info: null,
-           colour: null !== (Ex = xx.nameColour) && void 0 !== Ex ? Ex : "default",
-           ranks: xx.ranks,
-           effects: [],
-           health: null,
-           aB: null,
-           hideNameSeed: null,
-           player: !xx.isYou && void 0 === xx.relation
-         },
-         Bx = document.createElement("canvas");
-       Bx.getContext("2d", {
-         willReadFrequently: !0
-       });
- ... (5 more removed lines; see GitHub link above)
+       null === (pp = xp) || void 0 === pp || pp.tearDownNotification()
+     }
+     const tp = {
+       held: "gift",
+       claimed: "check",
+       claimable: "gift",
+       needsHyper: "lock",
+       locked: "lock"
+     };
+ 
+     function ep(pp) {
+       var op;
+       let {
+         reward: gp,
+         rewardKey: Tp,
+         confirmedSkipPrice: Dp
+ ... (103 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L37-L46` → after: `L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/283.js#L480) · [Before (L37-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/283.js#L37-L46)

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
+   38472: (pp, op, gp) => {
```

#### 5. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L49-L50` → after: `L483-L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L483-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/283.js#L483-L522) · [Before (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/283.js#L49-L50)

```diff
-       h: () => Kx
-     })
+       e: () => lp
+     });
+     gp(5155);
+     var Zp = gp(1981),
+       Tp = gp(4544),
+       zp = gp(4976),
+       Op = gp(5181),
+       Dp = gp(4604),
+       ap = gp(5030),
+       Bp = gp(1620);
+ 
+     function Ip(pp, op, gp, Zp, Tp) {
+       const Op = (0, Bp.jsxs)(Bp.Fragment, {
+         children: [(0, Bp.jsx)("div", {
+           className: "PremiumCurrencyPurchaseIcon SeasonPassSkipCardIcon",
+           children: (0, Bp.jsx)(ap.c, {
+ ... (24 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L52-L63` → after: `L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/283.js#L524) · [Before (L52-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/283.js#L52-L63)

```diff
-   39904: (xx, Ex, Hx) => {
-     function Kx() {
-       return Hx(39909)
-     }
- 
-     function rx() {
-       return Hx(39915)
-     }
- 
-     function vx(xx) {
-       return ["pl", "ru", "tr", "uk", "vi"].includes(xx)
-     }
+   38470: (pp, op, gp) => {
```

#### 7. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L65-L68` → after: `L526-L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L526-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/283.js#L526-L570) · [Before (L65-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/283.js#L65-L68)

```diff
-       c: () => vx,
-       e: () => Kx,
-       g: () => rx
-     })
+       c: () => Op
+     });
+     var Zp = gp(2611),
+       Tp = gp(2011);
+     const zp = new class {
+       constructor() {
+         this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
+       }
+       save(pp, op) {
+         pp !== this.userContext && this.sendHeld(), this.userContext = pp;
+         for (const [Zp, Tp] of op) this.pending.set(Zp, Tp);
+         if (null !== this.timer) return;
+         const gp = this.lastSentAt + 1100 - Date.now();
+         gp <= 0 ? this.send(pp) : (this.timer = setTimeout((() => {
+           this.sendHeld()
+         }), gp), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
+ ... (29 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L70-L75` → after: `L572-L573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L572-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/283.js#L572-L573) · [Before (L70-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/283.js#L70-L75)

```diff
-   39909: (xx, Ex, Hx) => {
-     xx.exports = Hx.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
-   },
-   39915: (xx, Ex, Hx) => {
-     xx.exports = Hx.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
-   }
+   38502: () => {},
+   38507: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/284.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/284.js` (24 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887)

#### 1. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/284.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/284.js#L4)

```diff
-   42630: (xx, Ex, Hx) => {
+   54565: (pp, op, gp) => {
```

#### 2. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L6-L8` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/284.js#L6) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/284.js#L6-L8)

```diff
-       openMobLineupPreview: () => mx,
-       openMobPreview: () => ex,
-       openPetPreview: () => Lx
+       CharacterCustomisationUI: () => vo
```

#### 3. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L10-L37` → after: `L8-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L8-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/284.js#L8-L59) · [Before (L10-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/284.js#L10-L37)

```diff
-     var Kx = Hx(41346),
-       rx = Hx(41626),
-       vx = Hx(42637),
-       Bx = Hx(41937),
-       ox = Hx(41945),
-       fx = Hx(41821),
-       cx = Hx(42647),
-       Tx = Hx(43533),
-       px = Hx(43541),
-       hx = Hx(40411),
-       Px = Hx(42656),
-       Zx = Hx(42670),
-       jx = Hx(42688),
-       Yx = Hx(42694),
-       Sx = Hx(42829),
-       dx = Hx(42711),
- ... (12 more removed lines; see GitHub link above)
+     var Zp = gp(64),
+       Tp = gp(3970),
+       zp = gp(6247),
+       Op = gp(6223),
+       Dp = gp(1437),
+       ap = gp(1446),
+       Bp = gp(1396),
+       Ip = gp.n(Bp),
+       lp = gp(812),
+       bp = gp(756),
+       jp = gp(738),
+       qp = gp(432),
+       Cp = gp(1521),
+       ip = gp(3257),
+       Up = gp(2073),
+       rp = gp(4494),
+ ... (36 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L39-L93` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/284.js#L61) · [Before (L39-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/284.js#L39-L93)

```diff
-       }(Ex).map((Ex => function(xx, Ex) {
-         const {
-           modelGlb: Hx,
-           texture: Kx
-         } = Ex, rx = (0, Sx.d)(Ex), vx = `${(0,dx.i)(Hx,Kx)}|${rx.keepTransforms}`;
-         let Bx = Rx.get(vx);
-         return Bx || (Bx = (0, ux.g)(xx, Hx, Kx, rx).then(ux.k, (xx => {
-           throw Rx.delete(vx), xx
-         })), Rx.set(vx, Bx)), Bx
-       }(xx, Ex).then((xx => ({
-         attachment: Ex,
-         nodes: xx
-       })), (xx => (console.error(`Mob preview: could not load ${Ex.modelGlb}`, xx), null)))));
-       return Promise.all(Hx).then((xx => xx.filter((xx => null !== xx))))
-     }
-     var Ax = Hx(6595),
- ... (39 more removed lines; see GitHub link above)
+       }
```

#### 5. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L95-L100` → after: `L63-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L63-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/284.js#L63-L127) · [Before (L95-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/284.js#L95-L100)

```diff
- 
-     function yx(xx) {
-       let Ex = Vx.get(xx);
-       return Ex || (Ex = nx.v[xx].loadModel(Ix().xx, !1).then((xx => (xx.JQ(!1), xx)), (Ex => {
-         throw Vx.delete(xx), Ex
-       })), Vx.set(xx, Ex)), Ex
+     class wp extends mp.e {
+       constructor() {
+         let pp = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new Gp;
+         super("saved outfits", (async op => {
+           const gp = pp.isFor(op.whamm),
+             Zp = new Map(pp.slots),
+             Tp = await Wp.d.getSavedOutfits(op);
+           return gp ? pp.overlay(Tp, Zp) : Tp
+         })), this.unsaved = pp, this.started = !1, this.sending = !1
+       }
+       ensureLoaded() {
+         if (this.started) {
+           if (!this.getState().failed) return
+         } else this.started = !0, this.watchAccount();
+         this.refresh()
+       }
+ ... (49 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L106-L115` → after: `L135-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L135-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/284.js#L135-L137) · [Before (L106-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/284.js#L106-L115)

```diff
-         mobType: rx,
-         variation: vx,
-         animation: Bx
-       } = xx, fx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, Sx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0, ax = arguments.length > 3 ? arguments[3] : void 0;
-       const Rx = null !== (Ex = null === fx || void 0 === fx ? void 0 : fx.size) && void 0 !== Ex ? Ex : 1,
-         Fx = null !== (Hx = null === fx || void 0 === fx ? void 0 : fx.cosmetics) && void 0 !== Hx ? Hx : [],
-         Xx = null !== (Kx = null === fx || void 0 === fx ? void 0 : fx.dD) && void 0 !== Kx ? Kx : null;
-       let qx = !1,
-         gx = null,
-         Vx = null;
+         wornOutfit: op,
+         onApply: gp
+       } = pp;
```

#### 7. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L117-L119` → after: `L139-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L139-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/284.js#L139-L147) · [Before (L117-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/284.js#L117-L119)

```diff
-         engine: Ux,
-         xx: kx
-       } = Ix(), Mx = kx.onBeforeRenderObservable.add((() => {
+         t: Tp
+       } = (0, Cp.D)(), {
+         accountId: zp,
+         data: Op
+       } = (0, mp.l)(Pp, !1), {
+         userContext: ap
+       } = (0, Dp.d)();
+ 
+       function Bp(pp) {
```

#### 8. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L121-L173` → after: `L149-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L149-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/284.js#L149-L151) · [Before (L121-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/284.js#L121-L173)

```diff
-         null === (xx = Vx) || void 0 === xx || xx.render(Ux.getDeltaTime())
-       })), Jx = null === Xx ? null : yx(Xx).catch((xx => (console.error(`Mob preview: could not load ${Xx}`, xx), null)));
-       return Promise.all([lx(rx), Jx, tx(Ix().xx, Fx)]).then((xx => {
-         var Ex, Hx, Kx, tx;
-         let [lx, yx, Ux] = xx;
-         if (qx) return;
-         const kx = (0, Gx.e)().Op.YC,
-           {
-             hitBoxDimensions: Mx
-           } = (0, Tx.b)(rx),
-           Jx = Ax.c / Math.max(Mx.height, Mx.width);
-         if (gx = (0, Yx.f)(rx, Jx * Rx, !0, !0), kx.setPosition(gx, Sx, -Mx.height * Jx / 2 + (null !== (Ex = null === fx || void 0 === fx ? void 0 : fx.lift) && void 0 !== Ex ? Ex : 0) * Ax.f, 0), kx.setRotationEulerY(gx, Dx), lx.meshApi instanceof Qx.d && Fx.length > 0) {
-           for (const [xx, Ex] of Fx) lx.meshApi.updatePlayerCosmetic(null, gx, xx, Ex, !0);
-           ! function(xx, Ex) {
-             const Hx = (0, Gx.e)().Op.YC;
-             for (const {
- ... (37 more removed lines; see GitHub link above)
+         (0, dp.c)(null !== (gp = Pp.getState().data) && void 0 !== gp ? gp : [], op, pp) ? cp.i.showMessage({
+           translationKey: "homePage:outfitAlreadySaved"
+         }): Pp.save(pp, op)
```

#### 9. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L179-L187` → after: `L242-L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L242-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/284.js#L242-L270) · [Before (L179-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/284.js#L179-L187)

```diff
-         mobType: Ex,
-         variation: Hx,
-         metaInfo: Kx,
-         tamed: rx
-       } = xx, vx = !1, Bx = null, ox = 0;
-       const fx = (0, Gx.e)(),
-         cx = fx.Op.YC,
-         Tx = xx => {
-           ox += Xx * (xx / 1e3) % (2 * Math.PI), cx.setRotationEulerY(Bx, ox)
+         bZ: op,
+         jZ: gp,
+         missingRanks: Zp,
+         playerRanks: Tp,
+         canBuy: zp,
+         closePopup: Op
+       } = pp;
+       const {
+         t: Dp
+       } = (0, Cp.D)(), ap = (0, Rp.t)(Date.now()), Bp = jp.r.find((pp => Tp.includes(pp.rank))), Ip = Dp((void 0 === Bp ? ap : (0, Rp.n)(Bp.id)).nameKey), {
+         title: lp,
+         subtitle: qp,
+         textOpts: ip,
+         soldRankUnlocks: Up
+       } = function(pp, op, gp, Zp) {
+         const Tp = pp.find((pp => !(0, jp.j)(jp.r, pp)));
+ ... (13 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L193-L196` → after: `L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/284.js#L273) · [Before (L193-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/284.js#L193-L196)

```diff
-           wool: "Sheared" !== Kx,
-           saddle: "Saddled" === Kx,
-           antlers: "Antlers" === Kx,
-           collar: rx
+           rank: bp.j[Tp].chatTag[0].str
```

#### 11. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L198-L204` → after: `L275-L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L275-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/284.js#L275-L313) · [Before (L198-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/284.js#L198-L204)

```diff
-         for (const [Ex, Hx] of Object.entries(ox)) cx.hasGroup(Bx, Ex) && xx.meshApi.setMeshGroupVisibility(Bx, Ex, Hx);
-         cx.set(Bx, "aOpacity", 1), fx.on("renderTickBegin", Tx)
-       })).catch((xx => {
-         console.error(`Pet preview: could not load ${Ex}`, xx)
-       })), () => {
-         vx = !0, fx.off("renderTickBegin", Tx), null !== Bx && cx.delete(Bx)
-       }
+         return {
+           title: "homePage:creatorCape",
+           subtitle: op.some(bp.m) ? "homePage:creatorCapeOtherTier" : "homePage:creatorCapeHow",
+           textOpts: {
+             title: zp,
+             subtitle: {
+               ...zp,
+               tierRank: Zp
+             }
+           },
+           soldRankUnlocks: !1
+         }
+       }(Zp, Tp, ap, Ip), rp = zp && Up;
+       return (0, Yp.jsx)(Ep.i, {
+         className: "RankLockedCosmeticPopup",
+         title: lp,
+ ... (23 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L206-L229` → after: `L315-L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L315-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/284.js#L315-L329) · [Before (L206-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/284.js#L206-L229)

```diff
-     class Mx {
-       constructor(xx, Ex) {
-         let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .8;
-         this.place = Ex, this.remove = null;
-         const {
-           engine: Kx,
-           xx: rx,
-           canvas: vx,
-           camera: Bx
-         } = Ix();
-         xx.appendChild(vx), Bx.fov = Hx, Bx.radius = Ax.f / (2 * Math.tan(Hx / 2)), Kx.resize(), Kx.runRenderLoop((() => {
-           rx.render()
-         }))
-       }
-       show(xx) {
-         var Ex;
- ... (8 more removed lines; see GitHub link above)
+     var fp = gp(38470),
+       Kp = gp(4471);
+ 
+     function Np(pp, op) {
+       const gp = (0, ip.j)(pp, op);
+       return void 0 === (null === gp || void 0 === gp ? void 0 : gp.colourGroup) ? null : `${gp.cosmeticPack}_${pp}_${gp.colourGroup}`
+     }
+ 
+     function po(pp, op) {
+       const gp = new Set,
+         Zp = new Set,
+         Tp = new Set;
+       for (const zp of Object.keys(ip.d[pp])) {
+         const Op = Np(pp, zp);
+         null !== Op && ((0, Kp.y)(pp, zp, op) ? (Zp.add(Op), (0, Kp.C)((0, ip.j)(pp, zp).cosmeticPack, op) || Tp.add(Op)) : gp.add(Op))
```

#### 13. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L231` → after: `L331-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L331-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/284.js#L331-L354) · [Before (L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/284.js#L231)

```diff
-       close() {
+       for (const zp of gp) Zp.has(zp) && Tp.add(zp);
+       return Tp
+     }
+ 
+     function oo(pp, op, gp) {
+       var Zp;
+       const Tp = (0, ip.j)(pp, op);
+       if (void 0 === (null === Tp || void 0 === Tp ? void 0 : Tp.colourGroup)) return null;
+       const zp = null === (Zp = yp.d[Tp.cosmeticPack].colourGroups) || void 0 === Zp ? void 0 : Zp[Tp.colourGroup];
+       return !0 !== (null === zp || void 0 === zp ? void 0 : zp.showSwatchSelector) || gp.has(Np(pp, op)) ? null : zp
+     }
+ 
+     function go(pp, op, gp, Zp) {
+       return !(0, Kp.y)(pp, op, gp) || Zp && null !== (0, Kp.p)(pp, op, gp)
+     }
+ 
+ ... (8 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L233` → after: `L356-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L356-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/284.js#L356-L371) · [Before (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/284.js#L233)

```diff
-         Ix().engine.stopRenderLoop(), null === (xx = this.remove) || void 0 === xx || xx.call(this), this.remove = null
+         if (!go(pp, ap, op, gp)) continue;
+         const Op = oo(pp, ap, Tp),
+           Bp = (0, ip.g)(ap);
+         if (null === Op || !Bp) {
+           zp.push({
+             jZ: ap,
+             hasColours: !1
+           });
+           continue
+         }
+         const Ip = (0, yp.j)(Op.colours),
+           lp = null !== (Dp = Zp[Np(pp, ap)]) && void 0 !== Dp ? Dp : Ip;
+         (null === (0, ip.j)(pp, `${pp}_${Bp[0]}_${lp}`) ? Ip : lp).toString() === Bp[1].toString() && zp.push({
+           jZ: ap,
+           hasColours: !0
+         })
```

#### 15. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L236-L261` → after: `L375-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L375-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/284.js#L375-L385) · [Before (L236-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/284.js#L236-L261)

```diff
-     class Jx {
-       constructor(xx) {
-         this.preview = void 0, this.view = {
-           figures: [],
-           shown: []
-         }, this.aspect = 1, this.placed = [], this.drawnView = null, this.preview = new Mx(xx, (() => () => {}), .3)
-       }
-       show(xx) {
-         xx.figures !== this.view.figures && this.preload(xx.figures), this.view = xx, this.place()
-       }
-       resize(xx, Ex) {
-         this.preview.resize(xx, Ex), this.aspect = xx / Ex, this.place()
-       }
-       close() {
-         this.preview.close();
-         for (const xx of this.placed) null === xx || void 0 === xx || xx.remove();
- ... (10 more removed lines; see GitHub link above)
+     const To = CSS.supports("content-visibility", "auto");
+ 
+     function zo(pp, op, gp) {
+       const Tp = (0, Zp.useRef)(null),
+         zp = (0, Zp.useRef)(new Map),
+         Op = (0, Zp.useRef)(null),
+         Dp = (0, Zp.useRef)(null),
+         [ap, Bp] = (0, Zp.useState)(new Set);
+ 
+       function Ip() {
+         null !== Dp.current && (cancelAnimationFrame(Dp.current), Dp.current = null)
```

#### 16. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L263-L292` → after: `L387-L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L387-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/284.js#L387-L396) · [Before (L263-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/284.js#L263-L292)

```diff
-       place() {
-         const {
-           figures: xx,
-           shown: Ex
-         } = this.view, Hx = xx.map(((Hx, Kx) => {
-           var rx;
-           const vx = null !== (rx = this.placed[Kx]) && void 0 !== rx ? rx : null;
-           if (!Ex[Kx]) return null === vx || void 0 === vx || vx.remove(), null;
-           const Bx = (ox = (Kx + .5) / xx.length, fx = this.aspect, (.5 - ox) * Ax.f * fx);
-           var ox, fx;
-           if (null !== vx && vx.figure === Hx && vx.x === Bx) return vx;
-           null === vx || void 0 === vx || vx.remove();
-           const cx = {
-             figure: Hx,
-             x: Bx,
-             placed: !1,
- ... (14 more removed lines; see GitHub link above)
+ 
+       function lp(pp, op, gp) {
+         if (0 === gp) return void(Dp.current = null);
+         const Zp = Tp.current,
+           zp = Zp.scrollTop;
+         Zp.scrollTop += pp.getBoundingClientRect().top - Zp.getBoundingClientRect().top;
+         const Op = Zp.scrollTop === zp ? op + 1 : 0;
+         Dp.current = Op > 2 ? null : requestAnimationFrame((() => {
+           lp(pp, Op, gp - 1)
+         }))
```

#### 17. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L294-L301` → after: `L398-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L398-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/284.js#L398-L446) · [Before (L294-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/284.js#L294-L301)

```diff
-       checkDrawn() {
-         const {
-           view: xx
-         } = this;
-         this.placed.every(((Ex, Hx) => !xx.shown[Hx] || !0 === (null === Ex || void 0 === Ex ? void 0 : Ex.placed))) && this.drawnView !== xx && (this.drawnView = xx, Ix().xx.onAfterRenderObservable.addOnce((() => {
-           var Ex;
-           this.view === xx && this.drawnView === xx && (null === (Ex = xx.onDrawn) || void 0 === Ex || Ex.call(xx))
-         })))
+       return (0, Zp.useEffect)((() => {
+         if (To) return;
+         const pp = new Map;
+         for (const [gp, Zp] of zp.current) pp.set(Zp, gp);
+         const op = new IntersectionObserver((op => {
+           const gp = op.filter((pp => pp.isIntersecting));
+           gp.length > 0 && Bp((op => {
+             const Zp = new Set(op);
+             for (const Tp of gp) Zp.add(pp.get(Tp.target));
+             return Zp
+           }))
+         }), {
+           root: Tp.current,
+           rootMargin: "100% 0px"
+         });
+         for (const gp of pp.keys()) op.observe(gp);
+ ... (33 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L306` → after: `L454-L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L454-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/284.js#L454-L543) · [Before (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/284.js#L306)

```diff
-       return new Mx(xx, Ux)
+       let {
+         emotes: op,
+         equippedEmoteIds: gp,
+         ownedPacks: Zp,
+         onUpdateLoadout: Tp,
+         onEmoteSelected: zp,
+         onEquipPreviewSkin: Op
+       } = pp;
+       const {
+         t: Dp
+       } = (0, Cp.D)(), ap = new Set(gp), Bp = gp.length >= lp.k;
+       return (0, Yp.jsxs)(Yp.Fragment, {
+         children: [!1, (0, Yp.jsxs)("div", {
+           className: "EmoteLoadoutSummary",
+           children: [(0, Yp.jsx)("span", {
+             className: "EmoteLoadoutSummaryText SmallTextBold",
+ ... (74 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L310` → after: `L548-L591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L548-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/284.js#L548-L591) · [Before (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/284.js#L310)

```diff
-       return new Jx(xx)
+       var op;
+       let {
+         bZ: gp,
+         jZ: Zp,
+         colourGroup: Tp,
+         onPickColour: zp
+       } = pp;
+       const Op = null === (op = (0, ip.g)(Zp)) || void 0 === op ? void 0 : op[1].toString(),
+         Dp = Tp.colours.map(((pp, op) => ({
+           colour: pp,
+           index: op
+         }))).sort(((pp, op) => pp.colour.order - op.colour.order));
+       return (0, Yp.jsxs)(Io.b, {
+         level: 3,
+         size: "medium",
+         surface: "panel",
+ ... (28 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L314` → after: `L616-L635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L616-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/284.js#L616-L635) · [Before (L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/284.js#L314)

```diff
-       return new Mx(xx, kx)
+       let {
+         get: {
+           kind: op,
+           pack: gp
+         }
+       } = pp;
+       const {
+         t: Zp
+       } = (0, Cp.D)();
+       return (0, Yp.jsxs)(Sp.R, {
+         className: "CharCustomisationGet",
+         onClick: () => {
+           (0, jo.f)(gp, "triedOnGet")
+         },
+         children: [(0, Yp.jsx)(kp.e, {
+           name: "store"
+ ... (4 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L316-L317` → after: `L637-L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L637-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/284.js#L637-L638) · [Before (L316-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/284.js#L316-L317)

```diff
-   },
-   39928: (xx, Ex, Hx) => {
+     var Uo = gp(4480);
+ 
```

#### 22. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L319-L326` → after: `L640-L664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L640-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/284.js#L640-L664) · [Before (L319-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/284.js#L319-L326)

```diff
-       let Ex = vx[xx];
-       const Hx = xx.split(" ");
-       if (Hx.splice(Hx.length - 2, 2), Hx.length > 0) {
-         const xx = Hx.join(" "),
-           Kx = rx[xx];
-         Kx && (Ex = Kx)
-       }
-       return Ex
+       let {
+         locked: op,
+         children: gp
+       } = pp;
+       return op ? (0, Yp.jsx)(Vo, {
+         children: gp
+       }) : gp
+     }
+ 
+     function Vo(pp) {
+       var op;
+       let {
+         children: gp
+       } = pp;
+       const {
+         t: Zp
+ ... (9 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L329-L330` → after: `L1079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/284.js#L1079) · [Before (L329-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/284.js#L329-L330)

```diff
-       c: () => vx,
-       e: () => Kx
+       c: () => Op
```

#### 24. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L332-L355` → after: `L1081-L1099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1081-L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/284.js#L1081-L1099) · [Before (L332-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/284.js#L332-L355)

```diff
-     const rx = {
-         Black: [29, 29, 33],
-         Red: [176, 46, 38],
-         Green: [94, 124, 22],
-         Brown: [131, 84, 50],
-         Blue: [60, 68, 170],
-         Purple: [137, 50, 184],
-         Cyan: [22, 156, 156],
-         "Light Gray": [157, 157, 151],
-         Gray: [71, 79, 82],
-         Pink: [243, 139, 170],
-         Lime: [128, 199, 31],
-         Yellow: [254, 216, 61],
-         "Light Blue": [58, 179, 218],
-         Magenta: [199, 78, 189],
-         Orange: [249, 128, 29],
- ... (8 more removed lines; see GitHub link above)
+     var Zp = gp(2611),
+       Tp = gp(2011);
+     const zp = new class {
+       constructor() {
+         this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
+       }
+       save(pp, op) {
+         pp !== this.userContext && this.sendHeld(), this.userContext = pp;
+         for (const [Zp, Tp] of op) this.pending.set(Zp, Tp);
+         if (null !== this.timer) return;
+         const gp = this.lastSentAt + 1100 - Date.now();
+         gp <= 0 ? this.send(pp) : (this.timer = setTimeout((() => {
+           this.sendHeld()
+         }), gp), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
+           "hidden" === document.visibilityState && this.sendHeld()
+         }))))
+ ... (3 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/285.js` (bvbs3a.145410a6 → wzxp2c.0107583b)

- **File**: `bundles/bloxd.io/chunks/js/285.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2)

#### 1. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/285.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/285.js#L4)

```diff
-   42139: (xx, Ex, Hx) => {
+   38619: (pp, op, gp) => {
```

#### 2. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/285.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/285.js#L6)

```diff
-       d: () => Kx,
+       c: () => Tp,
```

#### 3. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L9-L10` → after: `L9-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/7732d997c806618eb2fc6b488eca67da9ee94121...build/bloxd.io/wzxp2c.0107583b#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L9-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/wzxp2c.0107583b/bundles/bloxd.io/chunks/js/285.js#L9-L28) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/7732d997c806618eb2fc6b488eca67da9ee94121/bundles/bloxd.io/chunks/js/285.js#L9-L10)

```diff
-     const Kx = "The world isn't loaded, so no blocks can be seen.",
-       rx = "The world isn't loaded, so nothing in it can be seen."
+     var Zp = gp(6018);
+ 
+     function Tp() {
+       if ("undefined" === typeof BroadcastChannel) return null;
+       const pp = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
+       try {
+         const op = new BroadcastChannel(Zp.l);
+         op.postMessage({
+           stored: pp
+         }), op.close()
+       } catch {
+         return null
+       }
+       return pp
+     }
+ 
+ ... (4 more added lines; see GitHub link above)
```
