# Changed — Bundle Modifications Report (Part 008 / 073)

- **Updated at**: `2026-12-02T00:57 JST`
- **Part**: `8 / 73` (**328** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 007](part-007.md) · [Part 009 →](part-009.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/146.js` (2goem.1258214c → 1zrnn8.1a81ae0c · continued)

- **File**: `bundles/bloxd.io/chunks/js/146.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af)

#### 6. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L81-L152` → after: `L605-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L605-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/146.js#L605-L613) · [Before (L81-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/146.js#L81-L152)

```diff
-           }), ox && (0, dx.jsxs)("div", {
-             className: "ShaderPackCardStats",
-             children: [(0, dx.jsxs)("div", {
-               className: "ShaderPackCardUses SmallTextBold",
-               children: [(0, dx.jsx)(Sx.e, {
-                 name: "download"
-               }), (0, Yx.N)(ox.downloads)]
-             }), rx && (0, dx.jsx)(ix.v, {
-               onClick: rx.onToggle,
-               isLiked: !0 === rx.isFavourite,
-               isLoading: null === rx.isFavourite
-             })]
-           })]
-         })
-       })
-     }
- ... (56 more removed lines; see GitHub link above)
+           }), (0, ne.jsx)(Xe, {
+             state: fe,
+             item: Pe,
+             price: (0, Fe.f)(Pe),
+             busy: Ne,
+             onAct: Ke,
+             onNeedRecipient: ie,
+             onLogin: Oe
+           })]
```

#### 7. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L156-L165` → after: `L617-L631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L617-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/146.js#L617-L631) · [Before (L156-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/146.js#L156-L165)

```diff
- 
-     function Qx(xx) {
-       return "mine" === xx.section ? "shaderPackListing:noOwnPacks" : (0, Fx.v)(xx) ? "general:noResults" : "favourites" === xx.section ? "shaderPackListing:noFavourites" : "general:noResults"
-     }
-     var mx = Ox(7903);
-     const sx = 24,
-       nx = {
-         favourites: "general:favourites",
-         mine: "shaderPackListing:mine"
-       };
+   },
+   7748: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       b: () => Fe,
+       f: () => Qe
+     });
+     var Be = Pe(1826),
+       fe = Pe(638),
+       Ee = Pe(5159);
+     const Ne = ["snowmanSet", "skis", "reindeerPet"];
+ 
+     function Qe(ee) {
+       var Me;
+       return null !== (Me = (0, Be.f)(ee)) && void 0 !== Me ? Me : Be.i[Be.i.length - 1]
+     }
```

#### 8. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L168-L186` → after: `L634-L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L634-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/146.js#L634-L640) · [Before (L168-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/146.js#L168-L186)

```diff
-       var xx, Hx, Ox, hx;
-       const {
-         t: Wx
-       } = (0, zx.D)(), Yx = (0, Dx.useNavigatePreserveSearch)(), ux = (0, Kx.x)(), {
-         userContext: Gx,
-         isUserContextUpdating: Qx
-       } = (0, Ax.b)(), [lx, ex] = (0, bx.j)(), [px, Ex] = (0, bx.h)(), Rx = (0, rx.useRef)(!1), [Ux, qx] = (0, ox.m)(), Lx = (0, Fx.F)(Ux), [Vx, wx] = (0, rx.useState)(null !== (xx = Lx.searchQuery) && void 0 !== xx ? xx : ""), Bx = (0, rx.useRef)(null), {
-         searchQuery: Zx
-       } = Lx;
-       (0, rx.useEffect)((() => {
-         wx(null !== Zx && void 0 !== Zx ? Zx : ""), Bx.current && (Bx.current.value = null !== Zx && void 0 !== Zx ? Zx : "")
-       }), [Zx]);
-       const [gx, Cx] = (0, rx.useState)(null), [kx, yx] = (0, rx.useState)(!1), [vx, xH] = (0, rx.useState)(!1), [HH, OH] = (0, rx.useState)(0), rH = (0, rx.useRef)(0), KH = JSON.stringify(Lx), hH = (0, Fx.m)();
- 
-       function cH() {
-         null !== hH ? (Yx(hH), fx.b.set({
- ... (3 more removed lines; see GitHub link above)
+       const ee = Qe(Date.now()),
+         Me = {};
+       let Pe = 0;
+       for (const fe of ee.tiers) {
+         const ee = fe.hyper;
+         var Be;
+         if ("cosmetic" === (null === ee || void 0 === ee ? void 0 : ee.kind) && Ne.includes(ee.id)) Object.assign(Me, null === (Be = (0, Ee.u)(ee)) || void 0 === Be ? void 0 : Be.cosmetics), Pe++
```

#### 9. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L188-L196` → after: `L642-L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L642-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/146.js#L642-L644) · [Before (L188-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/146.js#L188-L196)

```diff
- 
-       function JH(xx) {
-         qx((Hx => {
-           (0, Fx.jb)(Hx, {
-             ...Lx,
-             pageNumber: 1,
-             ...xx
-           })
-         }))
+       return Pe < Ne.length && console.warn(`Hyper Rank's character wears ${Pe} of its ${Ne.length} rewards: ${ee.seasonId} lacks the others`), {
+         ...Me,
+         cape: fe.f.cape
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/147.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/147.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05)

#### 1. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L4` → after: `L4-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L4-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/147.js#L4-L262) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/147.js#L4)

```diff
-   7887: (xx, Hx, Ox) => {
+   7736: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       e: () => be,
+       h: () => De
+     });
+     var Be = Pe(638),
+       fe = Pe(1355),
+       Ee = Pe(5159),
+       Ne = Pe(1585),
+       Qe = Pe(5166),
+       Fe = Pe(7744),
+       ge = Pe(1251),
+       Ue = Pe.n(ge),
+       Ke = Pe(59),
+       ke = Pe(3186),
+       ie = Pe(1456);
+ ... (243 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L8-L11` → after: `L266-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L266-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/147.js#L266-L306) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/147.js#L8-L11)

```diff
-     var rx = Ox(1271),
-       Kx = Ox.n(rx),
-       hx = Ox(1360),
-       cx = Ox(1484);
+     var Be = Pe(59),
+       fe = Pe(638),
+       Ee = Pe(3168),
+       Ne = Pe(4315),
+       Qe = Pe(105),
+       Fe = Pe(1355),
+       ge = Pe(4375),
+       Ue = Pe(4383),
+       Ke = Pe(1702),
+       ke = Pe(3847),
+       ie = Pe(151),
+       de = Pe(1605),
+       me = Pe(1576),
+       Oe = Pe(1456);
+ 
+     function Re() {
+ ... (25 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L15-L16` → after: `L310-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L310-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/147.js#L310-L311) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/147.js#L15-L16)

```diff
-         item: Hx,
-         className: Ox
+         price: Me,
+         perks: Pe
```

#### 4. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L20-L60` → after: `L315-L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L315-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/147.js#L315-L333) · [Before (L20-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/147.js#L20-L60)

```diff
-       } = (0, hx.D)();
-       return null === Hx.renderId || Hx.previewsOutdated ? (0, cx.jsx)("div", {
-         className: Kx()("ShaderPackPreviewsNotice", Ox),
-         children: (0, cx.jsx)("span", {
-           children: rx(null === Hx.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
-         })
-       }) : null
-     }
-   },
-   7903: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       b: () => Sx
-     });
-     var rx = Ox(1271),
-       Kx = Ox.n(rx),
-       hx = Ox(7884),
- ... (25 more removed lines; see GitHub link above)
+       } = (0, Fe.A)();
+       return (0, Oe.jsxs)("div", {
+         className: "StoreSubscriptionTerms",
+         children: [Pe, (0, Oe.jsx)("div", {
+           className: "SmallTextLight",
+           children: Be("payments:subscriptionRenewsMonthly", {
+             price: Me
+           })
+         }), (0, Oe.jsxs)("div", {
+           className: "StoreSubscriptionTermsLinks SmallTextLight",
+           children: ["mobileIos" === ie.siteUsed && (0, Oe.jsx)("a", {
+             href: Se,
+             target: "_blank",
+             rel: "noreferrer",
+             children: Be("payments:appleTermsOfUse")
+           }), "mobileIos" !== ie.siteUsed && (0, Oe.jsx)("a", {
+ ... (3 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L62-L119` → after: `L335-L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L335-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/147.js#L335-L369) · [Before (L62-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/147.js#L62-L119)

```diff
-             children: [null !== hx && (0, tx.jsx)("img", {
-               src: hx,
-               alt: "",
-               loading: "lazy",
-               draggable: !1
-             }), (0, tx.jsx)("span", {
-               className: "SmallTextBold",
-               children: Sx(Jx.fb[xx])
-             })]
-           }, xx)
-         }))
-       })
-     }
-   },
-   7891: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
- ... (42 more removed lines; see GitHub link above)
+             children: Be("homePage:termsOfService")
+           }), (0, Oe.jsx)("a", {
+             href: "/privacy-policy",
+             onClick: ee => {
+               re(ee, ue)
+             },
+             children: Be("homePage:privacyPolicy")
+           })]
+         })]
+       })
+     }
+     var De = Pe(7736),
+       be = Pe(3269);
+ 
+     function ve(ee) {
+       return null === ee.displayPrice ? ee.price : null
+ ... (19 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L121` → after: `L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/147.js#L371) · [Before (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/147.js#L121)

```diff
-         if (Hx) return;
+         if (!de) return;
```

#### 7. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L123-L126` → after: `L373-L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L373-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/147.js#L373-L396) · [Before (L123-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/147.js#L123-L126)

```diff
-         return hx.b.getFavouriteShaderPacks(xx).then((xx => {
-           Ox || Kx(new Set(xx))
-         })).catch((xx => {
-           console.error("Failed to get favourite shader packs", xx), Ox || Kx(new Set)
+         return async function(ee, Me) {
+           const {
+             offering: Pe
+           } = await (0, we.getBillingClient)().getOfferings(ee), Be = null === Pe || void 0 === Pe ? void 0 : Pe.packages.find(Ne.isPricedPackage);
+           return void 0 === Be ? {
+             kind: "unavailable"
+           } : Me ? {
+             kind: "loaded",
+             pkg: Be,
+             preview: await (0, ae.g)(Be.productId)
+           } : {
+             kind: "loaded",
+             pkg: Be,
+             preview: {
+               kind: "none"
+             }
+ ... (8 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L130-L140` → after: `L400-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L400-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/147.js#L400-L413) · [Before (L130-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/147.js#L130-L140)

```diff
-       }), [xx, Hx]), {
-         isFavourite: xx => null === Ox ? null : Ox.has(xx),
-         toggle: function(Hx) {
-           if (null === Ox || cx.current.has(Hx)) return;
-           cx.current.add(Hx);
-           const rx = !Ox.has(Hx);
-           Jx(Hx, rx), (rx ? hx.b.favouriteShaderPack(xx, Hx) : hx.b.unfavouriteShaderPack(xx, Hx)).catch((xx => {
-             console.error("Failed to change a favourite shader pack", xx), Jx(Hx, !rx)
-           })).finally((() => {
-             cx.current.delete(Hx)
-           }))
+       }), [ee, Me, de, me, Ke, Fe]), {
+         offer: Oe,
+         purchaseUnderWay: Pe,
+         notice: fe,
+         pendingIntentId: Re,
+         mountedRef: ie,
+         checkOut: async function(ee) {
+           const Pe = await Qe(ee);
+           ie.current && ("unknownPackage" === Pe.kind && Ue({
+             loadedFor: Me,
+             offer: {
+               kind: "unavailable"
+             }
+           }), ke((ee => ee + 1)))
```

#### 9. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L145` → after: `L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/147.js#L531) · [Before (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/147.js#L145)

```diff
-   7880: (xx, Hx, Ox) => {
+   7744: (ee, Me, Pe) => {
```

#### 10. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L147-L160` → after: `L533-L861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L533-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/147.js#L533-L861) · [Before (L147-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/147.js#L147-L160)

```diff
-       B: () => Ax,
-       F: () => dx,
-       J: () => Dx,
-       N: () => bx,
-       Q: () => jx,
-       T: () => px,
-       U: () => lx,
-       V: () => cx,
-       X: () => ex,
-       Z: () => tx,
-       ab: () => Jx,
-       c: () => fx,
-       d: () => Fx,
-       db: () => sx,
+       b: () => Ge,
+       f: () => we,
+       h: () => Xe,
+       i: () => oe,
+       l: () => ae
+     });
+     var Be = Pe(59),
+       fe = Pe(1251),
+       Ee = Pe.n(fe),
+       Ne = Pe(651),
+       Qe = Pe(1814),
+       Fe = Pe(3419),
+       ge = Pe(1355),
+       Ue = Pe(3386),
+       Ke = Pe(1702),
+       ke = Pe(4286),
+ ... (313 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L162-L171` → after: `L863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/147.js#L863) · [Before (L162-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/147.js#L162-L171)

```diff
-       fb: () => nx,
-       gb: () => Tx,
-       i: () => ix,
-       jb: () => Gx,
-       m: () => ox,
-       q: () => Mx,
-       s: () => Xx,
-       v: () => Qx,
-       y: () => Ex,
-       z: () => Ix
+       g: () => Ne
```

#### 12. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L173-L186` → after: `L865-L866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R865) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L865-L866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/147.js#L865-L866) · [Before (L173-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/147.js#L173-L186)

```diff
-     var rx = Ox(7884),
-       Kx = Ox(170),
-       hx = Ox(5656);
-     const cx = "/shader-packs",
-       Jx = `${cx}/publish`;
- 
-     function tx(xx) {
-       return `${cx}/${encodeURIComponent(xx)}`
-     }
-     let Sx = null;
- 
-     function Dx(xx) {
-       Sx = xx
-     }
+     var Be = Pe(3168),
+       fe = Pe(3191);
```

#### 13. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L189` → after: `L869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/147.js#L869) · [Before (L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/147.js#L189)

```diff
-       return Sx
+       return (0, Be.purchasesAllowed)() && (0, fe.b)(Date.now())
```

#### 14. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L193-L439` → after: `L873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/147.js#L873) · [Before (L193-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/147.js#L193-L439)

```diff
-       Sx = null
-     }
- 
-     function Xx(xx) {
-       return xx.playerHasRank("developer") || xx.playerHasRank("admin")
-     }
-     const Ix = ["terrain", "water", "models", "sunShadows", "strict"],
-       jx = {
-         terrain: "shaderPackListing:filterTerrain",
-         water: "shaderPackListing:filterWater",
-         models: "shaderPackListing:filterModels",
-         sunShadows: "shaderPackListing:filterShadows",
-         strict: "shaderPackListing:filterAllGames"
-       };
- 
-     function Nx(xx, Hx) {
- ... (231 more removed lines; see GitHub link above)
+       return (0, Be.usePurchasesAllowed)(), Ee()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/148.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/148.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162)

#### 1. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/148.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/148.js#L4)

```diff
-   43663: (xx, Hx, Ox) => {
+   7753: (ee, Me, Pe) => {
```

#### 2. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/148.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/148.js#L6)

```diff
-       ShaderPackCategory: () => mx
+       default: () => ke
```

#### 3. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L8-L290` → after: `L8-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/148.js#L8-L16) · [Before (L8-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/148.js#L8-L290)

```diff
-     var rx = Ox(64),
-       Kx = Ox(1857),
-       hx = Ox(1778),
-       cx = Ox(1844),
-       Jx = Ox(1360),
-       tx = Ox(99),
-       Sx = Ox(17),
-       Dx = Ox(1975),
-       ox = Ox(7933),
-       ix = Ox(381),
-       Xx = Ox(7978),
-       Ix = Ox(7971),
-       jx = Ox(7981),
-       Nx = Ox(7880),
-       Ax = Ox(6192),
-       fx = Ox(6236),
- ... (267 more removed lines; see GitHub link above)
+     var Be = Pe(1576),
+       fe = Pe(59),
+       Ee = Pe(121),
+       Ne = Pe(1780),
+       Qe = Pe(1400),
+       Fe = Pe(340),
+       ge = Pe(696);
+     const Ue = new URL(Qe.o[Fe.c.PRODUCTION]).origin;
+     var Ke = Pe(1456);
```

#### 4. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L293-L434` → after: `L19-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L19-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/148.js#L19-L39) · [Before (L293-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/148.js#L293-L434)

```diff
-       return Sx
-     }
- 
-     function ix() {
-       Sx = null
-     }
- 
-     function Xx(xx) {
-       return xx.playerHasRank("developer") || xx.playerHasRank("admin")
-     }
-     const Ix = ["terrain", "water", "models", "sunShadows", "strict"],
-       jx = {
-         terrain: "shaderPackListing:filterTerrain",
-         water: "shaderPackListing:filterWater",
-         models: "shaderPackListing:filterModels",
-         sunShadows: "shaderPackListing:filterShadows",
- ... (126 more removed lines; see GitHub link above)
+       const ee = (0, Ne.A)();
+       return (0, fe.useEffect)((() => {
+         const Me = Ee.currentUrl.getSearchParam("code");
+         Ee.currentUrl.removeSearchParam("code"), null === Me && (console.error("No authorization code found in the URL"), window.close());
+         const Pe = {
+           type: `oauth_authentication_${ee.providerName}`,
+           code: Me
+         };
+         for (const ee of (fe = window.location.origin) === Ue ? [fe, `https://${ge.c}`] : [fe]) {
+           var Be;
+           null === (Be = window.opener) || void 0 === Be || Be.postMessage(Pe, ee)
+         }
+         var fe;
+         setTimeout((() => {
+           window.close()
+         }), 1e3)
+ ... (5 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L436-L528` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/148.js#L41) · [Before (L436-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/148.js#L436-L528)

```diff
-       }
-       return xx.listed || hx.push({
-         tone: "info",
-         text: Kx("shaderPackListing:ownerUnlisted"),
-         detail: null
-       }), hx
-     }
- 
-     function px(xx) {
-       return Math.max(1, Math.round(xx / 1024))
-     }
- 
-     function Ex(xx, Hx, Ox) {
-       return xx instanceof Kx.c && xx.errorMessageForUser ? xx.errorMessageForUser : Hx(Ox)
-     }
-   },
- ... (77 more removed lines; see GitHub link above)
+       })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/149.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/149.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353)

#### 1. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/149.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/149.js#L2)

```diff
- export const ids = [149, 155, 156];
+ export const ids = [149];
```

#### 2. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/149.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/149.js#L4-L7)

```diff
-   43252: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       b: () => ox,
-       installListedShaderPack: () => Dx
+   7760: (ee, Me, Pe) => {
+     Pe.r(Me), Pe.d(Me, {
+       default: () => Ve
```

#### 3. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L9-L20` → after: `L8-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L8-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/149.js#L8-L164) · [Before (L9-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/149.js#L9-L20)

```diff
-     var rx = Ox(7884),
-       Kx = Ox(6243),
-       hx = Ox(1373),
-       cx = Ox(7933),
-       Jx = Ox(6239),
-       tx = Ox(7978),
-       Sx = Ox(7971);
-     async function Dx(xx) {
-       const Hx = await (0, cx.loadPageShaderPackCompiler)();
-       if (null === Hx) return {
-         kind: "failed",
-         reason: "compiler"
+     var Be = Pe(59),
+       fe = Pe(1780),
+       Ee = Pe(1251),
+       Ne = Pe.n(Ee),
+       Qe = Pe(340),
+       Fe = Pe(7765),
+       ge = Pe(1585),
+       Ue = Pe(1769),
+       Ke = Pe(5541),
+       ke = Pe(1702),
+       ie = Pe(4564),
+       de = Pe(5547),
+       me = Pe(1951),
+       Oe = Pe(5539),
+       Re = Pe(1272),
+       ue = Pe(24),
+ ... (141 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L22-L25` → after: `L166-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L166-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/149.js#L166-L186) · [Before (L22-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/149.js#L22-L25)

```diff
-       const Ox = await ox(xx, Hx);
-       return "failed" === Ox.kind ? Ox : await (0, tx.saveShaderPack)(Ox.stored, Hx) ? ((0, tx.markShaderPackChangePending)(), Ox) : {
-         kind: "failed",
-         reason: "save"
+ 
+     function Ve() {
+       var ee, Me, Pe, Ee;
+       const {
+         t: De
+       } = (0, Ie.A)(), be = (0, Ue.useNavigatePreserveSearch)(), ne = (0, fe.r)(), {
+         userContext: ae,
+         isUserContextUpdating: Je
+       } = (0, Re.c)(), [Ve, ye] = (0, oe.g)(), [Le, Ce] = (0, oe.e)(), We = (0, Be.useRef)(!1), [Ye, Te] = (0, Ke.o)(), xe = (0, ve.C)(Ye), [He, qe] = (0, Be.useState)(null !== (ee = xe.searchQuery) && void 0 !== ee ? ee : ""), ze = (0, Be.useRef)(null), {
+         searchQuery: pe
+       } = xe;
+       (0, Be.useEffect)((() => {
+         qe(null !== pe && void 0 !== pe ? pe : ""), ze.current && (ze.current.value = null !== pe && void 0 !== pe ? pe : "")
+       }), [pe]);
+       const [ce, je] = (0, Be.useState)(null), [se, he] = (0, Be.useState)(!1), [te, eM] = (0, Be.useState)(!1), [MM, PM] = (0, Be.useState)(0), BM = (0, Be.useRef)(0), fM = JSON.stringify(xe), EM = (0, ve.n)();
+ 
+ ... (5 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L27-L79` → after: `L188-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L188-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/149.js#L188-L206) · [Before (L27-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/149.js#L27-L79)

```diff
-     }
-     async function ox(xx, Hx) {
-       const Ox = await async function(xx) {
-         let {
-           packId: Hx,
-           sourceHash: Ox
-         } = xx;
-         try {
-           const xx = await fetch(`${hx.clientSideServerUrls.s3Url}/${(0,rx.L)(Hx,Ox)}`, {
-             headers: {
-               Accept: "application/json"
-             }
-           });
-           if (!xx.ok) return console.error(`Failed to download shader pack ${Hx} (${xx.status})`), null;
-           const Kx = await xx.json();
-           return "object" !== typeof Kx || null === Kx ? (console.error(`Shader pack ${Hx}'s source isn't an object`), null) : Kx
- ... (37 more removed lines; see GitHub link above)
+ 
+       function QM(ee) {
+         Te((Me => {
+           (0, ve.ib)(Me, {
+             ...xe,
+             pageNumber: 1,
+             ...ee
+           })
+         }))
+       }
+ 
+       function FM() {
+         const ee = He.trim() || null;
+         QM({
+           searchQuery: ee,
+           ...null !== ee && !We.current && (0, ve.o)(xe) && {
+ ... (3 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L81-L103` → after: `L208-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L208-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/149.js#L208-L215) · [Before (L81-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/149.js#L81-L103)

```diff
-       }
-     }
-   },
-   54645: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       followListingUpdates: () => ix
-     });
-     var rx = Ox(224),
-       Kx = Ox(17),
-       hx = Ox(1824),
-       cx = Ox(1294),
-       Jx = Ox(7933),
-       tx = Ox(6239),
-       Sx = Ox(43252),
-       Dx = Ox(7978);
-     const ox = ["apiVersion", "invalid", "errors"];
- ... (7 more removed lines; see GitHub link above)
+       }(0, Oe.d)(NM), (0, oe.c)(), (0, Be.useEffect)((() => {
+         if (Je) return;
+         const ee = ++BM.current,
+           Me = JSON.parse(fM);
+         he(!0), eM(!1), async function(ee) {
+           if ("mine" === ee.section) return {
+             kind: "owned",
+             packs: await Ze.e.getOwnedShaderPacks(ae)
```

#### 7. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L105-L129` → after: `L217-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L217-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/149.js#L217-L231) · [Before (L105-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/149.js#L105-L129)

```diff
-           if ("banned" === Ox.status) return {
-             kind: "remove"
-           };
-           if (!(0, tx.j)(Ox.apiVersion)) return {
-             kind: "none"
-           };
-           const {
-             sourceHash: Kx,
-             name: hx,
-             ownerName: cx,
-             description: Jx
-           } = Ox;
-           return Kx !== Hx.sourceHash && Kx !== Hx.rejectedSourceHash ? {
-             kind: "update",
-             sourceHash: Kx,
-             name: hx,
- ... (9 more removed lines; see GitHub link above)
+           const Me = "favourites" === ee.section,
+             Pe = Me && (0, ve.o)(ee),
+             Be = await Ze.e.getShaderPacks(ae, {
+               sort: Me ? ve.h : ee.sort,
+               features: Pe ? [] : ee.withFeatures,
+               withoutFeatures: Pe ? [] : ee.withoutFeatures,
+               searchQuery: ee.searchQuery,
+               pageNumber: ee.pageNumber,
+               pageSize: le,
+               onlyFavourites: Me,
+               banned: (0, ve.r)(ae) ? (0, ve.d)(ee.banned) : void 0
+             });
+           return {
+             kind: "listing",
+             page: Be
```

#### 8. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L131-L173` → after: `L233-L424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L233-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/149.js#L233-L424) · [Before (L131-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/149.js#L131-L173)

```diff
-         }(xx, Hx, (0, rx.b)(ix, Hx.packId));
-       if ("update" === Xx.kind && "landingPage" !== Kx.b.get("gameState")) return !1;
-       const Ix = "update" === Xx.kind || "rename" === Xx.kind,
-         jx = Ix ? await (0, Jx.loadPageShaderPackCompiler)() : null;
-       if (Ix && null === jx) return console.warn(`Didn't follow shader pack ${Hx.packId}'s listing: the shader pack compiler couldn't load`), !0;
-       const Nx = await async function(xx, Hx, Ox, rx) {
-         switch (Ox.kind) {
-           case "none":
-             return;
-           case "remove":
-             return null;
-           case "rename":
-             return {
-               ...xx, manifest: {
-                 ...xx.manifest,
-                 name: Ox.name,
- ... (27 more removed lines; see GitHub link above)
+         }(Me).then((Me => {
+           BM.current === ee && je(Me)
+         })).catch((Me => {
+           BM.current === ee && (console.error("Failed to get shader packs", Me), je(null), eM(!0))
+         })).finally((() => {
+           BM.current === ee && he(!1)
+         }))
+       }), [fM, ae, Je, MM]);
+       const [gM, UM] = (0, Be.useState)(null), KM = null !== (Pe = null === (Ee = ("listing" === (null === ce || void 0 === ce ? void 0 : ce.kind) ? ce.page.results : (null !== (Me = null === ce || void 0 === ce ? void 0 : ce.packs) && void 0 !== Me ? Me : []).flatMap((ee => ee.l … [truncated]
+       (0, Be.useEffect)((() => {
+         null !== KM && UM(KM)
+       }), [KM]);
+       const kM = "mine" === xe.section,
+         iM = (0, ve.r)(ae),
+         dM = ee => {
+           "explore" !== xe.section && (ee.stopPropagation(), ee.preventDefault(), QM({
+ ... (176 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L175-L501` → after: `L426-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L426-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/149.js#L426-L427) · [Before (L175-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/149.js#L175-L501)

```diff
-         }
-       }(xx, Hx, Xx, jx);
-       return void 0 === Nx || (await (0, Dx.replaceShaderPack)(xx, Nx, jx) ? (null !== Nx && Nx.files === xx.files || (0, Dx.markShaderPackChangePending)(), !0) : (console.warn("Didn't apply the shader pack listing's update: the stored pack changed or couldn't be written"), !0))
-     }
-   },
-   7978: (xx, Hx, Ox) => {
-     Ox.r(Hx), Ox.d(Hx, {
-       forgetShaderPackActiveHint: () => bx,
-       isOtherApiVersion: () => Fx,
-       isShaderPackActive: () => Px,
-       isShaderPackChangePending: () => Yx,
-       markShaderPackChangePending: () => Wx,
-       pageShaderPackValidationVersion: () => ux,
-       reconcileStoredShaderPackHint: () => Gx,
-       removeShaderPack: () => ax,
-       replaceShaderPack: () => Ax,
- ... (311 more removed lines; see GitHub link above)
+         })]
+       })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/150.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/150.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166)

#### 1. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L4-L16` → after: `L4-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L4-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/150.js#L4-L17) · [Before (L4-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/150.js#L4-L16)

```diff
-   55124: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       startHarnessShaderPack: () => ox
-     });
-     var rx = Ox(7884),
-       Kx = Ox(6243),
-       hx = Ox(7967),
-       cx = Ox(7933),
-       Jx = Ox(6239),
-       tx = Ox(41609),
-       Sx = Ox(7953),
-       Dx = Ox(7971);
-     async function ox(xx, Hx) {
+   7770: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       d: () => Qe
+     });
+     var Be = Pe(1251),
+       fe = Pe.n(Be),
+       Ee = Pe(1355),
+       Ne = Pe(1456);
+ 
+     function Qe(ee) {
+       let {
+         item: Me,
+         className: Pe
+       } = ee;
```

#### 2. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L18-L35` → after: `L19-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L19-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/150.js#L19-L60) · [Before (L18-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/150.js#L18-L35)

```diff
-         stored: Ox,
-         info: ox
-       } = await async function(xx, Hx) {
-         const Ox = await async function(xx) {
-           const Hx = await fetch(xx);
-           if (!Hx.ok) throw new Error(`Couldn't fetch the shader pack at ${xx}: HTTP ${Hx.status}`);
-           const Ox = await Hx.json();
-           if (!(0, rx.j)(Ox)) throw new Error(`The shader pack at ${xx} isn't a shader pack listing source`);
-           return Ox
-         }(xx);
-         if (!(0, Jx.j)(Ox.apiVersion)) throw new Error(`The pack is for shader pack API version ${Ox.apiVersion}; this build runs version ${Jx.e}`);
-         const tx = {
-             manifest: {
-               apiVersion: Ox.apiVersion,
-               name: Ox.name,
-               author: Ox.author,
- ... (2 more removed lines; see GitHub link above)
+         t: Be
+       } = (0, Ee.A)();
+       return null === Me.renderId || Me.previewsOutdated ? (0, Ne.jsx)("div", {
+         className: fe()("ShaderPackPreviewsNotice", Pe),
+         children: (0, Ne.jsx)("span", {
+           children: Be(null === Me.renderId ? "shaderPackListing:screenshotsNotGenerated" : "shaderPackListing:screenshotsNotRegenerated")
+         })
+       }) : null
+     }
+   },
+   7788: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       e: () => ge
+     });
+     var Be = Pe(1251),
+       fe = Pe.n(Be),
+ ... (26 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L37-L62` → after: `L62-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L62-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/150.js#L62-L128) · [Before (L37-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/150.js#L37-L62)

```diff
-             files: Ox.files,
-             validation: null
-           },
-           ox = {
-             url: xx,
-             name: Ox.name,
-             features: [],
-             errors: [],
-             runsInMode: !1
-           },
-           ix = (0, Kx.s)(Ox.files);
-         if ("string" === typeof ix) return ox.errors = [{
-           file: null,
-           line: 0,
-           message: ix
-         }], {
- ... (10 more removed lines; see GitHub link above)
+             children: [null !== Ee && (0, Fe.jsx)("img", {
+               src: Ee,
+               alt: "",
+               loading: "lazy",
+               draggable: !1
+             }), (0, Fe.jsx)("span", {
+               className: "SmallTextBold",
+               children: ge(Qe.eb[ee])
+             })]
+           }, ee)
+         }))
+       })
+     }
+   },
+   7775: (ee, Me, Pe) => {
+     Pe.d(Me, {
+ ... (51 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L64-L77` → after: `L130-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L130-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/150.js#L130-L140) · [Before (L64-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/150.js#L64-L77)

```diff
-         return {
-           stored: {
-             ...tx,
-             validation: Ix
-           },
-           info: ox
-         }
-       }(xx, Hx), [ix] = ox.errors;
-       if (ix) {
-         const xx = null === ix.file ? "" : `${ix.file}:${ix.line}: `,
-           Hx = ox.errors.length > 1 ? ` (${ox.errors.length-1} more)` : "";
-         return {
-           info: ox,
-           problem: `The shader pack doesn't compile: ${xx}${ix.message}${Hx}`
+       }), [ee, Me]), {
+         isFavourite: ee => null === Pe ? null : Pe.has(ee),
+         toggle: function(Me) {
+           if (null === Pe || Ne.current.has(Me)) return;
+           Ne.current.add(Me);
+           const Be = !Pe.has(Me);
+           Qe(Me, Be), (Be ? Ee.e.favouriteShaderPack(ee, Me) : Ee.e.unfavouriteShaderPack(ee, Me)).catch((ee => {
+             console.error("Failed to change a favourite shader pack", ee), Qe(Me, !Be)
+           })).finally((() => {
+             Ne.current.delete(Me)
+           }))
```

#### 5. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L80-L85` → after: `L143-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L143-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/150.js#L143-L226) · [Before (L80-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/150.js#L80-L85)

```diff
-       return ox.runsInMode ? ((0, tx.setHarnessUrlShaderPack)(Ox, Hx), {
-         info: ox,
-         problem: null
-       }) : {
-         info: ox,
-         problem: `The shader pack runs nothing in ${Hx} mode`
+     }
+   },
+   7763: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       C: () => Ae,
+       G: () => Ue,
+       K: () => oe,
+       L: () => me,
+       M: () => Le,
+       Q: () => Ve,
+       U: () => Ne,
+       V: () => ye,
+       X: () => Fe,
+       Z: () => Qe,
+       ab: () => le,
+       d: () => ue,
+ ... (68 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L89-L164` → after: `L349-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L349-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/150.js#L349-L354) · [Before (L89-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/150.js#L89-L164)

```diff
-   7978: (xx, Hx, Ox) => {
-     Ox.r(Hx), Ox.d(Hx, {
-       forgetShaderPackActiveHint: () => bx,
-       isOtherApiVersion: () => Fx,
-       isShaderPackActive: () => Px,
-       isShaderPackChangePending: () => Yx,
-       markShaderPackChangePending: () => Wx,
-       pageShaderPackValidationVersion: () => ux,
-       reconcileStoredShaderPackHint: () => Gx,
-       removeShaderPack: () => ax,
-       replaceShaderPack: () => Ax,
-       saveShaderPack: () => Nx,
-       shaderPackNeedsCheck: () => dx,
-       storedPackOutcome: () => zx,
-       storedShaderPackFiles: () => Xx,
-       toStoredShaderPack: () => ix
- ... (60 more removed lines; see GitHub link above)
+   7783: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       c: () => Ee
+     });
+     var Be = Pe(59),
+       fe = Pe(36);
```

#### 7. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L168-L225` → after: `L358-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L358-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/150.js#L358-L361) · [Before (L168-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/150.js#L168-L225)

```diff
-       return null === xx ? {
-         kind: "none",
-         reason: "nothingStored"
-       } : Fx(xx) ? {
-         kind: "none",
-         reason: "otherApiVersion"
-       } : !1 !== (null === (Ox = xx.validation) || void 0 === Ox ? void 0 : Ox.ok) || xx.validation.fromRecheck ? null === Hx ? {
-         kind: "none",
-         reason: "noCompiler"
-       } : dx(xx, Hx) ? {
-         kind: "blocked",
-         messageKey: "shaderPack:failedUnchecked"
-       } : xx.validation.ok ? {
-         kind: "active"
-       } : {
-         kind: "blocked",
- ... (42 more removed lines; see GitHub link above)
+       const [Ee, Ne] = (0, Be.useState)(null !== (Pe = fe.k.getItem(ee)) && void 0 !== Pe ? Pe : Me);
+       return [Ee, Me => {
+         fe.k.setItem(ee, Me), Ne(Me)
+       }]
```

#### 8. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L228-L312` → after: `L364-L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L364-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/150.js#L364-L367) · [Before (L228-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/150.js#L228-L312)

```diff
-   7971: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       b: () => tx,
-       d: () => Jx
-     });
-     var rx = Ox(7978),
-       Kx = Ox(7953),
-       hx = Ox(120);
-     const cx = 100;
-     async function Jx(xx, Hx) {
-       var Ox;
-       let rx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (Ox = navigator.gpu) && void 0 !== Ox ? Ox : null;
-       const cx = xx.HOx(Hx, (0, Kx.shaderPackTextures)());
-       if (cx.errors.length > 0) return Sx(xx, cx.errors, cx.offInStrict);
-       const Jx = await async function(xx) {
-         if (!xx) return null;
- ... (69 more removed lines; see GitHub link above)
+   7765: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       B: () => fe,
+       D: () => re,
```

#### 9. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L314-L315` → after: `L369-L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L369-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/150.js#L369-L372) · [Before (L314-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/150.js#L314-L315)

```diff
-       H: () => Dx,
-       L: () => ax,
+       F: () => Qe,
+       I: () => Ne,
+       K: () => Be,
+       M: () => ke,
```

#### 10. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L319-L328` → after: `L378-L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L378-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/150.js#L378-L383) · [Before (L319-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/150.js#L319-L328)

```diff
-       f: () => Nx,
-       i: () => jx,
-       j: () => Xx,
-       k: () => Tx,
-       o: () => zx,
-       p: () => tx,
-       s: () => Kx,
-       v: () => Px,
-       x: () => hx,
-       z: () => Jx
+       h: () => Oe,
+       l: () => me,
+       n: () => ie,
+       q: () => Ze,
+       u: () => Ie,
+       x: () => Fe
```

#### 11. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L366` → after: `L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/150.js#L421) · [Before (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/150.js#L366)

```diff
-       return `https://bloxdhub.com/workshop/${encodeURIComponent(xx)}`
+       return `https://bloxdhub.com/workshop/${encodeURIComponent(ee)}`
```

#### 12. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L377` → after: `L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/150.js#L432) · [Before (L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/150.js#L377)

```diff
-       return `shaderPacks/${xx}/${Hx}.json`
+       return `shaderPacks/${ee}/${Me}.json`
```

#### 13. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L381` → after: `L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/150.js#L436) · [Before (L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/150.js#L381)

```diff
-       return null === Hx.renderId ? zx(xx, Hx.baselineVersion, Ox, rx) : `${xx}/${function(xx,Hx,Ox,rx){return`shaderPacks/${xx}/${Hx}/${Ox}-${rx}.webp`}(Hx.packId,Hx.renderId,Ox,rx)}`
+       return null === Me.renderId ? Ie(ee, Me.baselineVersion, Pe, Be) : `${ee}/${function(ee,Me,Pe,Be){return`shaderPacks/${ee}/${Me}/${Pe}-${Be}.webp`}(Me.packId,Me.renderId,Pe,Be)}`
```

#### 14. `bundles/bloxd.io/chunks/js/150.js` (Changed code · before: `L385` → after: `L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166R440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-3188b45b52d344a1ba08afe4d0d9cb945dd1ab72a46fb1affd79fe4b06476166) · [After (L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/150.js#L440) · [Before (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/150.js#L385)

```diff
-       return `${xx}/${function(xx,Hx,Ox){return`shaderPacks/baseline/${xx}/${Hx}-${Ox}.webp`}(Hx,Ox,rx)}`
+       return `${ee}/${function(ee,Me,Pe){return`shaderPacks/baseline/${ee}/${Me}-${Pe}.webp`}(Me,Pe,Be)}`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/151.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/151.js` (75 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b)

#### 1. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/151.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/151.js#L2)

```diff
- export const ids = [151, 223, 224];
+ export const ids = [151];
```

#### 2. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/151.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/151.js#L4-L6)

```diff
-   35974: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       e: () => hx
+   43875: (ee, Me, Pe) => {
+     Pe.r(Me), Pe.d(Me, {
+       ShaderPackCategory: () => te
```

#### 3. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L8-L9` → after: `L8-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L8-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/151.js#L8-L24) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/151.js#L8-L9)

```diff
-     var rx = Ox(409),
-       Kx = Ox(35978);
+     var Be = Pe(59),
+       fe = Pe(1702),
+       Ee = Pe(1355),
+       Ne = Pe(105),
+       Qe = Pe(7827),
+       Fe = Pe(333),
+       ge = Pe(7861),
+       Ue = Pe(7854),
+       Ke = Pe(4074),
+       ke = Pe(35887),
+       ie = Pe(4079),
+       de = Pe(7763),
+       me = Pe(6159),
+       Oe = Pe(4410),
+       Re = Pe(6197),
+       ue = Pe(4057);
+ ... (1 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L11-L51` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/151.js#L26-L27) · [Before (L11-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/151.js#L11-L51)

```diff
-     function hx(xx, Hx, Ox) {
-       const hx = Object.entries(Hx).sort(((xx, Hx) => Hx[1] - xx[1])),
-         cx = (0, rx.vb)(xx);
-       cx.push(xx ? "\n\n" : "\n");
-       for (const [Kx, Ix] of hx) {
-         var Jx, tx, Sx;
-         const xx = null !== (Jx = null === Ox || void 0 === Ox || null === (tx = Ox[Kx]) || void 0 === tx ? void 0 : tx.icon) && void 0 !== Jx ? Jx : `${Kx} Enchantment`;
-         cx.push({
-           icon: xx,
-           style: {
-             fontSize: "1.5rem"
-           }
-         }), cx.push({
-           str: `${Kx} ${null!==(Sx=(0,rx.Q)(Ix))&&void 0!==Sx?Sx:Ix}\n`
-         })
-       }
- ... (25 more removed lines; see GitHub link above)
+     function Se(ee) {
+       return null === ee ? "none" : (0, ke.isShaderPackPreset)(ee.preset) ? ee.preset : "custom"
```

#### 5. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L73-L79` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/151.js#L31) · [Before (L73-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/151.js#L73-L79)

```diff
-       var Ox;
-       let {
-         player: rx,
-         chestOrCreative: Kx
-       } = xx;
-       var hx;
-       return Hx < rx.length ? null !== (hx = rx[Hx]) && void 0 !== hx ? hx : null : null !== (Ox = Kx[Hx - rx.length]) && void 0 !== Ox ? Ox : null
+       return ee ? "checking" : !1 === Me ? "noWebGpu" : "unchecked"
```

#### 6. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L82-L88` → after: `L34-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/151.js#L34-L36) · [Before (L82-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/151.js#L82-L88)

```diff
-     function Sx(xx) {
-       var Hx;
-       return null !== (Hx = xx.amount) && void 0 !== Hx ? Hx : 0
-     }
- 
-     function Dx(xx) {
-       return 0 === xx.button || void 0 === xx.button
+     function Ie(ee, Me) {
+       const Pe = (0, ge.storedPackOutcome)(ee, Me);
+       return "none" !== Pe.kind || "noCompiler" === Pe.reason
```

#### 7. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L92` → after: `L63-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L63-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/151.js#L63-L95) · [Before (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/151.js#L92)

```diff
-       return !!xx.shiftKey
+       let {
+         value: Me,
+         onChange: Pe,
+         busy: Be,
+         presetsDisabled: fe,
+         ownPackName: Ee,
+         t: Ne
+       } = ee;
+       const Qe = Ze.map((ee => {
+         const Me = be[ee];
+         return {
+           value: ee,
+           label: (0, De.jsxs)(De.Fragment, {
+             children: [(0, De.jsx)("span", {
+               className: "ShaderPackChoiceTitle",
+               children: Ne(Me.title)
+ ... (17 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L95-L96` → after: `L104-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L104-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/151.js#L104-L108) · [Before (L95-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/151.js#L95-L96)

```diff
-     function ix(xx) {
-       return "touches" in xx || "touch" === xx.pointerType || "pen" === xx.pointerType
+     function Xe() {
+       const {
+         gameState: ee
+       } = (0, oe.o)(["gameState"]);
+       return "landingPage" !== ee && "studio" !== ee
```

#### 9. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L101-L104` → after: `L111-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L111-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/151.js#L111-L118) · [Before (L101-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/151.js#L101-L104)

```diff
-     function jx(xx, Hx) {
-       var Ox;
-       const rx = null === (Ox = xx[Hx]) || void 0 === Ox ? void 0 : Ox.displayName;
-       return (0, Kx.O)(rx) ? "string" !== typeof Hx ? "" : (!Xx.has(Hx) && Xx.size < Ix && (Xx.add(Hx), console.warn(`No item called "${Hx}", so its hover shows the name as given`)), Hx) : rx
+     function le() {
+       const {
+         pathname: ee,
+         search: Me
+       } = (0, Ae.r)();
+       return () => {
+         (0, de.G)(`${ee}${Me}`), (0, we.g)()
+       }
```

#### 10. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L107-L324` → after: `L121-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L121-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/151.js#L121-L137) · [Before (L107-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/151.js#L107-L324)

```diff
-     function Nx(xx, Hx, Ox) {
-       var tx, Sx, Dx, ox, ix, Xx, Ix, Nx, Ax, fx, Tx, ax, Px, zx;
-       const Wx = xx.attributes,
-         Yx = null !== (tx = null === (Sx = Hx[xx.name]) || void 0 === Sx ? void 0 : Sx.rootName) && void 0 !== tx ? tx : xx.name,
-         Fx = null !== (Dx = null !== (ox = Wx.customDisplayName) && void 0 !== ox ? ox : null === (ix = Hx[xx.name]) || void 0 === ix ? void 0 : ix.displayName) && void 0 !== Dx ? Dx : jx(Hx, Yx);
-       let ux = Fx;
-       const dx = null === (Xx = Wx.customAttributes) || void 0 === Xx ? void 0 : Xx.enchantmentTier;
-       dx && (ux = (0, hx.vb)(Fx, {
-         colour: hx.pb[dx]
-       }));
-       const Gx = null !== (Ix = null !== (Nx = null !== (Ax = function(xx, Hx) {
-         var Ox;
-         if (void 0 === xx || null !== (Ox = Hx.customAttributes) && void 0 !== Ox && Ox.author) return xx;
-         const Kx = (0, rx._b)(xx);
-         return Kx.every((xx => "string" === typeof xx)) ? xx : Kx.map((xx => "string" === typeof xx ? xx : {
-           icon: xx.icon,
- ... (202 more removed lines; see GitHub link above)
+     function Ge(ee) {
+       let {
+         to: Me,
+         className: Pe,
+         children: Be
+       } = ee;
+       const fe = Xe(),
+         Ee = le();
+       return (0, De.jsx)(ae.LinkPreserveSearch, {
+         to: Me,
+         className: Pe,
+         target: fe ? "_blank" : void 0,
+         onClick: () => {
+           fe || Ee()
+         },
+         children: Be
+ ... (1 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L327-L339` → after: `L163-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L163-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/151.js#L163-L165) · [Before (L327-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/151.js#L327-L339)

```diff
-     function Ax(xx, Hx, Ox, rx) {
-       const Kx = tx(xx, Ox),
-         hx = tx(xx, rx);
-       if (!Kx) return !1;
-       const cx = Hx[Kx.name].armourReduction,
-         Jx = Hx[hx.name].armourReduction;
-       if (Jx === cx) {
-         var Sx, Dx, ox, ix;
-         const xx = null !== (Sx = null === (Dx = Kx.attributes.customAttributes) || void 0 === Dx ? void 0 : Dx.enchantmentTier) && void 0 !== Sx ? Sx : "Tier 0",
-           Hx = null !== (ox = null === (ix = hx.attributes.customAttributes) || void 0 === ix ? void 0 : ix.enchantmentTier) && void 0 !== ox ? ox : "Tier 0";
-         return parseInt(xx.replace("Tier ", "")) >= parseInt(Hx.replace("Tier ", ""))
-       }
-       return cx > Jx
+     function xe(ee, Me) {
+       const Pe = void 0 !== Me.preset ? Te[ee] : void 0;
+       return void 0 !== Pe ? Pe : "failedRecheck" === ee && Me.listing ? "shaderPack:statusFailedRecheckListed" : Ye[ee]
```

#### 12. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L343-L352` → after: `L169-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L169-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/151.js#L169-L213) · [Before (L343-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/151.js#L343-L352)

```diff
-       let Hx;
-       if ("number" === typeof xx) {
-         const Ox = document.querySelector(`[data-inven-idx="${xx}"]`);
-         if (!Ox) return null;
-         Hx = Ox.getBoundingClientRect()
-       } else Hx = xx.getBoundingClientRect();
-       return {
-         x: Hx.left + Hx.width / 2,
-         y: Hx.top + Hx.height / 2
-       }
+       let {
+         stored: Me,
+         checking: Pe,
+         webGpuUsable: Be,
+         changePending: fe,
+         compiler: Ee,
+         t: Ne
+       } = ee;
+       const Qe = function(ee, Me, Pe, Be, fe) {
+           const Ee = (0, ge.storedPackOutcome)(ee, fe);
+           return "none" === Ee.kind ? "noCompiler" === Ee.reason ? Me ? "checking" : "noCompiler" : "presetOff" === Ee.reason ? (0, ge.shaderPackNeedsCheck)(ee, fe) ? re(Me, Pe) : "failedRecheck" : "otherApiVersion" === Ee.reason ? "wrongApiVersion" : "failed" : (0, ue.e)() ? "ha … [truncated]
+         }(Me, Pe, Be, fe, Ee),
+         Fe = "failed" === Qe || "failedRecheck" === Qe,
+         Ue = Fe || "wrongApiVersion" === Qe || "noCompiler" === Qe,
+         Ke = "ready" === Qe || "readyAfterReload" === Qe ? Me.validation.offInStrict : [];
+       return (0, De.jsxs)(De.Fragment, {
+ ... (29 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L354-L366` → after: `L215-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L215-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/151.js#L215-L217) · [Before (L354-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/151.js#L354-L366)

```diff
-   },
-   35850: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       e: () => Nx,
-       i: () => Ax,
-       m: () => fx
-     });
-     var rx = Ox(64),
-       Kx = Ox(5412),
-       hx = Ox(1360),
-       cx = Ox(3999),
-       Jx = Ox(1778),
-       tx = Ox(1484);
+     var qe = Pe(1729),
+       ze = Pe(794),
+       pe = Pe(803);
```

#### 14. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L370-L372` → after: `L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/151.js#L221) · [Before (L370-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/151.js#L370-L372)

```diff
-         text: Hx
-       } = xx;
-       const {
+         onResume: Me,
```

#### 15. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L374` → after: `L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/151.js#L223) · [Before (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/151.js#L374)

```diff
-       } = (0, hx.D)(), [rx, Sx] = (0, cx.g)();
+       } = ee;
```

#### 16. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L376` → after: `L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/151.js#L225) · [Before (L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/151.js#L376)

```diff
-         className: "CopyTextRow",
+         className: "ShaderPackPaused",
```

#### 17. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L378-L388` → after: `L227-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L227-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/151.js#L227-L231) · [Before (L378-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/151.js#L378-L388)

```diff
-           className: "CopyTextRowText",
-           children: Hx
-         }), (0, tx.jsx)(Jx.g, {
-           className: "CopyTextRowButton",
-           onClick: () => {
-             (0, Kx.b)(Hx).catch((xx => {
-               console.error("Failed to copy text:", xx)
-             })), Sx()
-           },
-           disabled: rx,
-           children: Ox(rx ? "general:copied" : "general:copy")
+           className: "ShaderPackStatus",
+           children: Pe("shaderPack:pausedOnIos")
+         }), (0, De.jsx)(fe.o, {
+           onClick: Me,
+           children: Pe("shaderPack:turnBackOn")
```

#### 18. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L401-L402` → after: `L238-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L238-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/151.js#L238-L244) · [Before (L401-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/151.js#L401-L402)

```diff
-         show: Hx,
-         onClose: Ox
+         pack: Me,
+         keptAside: Pe,
+         removeDisabled: Be,
+         sL: Ee,
+         onResume: Ne,
+         t: Qe,
+         ...Fe
```

#### 19. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L405-L423` → after: `L247-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L247-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/151.js#L247-L257) · [Before (L405-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/151.js#L405-L423)

```diff
-         requestedGameNameWithVariation: rx,
-         lobbyName: Kx,
-         shownLobbyName: hx
-       } = (0, Ix.i)("connectedGame"), cx = (0, ix.b)(rx, Kx, !1);
-       return Xx.featureFlags.canUseInviteLinks && (0, tx.jsx)(ox.e, {
-         className: "InviteLinkBoxBackgroundScreen",
-         show: Hx,
-         close: Ox,
-         padShowsHud: !0,
-         togglePointerLock: !1,
-         globallyUniqueKey: "InviteLinkBox",
-         doGameplayStartStopOnShow: !0,
-         children: (0, tx.jsxs)("div", {
-           className: "InviteLinkBox AnimFadeInScaleUp",
-           children: [(0, tx.jsx)("div", {
-             className: "InviteLinkBoxHeader SmallTextBold",
- ... (3 more removed lines; see GitHub link above)
+         name: ge,
+         author: Ue,
+         description: Ke
+       } = Me.manifest;
+       return (0, De.jsxs)("div", {
+         className: ye()("SettingBox ShaderPackSummary", {
+           KeptAside: Pe
+         }),
+         children: [(0, De.jsxs)("div", {
+           className: "ShaderPackSummaryHeader",
+           children: [(0, De.jsxs)("div", {
```

#### 20. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L425-L429` → after: `L259-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L259-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/151.js#L259-L275) · [Before (L425-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/151.js#L425-L429)

```diff
-               className: "InviteLinkBoxSubheader SmallTextBold",
-               children: '"Join Lobby Name" Button Info'
-             }), "Game: ", null === cx ? (0, tx.jsx)(jx.c, {}) : cx, (0, tx.jsx)("br", {}), "Lobby Name: ", hx, (0, tx.jsx)("br", {}), (0, tx.jsx)("br", {}), (0, tx.jsx)("br", {}), (0, tx.jsx)("div", {
-               className: "InviteLinkBoxSubheader SmallTextBold",
-               children: "Link"
+               className: "ShaderPackName",
+               children: ge
+             }), Ue && (0, De.jsx)("div", {
+               className: "ShaderPackAuthor",
+               children: (0, Re.d)(Qe, "shaderPack:byAuthor", {
+                 author: Ue
+               })
+             }), Ke && (0, De.jsx)("div", {
+               className: "ShaderPackDescription",
+               children: Ke
+             }), Me.listing && (0, De.jsx)("div", {
+               className: "ShaderPackAuthor",
+               children: (0, De.jsx)(Ge, {
+                 to: (0, de.X)(Me.listing.packId),
+                 className: "ShaderPackListingLink",
+                 children: Qe("shaderPackListing:openPackPage")
+ ... (1 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L431-L432` → after: `L277-L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L277-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/151.js#L277-L289) · [Before (L431-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/151.js#L431-L432)

```diff
-           }), (0, tx.jsx)(Ax, {})]
-         })
+           }), (0, De.jsx)(fe.O, {
+             disabled: Be,
+             onClick: Ee,
+             children: Qe("shaderPack:removePack")
+           })]
+         }), !Pe && void 0 !== Ne && (0, De.jsx)(ce, {
+           onResume: Ne,
+           t: Qe
+         }), !Pe && void 0 === Ne && (0, De.jsx)(He, {
+           stored: Me,
+           t: Qe,
+           ...Fe
+         })]
```

#### 22. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L436-L441` → after: `L300-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L300-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/151.js#L300-L301) · [Before (L436-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/151.js#L436-L441)

```diff
-     function Ax() {
-       var xx;
-       const Hx = null !== (xx = fx(Xx.featureFlags.canUseInviteLinks)) && void 0 !== xx ? xx : "Loading Link...";
-       return Xx.featureFlags.canUseInviteLinks && (0, tx.jsx)(Sx, {
-         text: Hx
-       })
+     function he(ee) {
+       return null !== ee && void 0 === ee.preset ? ee : null
```

#### 23. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L445-L452` → after: `L305-L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L305-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/151.js#L305-L372) · [Before (L445-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/151.js#L445-L452)

```diff
-       const [Hx, Ox] = (0, rx.useState)(null);
-       return (0, rx.useEffect)((() => {
-         if (!xx) return;
-         let Hx = !0;
-         return (0, Dx.y)().then((xx => {
-           Hx && Ox(xx)
-         })).catch((xx => {
-           console.error("Failed to get invite link:", xx)
+       var Me;
+       let {
+         setApplySettingsCallback: Pe
+       } = ee;
+       const {
+         t: Oe
+       } = (0, Ee.A)(), Re = function() {
+         const ee = Xe(),
+           Me = le(),
+           Pe = (0, ae.useNavigatePreserveSearch)();
+         return Be => {
+           ee ? window.open(Je.currentUrl.mergeSearchParamsInto(Be), "_blank", "noopener") : (Me(), Pe(Be))
+         }
+       }(), [ue, Ze] = (0, Be.useState)(null), [re, be] = (0, Be.useState)(null), [Ae, oe] = (0, Be.useState)(null), [we, Ve] = (0, Be.useState)(null), [ye] = (0, Be.useState)(Fe.k), [Le, Ce] = (0, Be.useState)(!0), [We, Ye] = (0, Be.useState)(!1), [Te, xe] = (0, Be.useState)(pe.g … [truncated]
+         loading: MM,
+         error: PM,
+ ... (52 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L454` → after: `L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/151.js#L374) · [Before (L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/151.js#L454)

```diff
-           Hx = !1
+           ee = !0
```

#### 25. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L456` → after: `L376-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L376-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/151.js#L376-L476) · [Before (L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/151.js#L456)

```diff
-       }), [xx]), Hx
+       }), []);
+       const FM = null !== te && void 0 !== te ? te : Le ? null : Se(ue),
+         gM = he(ue),
+         UM = null !== gM && void 0 !== gM ? gM : re,
+         KM = {
+           checking: We,
+           webGpuUsable: we,
+           changePending: (0, ge.isShaderPackChangePending)() || (0, pe.c)(),
+           compiler: Ae,
+           t: Oe
+         };
+       return (0, De.jsxs)("div", {
+         className: "ShaderPackCategory SettingsMenuRightInner",
+         children: [(0, De.jsx)("div", {
+           className: "ShaderPackIntro",
+           children: Oe("shaderPack:intro")
+ ... (85 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L459` → after: `L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/151.js#L479) · [Before (L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/151.js#L459)

```diff
-   36074: (xx, Hx, Ox) => {
+   7763: (ee, Me, Pe) => {
```

#### 27. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L462` → after: `L493-L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L493-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/151.js#L493-L494) · [Before (L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/151.js#L462)

```diff
-       e: () => lx,
+       eb: () => Ge,
+       gb: () => Ze,
```

#### 28. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L464` → after: `L496-L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L496-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/151.js#L496-L505) · [Before (L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/151.js#L464)

```diff
-       l: () => ex
+       ib: () => ae,
+       k: () => Oe,
+       m: () => ke,
+       n: () => Ke,
+       o: () => we,
+       r: () => ie,
+       t: () => Je,
+       u: () => Ce,
+       w: () => de,
+       y: () => Re
```

#### 29. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L466-L512` → after: `L507-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L507-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/151.js#L507-L511) · [Before (L466-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/151.js#L466-L512)

```diff
-     var rx = Ox(64),
-       Kx = Ox(390),
-       hx = Ox(3633),
-       cx = Ox(1778),
-       Jx = Ox(1641),
-       tx = Ox(1360),
-       Sx = Ox(17),
-       Dx = Ox(2355),
-       ox = Ox(5268),
-       ix = Ox(36081),
-       Xx = Ox(36120);
-     const Ix = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];
- 
-     function jx(xx, Hx) {
-       const Ox = 0 === xx.kills ? null : Hx(1 === xx.kills && xx.finalKill ? "postMatch:potgFinalKill" : Ix[Math.min(xx.kills, Ix.length - 1)]);
-       if (0 === xx.beds) return null !== Ox && void 0 !== Ox ? Ox : "";
- ... (31 more removed lines; see GitHub link above)
+     var Be = Pe(7765),
+       fe = Pe(177),
+       Ee = Pe(5541);
+     const Ne = "/shader-packs",
+       Qe = `${Ne}/publish`;
```

#### 30. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L514-L558` → after: `L513-L514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L513-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/151.js#L513-L514) · [Before (L514-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/151.js#L514-L558)

```diff
-         function hx(xx) {
-           return xx.map((xx => document.querySelector(xx))).filter((xx => null !== xx))
-         }
- 
-         function cx() {
-           var xx;
-           const Hx = function() {
-               const xx = hx(Yx),
-                 Hx = [...xx, ...hx(Fx)];
-               for (const Ox of Hx) Kx.includes(Ox) || rx.observe(Ox);
-               for (const Ox of Kx) Hx.includes(Ox) || rx.unobserve(Ox);
-               return Kx = Hx, xx
-             }(),
-             cx = Ox.offsetParent;
-           if (Ox.style.removeProperty(zx), Ox.removeAttribute(ux), null === cx) return;
-           const Jx = Ox.getBoundingClientRect(),
- ... (29 more removed lines; see GitHub link above)
+     function Fe(ee) {
+       return `${Ne}/${encodeURIComponent(ee)}`
```

#### 31. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L566-L597` → after: `L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/151.js#L519) · [Before (L566-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/151.js#L566-L597)

```diff
-       bx = xx;
-       for (const Hx of Mx) Hx()
-     }
- 
-     function mx() {
-       const xx = ex(),
-         Hx = function() {
-           const [xx, Hx] = (0, rx.useState)(bx);
-           return (0, rx.useEffect)((() => {
-             const xx = () => {
-               Hx(bx)
-             };
-             return Mx.add(xx), xx(), () => {
-               Mx.delete(xx)
-             }
-           }), []), xx
- ... (16 more removed lines; see GitHub link above)
+       ge = ee
```

#### 32. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L618-L631` → after: `L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/151.js#L523) · [Before (L618-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/151.js#L618-L631)

```diff
-       const xx = mx(),
-         Hx = sx(),
-         {
-           crosshairGameView: Ox
-         } = (0, Sx.k)(["crosshairGameView"]);
-       return null === xx || !Hx || Ox ? null : (0, Gx.jsx)("div", {
-         className: "MatchReplayMenuRow",
-         children: (0, Gx.jsx)(px, {
-           offer: xx,
-           close: () => {
-             Qx(xx.key)
-           }
-         })
-       })
+       return ge
```

#### 33. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L635-L636` → after: `L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/151.js#L527) · [Before (L635-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/151.js#L635-L636)

```diff
-       const xx = (0, hx.k)("matchReplay");
-       return null !== xx && (0, ix.e)(xx.key) ? null : xx
+       ge = null
```

#### 34. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L640-L683` → after: `L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/151.js#L531) · [Before (L640-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/151.js#L640-L683)

```diff
-       let {
-         offer: Hx,
-         close: Ox,
-         escHint: rx = !1
-       } = xx;
-       const {
-         t: Kx
-       } = (0, tx.D)(), hx = (0, Ax.i)("pointerLockUpdate", Boolean(document.pointerLockElement)), {
-         isTouchScreen: Dx
-       } = (0, Sx.k)(["isTouchScreen"]);
-       return (0, Gx.jsxs)("div", {
-         className: "MatchReplayCard",
-         children: [null !== Hx.play && (0, Gx.jsxs)("div", {
-           className: "MatchReplayCardText",
-           children: [(0, Gx.jsx)("div", {
-             className: "MatchReplayCardTitle SmallTextBold",
- ... (28 more removed lines; see GitHub link above)
+       return ee.playerHasRank("developer") || ee.playerHasRank("admin")
```

#### 35. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L685-L694` → after: `L533-L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L533-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/151.js#L533-L541) · [Before (L685-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/151.js#L685-L694)

```diff
-   },
-   36127: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       d: () => tx,
-       f: () => Jx
-     });
-     var rx = Ox(64),
-       Kx = Ox(1502);
-     let hx = !1;
-     const cx = new Kx.e;
+     const de = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
+       me = {
+         terrain: "shaderPackListing:filterTerrain",
+         water: "shaderPackListing:filterWater",
+         models: "shaderPackListing:filterModels",
+         sky: "shaderPackListing:filterSky",
+         sunShadows: "shaderPackListing:filterShadows",
+         strict: "shaderPackListing:filterAllGames"
+       };
```

#### 36. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L696-L698` → after: `L543-L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L543-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/151.js#L543-L544) · [Before (L696-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/151.js#L696-L698)

```diff
-     function Jx() {
-       const [xx, Hx] = (0, rx.useState)(hx);
-       return (0, rx.useEffect)((() => (Hx(hx), cx.add(Hx))), []), xx
+     function Oe(ee, Me) {
+       return ee.withFeatures.includes(Me) ? "with" : ee.withoutFeatures.includes(Me) ? "without" : null
```

#### 37. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L702-L704` → after: `L548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/151.js#L548) · [Before (L702-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/151.js#L702-L704)

```diff
-       xx !== hx && (hx = xx, cx.forEach((Hx => {
-         Hx(xx)
-       })))
+       return null === ee ? "with" : "with" === ee ? "without" : null
```

#### 38. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L718-L722` → after: `L552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/151.js#L552) · [Before (L718-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/151.js#L718-L722)

```diff
-       const Hx = Math.floor(xx / 3600),
-         Ox = Math.floor(xx % 3600 / 60),
-         rx = Math.floor(xx % 60),
-         Kx = `${Ox.toString().padStart(2,"0")}:${rx.toString().padStart(2,"0")}`;
-       return Hx > 0 ? `${Hx}:${Kx}` : Kx
+       return "with" === ee ? "only" : null === ee ? "include" : void 0
```

#### 39. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L775-L781` → after: `L555-L561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L555-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/151.js#L555-L561) · [Before (L775-L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/151.js#L775-L781)

```diff
-     function cx(xx, Hx, Ox) {
-       var hx;
-       console.error(Hx), rx.NotificationProvider.showAlertPopup({
-         title: xx,
-         subtitle: null !== (hx = (0, Kx.i)(Hx)) && void 0 !== hx ? hx : Ox,
-         confirmText: "OK"
-       })
+     function Ze(ee, Me) {
+       const Pe = Oe(ee, Me),
+         Be = ee => ee.filter((ee => ee !== Me));
+       return {
+         withFeatures: null === Pe ? [...ee.withFeatures, Me] : Be(ee.withFeatures),
+         withoutFeatures: "with" === Pe ? [...ee.withoutFeatures, Me] : Be(ee.withoutFeatures)
+       }
```

#### 40. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L785-L889` → after: `L572-L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L572-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/151.js#L572-L583) · [Before (L785-L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/151.js#L785-L889)

```diff
-       cx(hx, xx, Kx.d.cantOpen.text)
-     }
-   },
-   36089: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       c: () => ix,
-       f: () => ox,
-       j: () => Xx
-     });
-     var rx = Ox(64),
-       Kx = Ox(2318),
-       hx = Ox(36098),
-       cx = Ox(409);
-     const Jx = "Someone";
-     class tx {
-       constructor(xx, Hx) {
- ... (89 more removed lines; see GitHub link above)
+       var Me, Pe, fe;
+       const Ne = ee.get(Se),
+         Qe = (null !== (Me = ee.get(Ie)) && void 0 !== Me ? Me : ne).split(","),
+         Fe = ee.get(be);
+       return {
+         section: "favourites" === Ne || "mine" === Ne ? Ne : "explore",
+         sort: null !== (Pe = Be.E.find((Me => Me === ee.get(re)))) && void 0 !== Pe ? Pe : ve,
+         withFeatures: de.filter((ee => Qe.includes(ee) && !Qe.includes(`-${ee}`))),
+         withoutFeatures: de.filter((ee => Qe.includes(`-${ee}`))),
+         searchQuery: (null === (fe = ee.get(De)) || void 0 === fe ? void 0 : fe.slice(0, Be.O)) || null,
+         pageNumber: (0, Ee.h)(ee.get(Ee.d)),
+         banned: "only" === Fe ? "with" : "include" === Fe ? null : "without"
```

#### 41. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L1025` → after: `L588-L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L588-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/151.js#L588-L590) · [Before (L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/151.js#L1025)

```diff
-       return Dx.open(xx, (() => (0, hx.c)().open(xx, Hx)))
+       var Pe;
+       const Be = Xe(Me);
+       (0, Ee.j)(ee, Se, "explore" === Me.section ? null : Me.section), (0, Ee.j)(ee, re, Me.sort === ve ? null : Me.sort), (0, Ee.j)(ee, Ie, Be === ne ? null : Be), (0, Ee.j)(ee, De, Me.searchQuery), (0, Ee.j)(ee, be, null !== (Pe = ue(Me.banned)) && void 0 !== Pe ? Pe : null), ( … [truncated]
```

#### 42. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L1028-L1029` → after: `L593-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L593-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/151.js#L593-L603) · [Before (L1028-L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/151.js#L1028-L1029)

```diff
-     function ix(xx, Hx, Ox) {
-       Dx.noteCrop(xx, Hx, Ox)
+     function oe(ee) {
+       const Me = new URLSearchParams;
+       return ae(Me, {
+         section: "explore",
+         sort: ve,
+         withFeatures: "strict" === ee ? [ee] : [ee, "strict"],
+         withoutFeatures: [],
+         searchQuery: null,
+         pageNumber: 1,
+         banned: "without"
+       }), `${Ne}?${Me.toString()}`
```

#### 43. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L1033-L1059` → after: `L607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/151.js#L607) · [Before (L1033-L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/151.js#L1033-L1059)

```diff
-       const [, Hx] = (0, rx.useReducer)((xx => xx + 1), 0);
-       (0, rx.useEffect)((() => (Hx(), Dx.subscribe(Hx))), []), (0, rx.useEffect)((() => {
-         Dx.noteReplayId(xx)
-       }), [xx]);
-       const Ox = Dx.momentsFor(xx),
-         Kx = Dx.openedMarkFor(xx),
-         hx = Dx.scopeFor(xx),
-         cx = null === Ox || null === Ox.me ? "all" : null !== hx && void 0 !== hx ? hx : Ox.ownRecording ? "me" : "all",
-         Sx = (0, rx.useMemo)((() => null === Ox ? [] : function(xx, Hx) {
-           const Ox = new tx(xx, null === xx.me ? "all" : Hx);
-           return xx.moments.filter((xx => Ox.shows(xx))).map((xx => Ox.marker(xx)))
-         }(Ox, cx)), [Ox, cx]),
-         ox = (0, rx.useCallback)((Hx => {
-           null !== xx && Dx.chooseScope(xx, Hx)
-         }), [xx]);
-       return (0, rx.useMemo)((() => {
- ... (11 more removed lines; see GitHub link above)
+       return Xe(ee) === ne
```

#### 44. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L1081-L1113` → after: `L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/151.js#L611) · [Before (L1081-L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/151.js#L1081-L1113)

```diff
-       return Xx.has(xx)
-     }
-     async function jx(xx) {
-       await Tx(await (0, hx.b)(xx))
-     }
-     async function Nx(xx) {
-       if (!ix && Ax(xx)) {
-         ix = !0;
-         try {
-           if (!await (0, Sx.b)() || !Ax(xx)) return;
-           const Ox = await (0, hx.b)(xx).catch((Hx => {
-             var Ox;
-             Hx instanceof Error && Hx.message === cx.d.matchNotKept.text && (Xx.add(xx), (null === (Ox = Kx.b.values.matchReplay) || void 0 === Ox ? void 0 : Ox.key) === xx && Kx.b.apply({
-               matchReplay: null
-             }));
-             throw Hx
- ... (17 more removed lines; see GitHub link above)
+       return null !== ee.searchQuery || "with" === ee.banned || Xe(ee) !== ne
```

#### 45. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L1117-L1118` → after: `L615-L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L615-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/151.js#L615-L618) · [Before (L1117-L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/151.js#L1117-L1118)

```diff
-       var Hx;
-       return (null === (Hx = Kx.b.values.matchReplay) || void 0 === Hx ? void 0 : Hx.key) === xx && fx() && !(0, Jx.e)()
+       return de.flatMap((Me => {
+         const Pe = Oe(ee, Me);
+         return "with" === Pe ? [Me] : "without" === Pe ? [`-${Me}`] : []
+       })).join(",")
```

#### 46. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L1121-L1129` → after: `L633-L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L633-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/151.js#L633-L634) · [Before (L1121-L1129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/151.js#L1121-L1129)

```diff
-     function fx() {
-       const {
-         websocketUrl: xx,
-         replay: Hx
-       } = rx.gameBridge.latest("connectedGame");
-       return null !== xx && !Hx
-     }
-     async function Tx(xx) {
-       (0, Jx.f)(!0), await (0, tx.f)(xx.bytes, xx.source), rx.gameBridge.send("setReplayPlaying", !0)
+     function Ve(ee) {
+       return Math.round(100 * Math.max(0, 1 - 1 / ee))
```

#### 47. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L1142-L1147` → after: `L637-L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L637-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/151.js#L637-L645) · [Before (L1142-L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/151.js#L1142-L1147)

```diff
-     function tx(xx) {
-       let {
-         tier: Hx,
-         state: Ox,
-         progress: rx,
-         size: tx = "large"
+     function ye(ee, Me, Pe, fe) {
+       const Ee = [];
+       ee.isBanned && Ee.push({
+         tone: "warning",
+         text: fe("shaderPackListing:ownerBanned"),
+         detail: null
+       });
+       const {
+         pending: Ne
```

#### 48. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L1149-L1153` → after: `L647-L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L647-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/151.js#L647-L654) · [Before (L1149-L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/151.js#L1149-L1153)

```diff
-       const Sx = Kx()("SeasonPassTierNode", {
-         SeasonPassTierNodeSmall: "small" === tx,
-         SeasonPassTierNodeLarge: "large" === tx,
-         SeasonPassTierNodeReached: "reached" === Ox,
-         SeasonPassTierNodeEarning: "earning" === Ox
+       if (null === ee.brokenError || Ne && !Ne.error || Ee.push({
+           tone: "warning",
+           text: fe("shaderPackListing:ownerBroken"),
+           detail: ee.brokenError
+         }), null !== Ne && void 0 !== Ne && Ne.error) Ee.push({
+         tone: "warning",
+         text: fe(Me ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
+         detail: (0, Be.q)(Ne.error) ? null : Ne.error
```

#### 49. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L1155-L1159` → after: `L656-L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR656) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L656-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/151.js#L656-L665) · [Before (L1155-L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/151.js#L1155-L1159)

```diff
-       if ("earning" !== Ox || "large" === tx) return (0, hx.jsx)("span", {
-         className: Sx,
-         children: (0, hx.jsx)("span", {
-           className: "SeasonPassTierNodeNumber",
-           children: Hx
+       else if (Ne) {
+         const ee = null === Ne.renderNotBefore ? 0 : Ne.renderNotBefore - Pe,
+           Be = String(Math.ceil(ee / 6e4)),
+           Qe = fe(Me ? ee > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : ee > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
+             minutes: Be
+           });
+         Ee.push({
+           tone: "info",
+           text: Qe,
+           detail: null
```

#### 50. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L1161-L1257` → after: `L667-L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L667-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/151.js#L667-L672) · [Before (L1161-L1257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/151.js#L1161-L1257)

```diff
-       });
-       const Dx = Math.max(0, Math.min(1, rx));
-       return (0, hx.jsxs)("span", {
-         className: Sx,
-         role: "progressbar",
-         "aria-valuemin": 0,
-         "aria-valuemax": 100,
-         "aria-valuenow": Math.round(100 * Dx),
-         children: [(0, hx.jsxs)("svg", {
-           className: "SeasonPassTierNodeRing",
-           viewBox: "0 0 56 56",
-           "aria-hidden": "true",
-           children: [(0, hx.jsx)("circle", {
-             className: "SeasonPassTierNodeRingEdge",
-             cx: "28",
-             cy: "28",
- ... (81 more removed lines; see GitHub link above)
+       }
+       return ee.listed || Ee.push({
+         tone: "info",
+         text: fe("shaderPackListing:ownerUnlisted"),
+         detail: null
+       }), Ee
```

#### 51. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L1264-L1300` → after: `L676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/151.js#L676) · [Before (L1264-L1300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/151.js#L1264-L1300)

```diff
-       let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xx,
-         Ox = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-       const [Kx, tx] = (0, rx.useState)(null);
-       return (0, rx.useLayoutEffect)((() => {
-         if (!xx) return;
-         const rx = new ResizeObserver((() => {
-           Sx()
-         }));
-         rx.observe(xx), Hx && Hx !== xx && rx.observe(Hx);
-         let Kx = [];
- 
-         function Sx() {
-           var hx, cx, Sx;
-           const Dx = xx.getBoundingClientRect(),
-             Xx = function() {
-               const xx = ix.map((xx => document.querySelector(xx))).filter((xx => null !== xx));
- ... (21 more removed lines; see GitHub link above)
+       return Math.max(1, Math.round(ee / 1024))
```

#### 52. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L1310-L1315` → after: `L679-L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L679-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/151.js#L679-L680) · [Before (L1310-L1315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/151.js#L1310-L1315)

```diff
-     function hx(xx, Hx) {
-       var Ox;
-       const [hx, cx] = (0, rx.useState)(null !== (Ox = Kx.g.getItem(xx)) && void 0 !== Ox ? Ox : Hx);
-       return [hx, Hx => {
-         Kx.g.setItem(xx, Hx), cx(Hx)
-       }]
+     function Ce(ee, Me, Pe) {
+       return ee instanceof fe.e && ee.errorMessageForUser ? ee.errorMessageForUser : Me(Pe)
```

#### 53. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L1318-L1330` → after: `L683-L689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L683-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/151.js#L683-L689) · [Before (L1318-L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/151.js#L1318-L1330)

```diff
-   35872: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       b: () => Kx,
-       e: () => rx
-     });
-     const rx = "image/jpeg",
-       Kx = "jpg"
-   },
-   35876: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       b: () => tx,
-       d: () => Sx,
-       f: () => Dx
+   35887: (ee, Me, Pe) => {
+     Pe.r(Me), Pe.d(Me, {
+       SHADER_PACK_PRESETS: () => Ee,
+       isShaderPackPreset: () => Ne,
+       loadShaderPackPreset: () => Qe,
+       toStoredPreset: () => Fe,
+       withCurrentPreset: () => ge
```

#### 54. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L1332-L1336` → after: `L691-L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L691-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/151.js#L691-L693) · [Before (L1332-L1336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/151.js#L1332-L1336)

```diff
-     var rx = Ox(2033),
-       Kx = Ox(4718),
-       hx = Ox(99),
-       cx = Ox(2098),
-       Jx = Ox(35872);
+     var Be = Pe(7821),
+       fe = Pe(7861);
+     const Ee = ["low", "high", "ultra"];
```

#### 55. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L1338-L1339` → after: `L695-L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L695-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/151.js#L695-L696) · [Before (L1338-L1339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/151.js#L1338-L1339)

```diff
-     function tx() {
-       return !(0, hx.isMobileApp)() || rx.c.supports("photos")
+     function Ne(ee) {
+       return Ee.includes(ee)
```

#### 56. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L1342-L1354` → after: `L699-L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L699-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/151.js#L699-L702) · [Before (L1342-L1354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/151.js#L1342-L1354)

```diff
-       var Hx, Ox;
-       if ((0, hx.isMobileApp)()) {
-         const {
-           saved: Hx
-         } = await rx.c.request("photos.save", {
-           data: await (0, Kx.e)(xx),
-           mimeType: Jx.e
-         });
-         return Hx ? "saved" : "denied"
-       }
-       return (0, hx.isIOS)() && null !== (Hx = (Ox = navigator).canShare) && void 0 !== Hx && Hx.call(Ox, {
-         files: [xx]
-       }) ? Dx(xx) : ((0, cx.e)(xx, xx.name), "saved")
+       const {
+         PRESET_SOURCES: Me
+       } = await Pe.e(227).then((() => Pe(35891)));
+       return (0, Be.g)(Me[ee])
```

#### 57. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L1356-L1364` → after: `L704-L708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L704-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/151.js#L704-L708) · [Before (L1356-L1364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/151.js#L1356-L1364)

```diff
-     async function Dx(xx) {
-       try {
-         return await navigator.share({
-           files: [xx]
-         }), "shared"
-       } catch (Hx) {
-         if (Hx instanceof DOMException && "AbortError" === Hx.name) return "rH";
-         if (Hx instanceof DOMException && "NotAllowedError" === Hx.name) return "needsTap";
-         throw Hx
+ 
+     function Fe(ee, Me, Pe) {
+       return {
+         ...(0, fe.toStoredShaderPack)(ee, Me),
+         preset: Pe
```

#### 58. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L1367-L1381` → after: `L711-L713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L711-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/151.js#L711-L713) · [Before (L1367-L1381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/151.js#L1367-L1381)

```diff
-   },
-   35859: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       b: () => Ix,
-       e: () => jx,
-       i: () => Nx,
-       m: () => Ax
-     });
-     var rx = Ox(17),
-       Kx = Ox(35840),
-       hx = Ox(1975),
-       cx = Ox(35867);
-     const Jx = 64,
-       tx = 8;
-     async function Sx(xx) {
+     async function ge(ee, Me) {
+       if (!Ne(ee.preset)) return ee;
+       let Pe;
```

#### 59. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L1383-L1402` → after: `L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/151.js#L715) · [Before (L1383-L1402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/151.js#L1383-L1402)

```diff
-         const Hx = await createImageBitmap(xx, {
-           resizeWidth: Jx,
-           resizeHeight: Jx,
-           resizeQuality: "high"
-         });
-         try {
-           const xx = document.createElement("canvas");
-           xx.width = Jx, xx.height = Jx;
-           const Ox = xx.getContext("2d", {
-             willReadFrequently: !0
-           });
-           return Ox.drawImage(Hx, 0, 0, Jx, Jx),
-             function(xx) {
-               for (let Hx = 0; Hx < xx.length; Hx += 4)
-                 if (xx[Hx] > tx || xx[Hx + 1] > tx || xx[Hx + 2] > tx) return !1;
-               return !0
- ... (4 more removed lines; see GitHub link above)
+         Pe = Fe(await Qe(ee.preset), null, ee.preset)
```

#### 60. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L1404-L1500` → after: `L717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/151.js#L717) · [Before (L1404-L1500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/151.js#L1404-L1500)

```diff
-         return console.warn("Screenshot mode: couldn't check whether a photo is blank", Hx), !1
-       }
-     }
-     var Dx = Ox(35872);
-     const ox = 8294400,
-       ix = .92,
-       Xx = 3;
-     class Ix extends Error {
-       constructor(xx) {
-         super(`The photo came out blank ${xx} times`), this.name = "BlankPhotoError"
-       }
-     }
- 
-     function jx() {
-       (0, hx.d)(), rx.b.set({
-         screenshotMode: !0
- ... (81 more removed lines; see GitHub link above)
+         return console.error(`Failed to load shader pack preset ${ee.preset}`, Be), ee
```

#### 61. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L1504` → after: `L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/151.js#L725) · [Before (L1504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/151.js#L1504)

```diff
-   10446: (xx, Hx, Ox) => {
+   7765: (ee, Me, Pe) => {
```

#### 62. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L1506-L1507` → after: `L727-L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L727-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/151.js#L727-L737) · [Before (L1506-L1507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/151.js#L1506-L1507)

```diff
-       b: () => jx,
-       c: () => Ix,
+       B: () => fe,
+       D: () => re,
+       E: () => Ee,
+       F: () => Qe,
+       I: () => Ne,
+       K: () => Be,
+       M: () => ke,
+       O: () => Ue,
+       Q: () => Se,
+       U: () => Ke,
+       Y: () => ge,
```

#### 63. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L1509` → after: `L739-L744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L739-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/151.js#L739-L744) · [Before (L1509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/151.js#L1509)

```diff
-       i: () => ix
+       h: () => Oe,
+       l: () => me,
+       n: () => ie,
+       q: () => Ze,
+       u: () => Ie,
+       x: () => Fe
```

#### 64. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L1512-L1613` → after: `L748-L750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L748-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/151.js#L748-L750) · [Before (L1512-L1613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/151.js#L1512-L1613)

```diff
-       reason: "matchNotKept"
-     };
-     const Kx = "replays/m/",
-       hx = "A-Za-z0-9_",
-       cx = new RegExp(`^${Kx.replace(/\//g,"\\/")}\\d{8}\\/[${hx}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
-     var Jx = Ox(170),
-       tx = Ox(1824),
-       Sx = Ox(107),
-       Dx = Ox(1294),
-       ox = Ox(10452);
- 
-     function ix() {
-       const xx = Sx.currentUrl.getSearchParam(Sx.MATCH_REPLAY_PARAM);
-       return null === xx ? null : (Sx.currentUrl.removeSearchParam(Sx.MATCH_REPLAY_PARAM), function(xx) {
-         return "string" === typeof xx && cx.test(xx)
-       }(xx) ? xx : null)
- ... (86 more removed lines; see GitHub link above)
+         full: {
+           width: 3840,
+           height: 2160
```

#### 65. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L1615-L1616` → after: `L752-L754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L752-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/151.js#L752-L754) · [Before (L1615-L1616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/151.js#L1615-L1616)

```diff
-         capturePhoto: async () => {
-           throw new Error("No game is drawing yet")
+         large: {
+           width: 1920,
+           height: 1080
```

#### 66. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L1618-L1619` → after: `L756-L758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L756-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/151.js#L756-L758) · [Before (L1618-L1619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/151.js#L1618-L1619)

```diff
-         snapshotNextFrame: async () => {
-           throw new Error("No game is drawing yet")
+         thumb: {
+           width: 640,
+           height: 360
```

#### 67. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L1647-L1659` → after: `L761-L764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L761-L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/151.js#L761-L764) · [Before (L1647-L1659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/151.js#L1647-L1659)

```diff
-       cx = {
-         ...hx,
-         radius: 33,
-         target: [0, 3.9, 0]
-       },
-       Jx = {
-         player: hx,
-         store: cx,
-         showcase: {
-           ...cx,
-           target: [0, 1.9, 0]
-         }
-       };
+       Ee = ["popular", "updated", "newest"],
+       Ne = 3,
+       Qe = 32,
+       Fe = 300;
```

#### 68. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L1662-L1765` → after: `L767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/151.js#L767) · [Before (L1662-L1765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/151.js#L1662-L1765)

```diff
-       xx instanceof Promise ? xx.then(Hx).catch((xx => {
-         console.error("Couldn't open the preview", xx)
-       })) : Hx(xx)
-     }
-     class Sx {
-       constructor(xx) {
-         this.opened = null, this.view = null, this.size = null, this.closed = !1, tx(xx, (xx => {
-           this.closed ? xx.close() : (this.opened = xx, null !== this.size && xx.resize(this.size.width, this.size.height), null !== this.view && xx.show(this.view))
-         }))
-       }
-       show(xx) {
-         var Hx;
-         this.view = xx, null === (Hx = this.opened) || void 0 === Hx || Hx.show(xx)
-       }
-       resize(xx, Hx) {
-         var Ox;
- ... (88 more removed lines; see GitHub link above)
+       return ee.slice(0, Me).replace(/[\uD800-\uDBFF]$/, "")
```

#### 69. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L1767-L1814` → after: `L769-L776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L769-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/151.js#L769-L776) · [Before (L1767-L1814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/151.js#L1767-L1814)

```diff
-   },
-   36041: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       b: () => rx.e,
-       d: () => rx.g,
-       h: () => rx.i
-     });
-     var rx = Ox(36047);
-     class Kx {
-       constructor(xx) {
-         this.load = xx, this.loaded = null, this.loading = null
-       }
-       run(xx) {
-         return null !== this.loaded ? xx(this.loaded) : (this.loading ??= this.load().then((xx => (this.loaded = xx, xx)), (xx => {
-           throw this.loading = null, xx
-         })), this.loading.then(xx))
- ... (32 more removed lines; see GitHub link above)
+     const Ue = 64,
+       Ke = 512,
+       ke = 18e5;
+ 
+     function ie(ee) {
+       const Me = ee,
+         Pe = null === Me || void 0 === Me ? void 0 : Me.files;
+       return "number" === typeof(null === Me || void 0 === Me ? void 0 : Me.apiVersion) && "string" === typeof Me.name && (null === Me.author || "string" === typeof Me.author) && (void 0 === Me.keepCircleShadows || "boolean" === typeof Me.keepCircleShadows) && "object" === typeof … [truncated]
```

#### 70. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L1816-L1823` → after: `L778-L779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L778-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/151.js#L778-L779) · [Before (L1816-L1823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/151.js#L1816-L1823)

```diff
-   },
-   36111: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       c: () => Jx,
-       d: () => hx,
-       g: () => Kx
-     });
-     let rx = "/";
+     const de = "Bloxdhub",
+       me = "https://bloxdhub.com/shaders";
```

#### 71. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L1826` → after: `L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/151.js#L782) · [Before (L1826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/151.js#L1826)

```diff
-       rx = xx
+       return `https://bloxdhub.com/workshop/${encodeURIComponent(ee)}`
```

#### 72. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L1829-L1830` → after: `L787-L789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L787-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/151.js#L787-L789) · [Before (L1829-L1830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/151.js#L1829-L1830)

```diff
-     function hx() {
-       return rx
+     function Ze(ee) {
+       var Me;
+       return ee === Re || null !== (Me = null === ee || void 0 === ee ? void 0 : ee.startsWith(ue)) && void 0 !== Me && Me
```

#### 73. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L1832-L1854` → after: `L791-L793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L791-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/151.js#L791-L793) · [Before (L1832-L1854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/151.js#L1832-L1854)

```diff
-     let cx = !1;
-     async function Jx(xx, Hx) {
-       if (!cx) {
-         cx = !0;
-         try {
-           const [{
-             reloadBloxd: rx
-           }, {
-             NotificationProvider: Kx
-           }] = await Promise.all([Promise.resolve().then((() => Ox(2082))), Promise.resolve().then((() => Ox(1662)))]);
-           if (!xx || !0 === await Kx.showPromptPopup({
-               title: "Unsaved changes",
-               subtitle: "Exit and lose your unsaved changes?",
-               confirmText: "Exit",
-               destructive: !0,
-               cancelText: "Cancel",
- ... (7 more removed lines; see GitHub link above)
+ 
+     function Se(ee, Me) {
+       return `shaderPacks/${ee}/${Me}.json`
```

#### 74. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L1864-L1865` → after: `L796-L797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L796-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/151.js#L796-L797) · [Before (L1864-L1865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/151.js#L1864-L1865)

```diff
-     function Kx() {
-       rx = performance.now()
+     function re(ee, Me, Pe, Be) {
+       return null === Me.renderId ? Ie(ee, Me.baselineVersion, Pe, Be) : `${ee}/${function(ee,Me,Pe,Be){return`shaderPacks/${ee}/${Me}/${Pe}-${Be}.webp`}(Me.packId,Me.renderId,Pe,Be)}`
```

#### 75. `bundles/bloxd.io/chunks/js/151.js` (Changed code · before: `L1868-L1869` → after: `L800-L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007bR800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-91622a71d47767100d25f614b38a1312c2b50dcf413a9702f000075f3526007b) · [After (L800-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/151.js#L800-L801) · [Before (L1868-L1869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/151.js#L1868-L1869)

```diff
-     function hx() {
-       return rx
+     function Ie(ee, Me, Pe, Be) {
+       return `${ee}/${function(ee,Me,Pe){return`shaderPacks/baseline/${ee}/${Me}-${Pe}.webp`}(Me,Pe,Be)}`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/152.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/152.js` (26 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f)

#### 1. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/152.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/152.js#L2)

```diff
- export const ids = [152, 155, 156];
+ export const ids = [152, 163];
```

#### 2. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/152.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/152.js#L4)

```diff
-   7917: (xx, Hx, Ox) => {
+   35898: (ee, Me, Pe) => {
```

#### 3. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/152.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/152.js#L6)

```diff
-       c: () => cx
+       startHarnessShaderPack: () => Ke
```

#### 4. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L8-L49` → after: `L8-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L8-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/152.js#L8-L86) · [Before (L8-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/152.js#L8-L49)

```diff
-     var rx = Ox(6236),
-       Kx = Ox(1484);
-     const hx = {
-       strict: "shaderPack:variantStrict",
-       nonStrict: "shaderPack:variantNonStrict",
-       terrain: "shaderPack:variantTerrain",
-       liquid: "shaderPack:variantLiquid",
-       model: "shaderPack:variantModel"
-     };
- 
-     function cx(xx) {
-       let {
-         diagnostics: Hx,
-         more: Ox = 0,
-         t: cx
-       } = xx;
- ... (26 more removed lines; see GitHub link above)
+     var Be = Pe(7765),
+       fe = Pe(4064),
+       Ee = Pe(7852),
+       Ne = Pe(7827),
+       Qe = Pe(4060),
+       Fe = Pe(4050),
+       ge = Pe(4086),
+       Ue = Pe(7854);
+     async function Ke(ee, Me) {
+       const {
+         stored: Pe,
+         info: Ke
+       } = await async function(ee, Me) {
+         const Pe = await async function(ee) {
+           const Me = await fetch(ee);
+           if (!Me.ok) throw new Error(`Couldn't fetch the shader pack at ${ee}: HTTP ${Me.status}`);
+ ... (63 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L52-L263` → after: `L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/152.js#L89) · [Before (L52-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/152.js#L52-L263)

```diff
-   7925: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       b: () => zx,
-       f: () => Wx
-     });
-     var rx = Ox(64),
-       Kx = Ox(1271),
-       hx = Ox.n(Kx),
-       cx = Ox(6155),
-       Jx = Ox(1636),
-       tx = Ox(1641),
-       Sx = Ox(1360),
-       Dx = Ox(6243),
-       ox = Ox(6239),
-       ix = Ox(4678);
-     const Xx = 33554432,
- ... (196 more removed lines; see GitHub link above)
+   7861: (ee, Me, Pe) => {
```

#### 6. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L280-L287` → after: `L111-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L111-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/152.js#L111-L119) · [Before (L280-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/152.js#L280-L287)

```diff
-     var rx = Ox(6243),
-       Kx = Ox(6239),
-       hx = Ox(29),
-       cx = Ox(842),
-       Jx = Ox(7981),
-       tx = Ox(7953),
-       Sx = Ox(840);
-     const Dx = "shaderPackChangePending";
+     var Be = Pe(4064),
+       fe = Pe(4060),
+       Ee = Pe(36),
+       Ne = Pe(812),
+       Qe = Pe(4074),
+       Fe = Pe(4086),
+       ge = Pe(803);
+     const Ue = "shaderPackChangePending",
+       Ke = "shaderPackOwn";
```

#### 7. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L293` → after: `L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/152.js#L125) · [Before (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/152.js#L293)

```diff
-         files: (0, rx.t)(xx.files),
+         files: (0, Be.v)(ee.files),
```

#### 8. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L317-L318` → after: `L149-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L149-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/152.js#L149-L182) · [Before (L317-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/152.js#L317-L318)

```diff
-         return Ox && (0, Sx.p)(), Ox
-       }))
+         return Pe && (0, ge.m)(), Pe && void 0 === ee.preset && await Ee.g.removeItem(Ke), Pe
+       }))
+     }
+ 
+     function ue(ee, Me) {
+       return Oe((async () => {
+         const Pe = await (0, Qe.g)(!0);
+         if (null !== Pe && void 0 === Pe.preset && !await Ee.g.setItem(Ke, Pe)) return !1;
+         if (null === ee) return await ve(), !0;
+         const Be = await be(ee, Me);
+         return Be && (0, ge.m)(), Be
+       }))
+     }
+ 
+     function Ze(ee) {
+       return Oe((async () => {
+ ... (18 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L322` → after: `L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/152.js#L186) · [Before (L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/152.js#L322)

```diff
-       return jx((async () => JSON.stringify(await (0, Jx.e)()) === JSON.stringify(xx) && (null === Hx ? (await Tx(), !0) : fx(Hx, Ox))))
+       return Oe((async () => JSON.stringify(await (0, Qe.g)()) === JSON.stringify(ee) && (null === Me ? (await ve(), !0) : be(Me, Pe))))
```

#### 10. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L325` → after: `L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/152.js#L189) · [Before (L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/152.js#L325)

```diff
-       const Ox = await hx.e.setItem(Jx.d, xx);
+       const Pe = await Ee.g.setItem(Qe.d, ee);
```

#### 11. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L329` → after: `L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/152.js#L193) · [Before (L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/152.js#L329)

```diff
-       await hx.e.removeItem(Jx.d), hx.g.removeItem(cx.c)
+       await Ee.g.removeItem(Qe.d), Ee.k.removeItem(Ne.e)
```

#### 12. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L342` → after: `L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/152.js#L206) · [Before (L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/152.js#L342)

```diff
-       return null === xx ? {
+       if (null === ee) return {
```

#### 13. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L345` → after: `L209-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L209-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/152.js#L209-L210) · [Before (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/152.js#L345)

```diff
-       } : Fx(xx) ? {
+       };
+       if (Je(ee)) return {
```

#### 14. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L348` → after: `L213-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L213-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/152.js#L213-L218) · [Before (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/152.js#L348)

```diff
-       } : !1 !== (null === (Ox = xx.validation) || void 0 === Ox ? void 0 : Ox.ok) || xx.validation.fromRecheck ? null === Hx ? {
+       };
+       if (!1 === (null === (Pe = ee.validation) || void 0 === Pe ? void 0 : Pe.ok) && !ee.validation.fromRecheck) return {
+         kind: "none",
+         reason: "failedWhenLoaded"
+       };
+       if (null === Me) return {
```

#### 15. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L351-L354` → after: `L221-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L221-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/152.js#L221-L223) · [Before (L351-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/152.js#L351-L354)

```diff
-       } : dx(xx, Hx) ? {
-         kind: "blocked",
-         messageKey: "shaderPack:failedUnchecked"
-       } : xx.validation.ok ? {
+       };
+       const Be = le(ee, Me);
+       return !Be && ee.validation.ok ? {
```

#### 16. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L358-L361` → after: `L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/152.js#L230) · [Before (L358-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/152.js#L358-L361)

```diff
-         messageKey: "shaderPack:failedValidation"
-       } : {
-         kind: "none",
-         reason: "failedWhenLoaded"
+         messageKey: Be ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
```

#### 17. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L366` → after: `L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/152.js#L235) · [Before (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/152.js#L366)

```diff
-       hx.j.setItem(Dx, performance.timeOrigin)
+       Ee.l.setItem(Ue, performance.timeOrigin)
```

#### 18. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L370-L378` → after: `L239-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L239-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/152.js#L239-L247) · [Before (L370-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/152.js#L370-L378)

```diff
-       return hx.j.getItem(Dx) === performance.timeOrigin
-     }
- 
-     function Fx(xx) {
-       return !(0, Kx.j)(xx.manifest.apiVersion)
-     }
- 
-     function ux(xx) {
-       return ox ??= xx.tL((0, tx.shaderPackTextures)()), ox
+       return Ee.l.getItem(Ue) === performance.timeOrigin
+     }
+ 
+     function Je(ee) {
+       return !(0, fe.h)(ee.manifest.apiVersion)
+     }
+ 
+     function Xe(ee) {
+       return ke ??= ee.JC((0, Fe.shaderPackTextures)()), ke
```

#### 19. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L388` → after: `L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/152.js#L257) · [Before (L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/152.js#L388)

```diff
-         Mx(await (0, Jx.e)(!0), xx)
+         ye(await (0, Qe.g)(!0), ee)
```

#### 20. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L394-L399` → after: `L263-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L263-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/152.js#L263-L268) · [Before (L394-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/152.js#L394-L399)

```diff
-         hx.g.removeItem(cx.c)
-       }))
-     }
- 
-     function Mx(xx, Hx) {
-       Px(xx, Hx) ? hx.g.setItem(cx.c, !0) : hx.g.removeItem(cx.c)
+         Ee.k.removeItem(Ne.e)
+       }))
+     }
+ 
+     function ye(ee, Me) {
+       Ae(ee, Me) ? Ee.k.setItem(Ne.e, !0) : Ee.k.removeItem(Ne.e)
```

#### 21. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L402-L405` → after: `L271-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L271-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/152.js#L271-L274) · [Before (L402-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/152.js#L402-L405)

```diff
-   7953: (xx, Hx, Ox) => {
-     Ox.r(Hx), Ox.d(Hx, {
-       loadShaderPackTextures: () => cx,
-       shaderPackTextures: () => Jx
+   7854: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       c: () => Fe,
+       e: () => Qe
```

#### 22. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L407-L434` → after: `L276-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L276-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/152.js#L276-L278) · [Before (L407-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/152.js#L407-L434)

```diff
-     var rx = Ox(6243);
-     let Kx = null,
-       hx = null;
- 
-     function cx() {
-       return hx ??= Promise.all([Ox.e(86), Ox.e(215)]).then((() => Ox(43250))).then((xx => {
-         let {
-           FORMER_BLOCK_IMAGE_NAMES: Hx,
-           textureNameToIndex: Ox,
-           textureAnimationData: hx
-         } = xx;
-         return Kx ??= (0, rx.k)(Ox, hx, Hx), Kx
-       })), hx
-     }
- 
-     function Jx() {
- ... (12 more removed lines; see GitHub link above)
+     var Be = Pe(7861),
+       fe = Pe(4086),
+       Ee = Pe(135);
```

#### 23. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L438-L439` → after: `L282-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L282-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/152.js#L282-L283) · [Before (L438-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/152.js#L438-L439)

```diff
-       let rx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (Ox = navigator.gpu) && void 0 !== Ox ? Ox : null;
-       const cx = xx.HOx(Hx, (0, Kx.shaderPackTextures)());
+       let Be = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (Pe = navigator.gpu) && void 0 !== Pe ? Pe : null;
+       const Ne = ee.nC(Me, (0, fe.shaderPackTextures)());
```

#### 24. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L444` → after: `L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/152.js#L288) · [Before (L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/152.js#L444)

```diff
-           const Hx = await (0, hx.v)(xx);
+           const Me = await (0, Ee.A)(ee);
```

#### 25. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L475` → after: `L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/152.js#L319) · [Before (L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/152.js#L475)

```diff
-         return tx ? null : Sx(xx, xx.ZKx(Hx.flat()), cx.offInStrict)
+         return Fe ? null : ge(ee, ee.lC(Me.flat()), Ne.offInStrict)
```

#### 26. `bundles/bloxd.io/chunks/js/152.js` (Changed code · before: `L490` → after: `L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0fR334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9a9c406d82229e61231716d2a633f813140236f477fe411fc994cfc3a7842b0f) · [After (L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/152.js#L334) · [Before (L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/152.js#L490)

```diff
-           validation: hx ? Kx : {
+           validation: Ee ? fe : {
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/153.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/153.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3)

#### 1. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/153.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/153.js#L2)

```diff
- export const ids = [153];
+ export const ids = [153, 162, 163];
```

#### 2. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L4` → after: `L4-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L4-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/153.js#L4-L180) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/153.js#L4)

```diff
-   7933: (xx, Hx, Ox) => {
+   43506: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       e: () => Ke,
+       installListedShaderPack: () => Ue
+     });
+     var Be = Pe(7765),
+       fe = Pe(4064),
+       Ee = Pe(1363),
+       Ne = Pe(7827),
+       Qe = Pe(4060),
+       Fe = Pe(7861),
+       ge = Pe(7854);
+     async function Ue(ee) {
+       const Me = await (0, Ne.loadPageShaderPackCompiler)();
+       if (null === Me) return {
+         kind: "failed",
+ ... (161 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L6` → after: `L182-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L182-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/153.js#L182-L200) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/153.js#L6)

```diff
-       loadPageShaderPackCompiler: () => XH
+       forgetOwnShaderPack: () => re,
+       forgetShaderPackActiveHint: () => Ve,
+       isOtherApiVersion: () => Je,
+       isShaderPackActive: () => Ae,
+       isShaderPackChangePending: () => we,
+       loadOwnShaderPack: () => Se,
+       markShaderPackChangePending: () => oe,
+       pageShaderPackValidationVersion: () => Xe,
+       reconcileStoredShaderPackHint: () => Ge,
+       removeShaderPack: () => ne,
+       replaceShaderPack: () => De,
+       restoreOwnShaderPack: () => Ze,
+       saveShaderPack: () => Re,
+       saveShaderPackIfNone: () => Ie,
+       shaderPackNeedsCheck: () => le,
+       storedPackOutcome: () => ae,
+ ... (3 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L8-L44` → after: `L202-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L202-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/153.js#L202-L219) · [Before (L8-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/153.js#L8-L44)

```diff
-     var rx = {};
-     Ox.r(rx), Ox.d(rx, {
-       ncx: () => Kx,
-       HOx: () => hx,
-       default: () => Vx,
-       ltx: () => cx,
-       etx: () => Jx,
-       initSync: () => Lx,
-       IS: () => tx,
-       ZKx: () => Sx,
-       Etx: () => Dx,
-       Rtx: () => ox,
-       uL: () => ix,
-       Utx: () => Xx,
-       tL: () => Ix,
-       qtx: () => jx
- ... (21 more removed lines; see GitHub link above)
+     var Be = Pe(4064),
+       fe = Pe(4060),
+       Ee = Pe(36),
+       Ne = Pe(812),
+       Qe = Pe(4074),
+       Fe = Pe(4086),
+       ge = Pe(803);
+     const Ue = "shaderPackChangePending",
+       Ke = "shaderPackOwn";
+     let ke = null;
+ 
+     function ie(ee, Me, Pe) {
+       return {
+         manifest: ee.manifest,
+         files: (0, Be.v)(ee.files),
+         validation: Me,
+ ... (2 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L47-L50` → after: `L222-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L222-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/153.js#L222-L321) · [Before (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/153.js#L47-L50)

```diff
-       get features() {
-         const xx = Rx.gwsM(this.__wbg_ptr);
-         var Hx = Tx(xx[0], xx[1]);
-         return Rx.VO3f(xx[0], 4 * xx[1], 4), Hx
+     }
+ 
+     function de(ee) {
+       return Object.keys(ee.files).map((Me => ({
+         path: Me,
+         source: ee.files[Me]
+       })))
+     }
+     let me = Promise.resolve();
+ 
+     function Oe(ee) {
+       const Me = me.then(ee);
+       return me = Me.catch((() => {})), Me
+     }
+ 
+     function Re(ee, Me) {
+ ... (84 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L126-L128` → after: `L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/153.js#L326) · [Before (L126-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/153.js#L126-L128)

```diff
-       const xx = Rx.QrVm();
-       var Hx = Tx(xx[0], xx[1]);
-       return Rx.VO3f(xx[0], 4 * xx[1], 4), Hx
+       Ee.l.setItem(Ue, performance.timeOrigin)
```

#### 7. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L132-L134` → after: `L330-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L330-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/153.js#L330-L349) · [Before (L132-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/153.js#L132-L134)

```diff
-       const xx = Rx.VQzb();
-       var Hx = Tx(xx[0], xx[1]);
-       return Rx.VO3f(xx[0], 4 * xx[1], 4), Hx
+       return Ee.l.getItem(Ue) === performance.timeOrigin
+     }
+ 
+     function Je(ee) {
+       return !(0, fe.h)(ee.manifest.apiVersion)
+     }
+ 
+     function Xe(ee) {
+       return ke ??= ee.JC((0, Fe.shaderPackTextures)()), ke
+     }
+ 
+     function le(ee, Me) {
+       var Pe;
+       return (null === (Pe = ee.validation) || void 0 === Pe ? void 0 : Pe.headerVersion) !== Xe(Me)
+     }
+ 
+ ... (4 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L138-L595` → after: `L353-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L353-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/153.js#L353-L359) · [Before (L138-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/153.js#L138-L595)

```diff
-       Rx.fAUy()
-     }
- 
-     function Sx(xx, Hx, Ox, rx, Kx) {
-       let hx, cx;
-       try {
-         const Sx = Qx(xx, Rx.Obi2),
-           Dx = Ux,
-           ox = Mx(Hx, Rx.Obi2),
-           ix = Ux,
-           Xx = Qx(Ox, Rx.Obi2),
-           Ix = Ux,
-           jx = Mx(rx, Rx.Obi2),
-           Nx = Ux,
-           Ax = function(xx, Hx) {
-             const Ox = Hx(1 * xx.length, 1) >>> 0;
- ... (442 more removed lines; see GitHub link above)
+       return Oe((async () => {
+         Ee.k.removeItem(Ne.e)
+       }))
+     }
+ 
+     function ye(ee, Me) {
+       Ae(ee, Me) ? Ee.k.setItem(Ne.e, !0) : Ee.k.removeItem(Ne.e)
```

#### 9. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L598-L631` → after: `L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/153.js#L362) · [Before (L598-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/153.js#L598-L631)

```diff
-   7944: (xx, Hx, Ox) => {
-     xx.exports = Ox.p + "static/media/bloxd_wasm_shader_pack_bg.be839082fc27a4117489.wasm"
-   },
-   7941: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       d: () => cx
-     });
-     var rx = Ox(2677);
-     const Kx = {
-       bloxd_wasm: () => "6ff2d8cb677fe1c8c62cf05f174214399379ff6db547e2c4554c7965525c8eeb",
-       bloxd_wasm_client: () => "133607e2603c785a908ff3da00c44686e3fb00141850977a027ba04080963c80",
-       bloxd_wasm_workers: () => "35748db9936412f425424a771895b2db275403b3937f227790a1ce7204550edb",
-       bloxd_wasm_models: () => "9bf6353043863e12fe538c3120a02f0604d017e2ff6b92a4493b1eaced75a4e4",
-       bloxd_wasm_webgpu: () => "7a4f474f0ca2bcb826ee1aac3947477333f94b6cc6a6c3caf7bd29bf6b3c5765",
-       bloxd_wasm_webgl: () => "957db2bb803d9a97ce6094ccbaaeffa134b319ba79962983d142ad7065e1dd4a",
-       bloxd_wasm_webgl1: () => "8b6c8a0edd029b0d7936c9e26856208afa97ab278498b6665f606e1366ee382e",
- ... (18 more removed lines; see GitHub link above)
+   7854: (ee, Me, Pe) => {
```

#### 10. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L634` → after: `L365-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L365-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/153.js#L365-L456) · [Before (L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/153.js#L634)

```diff
-       f: () => Px,
+       e: () => Qe
+     });
+     var Be = Pe(7861),
+       fe = Pe(4086),
+       Ee = Pe(135);
+     const Ne = 100;
+     async function Qe(ee, Me) {
+       var Pe;
+       let Be = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (Pe = navigator.gpu) && void 0 !== Pe ? Pe : null;
+       const Ne = ee.nC(Me, (0, fe.shaderPackTextures)());
+       if (Ne.errors.length > 0) return ge(ee, Ne.errors, Ne.offInStrict);
+       const Qe = await async function(ee) {
+         if (!ee) return null;
+         try {
+           const Me = await (0, Ee.A)(ee);
+           return Me ? await Me.requestDevice() : null
+ ... (76 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L636` → after: `L458-L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L458-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/153.js#L458-L462) · [Before (L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/153.js#L636)

```diff
-       j: () => Ax
+       l: () => me,
+       n: () => ie,
+       q: () => Ze,
+       u: () => Ie,
+       x: () => Fe
```

#### 12. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L638-L639` → after: `L464-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L464-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/153.js#L464-L479) · [Before (L638-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/153.js#L638-L639)

```diff
-     var rx = Ox(7967);
-     const Kx = 6,
+     const Be = ["forest", "desert", "water", "night", "cave"];
+     const fe = {
+         full: {
+           width: 3840,
+           height: 2160
+         },
+         large: {
+           width: 1920,
+           height: 1080
+         },
+         thumb: {
+           width: 640,
+           height: 360
+         }
+       },
+       Ee = ["popular", "updated", "newest"],
```

#### 13. `bundles/bloxd.io/chunks/js/153.js` (Changed code · before: `L647-L754` → after: `L482-L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3R482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-639654147e3bed4b7df94bfb56846460035a3ac8b91d2e0e2cc17f5112b566b3) · [After (L482-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/153.js#L482-L519) · [Before (L647-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/153.js#L647-L754)

```diff
-       ix = 64,
-       Xx = 128,
-       Ix = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight"];
- 
-     function jx(xx) {
-       if (!xx) return 0;
-       const Hx = Ix.indexOf(xx);
-       if (Hx <= 0) throw new Error(`"${xx}" is not a shader pack hook function`);
-       return Hx
-     }
- 
-     function Nx(xx) {
-       if (0 === xx) return null;
-       const Hx = Ix[xx];
-       if (void 0 === Hx) throw new Error(`${xx} is not a shader pack hook function id`);
-       return Hx
- ... (92 more removed lines; see GitHub link above)
+       Fe = 300;
+ 
+     function ge(ee, Me) {
+       return ee.slice(0, Me).replace(/[\uD800-\uDBFF]$/, "")
+     }
+     const Ue = 64,
+       Ke = 512,
+       ke = 18e5;
+ 
+     function ie(ee) {
+       const Me = ee,
+         Pe = null === Me || void 0 === Me ? void 0 : Me.files;
+       return "number" === typeof(null === Me || void 0 === Me ? void 0 : Me.apiVersion) && "string" === typeof Me.name && (null === Me.author || "string" === typeof Me.author) && (void 0 === Me.keepCircleShadows || "boolean" === typeof Me.keepCircleShadows) && "object" === typeof … [truncated]
+     }
+     const de = "Bloxdhub",
+       me = "https://bloxdhub.com/shaders";
+ ... (22 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/154.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/154.js` (44 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df)

#### 1. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/154.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/154.js#L2)

```diff
- export const ids = [154];
+ export const ids = [154, 232, 233];
```

#### 2. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L4` → after: `L4-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L4-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/154.js#L4-L54) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/154.js#L4)

```diff
-   38270: (xx, Hx, Ox) => {
+   36113: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       c: () => Ee
+     });
+     var Be = Pe(349),
+       fe = Pe(36120);
+ 
+     function Ee(ee, Me, Pe) {
+       const Ee = Object.entries(Me).sort(((ee, Me) => Me[1] - ee[1])),
+         Ne = (0, Be.rb)(ee);
+       Ne.push(ee ? "\n\n" : "\n");
+       for (const [fe, de] of Ee) {
+         var Qe, Fe, ge;
+         const ee = null !== (Qe = null === Pe || void 0 === Pe || null === (Fe = Pe[fe]) || void 0 === Fe ? void 0 : Fe.icon) && void 0 !== Qe ? Qe : `${fe} Enchantment`;
+         Ne.push({
+           icon: ee,
+ ... (35 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L11` → after: `L61-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L61-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/154.js#L61-L64) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/154.js#L11)

```diff
-       r: () => yx
+       q: () => Ue,
+       t: () => ke,
+       w: () => me,
+       x: () => Ke
```

#### 4. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L13-L20` → after: `L66-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L66-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/154.js#L66-L80) · [Before (L13-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/154.js#L13-L20)

```diff
-     var rx = Ox(2671),
-       Kx = Ox(2687),
-       hx = Ox(7941),
-       cx = Ox(5844),
-       Jx = Ox(2682),
-       tx = Ox(2677);
-     const Sx = "bloxd-wasmDownloaded",
-       Dx = 12;
+     var Be = Pe(340),
+       fe = Pe(666),
+       Ee = Pe(349),
+       Ne = Pe(3122),
+       Qe = Pe(36113);
+ 
+     function Fe(ee, Me) {
+       var Pe;
+       let {
+         player: Be,
+         chestOrCreative: fe
+       } = ee;
+       var Ee;
+       return Me < Be.length ? null !== (Ee = Be[Me]) && void 0 !== Ee ? Ee : null : null !== (Pe = fe[Me - Be.length]) && void 0 !== Pe ? Pe : null
+     }
```

#### 5. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L23` → after: `L83-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L83-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/154.js#L83-L84) · [Before (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/154.js#L23)

```diff
-       return xx.pathname.slice(xx.pathname.lastIndexOf("/") + 1)
+       var Me;
+       return null !== (Me = ee.amount) && void 0 !== Me ? Me : 0
```

#### 6. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L26-L33` → after: `L87-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L87-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/154.js#L87-L88) · [Before (L26-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/154.js#L26-L33)

```diff
-     function ix() {
-       try {
-         if ("undefined" === typeof localStorage) return null;
-         const xx = JSON.parse(localStorage.getItem(Sx) ?? "[]");
-         return Array.isArray(xx) ? xx.filter((xx => "string" === typeof xx)) : []
-       } catch (xx) {
-         return console.warn("Bloxd wasm: the record of downloaded modules could not be read: asking the HTTP cache for none", xx), null
-       }
+     function Ue(ee) {
+       return 0 === ee.button || void 0 === ee.button
```

#### 7. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L51-L52` → after: `L91-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L91-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/154.js#L91-L92) · [Before (L51-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/154.js#L51-L52)

```diff
-     function zx() {
-       return ax && !Px
+     function Ke(ee) {
+       return !!ee.shiftKey
```

#### 8. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L54-L74` → after: `L94-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L94-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/154.js#L94-L96) · [Before (L54-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/154.js#L54-L74)

```diff
-     class Wx {
-       worker = null;
-       failed = !1;
-       constructor() {
-         if (zx()) try {
-           this.worker = Fx(), Xx(Ax, this.worker, ["error", () => {
-             this.failed = !0
-           }])
-         } catch {
-           this.stop()
-         }
-       }
-       take() {
-         const xx = this.worker;
-         if (this.worker = null, null !== xx && this.failed) throw Xx(Nx, xx, []), new Error("it did not run");
-         return xx
- ... (5 more removed lines; see GitHub link above)
+ 
+     function ke(ee) {
+       return "touches" in ee || "touch" === ee.pointerType || "pen" === ee.pointerType
```

#### 9. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L76-L84` → after: `L98-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L98-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/154.js#L98-L137) · [Before (L76-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/154.js#L76-L84)

```diff
-     class Yx {
-       decoded;
-       worker;
-       reject;
-       constructor(xx, Hx, Ox, rx, hx) {
-         try {
-           this.worker = hx?.take() ?? Fx()
-         } catch (Sx) {
-           throw Px = !0, new Error(`The zstd decoder's worker did not start: ${(0,Jx.f)(Sx)}`)
+     const ie = new Set,
+       de = 50;
+ 
+     function me(ee, Me) {
+       var Pe;
+       const Be = null === (Pe = ee[Me]) || void 0 === Pe ? void 0 : Pe.displayName;
+       return (0, fe.M)(Be) ? "string" !== typeof Me ? "" : (!ie.has(Me) && ie.size < de && (ie.add(Me), console.warn(`No item called "${Me}", so its hover shows the name as given`)), Me) : Be
+     }
+ 
+     function Oe(ee, Me, Pe) {
+       var Fe, ge, Ue, Ke, ke, ie, de, Oe, Re, ue, Ze, Se, re, Ie;
+       const De = ee.attributes,
+         be = null !== (Fe = null === (ge = Me[ee.name]) || void 0 === ge ? void 0 : ge.rootName) && void 0 !== Fe ? Fe : ee.name,
+         ve = null !== (Ue = null !== (Ke = De.customDisplayName) && void 0 !== Ke ? Ke : null === (ke = Me[ee.name]) || void 0 === ke ? void 0 : ke.displayName) && void 0 !== Ue ? Ue : me(Me, be);
+       let ne = ve;
+       const Ae = null === (ie = De.customAttributes) || void 0 === ie ? void 0 : ie.enchantmentTier;
+ ... (24 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L86-L99` → after: `L139-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L139-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/154.js#L139-L293) · [Before (L86-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/154.js#L86-L99)

```diff
-         const cx = this.worker;
-         this.decoded = (0, Kx.m)(((Hx, Kx) => {
-           this.reject = Kx;
-           const hx = (xx, Hx) => {
-             Xx(Ax, cx, [xx, Hx])
-           };
-           hx("message", (xx => {
-             rx();
-             try {
-               const rx = Xx(fx, xx, []);
-               if (!0 === rx) Hx();
-               else {
-                 if ("string" === typeof rx) throw rx.startsWith(Jx.c) && (Px = !0), new Error(rx);
-                 Ox(rx, Xx(tx.u, rx, []))
+       });
+       else if (null !== (re = De.customAttributes) && void 0 !== re && re.mobSettings) {
+         var we, Je;
+         const ee = De.customAttributes.mobSettings;
+         var Xe, le;
+         if (oe = [], (0, fe.M)(De.customAttributes.health) || (oe.push({
+             str: "\n"
+           }), oe.push({
+             icon: "Health",
+             style: {
+               fontSize: "1.5em"
+             }
+           }), oe.push({
+             str: " "
+           }), oe.push({
+             str: De.customAttributes.health.toString()
+ ... (139 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L101-L102` → after: `L295-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L295-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/154.js#L295-L303) · [Before (L101-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/154.js#L101-L102)

```diff
-             } catch (Sx) {
-               Kx(Sx)
+             })
+           }
+           oe.push({
+             str: "\n"
+           }), oe.push({
+             icon: "Pixelated Heart",
+             style: {
+               fontSize: "1.5em",
+               color: Ne.b.feedTextColours[Ne.b.MobFoodType.Disliked]
```

#### 12. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L104-L117` → after: `L305-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L305-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/154.js#L305-L318) · [Before (L104-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/154.js#L104-L117)

```diff
-           })), hx("error", (() => {
-             Px = !0, Kx(new Error("The zstd decoder's worker did not run"))
-           })), hx("messageerror", (() => {
-             Kx(new Error(`${xx}'s decoder sent a piece that could not be read`))
-           }))
-         })), (0, tx.L)(this.decoded), Xx(jx, cx, [
-           [xx, Hx]
-         ])
-       }
-       push(xx) {
-         Xx(jx, this.worker, [xx, [Xx(Tx, xx, [])]])
-       }
-       end() {
-         Xx(jx, this.worker, [null])
+           }), oe.push({
+             str: " "
+           });
+           for (const Pe of null !== (Le = ee.tameInfo.dislikedFoods) && void 0 !== Le ? Le : []) {
+             var Le;
+             oe.push({
+               icon: Pe,
+               style: {
+                 fontSize: "1.5em"
+               }
+             })
+           }
+         }
+         oe.length > 0 ? (oe.shift(), oe.unshift(...(0, Ee.rb)(ae))) : oe = (0, Ee.rb)(ae)
```

#### 13. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L119-L120` → after: `L320-L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L320-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/154.js#L320-L323) · [Before (L119-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/154.js#L119-L120)

```diff
-       markWorkerFailed() {
-         Px = !0
+       return {
+         name: ne,
+         desc: oe,
+         fontStyle: null !== (Ie = De.customAttributes) && void 0 !== Ie && Ie.author ? "italic" : "normal"
```

#### 14. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L122-L123` → after: `L325-L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L325-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/154.js#L325-L337) · [Before (L122-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/154.js#L122-L123)

```diff
-       fail(xx) {
-         this.reject(xx), this.terminate()
+     }
+ 
+     function Re(ee, Me, Pe, Be) {
+       const fe = Fe(ee, Pe),
+         Ee = Fe(ee, Be);
+       if (!fe) return !1;
+       const Ne = Me[fe.name].armourReduction,
+         Qe = Me[Ee.name].armourReduction;
+       if (Qe === Ne) {
+         var ge, Ue, Ke, ke;
+         const ee = null !== (ge = null === (Ue = fe.attributes.customAttributes) || void 0 === Ue ? void 0 : Ue.enchantmentTier) && void 0 !== ge ? ge : "Tier 0",
+           Me = null !== (Ke = null === (ke = Ee.attributes.customAttributes) || void 0 === ke ? void 0 : ke.enchantmentTier) && void 0 !== Ke ? Ke : "Tier 0";
+         return parseInt(ee.replace("Tier ", "")) >= parseInt(Me.replace("Tier ", ""))
```

#### 15. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L125-L126` → after: `L339-L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L339-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/154.js#L339-L351) · [Before (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/154.js#L125-L126)

```diff
-       terminate() {
-         Xx(Nx, this.worker, [])
+       return Ne > Qe
+     }
+ 
+     function ue(ee) {
+       let Me;
+       if ("number" === typeof ee) {
+         const Pe = document.querySelector(`[data-inven-idx="${ee}"]`);
+         if (!Pe) return null;
+         Me = Pe.getBoundingClientRect()
+       } else Me = ee.getBoundingClientRect();
+       return {
+         x: Me.left + Me.width / 2,
+         y: Me.top + Me.height / 2
```

#### 16. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L131-L134` → after: `L437-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L437-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/154.js#L437-L440) · [Before (L131-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/154.js#L131-L134)

```diff
-       if (globalThis.Worker !== Ix) throw new Error("Worker is not the one the page loaded with");
-       return new Worker(new URL(Ox.p + Ox.u(81), Ox.b), {
-         name: "wasmZstdDecoder",
-         type: "module"
+       var ee;
+       const Me = null !== (ee = ue(ie.featureFlags.canUseInviteLinks)) && void 0 !== ee ? ee : "Loading Link...";
+       return ie.featureFlags.canUseInviteLinks && (0, Fe.jsx)(ge, {
+         text: Me
```

#### 17. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L137-L166` → after: `L443-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L443-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/154.js#L443-L454) · [Before (L137-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/154.js#L137-L166)

```diff
-     const ux = Reflect.apply,
-       dx = ArrayBuffer,
-       Gx = "undefined" === typeof Response ? void 0 : Response,
-       bx = "undefined" === typeof ReadableStream ? void 0 : ReadableStream,
-       Mx = function() {
-         let xx;
-         void 0 !== bx && new bx({
-           __proto__: null,
-           start(Hx) {
-             const {
-               enqueue: Ox,
-               close: rx,
-               error: Kx
-             } = Object.getPrototypeOf(Hx);
-             xx = {
-               enqueue: Ox,
- ... (14 more removed lines; see GitHub link above)
+ 
+     function ue(ee) {
+       const [Me, Pe] = (0, Be.useState)(null);
+       return (0, Be.useEffect)((() => {
+         if (!ee) return;
+         let Me = !0;
+         return (0, Ue.z)().then((ee => {
+           Me && Pe(ee)
+         })).catch((ee => {
+           console.error("Failed to get invite link:", ee)
+         })), () => {
+           Me = !1
```

#### 18. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L168-L226` → after: `L456-L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L456-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/154.js#L456-L632) · [Before (L168-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/154.js#L168-L226)

```diff
-       }();
-     async function mx(xx, Hx, Ox, rx, hx, cx, Sx) {
-       const Dx = new dx(Hx),
-         {
-           controller: ox,
-           compiled: ix
-         } = function(xx) {
-           try {
-             let xx;
-             const Hx = new bx({
-                 __proto__: null,
-                 start(Hx) {
-                   xx = Hx
-                 }
-               }, {
-                 __proto__: null
- ... (43 more removed lines; see GitHub link above)
+       }), [ee]), Me
+     }
+   },
+   36087: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       d: () => ge
+     });
+     var Be = Pe(59),
+       fe = Pe(1251),
+       Ee = Pe.n(fe),
+       Ne = Pe(2306),
+       Qe = Pe(1456);
+ 
+     function Fe(ee) {
+       const Me = Math.floor(ee / 3600),
+         Pe = Math.floor(ee % 3600 / 60),
+ ... (161 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L228-L281` → after: `L634-L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L634-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/154.js#L634-L647) · [Before (L228-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/154.js#L228-L281)

```diff
-       let zx = !1;
-       Ox.addEventListener("abort", (() => {
-         zx && Tx.markWorkerFailed(), Px(new Error(`${xx} stalled`))
-       }), {
-         once: !0
-       }), (0, Kx.s)(ix, (() => {}), Px);
-       try {
-         let cx;
-         try {
-           cx = await fetch(xx, {
-             signal: Ox
-           })
-         } catch (Fx) {
-           throw new Error(`Fetching ${xx} failed: ${(0,Jx.f)(Fx)}`)
-         }
-         const {
- ... (38 more removed lines; see GitHub link above)
+ 
+     function Qe(ee) {
+       const Me = Object.keys(ee);
+       return Me.length > 0 && Me.every((Me => !!ee[Me].bedwars))
+     }
+ 
+     function Fe(ee) {
+       const Me = [];
+       for (const Pe of (0, fe.n)(ee)) {
+         const Be = ee[Pe].bedwars;
+         Be && Me.push({
+           categoryKey: Pe,
+           tab: Be.tab
+         })
```

#### 20. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L283-L291` → after: `L649-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L649-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/154.js#L649-L659) · [Before (L283-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/154.js#L283-L291)

```diff
-       Tx.terminate();
-       try {
-         ux(Ix, ox, [])
-       } catch {}
-       const Wx = await ix;
-       return void 0 !== cx && await (0, tx.v)(xx, new tx.j(Dx), {
-         sha256: cx.sha256,
-         onMismatch: () => {}
-       }), Wx
+       return Me
+     }
+ 
+     function ge(ee, Me) {
+       var Pe, Be;
+       return null !== (Pe = null === (Be = Fe(ee).find((ee => ee.tab === Me))) || void 0 === Be ? void 0 : Be.categoryKey) && void 0 !== Pe ? Pe : null
+     }
+ 
+     function Ue(ee, Me) {
+       const Pe = ee.bedwars;
+       return null !== Pe && void 0 !== Pe && Pe.lost ? "lost" : !1 === ee.canBuy || null !== Pe && void 0 !== Pe && Pe.tiers && Pe.tiers.owned >= Pe.tiers.total ? "done" : Me ? "buy" : "short"
```

#### 21. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L295-L297` → after: `L663-L666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L663-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/154.js#L663-L666) · [Before (L295-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/154.js#L295-L297)

```diff
-       try {
-         (0, tx.L)(xx.cancel())
-       } catch {}
+       return (0, fe.n)(ee).filter((Me => {
+         var Pe;
+         return !(null !== (Pe = ee[Me].bedwars) && void 0 !== Pe && Pe.board)
+       }))
```

#### 22. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L304-L309` → after: `L670-L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L670-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/154.js#L670-L680) · [Before (L304-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/154.js#L304-L309)

```diff
-       return ex ??= function() {
-         const xx = new Map,
-           Hx = "bloxd_wasm_webgpu:5391444,bloxd_wasm_webgl:5845950,bloxd_wasm_webgl1:5082112,bloxd_wasm_workers:218803,bloxd_wasm_models:478499,bloxd_wasm_client:3864452";
-         for (const Ox of Hx?.split(",") ?? []) {
-           const [Hx = "", rx] = Ox.split(":"), Kx = Number(rx);
-           Number.isInteger(Kx) && Kx > 0 && xx.set(Hx, Kx)
+       const Me = [];
+       for (const fe of Be)
+         for (const Be in ee) {
+           var Pe;
+           const Ee = ee[Be].bedwars;
+           (null === Ee || void 0 === Ee || null === (Pe = Ee.board) || void 0 === Pe ? void 0 : Pe.stat) === fe && Ee.tiers && Me.push({
+             stat: fe,
+             itemKey: Be,
+             prices: Ee.board.prices,
+             owned: Ee.tiers.owned
+           })
```

#### 23. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L311-L360` → after: `L682-L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L682-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/154.js#L682-L696) · [Before (L311-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/154.js#L311-L360)

```diff
-         return xx
-       }(), ex.get(xx)
-     }
-     async function Ex(xx, Hx) {
-       let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-       const rx = px(xx.name);
-       if (void 0 === rx) return Rx(await Ux(xx, Hx, Ox), "cold-wasm");
-       const hx = Qx ? new Wx : null;
-       let cx;
-       try {
-         if (Sx = xx.url(), ix()?.includes(ox(Sx)) && await async function(xx) {
-             const Hx = new AbortController;
-             let Ox;
-             const rx = (0, Kx.m)((xx => {
-               Ox = setTimeout((() => {
-                 Hx.abort(), xx(null)
- ... (34 more removed lines; see GitHub link above)
+       return Me
+     }
+ 
+     function ie(ee, Me) {
+       let {
+         columns: Pe,
+         boardRows: Be
+       } = Me, fe = 1;
+       for (const {
+           categoryKey: Ee
+         }
+         of Fe(ee)) {
+         const Me = ee[Ee].items,
+           Ne = Math.ceil(Ke(Me).length / Pe);
+         fe = Math.max(fe, ke(Me).length > 0 ? Ne + Be : Ne)
```

#### 24. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L362-L363` → after: `L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/154.js#L698) · [Before (L362-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/154.js#L362-L363)

```diff
-       var Sx;
-       return null !== cx ? Rx(cx, "cold-worker") : Rx(await Ux(xx, Hx, Ox), "cold-wasm")
+       return fe
```

#### 25. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L368-L370` → after: `L712-L713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L712-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/154.js#L712-L713) · [Before (L368-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/154.js#L368-L370)

```diff
-         __proto__: null,
-         module: xx,
-         path: Hx
+         opens: Pe && ge(ee, Pe),
+         goldDot: de(ee, Me)
```

#### 26. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L374-L392` → after: `L737-L753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L737-L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/154.js#L737-L753) · [Before (L374-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/154.js#L374-L392)

```diff
-     function Ux(xx, Hx, Ox) {
-       return void 0 === px(xx.name) ? (0, tx.A)(xx.url(), Hx, Ox) : (0, tx.A)(xx.url(), Hx, {
-         ...Ox,
-         hideThen: !0,
-         onDownloaded: () => {
-           ! function(xx) {
-             const Hx = ix();
-             if (null === Hx) return;
-             const Ox = ox(xx),
-               rx = Hx.filter((xx => xx !== Ox));
-             rx.push(Ox);
-             try {
-               localStorage.setItem(Sx, JSON.stringify(rx.slice(-Dx)))
-             } catch (Kx) {
-               console.warn(`Bloxd wasm: ${Ox} could not be recorded as downloaded: a later join asks the HTTP cache nothing for it`, Kx)
-             }
- ... (3 more removed lines; see GitHub link above)
+     function Fe() {
+       return !(0, Ee.isMobileApp)() || Be.e.supports("photos")
+     }
+     async function ge(ee) {
+       var Me, Pe;
+       if ((0, Ee.isMobileApp)()) {
+         const {
+           saved: Me
+         } = await Be.e.request("photos.save", {
+           data: await (0, fe.f)(ee),
+           mimeType: Qe.d
+         });
+         return Me ? "saved" : "denied"
+       }
+       return (0, Ee.isIOS)() && null !== (Me = (Pe = navigator).canShare) && void 0 !== Me && Me.call(Pe, {
+         files: [ee]
+ ... (1 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L394-L397` → after: `L755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/154.js#L755) · [Before (L394-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/154.js#L394-L397)

```diff
-     async function qx(xx, Hx, Ox, rx) {
-       if (!Qx || !zx()) return null;
-       const Kx = xx.url(),
-         hx = `${Kx.href}${nx}`;
+     async function Ue(ee) {
```

#### 28. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L399` → after: `L757-L759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L757-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/154.js#L757-L759) · [Before (L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/154.js#L399)

```diff
-         return await (0, tx.T)(hx, ((xx, Kx, cx) => mx(hx, Hx, xx, Kx, cx, Ox, rx)))
+         return await navigator.share({
+           files: [ee]
+         }), "shared"
```

#### 29. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L401` → after: `L761-L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L761-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/154.js#L761-L812) · [Before (L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/154.js#L401)

```diff
-         return console.warn(`${(0,Jx.f)(cx)}: loading ${Kx.href} instead`), null
+         if (Me instanceof DOMException && "AbortError" === Me.name) return "Le";
+         if (Me instanceof DOMException && "NotAllowedError" === Me.name) return "needsTap";
+         throw Me
+       }
+     }
+   },
+   36005: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       b: () => de,
+       c: () => me,
+       d: () => Oe,
+       e: () => Re
+     });
+     var Be = Pe(24),
+       fe = Pe(35973),
+       Ee = Pe(1901),
+ ... (36 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L410-L413` → after: `L816-L819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L816-L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/154.js#L816-L819) · [Before (L410-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/154.js#L410-L413)

```diff
-     function gx(xx) {
-       const Hx = Hx => xx.filter((xx => wx.get(xx)?.state === Hx)).length,
-         Ox = Hx("compiled");
-       return Ox > 0 && Ox === xx.length ? "compiled" : Ox + Hx("compiling") > 0 ? "compiling" : "none"
+     function me() {
+       (0, Ee.g)(), Be.d.set({
+         screenshotMode: !0
+       })
```

#### 31. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L417` → after: `L823-L914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L823-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/154.js#L823-L914) · [Before (L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/154.js#L417)

```diff
-       return Zx ?? gx([...wx.keys()])
+       Be.d.set({
+         screenshotMode: !1
+       })
+     }
+     async function Re() {
+       const ee = performance.now(),
+         Me = await async function(ee, Me) {
+           let Pe = 0;
+           for (; Pe < ie;) {
+             let fe;
+             try {
+               fe = await ee()
+             } catch (Be) {
+               if (0 === Pe) throw Be;
+               return {
+                 outcome: "failed",
+ ... (76 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L421` → after: `L918-L919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L918-L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/154.js#L918-L919) · [Before (L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/154.js#L421)

```diff
-       return null === Lx ? Lx = xH(xx, Hx, Ox?.memoryMaximumBytes) : xx !== Lx.build ? console.warn(`Bloxd wasm: ${xx.name} was asked for after ${Lx.build.name} started loading, which this thread keeps`) : Hx.name !== Lx.workers.name && console.warn(`Bloxd wasm: ${Hx.name} was as … [truncated]
+       var fe, Ee;
+       return (isNaN(Pe) || (0, Be.M)(Me.currency) || !(0, Be.M)(ee) && Me.currency in ee && Pe <= ee[Me.currency].amount) && (null === (fe = Me.canBuy) || void 0 === fe || fe) && !(null !== (Ee = Me.hidden) && void 0 !== Ee && Ee)
```

#### 33. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L425-L427` → after: `L923-L1011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L923-L1011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/154.js#L923-L1011) · [Before (L425-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/154.js#L425-L427)

```diff
-       return null === Lx ? (0, Kx.m)((xx => {
-         xx(!1)
-       })) : ((0, rx.cb)() && (Lx = xH(Lx.build, Lx.workers, xx ?? Lx.memoryMaximumBytes)), Lx.loaded)
+       return ee ? Object.keys(ee).sort(((Me, Pe) => {
+         var Be, fe, Ee, Ne;
+         const Qe = (null !== (Be = null === (fe = ee[Pe]) || void 0 === fe ? void 0 : fe.sortPriority) && void 0 !== Be ? Be : 0) - (null !== (Ee = null === (Ne = ee[Me]) || void 0 === Ne ? void 0 : Ne.sortPriority) && void 0 !== Ee ? Ee : 0);
+         return 0 !== Qe ? Qe : Me.localeCompare(Pe)
+       })) : []
+     }
+     const Qe = 3e3,
+       Fe = "openShopOnCategory"
+   },
+   35977: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       e: () => Be
+     });
+     const Be = new Set(["chunkBorders"])
+   },
+   35973: (ee, Me, Pe) => {
+ ... (73 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L431-L456` → after: `L1034-L1041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR1034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L1034-L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/154.js#L1034-L1041) · [Before (L431-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/154.js#L431-L456)

```diff
-       if (null !== Lx) return (0, Kx.i)([]);
-       const Ox = xx.filter((xx => !wx.has(xx.name))).map((xx => {
-         const Ox = new AbortController,
-           rx = {
-             compiled: Ux(xx, (0, hx.d)(xx.name), {
-               priority: Hx,
-               rH: Ox.signal,
-               onDownloaded: () => {
-                 rx.downloaded = !0
-               },
-               retries: {
-                 onRetry: () => {
-                   rx.downloaded = !1, null !== Lx && Ox.abort()
-                 }
-               }
-             }),
- ... (10 more removed lines; see GitHub link above)
+       ee instanceof Promise ? ee.then(Me).catch((ee => {
+         console.error("Couldn't open the preview", ee)
+       })) : Me(ee)
+     }
+     class ge {
+       constructor(ee) {
+         this.opened = null, this.view = null, this.size = null, this.closed = !1, Fe(ee, (ee => {
+           this.closed ? ee.close() : (this.opened = ee, null !== this.size && ee.resize(this.size.width, this.size.height), null !== this.view && ee.show(this.view))
```

#### 35. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L458-L459` → after: `L1043-L1058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR1043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L1043-L1058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/154.js#L1043-L1058) · [Before (L458-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/154.js#L458-L459)

```diff
-       }));
-       return (0, Kx.i)(Ox)
+       }
+       show(ee) {
+         var Me;
+         this.view = ee, null === (Me = this.opened) || void 0 === Me || Me.show(ee)
+       }
+       resize(ee, Me) {
+         var Pe;
+         this.size = {
+           width: ee,
+           height: Me
+         }, null === (Pe = this.opened) || void 0 === Pe || Pe.resize(ee, Me)
+       }
+       close() {
+         var ee;
+         this.closed = !0, null === (ee = this.opened) || void 0 === ee || ee.close(), this.opened = null
+       }
```

#### 36. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L461-L477` → after: `L1060-L1119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR1060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L1060-L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/154.js#L1060-L1119) · [Before (L461-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/154.js#L461-L477)

```diff
- 
-     function xH(xx, Hx, Ox) {
-       Zx ??= gx(Hx.name === xx.name ? [xx.name] : [xx.name, Hx.name]);
-       const hx = (0, rx.I)((async () => {
-         (0, cx.B)(), Bx.clear();
-         const Ox = OH(xx),
-           rx = Hx.name === xx.name ? Ox : OH(Hx);
-         for (const {
-             cancel: xx
-           }
-           of wx.values()) xx.abort();
-         wx.clear(), await (0, Kx.i)([Ox, rx]);
-         const hx = await Ox,
-           Jx = await rx;
-         return (0, cx.B)(), {
-           module: hx,
- ... (1 more removed lines; see GitHub link above)
+     class Ue {
+       constructor(ee) {
+         this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(ee).then((ee => ee.ready)), Fe(ee, (ee => {
+           this.closed ? ee.close() : (this.opened = ee, null !== this.size && ee.resize(...this.size))
+         }))
+       }
+       get dev() {
+         return this.opened.dev
+       }
+       isReady() {
+         var ee, Me;
+         return null !== (ee = null === (Me = this.opened) || void 0 === Me ? void 0 : Me.isReady()) && void 0 !== ee && ee
+       }
+       setCosmetic(ee, Me) {
+         var Pe;
+         null === (Pe = this.opened) || void 0 === Pe || Pe.setCosmetic(ee, Me)
+ ... (44 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L479-L484` → after: `L1121-L1136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR1121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L1121-L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/154.js#L1121-L1136) · [Before (L479-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/154.js#L479-L484)

```diff
-       }), xx, Ox);
-       return {
-         build: xx,
-         workers: Hx,
-         memoryMaximumBytes: Ox,
-         loaded: hx
+         return this.host
+       }
+       openMob(ee) {
+         return new ge(this.current().openMob(ee))
+       }
+       openPet(ee) {
+         return new ge(this.current().openPet(ee))
+       }
+       openMobLineup(ee) {
+         return new ge(this.current().openMobLineup(ee))
+       }
+       sharesCharacter() {
+         return !0 === this.current().sharesCharacter
+       }
+       openCharacter(ee, Me) {
+         return new Ue(this.current().openCharacter(ee, Me))
```

#### 38. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L487-L489` → after: `L1139-L1172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR1139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L1139-L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/154.js#L1139-L1172) · [Before (L487-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/154.js#L487-L489)

```diff
- 
-     function HH(xx) {
-       return Bx.get(xx)
+   },
+   36198: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       d: () => Be.e,
+       g: () => Be.f,
+       i: () => Be.j
+     });
+     var Be = Pe(36202);
+     class fe {
+       constructor(ee) {
+         this.load = ee, this.loaded = null, this.loading = null
+       }
+       run(ee) {
+         return null !== this.loaded ? ee(this.loaded) : (this.loading ??= this.load().then((ee => (this.loaded = ee, ee)), (ee => {
+           throw this.loading = null, ee
+         })), this.loading.then(ee))
+ ... (18 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L492-L516` → after: `L1183-L1184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR1183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L1183-L1184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/154.js#L1183-L1184) · [Before (L492-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/154.js#L492-L516)

```diff
-     function OH(xx) {
-       const Hx = performance.now(),
-         Ox = wx.get(xx.name);
-       wx.delete(xx.name);
-       const rx = !0 === Ox?.downloaded ? Ox : void 0;
-       return void 0 !== Ox && void 0 === rx && Ox.cancel.abort(), (0, Kx.m)(((Ox, hx) => {
-         const cx = (rx, Kx) => {
-             Bx.set(xx.name, {
-               path: Kx,
-               ms: performance.now() - Hx
-             }), Ox(rx)
-           },
-           Jx = () => {
-             (0, Kx.s)(KH(xx), (xx => {
-               let {
-                 module: Hx,
- ... (9 more removed lines; see GitHub link above)
+     function fe() {
+       Be = performance.now()
```

#### 40. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L518-L523` → after: `L1186-L1187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR1186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L1186-L1187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/154.js#L1186-L1187) · [Before (L518-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/154.js#L518-L523)

```diff
-     async function rH(xx, Hx) {
-       const {
-         module: Ox
-       } = await KH(xx, {
-         retries: Hx
-       });
+ 
+     function Ee() {
```

#### 41. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L531` → after: `L1191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR1191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/154.js#L1191) · [Before (L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/154.js#L531)

```diff
-   7941: (xx, Hx, Ox) => {
+   36244: (ee, Me, Pe) => {
```

#### 42. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L533` → after: `L1193-L1197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR1193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L1193-L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/154.js#L1193-L1197) · [Before (L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/154.js#L533)

```diff
-       d: () => cx
+       e: () => ke,
+       i: () => Ue,
+       j: () => Ke,
+       n: () => ge,
+       r: () => Fe
```

#### 43. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L535-L550` → after: `L1199-L1206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR1199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L1199-L1206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/154.js#L1199-L1206) · [Before (L535-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/154.js#L535-L550)

```diff
-     var rx = Ox(2677);
-     const Kx = {
-       bloxd_wasm: () => "6ff2d8cb677fe1c8c62cf05f174214399379ff6db547e2c4554c7965525c8eeb",
-       bloxd_wasm_client: () => "133607e2603c785a908ff3da00c44686e3fb00141850977a027ba04080963c80",
-       bloxd_wasm_workers: () => "35748db9936412f425424a771895b2db275403b3937f227790a1ce7204550edb",
-       bloxd_wasm_models: () => "9bf6353043863e12fe538c3120a02f0604d017e2ff6b92a4493b1eaced75a4e4",
-       bloxd_wasm_webgpu: () => "7a4f474f0ca2bcb826ee1aac3947477333f94b6cc6a6c3caf7bd29bf6b3c5765",
-       bloxd_wasm_webgl: () => "957db2bb803d9a97ce6094ccbaaeffa134b319ba79962983d142ad7065e1dd4a",
-       bloxd_wasm_webgl1: () => "8b6c8a0edd029b0d7936c9e26856208afa97ab278498b6665f606e1366ee382e",
-       bloxd_wasm_replay: () => "e3449259f158155c96933ab7fe0c0e237753b60ee1fd764e3fd8d5328b5b6167",
-       bloxd_wasm_recorder: () => "34cff15beb42886cde8e862d3c4aa379a43ee88c29c2cf9533718010f7d962d5",
-       bloxd_wasm_anim: () => "76bcca1ea341cee61a25bcea95147517494dacba4edf79df271afaaa5c5ecaf7",
-       bloxd_wasm_textures: () => "807617d6773d1dfa81a08652319aae55e94acca95a08ee7b3c8949ee4871034f",
-       bloxd_wasm_shader_pack: () => "d8b475d9f13cd275c311d5367472c992e9fd0f1b95e97a2de1a416c2e3f1972c"
-     };
-     var hx = Ox(5844);
+     var Be = Pe(1408),
+       fe = Pe(3738),
+       Ee = Pe(1820);
+     const Ne = Be.u.filter((ee => !Ee.m.includes(ee)));
+ 
+     function Qe(ee, Me) {
+       return Ne.includes(ee) && "string" === typeof Me && (0, fe.f)(ee, Me)
+     }
```

#### 44. `bundles/bloxd.io/chunks/js/154.js` (Changed code · before: `L553-L558` → after: `L1209-L1233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14dfR1209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-be73e222e6d4603a909160ad191de9cb930b256aee825a53f15afa8c9b9b14df) · [After (L1209-L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/154.js#L1209-L1233) · [Before (L553-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/154.js#L553-L558)

```diff
-       const Hx = Object.prototype.hasOwnProperty.call(Kx, xx) ? Kx[xx]() : void 0;
-       if (void 0 !== Hx) return {
-         sha256: Hx,
-         onMismatch: hx.y
-       };
-       throw new rx.e(`${xx} has no release digest, so this build refuses it`)
+       const Me = {};
+       for (const Pe of Ne) {
+         const Be = ee[Pe];
+         void 0 !== Be && Qe(Pe, Be) && (Me[Pe] = Be)
+       }
+       return Me
+     }
+ 
+     function ge(ee) {
+       return 0 === Object.keys(ee).length
+     }
+ 
+     function Ue(ee, Me) {
+       return Object.entries(ee).every((ee => {
+         let [Pe, Be] = ee;
+         return Me[Pe] === Be
+ ... (9 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/155.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/155.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe)

#### 1. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/155.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/155.js#L2)

```diff
- export const ids = [155];
+ export const ids = [155, 163];
```

#### 2. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L4` → after: `L4-L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L4-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/155.js#L4-L281) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/155.js#L4)

```diff
-   7953: (xx, Hx, Ox) => {
+   7807: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       d: () => Ne
+     });
+     var Be = Pe(6197),
+       fe = Pe(1456);
+     const Ee = {
+       strict: "shaderPack:variantStrict",
+       nonStrict: "shaderPack:variantNonStrict",
+       terrain: "shaderPack:variantTerrain",
+       liquid: "shaderPack:variantLiquid",
+       model: "shaderPack:variantModel",
+       sky: "shaderPack:variantSky"
+     };
+ 
+     function Ne(ee) {
+ ... (262 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L6-L7` → after: `L283-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L283-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/155.js#L283-L301) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/155.js#L6-L7)

```diff
-       loadShaderPackTextures: () => cx,
-       shaderPackTextures: () => Jx
+       forgetOwnShaderPack: () => re,
+       forgetShaderPackActiveHint: () => Ve,
+       isOtherApiVersion: () => Je,
+       isShaderPackActive: () => Ae,
+       isShaderPackChangePending: () => we,
+       loadOwnShaderPack: () => Se,
+       markShaderPackChangePending: () => oe,
+       pageShaderPackValidationVersion: () => Xe,
+       reconcileStoredShaderPackHint: () => Ge,
+       removeShaderPack: () => ne,
+       replaceShaderPack: () => De,
+       restoreOwnShaderPack: () => Ze,
+       saveShaderPack: () => Re,
+       saveShaderPackIfNone: () => Ie,
+       shaderPackNeedsCheck: () => le,
+       storedPackOutcome: () => ae,
+ ... (3 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L9-L11` → after: `L303-L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L303-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/155.js#L303-L365) · [Before (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/155.js#L9-L11)

```diff
-     var rx = Ox(6243);
-     let Kx = null,
-       hx = null;
+     var Be = Pe(4064),
+       fe = Pe(4060),
+       Ee = Pe(36),
+       Ne = Pe(812),
+       Qe = Pe(4074),
+       Fe = Pe(4086),
+       ge = Pe(803);
+     const Ue = "shaderPackChangePending",
+       Ke = "shaderPackOwn";
+     let ke = null;
+ 
+     function ie(ee, Me, Pe) {
+       return {
+         manifest: ee.manifest,
+         files: (0, Be.v)(ee.files),
+         validation: Me,
+ ... (47 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L14-L21` → after: `L368-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L368-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/155.js#L368-L385) · [Before (L14-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/155.js#L14-L21)

```diff
-       return hx ??= Promise.all([Ox.e(86), Ox.e(215)]).then((() => Ox(43250))).then((xx => {
-         let {
-           FORMER_BLOCK_IMAGE_NAMES: Hx,
-           textureNameToIndex: Ox,
-           textureAnimationData: hx
-         } = xx;
-         return Kx ??= (0, rx.k)(Ox, hx, Hx), Kx
-       })), hx
+       return Oe((async () => {
+         await Ee.g.removeItem(Ke)
+       }))
+     }
+ 
+     function Ie(ee, Me) {
+       return Oe((async () => null === await (0, Qe.g)(!0) && be(ee, Me)))
+     }
+ 
+     function De(ee, Me, Pe) {
+       return Oe((async () => JSON.stringify(await (0, Qe.g)()) === JSON.stringify(ee) && (null === Me ? (await ve(), !0) : be(Me, Pe))))
+     }
+     async function be(ee, Me) {
+       const Pe = await Ee.g.setItem(Qe.d, ee);
+       return Pe && ye(ee, Me), Pe
+     }
+ ... (2 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/155.js` (Changed code · before: `L25-L26` → after: `L389-L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efeR389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e67fdcb910711e0ea4b2ab353000260828e709ccf1b9ad0c13c9b8df5f066efe) · [After (L389-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/155.js#L389-L541) · [Before (L25-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/155.js#L25-L26)

```diff
-       if (null === Kx) throw new Error("Shader pack textures read before loadShaderPackTextures");
-       return Kx
+       return Oe(ve)
+     }
+ 
+     function Ae(ee, Me) {
+       return "active" === ae(ee, Me).kind
+     }
+ 
+     function ae(ee, Me) {
+       var Pe;
+       if (null === ee) return {
+         kind: "none",
+         reason: "nothingStored"
+       };
+       if (Je(ee)) return {
+         kind: "none",
+         reason: "otherApiVersion"
+ ... (137 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/156.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/156.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4)

#### 1. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/156.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/156.js#L2)

```diff
- export const ids = [155, 156];
+ export const ids = [156, 157, 163];
```

#### 2. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/156.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/156.js#L4)

```diff
-   7978: (xx, Hx, Ox) => {
+   35878: (ee, Me, Pe) => {
```

#### 3. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L21-L28` → after: `L261-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L261-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/156.js#L261-L269) · [Before (L21-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/156.js#L21-L28)

```diff
-     var rx = Ox(6243),
-       Kx = Ox(6239),
-       hx = Ox(29),
-       cx = Ox(842),
-       Jx = Ox(7981),
-       tx = Ox(7953),
-       Sx = Ox(840);
-     const Dx = "shaderPackChangePending";
+     var Be = Pe(4064),
+       fe = Pe(4060),
+       Ee = Pe(36),
+       Ne = Pe(812),
+       Qe = Pe(4074),
+       Fe = Pe(4086),
+       ge = Pe(803);
+     const Ue = "shaderPackChangePending",
+       Ke = "shaderPackOwn";
```

#### 4. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L34` → after: `L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/156.js#L275) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/156.js#L34)

```diff
-         files: (0, rx.t)(xx.files),
+         files: (0, Be.v)(ee.files),
```

#### 5. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L58` → after: `L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/156.js#L299) · [Before (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/156.js#L58)

```diff
-         return Ox && (0, Sx.p)(), Ox
+         return Pe && (0, ge.m)(), Pe && void 0 === ee.preset && await Ee.g.removeItem(Ke), Pe
```

#### 6. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L63` → after: `L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/156.js#L336) · [Before (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/156.js#L63)

```diff
-       return jx((async () => JSON.stringify(await (0, Jx.e)()) === JSON.stringify(xx) && (null === Hx ? (await Tx(), !0) : fx(Hx, Ox))))
+       return Oe((async () => JSON.stringify(await (0, Qe.g)()) === JSON.stringify(ee) && (null === Me ? (await ve(), !0) : be(Me, Pe))))
```

#### 7. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L66` → after: `L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/156.js#L339) · [Before (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/156.js#L66)

```diff
-       const Ox = await hx.e.setItem(Jx.d, xx);
+       const Pe = await Ee.g.setItem(Qe.d, ee);
```

#### 8. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L70` → after: `L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/156.js#L343) · [Before (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/156.js#L70)

```diff
-       await hx.e.removeItem(Jx.d), hx.g.removeItem(cx.c)
+       await Ee.g.removeItem(Qe.d), Ee.k.removeItem(Ne.e)
```

#### 9. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L83` → after: `L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/156.js#L356) · [Before (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/156.js#L83)

```diff
-       return null === xx ? {
+       if (null === ee) return {
```

#### 10. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L86` → after: `L359-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L359-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/156.js#L359-L360) · [Before (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/156.js#L86)

```diff
-       } : Fx(xx) ? {
+       };
+       if (Je(ee)) return {
```

#### 11. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L89` → after: `L363-L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L363-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/156.js#L363-L368) · [Before (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/156.js#L89)

```diff
-       } : !1 !== (null === (Ox = xx.validation) || void 0 === Ox ? void 0 : Ox.ok) || xx.validation.fromRecheck ? null === Hx ? {
+       };
+       if (!1 === (null === (Pe = ee.validation) || void 0 === Pe ? void 0 : Pe.ok) && !ee.validation.fromRecheck) return {
+         kind: "none",
+         reason: "failedWhenLoaded"
+       };
+       if (null === Me) return {
```

#### 12. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L92-L95` → after: `L371-L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L371-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/156.js#L371-L373) · [Before (L92-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/156.js#L92-L95)

```diff
-       } : dx(xx, Hx) ? {
-         kind: "blocked",
-         messageKey: "shaderPack:failedUnchecked"
-       } : xx.validation.ok ? {
+       };
+       const Be = le(ee, Me);
+       return !Be && ee.validation.ok ? {
```

#### 13. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L99-L102` → after: `L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/156.js#L380) · [Before (L99-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/156.js#L99-L102)

```diff
-         messageKey: "shaderPack:failedValidation"
-       } : {
-         kind: "none",
-         reason: "failedWhenLoaded"
+         messageKey: Be ? "shaderPack:failedUnchecked" : "shaderPack:failedValidation"
```

#### 14. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L107` → after: `L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/156.js#L385) · [Before (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/156.js#L107)

```diff
-       hx.j.setItem(Dx, performance.timeOrigin)
+       Ee.l.setItem(Ue, performance.timeOrigin)
```

#### 15. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L111-L119` → after: `L389-L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L389-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/156.js#L389-L397) · [Before (L111-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/156.js#L111-L119)

```diff
-       return hx.j.getItem(Dx) === performance.timeOrigin
-     }
- 
-     function Fx(xx) {
-       return !(0, Kx.j)(xx.manifest.apiVersion)
-     }
- 
-     function ux(xx) {
-       return ox ??= xx.tL((0, tx.shaderPackTextures)()), ox
+       return Ee.l.getItem(Ue) === performance.timeOrigin
+     }
+ 
+     function Je(ee) {
+       return !(0, fe.h)(ee.manifest.apiVersion)
+     }
+ 
+     function Xe(ee) {
+       return ke ??= ee.JC((0, Fe.shaderPackTextures)()), ke
```

#### 16. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L129` → after: `L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/156.js#L407) · [Before (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/156.js#L129)

```diff
-         Mx(await (0, Jx.e)(!0), xx)
+         ye(await (0, Qe.g)(!0), ee)
```

#### 17. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L135` → after: `L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/156.js#L413) · [Before (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/156.js#L135)

```diff
-         hx.g.removeItem(cx.c)
+         Ee.k.removeItem(Ne.e)
```

#### 18. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L140` → after: `L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/156.js#L418) · [Before (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/156.js#L140)

```diff
-       Px(xx, Hx) ? hx.g.setItem(cx.c, !0) : hx.g.removeItem(cx.c)
+       Ae(ee, Me) ? Ee.k.setItem(Ne.e, !0) : Ee.k.removeItem(Ne.e)
```

#### 19. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L143-L146` → after: `L421-L424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L421-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/156.js#L421-L424) · [Before (L143-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/156.js#L143-L146)

```diff
-   7953: (xx, Hx, Ox) => {
-     Ox.r(Hx), Ox.d(Hx, {
-       loadShaderPackTextures: () => cx,
-       shaderPackTextures: () => Jx
+   7854: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       c: () => Fe,
+       e: () => Qe
```

#### 20. `bundles/bloxd.io/chunks/js/156.js` (Changed code · before: `L148-L165` → after: `L426-L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4R426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-ac6e12e173a8e1ade76c859faf7a1a96b56f3c7b2c6070b21ca83c872c35b8f4) · [After (L426-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/156.js#L426-L499) · [Before (L148-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/156.js#L148-L165)

```diff
-     var rx = Ox(6243);
-     let Kx = null,
-       hx = null;
- 
-     function cx() {
-       return hx ??= Promise.all([Ox.e(86), Ox.e(215)]).then((() => Ox(43250))).then((xx => {
-         let {
-           FORMER_BLOCK_IMAGE_NAMES: Hx,
-           textureNameToIndex: Ox,
-           textureAnimationData: hx
-         } = xx;
-         return Kx ??= (0, rx.k)(Ox, hx, Hx), Kx
-       })), hx
-     }
- 
-     function Jx() {
- ... (2 more removed lines; see GitHub link above)
+     var Be = Pe(7861),
+       fe = Pe(4086),
+       Ee = Pe(135);
+     const Ne = 100;
+     async function Qe(ee, Me) {
+       var Pe;
+       let Be = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (Pe = navigator.gpu) && void 0 !== Pe ? Pe : null;
+       const Ne = ee.nC(Me, (0, fe.shaderPackTextures)());
+       if (Ne.errors.length > 0) return ge(ee, Ne.errors, Ne.offInStrict);
+       const Qe = await async function(ee) {
+         if (!ee) return null;
+         try {
+           const Me = await (0, Ee.A)(ee);
+           return Me ? await Me.requestDevice() : null
+         } catch (Me) {
+           return console.error("Couldn't get a WebGPU device to validate the shader pack.", Me), null
+ ... (58 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/157.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/157.js` (40 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076)

#### 1. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/157.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/157.js#L2)

```diff
- export const ids = [157];
+ export const ids = [157, 163];
```

#### 2. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L4-L63` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/157.js#L4-L10) · [Before (L4-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/157.js#L4-L63)

```diff
-   35794: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       c: () => Jx,
-       f: () => cx
-     });
-     var rx = Ox(295),
-       Kx = Ox(136),
-       hx = Ox(35802);
- 
-     function cx() {
-       var xx, Hx, Ox;
-       return null !== (xx = (0, rx.k)(null !== (Hx = null === (Ox = (0, Kx.m)()) || void 0 === Ox ? void 0 : Ox.renderer) && void 0 !== Hx ? Hx : null, (0, Kx.l)())) && void 0 !== xx ? xx : "unknown"
-     }
- 
-     function Jx(xx, Hx, Ox, rx, Kx) {
-       const cx = null === Hx ? "untimed" : `${Math.round(Hx)} ms`;
- ... (44 more removed lines; see GitHub link above)
+   35887: (ee, Me, Pe) => {
+     Pe.r(Me), Pe.d(Me, {
+       SHADER_PACK_PRESETS: () => Ee,
+       isShaderPackPreset: () => Ne,
+       loadShaderPackPreset: () => Qe,
+       toStoredPreset: () => Fe,
+       withCurrentPreset: () => ge
```

#### 3. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L65-L79` → after: `L12-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L12-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/157.js#L12-L14) · [Before (L65-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/157.js#L65-L79)

```diff
-     var rx = Ox(212),
-       Kx = Ox(5712);
- 
-     function hx(xx) {
-       return cx(xx) === rx.e.gameOrPluginOnPlayerAuthRejected.code
-     }
- 
-     function cx(xx) {
-       return "object" === typeof xx && null !== xx ? xx.code : void 0
-     }
- 
-     function Jx(xx) {
-       var Hx;
-       return null !== (Hx = Object.keys(Kx.d).find((Hx => Kx.d[Hx] === xx))) && void 0 !== Hx ? Hx : null
-     }
+     var Be = Pe(7821),
+       fe = Pe(7861);
+     const Ee = ["low", "high", "ultra"];
```

#### 4. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L82` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/157.js#L17) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/157.js#L82)

```diff
-       return "notWhitelisted" === xx ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
+       return Ee.includes(ee)
```

#### 5. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L84-L93` → after: `L19-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L19-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/157.js#L19-L23) · [Before (L84-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/157.js#L84-L93)

```diff
-     const Sx = {
-       private: "customLobby:cantJoinPrivate",
-       notWhitelisted: "customLobby:cantJoinNotWhitelisted",
-       banned: "customLobby:cantJoinBanned",
-       adminLocked: "customLobby:cantJoinAdminLocked"
-     }
-   },
-   35802: (xx, Hx, Ox) => {
-     function rx(xx) {
-       return String(xx).replace(/\d/g, (xx => String.fromCharCode(97 + Number(xx))))
+     async function Qe(ee) {
+       const {
+         PRESET_SOURCES: Me
+       } = await Pe.e(227).then((() => Pe(35891)));
+       return (0, Be.g)(Me[ee])
```

#### 6. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L108-L109` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/157.js#L26) · [Before (L108-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/157.js#L108-L109)

```diff
-     function Kx(xx) {
-       const Hx = xx.endsWith(rx.n);
+     function Fe(ee, Me, Pe) {
```

#### 7. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L111-L112` → after: `L28-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/157.js#L28-L29) · [Before (L111-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/157.js#L111-L112)

```diff
-         text: (Hx ? xx.slice(0, -rx.n.length) : xx) || null,
-         dropsCache: Hx
+         ...(0, fe.toStoredShaderPack)(ee, Me),
+         preset: Pe
```

#### 8. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L115-L145` → after: `L32-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L32-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/157.js#L32-L38) · [Before (L115-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/157.js#L115-L145)

```diff
-     const hx = "Either your internet isn't working or this is a bug.";
- 
-     function cx(xx, Hx) {
-       const Ox = tx(xx);
-       return null !== Ox.name && "" === rx.e[Ox.name].text && null !== Hx ? Hx : Ox.reason
-     }
-     const Jx = "You were removed from the game.";
- 
-     function tx(xx) {
-       var Hx;
-       let Ox = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-       const Kx = null !== (Hx = Object.keys(rx.e).find((Hx => rx.e[Hx].code === xx))) && void 0 !== Hx ? Hx : null;
-       if (null === Kx) return {
-         code: xx,
-         name: Kx,
-         reason: null !== Ox && void 0 !== Ox ? Ox : `${hx}\nCode: ${xx}`,
- ... (15 more removed lines; see GitHub link above)
+     async function ge(ee, Me) {
+       if (!Ne(ee.preset)) return ee;
+       let Pe;
+       try {
+         Pe = Fe(await Qe(ee.preset), null, ee.preset)
+       } catch (Be) {
+         return console.error(`Failed to load shader pack preset ${ee.preset}`, Be), ee
```

#### 9. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L149` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/157.js#L46) · [Before (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/157.js#L149)

```diff
-   38560: (xx, Hx, Ox) => {
+   7821: (ee, Me, Pe) => {
```

#### 10. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L151-L156` → after: `L48-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L48-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/157.js#L48-L49) · [Before (L151-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/157.js#L151-L156)

```diff
-       b: () => rx,
-       f: () => Dx,
-       j: () => cx,
-       l: () => Kx,
-       p: () => Jx,
-       s: () => Sx
+       d: () => ge,
+       g: () => Ue
```

#### 11. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L158-L161` → after: `L51-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L51-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/157.js#L51-L75) · [Before (L158-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/157.js#L158-L161)

```diff
-     class rx extends Error {
-       constructor() {
-         super(...arguments), this.name = "CoreCorruption"
-       }
+     var Be = Pe(4064),
+       fe = Pe(4060),
+       Ee = Pe(4612);
+     const Ne = 33554432,
+       Qe = 1024,
+       Fe = 65536;
+     async function ge(ee) {
+       const Me = (0, Ee.r)(ee);
+       if (Me) {
+         if (Me.size > Ne) throw new Ee.d("shaderPack:loadZipTooBig", {
+           megabytes: String(Ne / 1048576)
+         });
+         return async function(ee) {
+           return Ke((0, Ee.h)(ee, Qe).map((Me => ({
+             path: Me.path,
+             read: Pe => (0, Ee.n)(ee, Me, Pe)
+ ... (9 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L163-L165` → after: `L77-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L77-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/157.js#L77-L84) · [Before (L163-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/157.js#L163-L165)

```diff
- 
-     function Kx(xx) {
-       return xx instanceof RangeError && /call stack/i.test(xx.message) || xx instanceof Error && "InternalError" === xx.name && /recursion/i.test(xx.message)
+     async function Ue(ee) {
+       return Ke(Object.keys(ee).map((Me => {
+         const Pe = (new TextEncoder).encode(ee[Me]);
+         return {
+           path: Me,
+           read: async ee => Pe.byteLength > ee ? null : Pe
+         }
+       })))
```

#### 13. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L167-L171` → after: `L86-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L86-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/157.js#L86-L167) · [Before (L167-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/157.js#L167-L171)

```diff
-     const hx = /wasm:\/\/|wasm-function\[|\[wasm code\]/;
- 
-     function cx(xx) {
-       var Hx;
-       return xx instanceof WebAssembly.RuntimeError || xx instanceof rx || Kx(xx) && hx.test(null !== (Hx = xx.stack) && void 0 !== Hx ? Hx : "")
+     async function Ke(ee) {
+       const Me = function(ee) {
+           const Me = ee.length > 0 ? ee[0].path.indexOf("/") : -1;
+           if (-1 === Me) return ee;
+           const Pe = ee[0].path.slice(0, Me + 1);
+           if (!ee.every((ee => ee.path.startsWith(Pe)))) return ee;
+           return ee.map((ee => ({
+             ...ee,
+             path: ee.path.slice(Pe.length)
+           })))
+         }(ee.filter((ee => !(0, Ee.e)(ee.path)))),
+         Pe = Me.filter((ee => "pack.json" === ee.path.toLowerCase()));
+       if (0 === Pe.length) throw new Ee.d("shaderPack:loadNoManifest");
+       if (Pe.length > 1) throw new Ee.d("shaderPack:loadDuplicateManifest");
+       const Ne = Pe[0],
+         Qe = await Ne.read(Fe);
+ ... (66 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L262-L263` → after: `L172-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L172-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/157.js#L172-L174) · [Before (L262-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/157.js#L262-L263)

```diff
-         var Ox, rx;
-         null === (Ox = xx.getContext("webgl")) || void 0 === Ox || null === (rx = Ox.getExtension("WEBGL_lose_context")) || void 0 === rx || rx.loseContext()
+         return new TextDecoder("utf-8", {
+           fatal: !0
+         }).decode(ee)
```

#### 15. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L265-L274` → after: `L176-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L176-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/157.js#L176-L179) · [Before (L265-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/157.js#L265-L274)

```diff
-         return String(Kx)
-       }
-       return Hx
-     }
- 
-     function ex(xx) {
-       let Hx;
-       try {
-         Hx = xx.getContext("webgl", {
-           powerPreference: Px.c
+         throw new Ee.d("shaderPack:loadNotUtf8", {
+           path: Me
+         }, {
+           cause: Pe
```

#### 16. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L298-L301` → after: `L183-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L183-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/157.js#L183-L215) · [Before (L298-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/157.js#L298-L301)

```diff
-     const Rx = "mali_valhall",
-       Ux = new Set(["nvidia_pre_turing"]),
-       qx = new Set(["intel_gen7_8"]),
-       Lx = new Set(["powervr_rogue"]);
+   },
+   7861: (ee, Me, Pe) => {
+     Pe.r(Me), Pe.d(Me, {
+       forgetOwnShaderPack: () => re,
+       forgetShaderPackActiveHint: () => Ve,
+       isOtherApiVersion: () => Je,
+       isShaderPackActive: () => Ae,
+       isShaderPackChangePending: () => we,
+       loadOwnShaderPack: () => Se,
+       markShaderPackChangePending: () => oe,
+       pageShaderPackValidationVersion: () => Xe,
+       reconcileStoredShaderPackHint: () => Ge,
+       removeShaderPack: () => ne,
+       replaceShaderPack: () => De,
+       restoreOwnShaderPack: () => Ze,
+       saveShaderPack: () => Re,
+ ... (17 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L324-L406` → after: `L219-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L219-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/157.js#L219-L224) · [Before (L324-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/157.js#L324-L406)

```diff
-         gpu: null !== (xx = navigator.gpu) && void 0 !== xx ? xx : null,
-         webgl2: bx.d,
-         webgl1: () => function(xx) {
-           let Hx, Ox = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Yx.e;
-           try {
-             Hx = xx.getContext("webgl")
-           } catch {
-             Hx = null
-           }
-           if (null === Hx) return [mx];
-           const rx = [];
-           try {
-             for (const Kx of Ox.extensions) null === Hx.getExtension(Kx) && rx.push(Kx);
-             for (const [Kx, hx] of Object.entries(Ox.limits)) {
-               const xx = Hx[Kx],
-                 Ox = "number" === typeof xx ? Hx.getParameter(xx) : null;
- ... (67 more removed lines; see GitHub link above)
+         manifest: ee.manifest,
+         files: (0, Be.v)(ee.files),
+         validation: Me,
+         ...Pe && {
+           listing: Pe
+         }
```

#### 18. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L412-L416` → after: `L229-L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L229-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/157.js#L229-L232) · [Before (L412-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/157.js#L412-L416)

```diff
-       try {
-         return xx()
-       } catch {
-         return !1
-       }
+       return Object.keys(ee.files).map((Me => ({
+         path: Me,
+         source: ee.files[Me]
+       })))
```

#### 19. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L420` → after: `L237-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L237-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/157.js#L237-L238) · [Before (L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/157.js#L420)

```diff
-       return "lite" === xx ? "webgpu" : "webgl2" === xx || "babylon" === xx ? "webgl" : null
+       const Me = me.then(ee);
+       return me = Me.catch((() => {})), Me
```

#### 20. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L423-L497` → after: `L241-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L241-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/157.js#L241-L245) · [Before (L423-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/157.js#L423-L497)

```diff
-     function kx(xx) {
-       return "none" === xx || "compatibility_mode" === xx
-     }
-     async function yx() {
-       let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Bx();
-       const Hx = await async function(xx) {
-         const Hx = xH(xx),
-           {
-             source: Ox
-           } = Hx,
-           rx = !Hx.asked,
-           Kx = "gpu" in Hx && Hx.heldBack,
-           cx = function(xx) {
-             let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-             return Kx && !kx(xx) ? {
-               reason: "webgl_holdback",
- ... (59 more removed lines; see GitHub link above)
+     function Re(ee, Me) {
+       return Oe((async () => {
+         const Pe = await be(ee, Me);
+         return Pe && (0, ge.m)(), Pe && void 0 === ee.preset && await Ee.g.removeItem(Ke), Pe
+       }))
```

#### 21. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L501-L505` → after: `L249-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L249-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/157.js#L249-L255) · [Before (L501-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/157.js#L501-L505)

```diff
-       let {
-         source: Ox,
-         asked: rx
-       } = Hx;
-       return rx || "default" === Ox ? (0, Gx.g)(rx, xx.defaultCompatibility) : void 0
+       return Oe((async () => {
+         const Pe = await (0, Qe.g)(!0);
+         if (null !== Pe && void 0 === Pe.preset && !await Ee.g.setItem(Ke, Pe)) return !1;
+         if (null === ee) return await ve(), !0;
+         const Be = await be(ee, Me);
+         return Be && (0, ge.m)(), Be
+       }))
```

#### 22. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L509-L581` → after: `L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/157.js#L259) · [Before (L509-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/157.js#L509-L581)

```diff
-       const Hx = xx.override(),
-         Ox = xx.webGpuSetting(),
-         rx = null === Hx && !0 !== Ox && xx.eI(),
-         Kx = null !== Hx || null !== Ox || rx ? null : xx.claimed(),
-         hx = null !== Hx ? "override" : !0 === Ox ? "setting" : rx ? "pack" : !1 === Ox ? "setting" : null !== Kx ? "claim" : "default",
-         cx = function(xx) {
-           return "override" === xx || "setting" === xx
-         }(hx);
-       if ("webgl" === Hx || "webgl1" === Hx || "webgl" === Kx || "setting" === hx && !1 === Ox) return {
-         source: hx,
-         asked: cx,
-         refused: "not_requested"
-       };
-       if (!xx.gpu) return {
-         source: hx,
-         asked: cx,
- ... (57 more removed lines; see GitHub link above)
+       return Oe((async () => {
```

#### 23. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L583-L589` → after: `L261-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L261-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/157.js#L261-L263) · [Before (L583-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/157.js#L583-L589)

```diff
-         const xx = await (0, Fx.j)(Ox.requestAdapter({
-           powerPreference: "low-power"
-         }).then((async xx => (null !== xx && await (0, zx.f)(xx), xx))), WH, `the low-power requestAdapter didn't settle in ${WH/1e3} s`);
-         return (0, Ax.q)(null !== (hx = null === xx || void 0 === xx ? void 0 : xx.info) && void 0 !== hx ? hx : {}, rx)
-       } catch (cx) {
-         return cx instanceof Fx.e
-       }
+         const Pe = null !== (Me = await Ee.g.getItem(Ke)) && void 0 !== Me ? Me : null;
+         return null !== Pe && await be(Pe, ee) ? (await Ee.g.removeItem(Ke), (0, ge.m)(), Pe) : null
+       }))
```

#### 24. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L591-L596` → after: `L265-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L265-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/157.js#L265-L267) · [Before (L591-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/157.js#L591-L596)

```diff
- 
-     function hH(xx, Hx, Ox) {
-       let rx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, ix.pageOperatingSystem)();
-       if ("webgpu" !== xx.backend) return !1;
-       const Kx = iH(xx, Hx, "terrainFetch", "texture", "storage");
-       return null !== Kx ? Kx : null !== xx.adapter && ((0, Ax.m)(xx.adapter, Ox) || (0, Ax.l)(xx.adapter, rx))
+     async function Se() {
+       var ee;
+       return null !== (ee = await Ee.g.getItem(Ke)) && void 0 !== ee ? ee : null
```

#### 25. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L599-L602` → after: `L270-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L270-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/157.js#L270-L273) · [Before (L599-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/157.js#L599-L602)

```diff
-     function cH(xx, Hx) {
-       if ("webgpu" !== xx.backend) return !1;
-       const Ox = iH(xx, Hx, "skyOrder", "early", "last");
-       return null !== Ox ? Ox : null !== xx.adapter && (0, hx.d)(xx.adapter.vendor, xx.adapter.architecture) === Rx
+     function re() {
+       return Oe((async () => {
+         await Ee.g.removeItem(Ke)
+       }))
```

#### 26. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L606-L608` → after: `L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/157.js#L277) · [Before (L606-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/157.js#L606-L608)

```diff
-       if ("webgpu" !== xx.backend) return !1;
-       const Ox = iH(xx, Hx, "uploadCopies", "off", "on");
-       return null !== Ox ? Ox : null !== xx.adapter && "powervr_rogue" === (0, hx.d)(xx.adapter.vendor, xx.adapter.architecture)
+       return Oe((async () => null === await (0, Qe.g)(!0) && be(ee, Me)))
```

#### 27. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L612-L628` → after: `L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/157.js#L281) · [Before (L612-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/157.js#L612-L628)

```diff
-       if ("webgpu" !== xx.backend) return !1;
-       const rx = iH(xx, Hx, "sceneDepth", "off", "on");
-       return null !== rx ? rx : null !== xx.adapter && (0, Ax.n)(xx.adapter, Ox)
-     }
- 
-     function SH(xx, Hx) {
-       return "webgl" === xx.backend ? iH(xx, Hx, "instancedTerrain", "1", "0") : null
-     }
- 
-     function DH(xx, Hx) {
-       return "webgpu" !== xx.backend || Hx && (null === xx.adapter || !(0, Nx.P)(xx.adapter))
-     }
- 
-     function oH(xx, Hx, Ox, rx) {
-       const Kx = new URLSearchParams(Hx).get(Ox),
-         hx = null !== Kx && void 0 !== Kx ? Kx : null === xx ? null : (0, tx.g)(Ox);
- ... (1 more removed lines; see GitHub link above)
+       return Oe((async () => JSON.stringify(await (0, Qe.g)()) === JSON.stringify(ee) && (null === Me ? (await ve(), !0) : be(Me, Pe))))
```

#### 28. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L630-L633` → after: `L283-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L283-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/157.js#L283-L285) · [Before (L630-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/157.js#L630-L633)

```diff
- 
-     function iH(xx, Hx, Ox, rx, Kx) {
-       const hx = oH(xx, Hx, Ox, (xx => xx === rx || xx === Kx));
-       return null === hx ? null : hx === rx
+     async function be(ee, Me) {
+       const Pe = await Ee.g.setItem(Qe.d, ee);
+       return Pe && ye(ee, Me), Pe
```

#### 29. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L635-L637` → after: `L287-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L287-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/157.js#L287-L288) · [Before (L635-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/157.js#L635-L637)

```diff
- 
-     function XH(xx) {
-       return null !== xx && "missing" in xx
+     async function ve() {
+       await Ee.g.removeItem(Qe.d), Ee.k.removeItem(Ne.e)
```

#### 30. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L640-L657` → after: `L291-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L291-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/157.js#L291-L292) · [Before (L640-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/157.js#L640-L657)

```diff
-     function IH(xx) {
-       let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : !AH(),
-         Ox = arguments.length > 2 ? arguments[2] : void 0;
-       return Hx ? function(xx) {
-         let Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cx.b,
-           Ox = arguments.length > 2 ? arguments[2] : void 0;
-         try {
-           const rx = "start_failed" === xx || "pipeline_failed" === xx,
-             Kx = (0, Mx.j)(xx, Ox),
-             hx = Hx.turnOffWebGpuAfterDeviceLoss(rx ? "visible" : (0, Nx.p)((0, Ix.l)()), rx, Kx);
-           return OH && (0, tx.w)("webgpuLoss"), Hx.isWebGpuOffAfterLoss() && "webgpu" === Cx(jx.g.getItem(Dx.h)) && jx.g.removeItem(Dx.h), (0, Jx.o)("webgpuloss") && (0, Sx.c)((Hx => {
-             var Ox;
-             Hx.noteWebGpuLoss("wasm", hx ? xx : `${xx}, which storage didn't keep`, null !== (Ox = Kx.message) && void 0 !== Ox ? Ox : null)
-           })), hx
-         } catch {
-           return !1
- ... (2 more removed lines; see GitHub link above)
+     function ne() {
+       return Oe(ve)
```

#### 31. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L662-L663` → after: `L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/157.js#L296) · [Before (L662-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/157.js#L662-L663)

```diff
-       const Ox = oH("webgpu" === (null === Hx || void 0 === Hx ? void 0 : Hx.backend) ? Hx : null, xx, jH, (xx => /^\d{1,9}$/.test(xx)));
-       return null === Ox ? void 0 : Number(Ox)
+       return "active" === ae(ee, Me).kind
```

#### 32. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L666-L671` → after: `L299-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L299-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/157.js#L299-L325) · [Before (L666-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/157.js#L666-L671)

```diff
-     function AH() {
-       let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : window.location.search;
-       try {
-         return "webgpu" === Cx(new URLSearchParams(xx).get(Dx.e))
-       } catch {
-         return !1
+     function ae(ee, Me) {
+       var Pe;
+       if (null === ee) return {
+         kind: "none",
+         reason: "nothingStored"
+       };
+       if (Je(ee)) return {
+         kind: "none",
+         reason: "otherApiVersion"
+       };
+       if (!1 === (null === (Pe = ee.validation) || void 0 === Pe ? void 0 : Pe.ok) && !ee.validation.fromRecheck) return {
+         kind: "none",
+         reason: "failedWhenLoaded"
+       };
+       if (null === Me) return {
+         kind: "none",
+ ... (11 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L675-L676` → after: `L329-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L329-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/157.js#L329-L330) · [Before (L675-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/157.js#L675-L676)

```diff
-     function fH(xx) {
-       return !!TH(xx) || xx instanceof Error && !(xx instanceof WebAssembly.RuntimeError) && xx.message.startsWith(`${Wx.l.RenderSurfaceUnusable}:`)
+     function oe() {
+       Ee.l.setItem(Ue, performance.timeOrigin)
```

#### 34. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L679-L684` → after: `L333-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L333-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/157.js#L333-L334) · [Before (L679-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/157.js#L679-L684)

```diff
-     function TH(xx) {
-       const {
-         name: Hx,
-         message: Ox
-       } = null !== xx && void 0 !== xx ? xx : {};
-       return "InvalidStateError" === Hx && "string" === typeof Ox && Ox.startsWith("GPUDevice.")
+     function we() {
+       return Ee.l.getItem(Ue) === performance.timeOrigin
```

#### 35. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L688-L689` → after: `L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/157.js#L338) · [Before (L688-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/157.js#L688-L689)

```diff
-       const Hx = xx;
-       return "function" === typeof Hx.ohx && "function" === typeof Hx.Ihx ? Hx : null
+       return !(0, fe.h)(ee.manifest.apiVersion)
```

#### 36. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L693` → after: `L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/157.js#L342) · [Before (L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/157.js#L693)

```diff
-       return "function" === typeof xx.PA ? xx : null
+       return ke ??= ee.JC((0, Fe.shaderPackTextures)()), ke
```

#### 37. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L699-L715` → after: `L345-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L345-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/157.js#L345-L347) · [Before (L699-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/157.js#L699-L715)

```diff
-     function FH(xx, Hx, Ox, rx, Kx, hx) {
-       return (0, Fx.j)(function(xx, Hx, Ox, rx, Kx, hx) {
-         const cx = (0, ux.c)(xx, Hx, (() => xx.PA(Ox, rx, Kx, hx.indirectHangs, hx.storagePullBreaks, hx.splitPassBreaks, hx.earlySky, hx.instancedTerrain, hx.cellLight, hx.framesAhead, hx.webGpuRestores, hx.bufferCopiesCrash, hx.khrWarmLinks, hx.heldFrames))),
-           {
-             firstVertex: Jx
-           } = hx;
-         return void 0 === Jx ? cx : cx.then((xx => ((0, dx.e)(Ox, Jx), xx)))
-       }(xx, Hx, Ox, rx, Kx, hx), YH, `${Wx.l.RenderSurfaceUnusable}: the renderer didn't open in ${YH/1e3} s`, dH)
-     }
-     async function uH(xx, Hx, Ox, rx, Kx, hx) {
-       if ("function" !== typeof xx.mcx) throw new Error("this core has no set_renderer");
-       const cx = await FH(Hx, zH, Ox, Kx, rx, hx);
-       try {
-         xx.mcx(cx)
-       } catch (Jx) {
-         throw dH(cx), Jx
- ... (1 more removed lines; see GitHub link above)
+     function le(ee, Me) {
+       var Pe;
+       return (null === (Pe = ee.validation) || void 0 === Pe ? void 0 : Pe.headerVersion) !== Xe(Me)
```

#### 38. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L719-L780` → after: `L351-L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L351-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/157.js#L351-L353) · [Before (L719-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/157.js#L719-L780)

```diff
-       try {
-         xx.free()
-       } catch {}
-     }
-   },
-   38661: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       c: () => rx
-     });
-     const rx = {
-       destroy_stage_0: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAK0lEQVQYlWP8//8/IwMewIRPknQFjIyM/wmaYGdn9w9FE7IjYSagiFHsCwCM7A/Ccc+NjAAAAABJRU5ErkJggg==",
-       destroy_stage_1: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAQklEQVQYlYWPMQ4AIAgDOeO7+v9XWScMOGinpjmgYJt4aKQB/ASqKtwASeuGZxrbAEhyRJxe1JJ1debtRIZt6PfmBqYNG36KBWHbAAAAAElFTkSuQmCC",
-       destroy_stage_2: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAARUlEQVQYlYWPwQnAMAwDdaVr2ftPVfWVIBJC9DI6LMvYRpIAjzn1rMaq9wQAbwnd/SWUJNkmb1eVkx07zPK5PaLTu37xA3+wH3UI6vmHAAAAAElFTkSuQmCC",
-       destroy_stage_3: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAASUlEQVQYlW2PwQ3AMAjEfFXXYv+x3A+pSNqT+IBPMlEDkEQ6awdwMaJGzYTfVJUL4GydUFW5AbM5j2o+DrMEcE+g5dKzf/FrDjw47TfQdOS/BAAAAABJRU5ErkJggg==",
-       destroy_stage_4: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAATklEQVQYlYWPsRHDQAzDQF/W4u8/lZEmn5PtwuwkETwqagCSyE97B3AwpEbNNH8A1lpn2wvwN824tqpp6yN2G+dRzaPDhLgPm56peXvzC7EqSTSAXQcxAAAAAElFTkSuQmCC",
-       destroy_stage_5: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAATElEQVQYlW2PwREAMQgCIX1p/1Xd3idmNBN/iotowJJkG+2q2WkARwRD2LUkKTO/m44I7mWVyxDrxIsEvCqg7ZOhAyNx0d3Vrzc7+AM+lEvjLYgPSwAAAABJRU5ErkJggg==",
- ... (46 more removed lines; see GitHub link above)
+       return Oe((async () => {
+         ye(await (0, Qe.g)(!0), ee)
+       }))
```

#### 39. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L784-L4244` → after: `L357-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L357-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/157.js#L357-L358) · [Before (L784-L4244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/157.js#L784-L4244)

```diff
-       tx.resolve()
-     }
- 
-     function Xx(xx, Hx, Ox, rx) {
-       if (null === xx) return {
-         errorKind: Hx,
-         fingerprint: Kx,
-         dedupe: `${Hx}|${rx}`
-       };
-       const {
-         fingerprint: hx
-       } = xx.clientErrorKey(Hx, Ox, rx);
-       return {
-         errorKind: Hx,
-         fingerprint: hx,
-         dedupe: hx
- ... (3445 more removed lines; see GitHub link above)
+       return Oe((async () => {
+         Ee.k.removeItem(Ne.e)
```

#### 40. `bundles/bloxd.io/chunks/js/157.js` (Changed code · before: `L4369` → after: `L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076R363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d6ce05292549b1b8526f898b838b64b126c682dffdcb750cce367516a092e076) · [After (L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/157.js#L363) · [Before (L4369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/157.js#L4369)

```diff
-       return "off" !== Hx && (null === xx || xx.some((xx => xx.key.strict === ("strict" === Hx) && !cx(xx))))
+       Ae(ee, Me) ? Ee.k.setItem(Ne.e, !0) : Ee.k.removeItem(Ne.e)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/158.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/158.js` (17 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056)

#### 1. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L4` → after: `L4-L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L4-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/158.js#L4-L632) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/158.js#L4)

```diff
-   7961: (xx, Hx, Ox) => {
+   7827: (ee, Me, Pe) => {
+     Pe.r(Me), Pe.d(Me, {
+       loadPageShaderPackCompiler: () => dM
+     });
+     var Be = {};
+     Pe.r(Be), Pe.d(Be, {
+       rEe: () => fe,
+       nC: () => Ee,
+       default: () => qe,
+       IEe: () => Ne,
+       DEe: () => Qe,
+       initSync: () => He,
+       eg: () => Fe,
+       lC: () => ge,
+       vEe: () => Ue,
+       nEe: () => Ke,
+ ... (613 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L7` → after: `L635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/158.js#L635) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/158.js#L7)

```diff
-       f: () => Px,
+       e: () => ae,
```

#### 3. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L9` → after: `L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/158.js#L637) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/158.js#L9)

```diff
-       j: () => Ax
+       l: () => De
```

#### 4. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L11-L12` → after: `L639-L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L639-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/158.js#L639-L640) · [Before (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/158.js#L11-L12)

```diff
-     var rx = Ox(7967);
-     const Kx = 6,
+     var Be = Pe(7852);
+     const fe = 8,
```

#### 5. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L22` → after: `L650-L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L650-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/158.js#L650-L656) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/158.js#L22)

```diff
-       Ix = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight"];
+       de = 256,
+       me = 512,
+       Oe = 1024,
+       Re = 2048,
+       ue = 16384,
+       Ze = 32768,
+       Se = ["", "bloxdTerrainVertex", "bloxdTerrainSurface", "bloxdTerrainLight", "bloxdLiquidVertex", "bloxdLiquidSurface", "bloxdLiquidLight", "bloxdModelVertex", "bloxdModelSurface", "bloxdModelLight", "bloxdDefaultSurface", "bloxdDefaultLight", Be.g, Be.e];
```

#### 6. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L27` → after: `L661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/158.js#L661) · [Before (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/158.js#L27)

```diff
-       if (Hx <= 0) throw new Error(`"${xx}" is not a shader pack hook function`);
+       if (Me <= 0) throw new Error(`"${ee}" is not a shader pack hook function`);
```

#### 7. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L34` → after: `L668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/158.js#L668) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/158.js#L34)

```diff
-       if (void 0 === Hx) throw new Error(`${xx} is not a shader pack hook function id`);
+       if (void 0 === Me) throw new Error(`${ee} is not a shader pack hook function id`);
```

#### 8. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L39` → after: `L673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/158.js#L673) · [Before (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/158.js#L39)

```diff
-       const Hx = rx.c.length;
+       const Me = Be.b.length;
```

#### 9. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L42-L47` → after: `L676-L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L676-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/158.js#L676-L681) · [Before (L42-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/158.js#L42-L47)

```diff
-         program: rx.c[xx % Hx]
-       }
-     }
- 
-     function fx(xx) {
-       return Number(xx.strict) * rx.c.length + rx.c.indexOf(xx.program)
+         program: Be.b[ee % Me]
+       }
+     }
+ 
+     function be(ee) {
+       return Number(ee.strict) * Be.b.length + Be.b.indexOf(ee.program)
```

#### 10. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L56` → after: `L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/158.js#L697) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/158.js#L56)

```diff
-         variantFlags: new Uint8Array(Kx),
+         variantFlags: new Uint16Array(fe),
```

#### 11. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L64` → after: `L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/158.js#L705) · [Before (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/158.js#L64)

```diff
-         Hx.variantFlags[xx] = (Ox.sceneDepth ? cx : 0) | (Ox.movesVertices ? Jx : 0) | (Ox.sunShadow ? tx : 0) | (Ox.airShadow ? Sx : 0) | (Ox.discards ? Dx : 0) | rx("localPosition", ox) | rx("enchantSpeed", ix) | rx("enchantTier", Xx), Hx.hooks[xx * hx] = jx(Ox.hooks.vertex), H … [truncated]
+         Me.variantFlags[ee] = (Pe.sceneDepth ? Ne : 0) | (Pe.movesVertices ? Qe : 0) | (Pe.sunShadow ? Fe : 0) | (Pe.airShadow ? ge : 0) | (Pe.discards ? Ue : 0) | Be("localPosition", Ke) | Be("enchantSpeed", ke) | Be("enchantTier", ie) | ne(Pe.sky) | (Pe.noise ? Oe : 0) | (Pe.st … [truncated]
```

#### 12. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L98` → after: `L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/158.js#L745) · [Before (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/158.js#L98)

```diff
-   38629: (xx, Hx, Ox) => {
+   7852: (ee, Me, Pe) => {
```

#### 13. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L100-L101` → after: `L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/158.js#L747) · [Before (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/158.js#L100-L101)

```diff
-       A: () => Xx,
-       D: () => Ix,
+       b: () => Be,
```

#### 14. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L104-L105` → after: `L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/158.js#L751) · [Before (L104-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/158.js#L104-L105)

```diff
-       h: () => ix,
-       j: () => Dx,
+       i: () => ge,
```

#### 15. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L107-L111` → after: `L753-L754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L753-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/158.js#L753-L754) · [Before (L107-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/158.js#L107-L111)

```diff
-       q: () => hx,
-       r: () => Jx,
-       t: () => tx,
-       x: () => cx,
-       z: () => jx
+       n: () => Qe,
+       p: () => Fe
```

#### 16. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L113-L198` → after: `L756-L759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L756-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/158.js#L756-L759) · [Before (L113-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/158.js#L113-L198)

```diff
-     const rx = 3,
-       Kx = 0,
-       hx = 1,
-       cx = 2,
-       Jx = {
-         uniform: 3,
-         aX: 4,
-         special: 5,
-         volume: 6,
-         sampler: 7,
-         entities: 8,
-         entityGrids: 9
-       },
-       tx = 10,
-       Sx = "BloxdPackInputs",
-       Dx = "bloxdPackInputs",
- ... (70 more removed lines; see GitHub link above)
+     const Be = ["terrain", "liquid", "model", "sky"],
+       fe = "bloxdSkyLight",
+       Ee = "bloxdSky",
+       Ne = "bloxdDefaultSkyLight";
```

#### 17. `bundles/bloxd.io/chunks/js/158.js` (Changed code · before: `L211` → after: `L772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056R772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bbb704f55e4f4ad1ee2fb0daabf08c2d64a59f9956427e7ad706b27842241056) · [After (L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/158.js#L772) · [Before (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/158.js#L211)

```diff
-       return `${xx.strict?"strict":"allow"}.${xx.program}`
+       return `${ee.strict?"strict":"allow"}.${ee.program}`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/159.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/159.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb)

#### 1. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L4-L194` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/159.js#L4) · [Before (L4-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/159.js#L4-L194)

```diff
-   55112: (xx, Hx, Ox) => {
-     Ox.r(Hx), Ox.d(Hx, {
-       compilePagePack: () => Sx,
-       prefetchCompiler: () => Jx,
-       reconcileHint: () => tx
-     });
-     var rx = Ox(7933),
-       Kx = Ox(7978),
-       hx = Ox(7953),
-       cx = Ox(7971);
- 
-     function Jx() {
-       (0, rx.loadPageShaderPackCompiler)()
-     }
-     async function tx() {
-       const xx = await (0, rx.loadPageShaderPackCompiler)();
- ... (175 more removed lines; see GitHub link above)
+   38390: (ee, Me, Pe) => {
```

#### 2. `bundles/bloxd.io/chunks/js/159.js` (Changed code · before: `L199-L272` → after: `L535-L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fbR535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-0dd32f357c6d936b7c3810bebcc29b7b9c0c4d180da6e081c2f5cbaefedd34fb) · [After (L535-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/159.js#L535-L558) · [Before (L199-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/159.js#L199-L272)

```diff
-     var rx = Ox(7978),
-       Kx = Ox(7953),
-       hx = Ox(120);
-     const cx = 100;
-     async function Jx(xx, Hx) {
-       var Ox;
-       let rx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null !== (Ox = navigator.gpu) && void 0 !== Ox ? Ox : null;
-       const cx = xx.HOx(Hx, (0, Kx.shaderPackTextures)());
-       if (cx.errors.length > 0) return Sx(xx, cx.errors, cx.offInStrict);
-       const Jx = await async function(xx) {
-         if (!xx) return null;
-         try {
-           const Hx = await (0, hx.v)(xx);
-           return Hx ? await Hx.requestDevice() : null
-         } catch (Hx) {
-           return console.error("Couldn't get a WebGPU device to validate the shader pack.", Hx), null
- ... (58 more removed lines; see GitHub link above)
+     var Be = Pe(2614);
+     const fe = {
+       bloxd_wasm: () => "e36da4f347a4cdf15e1c486f9ab0b0ebadf2927405c9dded92b4907ccba3e6a6",
+       bloxd_wasm_client: () => "38434259442abca1856e54e5ba703850af961fcbea79500ff1d27fdf980e0733",
+       bloxd_wasm_workers: () => "de385409e7598c5b6e2b039afbd364b7f8e2a149b61c141d11e276e239f85976",
+       bloxd_wasm_models: () => "d7a51568624918c7303e2cef9c6734251ab4d31a7b3255c2b2fb8dbfa0d2bb03",
+       bloxd_wasm_webgpu: () => "297feab5cf8db4f469011614aa036d4d5a7823158900c7b990164a05aa253612",
+       bloxd_wasm_webgl: () => "52c5ed60f69b07db1c62ee7762d9ac14af44ab14e0d32e4a9460a0b16fe442ef",
+       bloxd_wasm_webgl1: () => "468befb9d242d35a15925884691028de10a920425dad4afdacc73bcb07360d51",
+       bloxd_wasm_replay: () => "a9110246bbf3dae3f8a806ddb80a9b9844f794ffcb077f909dee7505c31638d6",
+       bloxd_wasm_recorder: () => "43be0e1863799411ced9ca50fb70bdfa3f7583fd2e4700f1efb62ff9c30eb0a5",
+       bloxd_wasm_anim: () => "5ec6de570a98327b0f188a447024a3157e6e530bfc1c5f37edc9ccd653162340",
+       bloxd_wasm_textures: () => "65080962da6fb7f0d06b27831cebab72658ef72ef25ad40a603eac704691dd6b",
+       bloxd_wasm_shader_pack: () => "4ef604d31c8c09b5410d3a27413b8987dd99bf5901b02333ecd90b6120e49adb"
+     };
+     var Ee = Pe(5785);
+ ... (8 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/160.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/160.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786)

#### 1. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/160.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/160.js#L4)

```diff
-   8002: (xx, Hx, Ox) => {
+   35929: (ee, Me, Pe) => {
```

#### 2. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/160.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/160.js#L6)

```diff
-       encodeBinaryMessageWithMetricsCookies: () => Kx
+       d: () => Qe,
+       f: () => Ne
```

#### 3. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L8` → after: `L9-L4087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L9-L4087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/160.js#L9-L4087) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/160.js#L8)

```diff
-     var rx = Ox(2760);
+     var Be = Pe(270),
+       fe = Pe(143),
+       Ee = Pe(35932);
+ 
+     function Ne() {
+       var ee, Me, Pe;
+       return null !== (ee = (0, Be.f)(null !== (Me = null === (Pe = (0, fe.s)()) || void 0 === Pe ? void 0 : Pe.renderer) && void 0 !== Me ? Me : null, (0, fe.o)())) && void 0 !== ee ? ee : "unknown"
+     }
+ 
+     function Qe(ee, Me, Pe, Be, fe) {
+       const Ne = null === Me ? "untimed" : `${Math.round(Me)} ms`;
+       return `frames stalled, ${Pe}, gpu ${(0,Ee.e)(fe)}, blocking ${Ne}, drawn ${Math.round(ee)} ms apart, timers ${Be.timers}, timer gap ${Math.round(Be.longestGapMs)} ms`
+     }
+   },
+   38730: (ee, Me, Pe) => {
+     Pe.d(Me, {
+ ... (4063 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/160.js` (Changed code · before: `L11` → after: `L4090-L4450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786R4090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a9f19f5c19e45a647c0fa6ff6f54b44a02070e41c6e9100d3d25fbaca95e3786) · [After (L4090-L4450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/160.js#L4090-L4450) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/160.js#L11)

```diff
-       return rx.n.toBuffer(xx)
+       return ee.split(".").slice(0, 2).join("_").replace(/[^0-9_]/g, "")
+     }
+     let Qe = null;
+ 
+     function Fe() {
+       if (null === Qe) try {
+         ee = (0, Be.getBrowserName)(), Me = (0, Be.getBrowserVersion)(), Pe = (0, Be.getOperatingSystem)(), fe = (0, Be.getOperatingSystemVersion)(), Qe = `${ee.toLowerCase().replace(/[^a-z0-9]/g,"")}_${void 0===Me?"unknown":Ne(Me)}-${Pe}${void 0===fe?"":`_${Ne(fe)}`}`
+       } catch (Ee) {
+         console.warn("The user agent couldn't be read for its browser code", Ee), Qe = "unknown"
+       }
+       var ee, Me, Pe, fe;
+       return Qe
+     }
+ 
+     function ge() {
+       let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : GPUDevice.prototype;
+ ... (345 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/161.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/161.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907)

#### 1. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L4` → after: `L4-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L4-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/161.js#L4-L274) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/161.js#L4)

```diff
-   8022: (xx, Hx, Ox) => {
+   7849: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       c: () => Ae,
+       e: () => ae,
+       h: () => be,
+       l: () => De
+     });
+     var Be = Pe(7852);
+     const fe = 8,
+       Ee = 3,
+       Ne = 1,
+       Qe = 2,
+       Fe = 4,
+       ge = 8,
+       Ue = 16,
+       Ke = 32,
+ ... (255 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L6-L8` → after: `L276-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L276-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/161.js#L276-L300) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/161.js#L6-L8)

```diff
-       BloxdDiscordSDK: () => Nx,
-       DiscordLoginCancelledError: () => jx,
-       discordPopupTimeoutMs: () => Ix
+       SHADER_PACK_INPUTS_BINDING: () => Ee.b,
+       SHADER_PACK_INPUTS_GROUP: () => Ee.d,
+       SHADER_PACK_INPUTS_SIZE: () => Ee.e,
+       SHADER_PACK_INPUTS_VAR: () => Ee.g,
+       SHADER_PACK_MODES: () => Ee.k,
+       SHADER_PACK_NOISE_BINDINGS: () => Ee.n,
+       SHADER_PACK_NOISE_SIZE: () => Ee.r,
+       SHADER_PACK_PROGRAMS: () => Be.b,
+       SHADER_PACK_SCENE_DEPTH_BINDING: () => Ee.t,
+       SHADER_PACK_SKY_BINDINGS: () => Ee.u,
+       SHADER_PACK_SUN_SHADOW_BINDINGS: () => Ee.x,
+       SHADER_PACK_SUN_SHADOW_MASK_BINDING: () => Ee.B,
+       SHADER_PACK_TEXTURES_BINDING: () => Ee.D,
+       SKY_ACCESSOR: () => Be.d,
+       SKY_DEFAULT_ACCESSOR: () => Be.e,
+       SKY_HOOK: () => Be.g,
+ ... (9 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/161.js` (Changed code · before: `L10-L145` → after: `L302-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-2894d58c671bf93391f2c5856e3b40edf88d87492edde981469ec380494eb907) · [After (L302-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/161.js#L302-L304) · [Before (L10-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/161.js#L10-L145)

```diff
-     var rx = Ox(170),
-       Kx = Ox(1408),
-       hx = Ox(1294),
-       cx = Ox(1314),
-       Jx = Ox.n(cx),
-       tx = Ox(1373),
-       Sx = Ox(29),
-       Dx = Ox(730),
-       ox = Ox(2201),
-       ix = Ox(1662),
-       Xx = Ox(1376);
-     const Ix = 6e5;
-     class jx extends Error {
-       constructor() {
-         super(...arguments), this.name = hx.discordLoginCancelledErrorName
-       }
- ... (120 more removed lines; see GitHub link above)
+     var Be = Pe(7852),
+       fe = Pe(7849),
+       Ee = Pe(38744)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/162.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/162.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e)

#### 1. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/162.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/162.js#L2)

```diff
- export const ids = [162];
+ export const ids = [162, 163];
```

#### 2. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L4` → after: `L4-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L4-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/162.js#L4-L84) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/162.js#L4)

```diff
-   8025: (xx, Hx, Ox) => {
+   43506: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       e: () => Ke,
+       installListedShaderPack: () => Ue
+     });
+     var Be = Pe(7765),
+       fe = Pe(4064),
+       Ee = Pe(1363),
+       Ne = Pe(7827),
+       Qe = Pe(4060),
+       Fe = Pe(7861),
+       ge = Pe(7854);
+     async function Ue(ee) {
+       const Me = await (0, Ne.loadPageShaderPackCompiler)();
+       if (null === Me) return {
+         kind: "failed",
+ ... (65 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L6` → after: `L86-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L86-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/162.js#L86-L104) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/162.js#L6)

```diff
-       BloxdFirebaseSdk: () => ix
+       forgetOwnShaderPack: () => re,
+       forgetShaderPackActiveHint: () => Ve,
+       isOtherApiVersion: () => Je,
+       isShaderPackActive: () => Ae,
+       isShaderPackChangePending: () => we,
+       loadOwnShaderPack: () => Se,
+       markShaderPackChangePending: () => oe,
+       pageShaderPackValidationVersion: () => Xe,
+       reconcileStoredShaderPackHint: () => Ge,
+       removeShaderPack: () => ne,
+       replaceShaderPack: () => De,
+       restoreOwnShaderPack: () => Ze,
+       saveShaderPack: () => Re,
+       saveShaderPackIfNone: () => Ie,
+       shaderPackNeedsCheck: () => le,
+       storedPackOutcome: () => ae,
+ ... (3 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L8-L26` → after: `L106-L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L106-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/162.js#L106-L281) · [Before (L8-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/162.js#L8-L26)

```diff
-     var rx = Ox(1356),
-       Kx = Ox(4259),
-       hx = Ox(107),
-       cx = Ox(99),
-       Jx = Ox(2033),
-       tx = Ox(2448);
-     const Sx = {
-       apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
-       authDomain: "bloxd-ee1aa.firebaseapp.com",
-       projectId: "bloxd-ee1aa",
-       storageBucket: "bloxd-ee1aa.appspot.com",
-       messagingSenderId: "758847442742",
-       appId: "1:758847442742:web:7bb74eb261641e30f02d97"
-     };
-     var Dx = Ox(2119),
-       ox = Ox(2056);
- ... (3 more removed lines; see GitHub link above)
+     var Be = Pe(4064),
+       fe = Pe(4060),
+       Ee = Pe(36),
+       Ne = Pe(812),
+       Qe = Pe(4074),
+       Fe = Pe(4086),
+       ge = Pe(803);
+     const Ue = "shaderPackChangePending",
+       Ke = "shaderPackOwn";
+     let ke = null;
+ 
+     function ie(ee, Me, Pe) {
+       return {
+         manifest: ee.manifest,
+         files: (0, Be.v)(ee.files),
+         validation: Me,
+ ... (160 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L28` → after: `L283-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L283-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/162.js#L283-L284) · [Before (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/162.js#L28)

```diff
-           return await ix.setupInternal()
+           const Me = await (0, Ee.A)(ee);
+           return Me ? await Me.requestDevice() : null
```

#### 6. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L30` → after: `L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/162.js#L286) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/162.js#L30)

```diff
-           return console.error("Failed to setup Firebase SDK:", xx), null
+           return console.error("Couldn't get a WebGPU device to validate the shader pack.", Me), null
```

#### 7. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L32-L37` → after: `L288-L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L288-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/162.js#L288-L329) · [Before (L32-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/162.js#L32-L37)

```diff
-       }
-       static async setupInternal() {
-         const xx = await Promise.all([Ox.e(310), Ox.e(309)]).then((() => Ox(43257))),
-           Hx = await Promise.all([Ox.e(310), Ox.e(311)]).then((() => Ox(43276))),
-           Xx = await Promise.all([Ox.e(310), Ox.e(312)]).then((() => Ox(43278))),
-           Ix = xx.initializeApp({
+       }(Be);
+       if (!Qe) return null;
+       let Fe = !1;
+       Qe.lost.then((() => {
+         Fe = !0
+       }));
+       try {
+         const Me = await Promise.all(Ne.validationModules.map((Me => async function(ee, Me, Pe) {
+           Me.pushErrorScope("validation");
+           const Be = Me.createShaderModule({
+               code: Pe.code
+             }),
+             fe = Me.popErrorScope(),
+             {
+               messages: Ee
+             } = await Be.getCompilationInfo(),
+ ... (26 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L39-L66` → after: `L331-L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L331-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/162.js#L331-L332) · [Before (L39-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/162.js#L39-L66)

```diff
-             measurementId: Kx.bloxdGa4MeasurementId
-           });
-         (0, Kx.setUpGtag)(), window.gtag("config", Kx.bloxdGa4MeasurementId), (0, Kx.markBloxdGa4Configured)(), window.gtag("config", "AW-16469618203");
-         const jx = Hx.getAnalytics(Ix),
-           Nx = {
-             portal: hx.currentUrl.getSearchParam("portal") || "root",
-             loggedIn: !1
-           };
-         Hx.setUserProperties(jx, Nx);
-         const Ax = Xx.initializeAuth(Ix, {
-           persistence: [Xx.indexedDBLocalPersistence, Xx.browserLocalPersistence, Xx.browserSessionPersistence],
-           popupRedirectResolver: (0, cx.isMobileApp)() ? void 0 : Xx.browserPopupRedirectResolver
-         });
-         Xx.useDeviceLanguage(Ax);
-         const fx = new Xx.GoogleAuthProvider;
-         fx.setCustomParameters({
- ... (12 more removed lines; see GitHub link above)
+             fromRecheck: !0
+           }
```

#### 9. `bundles/bloxd.io/chunks/js/162.js` (Changed code · before: `L68-L160` → after: `L334-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6eR334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-bd1115cac592918f7c9d8d92a8cba58af9d4fdb9215555a8bf686ff6f2865d6e) · [After (L334-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/162.js#L334-L343) · [Before (L68-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/162.js#L68-L160)

```diff
-         window.gtag("set", {
-           cookie_flags: "SameSite=None;Secure"
-         }), await new Promise((xx => {
-           const Hx = Xx.onIdTokenChanged(Ax, (Ox => {
-             Hx(), xx()
-           }))
-         }));
-         class zx extends ix {
-           setUserProperties(xx) {
-             Hx.setUserProperties(jx, xx)
-           }
-           onIdTokenChanged(xx) {
-             Xx.onIdTokenChanged(Ax, xx)
-           }
-           canSignIn() {
-             return !0
- ... (77 more removed lines; see GitHub link above)
+       return await (0, Be.replaceShaderPack)(ee, Ne, Me) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), Ne
+     }
+ 
+     function ge(ee, Me, Pe) {
+       return {
+         headerVersion: (0, Be.pageShaderPackValidationVersion)(ee),
+         ok: 0 === Me.length,
+         errors: Me.slice(0, Ne),
+         moreErrors: Math.max(0, Me.length - Ne),
+         offInStrict: Pe
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/163.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/163.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838)

#### 1. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/163.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/163.js#L4)

```diff
-   8030: (xx, Hx, Ox) => {
+   7861: (ee, Me, Pe) => {
```

#### 2. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L6` → after: `L6-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L6-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/163.js#L6-L24) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/163.js#L6)

```diff
-       BloxdDiscordActivitySdk: () => Tx
+       forgetOwnShaderPack: () => re,
+       forgetShaderPackActiveHint: () => Ve,
+       isOtherApiVersion: () => Je,
+       isShaderPackActive: () => Ae,
+       isShaderPackChangePending: () => we,
+       loadOwnShaderPack: () => Se,
+       markShaderPackChangePending: () => oe,
+       pageShaderPackValidationVersion: () => Xe,
+       reconcileStoredShaderPackHint: () => Ge,
+       removeShaderPack: () => ne,
+       replaceShaderPack: () => De,
+       restoreOwnShaderPack: () => Ze,
+       saveShaderPack: () => Re,
+       saveShaderPackIfNone: () => Ie,
+       shaderPackNeedsCheck: () => le,
+       storedPackOutcome: () => ae,
+ ... (3 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L8-L134` → after: `L26-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L26-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/163.js#L26-L43) · [Before (L8-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/163.js#L8-L134)

```diff
-     var rx = Ox(8036),
-       Kx = Ox(1408),
-       hx = Ox(1360),
-       cx = Ox(730),
-       Jx = Ox(1430),
-       tx = Ox(2082),
-       Sx = Ox(1602),
-       Dx = Ox(941),
-       ox = Ox(17),
-       ix = Ox(1376),
-       Xx = Ox(3528),
-       Ix = function(xx) {
-         return xx.APPLICATION_COMMANDS = "applications.commands", xx.IDENTIFY = "identify", xx.EMAIL = "email", xx.GUILDS = "guilds", xx.READ_DM_CHANNELS = "dm_channels.read", xx.WRITE_ACTIVITIES = "rpc.activities.write", xx
-       }(Ix || {}),
-       jx = function(xx) {
-         return xx[xx.CLOSE_NORMAL = 1e3] = "CLOSE_NORMAL", xx[xx.CLOSE_UNSUPPORTED = 1003] = "CLOSE_UNSUPPORTED", xx[xx.CLOSE_ABNORMAL = 1006] = "CLOSE_ABNORMAL", xx[xx.INVALID_CLIENTID = 4e3] = "INVALID_CLIENTID", xx[xx.INVALID_ORIGIN = 4001] = "INVALID_ORIGIN", xx[xx.RATELIMITE … [truncated]
- ... (111 more removed lines; see GitHub link above)
+     var Be = Pe(4064),
+       fe = Pe(4060),
+       Ee = Pe(36),
+       Ne = Pe(812),
+       Qe = Pe(4074),
+       Fe = Pe(4086),
+       ge = Pe(803);
+     const Ue = "shaderPackChangePending",
+       Ke = "shaderPackOwn";
+     let ke = null;
+ 
+     function ie(ee, Me, Pe) {
+       return {
+         manifest: ee.manifest,
+         files: (0, Be.v)(ee.files),
+         validation: Me,
+ ... (2 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L137` → after: `L46-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L46-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/163.js#L46-L79) · [Before (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/163.js#L137)

```diff
-       async getGameVerbAndTitle(xx) {
+     }
+ 
+     function de(ee) {
+       return Object.keys(ee.files).map((Me => ({
+         path: Me,
+         source: ee.files[Me]
+       })))
+     }
+     let me = Promise.resolve();
+ 
+     function Oe(ee) {
+       const Me = me.then(ee);
+       return me = Me.catch((() => {})), Me
+     }
+ 
+     function Re(ee, Me) {
+ ... (18 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L139-L154` → after: `L81-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L81-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/163.js#L81-L145) · [Before (L139-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/163.js#L139-L154)

```diff
-         const Ox = "Playing";
-         if ((0, cx.O)(xx)) return {
-           verb: Ox,
-           title: "Bloxd"
-         };
-         const rx = (0, Dx.o)(xx);
-         var Kx;
-         if (null !== rx) return {
-           verb: null !== (Kx = fx[xx]) && void 0 !== Kx ? Kx : Ax[rx.type],
-           title: await (0, hx.B)(Jx.e.ENGLISH, rx.title)
-         };
-         const tx = await (0, Xx.c)(xx);
-         return {
-           verb: null !== (Hx = tx && Ax[tx.gameCategory]) && void 0 !== Hx ? Hx : Ox,
-           title: (null === tx || void 0 === tx ? void 0 : tx.name) || "a Custom World"
-         }
+         const Pe = null !== (Me = await Ee.g.getItem(Ke)) && void 0 !== Me ? Me : null;
+         return null !== Pe && await be(Pe, ee) ? (await Ee.g.removeItem(Ke), (0, ge.m)(), Pe) : null
+       }))
+     }
+     async function Se() {
+       var ee;
+       return null !== (ee = await Ee.g.getItem(Ke)) && void 0 !== ee ? ee : null
+     }
+ 
+     function re() {
+       return Oe((async () => {
+         await Ee.g.removeItem(Ke)
+       }))
+     }
+ 
+     function Ie(ee, Me) {
+ ... (49 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/163.js` (Changed code · before: `L156-L272` → after: `L147-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-5f5ae29c9b42b5b008e75ee5dcb57d151ab9b6551fb96b32dc691d43c1dc9838) · [After (L147-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/163.js#L147-L183) · [Before (L156-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/163.js#L156-L272)

```diff
-       getCurrentChannelType() {
-         const {
-           channelId: xx,
-           guildId: Hx
-         } = this.getCurrentChannelAndGuild();
-         return null !== Hx ? Kx.c.GUILD : null !== xx ? Kx.c.DM : null
-       }
-       getRequiredScopeForCurrentChannel() {
-         const xx = this.getCurrentChannelType(),
-           Hx = [Ix.APPLICATION_COMMANDS, Ix.IDENTIFY, Ix.EMAIL, Ix.GUILDS, Ix.WRITE_ACTIVITIES];
-         switch (xx) {
-           case Kx.c.DM:
-           case Kx.c.GUILD:
-             return [...Hx];
-           default:
-             throw new Error(`Unknown Discord channel type: ${xx}`)
- ... (101 more removed lines; see GitHub link above)
+     }
+ 
+     function oe() {
+       Ee.l.setItem(Ue, performance.timeOrigin)
+     }
+ 
+     function we() {
+       return Ee.l.getItem(Ue) === performance.timeOrigin
+     }
+ 
+     function Je(ee) {
+       return !(0, fe.h)(ee.manifest.apiVersion)
+     }
+ 
+     function Xe(ee) {
+       return ke ??= ee.JC((0, Fe.shaderPackTextures)()), ke
+ ... (21 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/164.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/164.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711)

#### 1. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/164.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/164.js#L4)

```diff
-   8036: (xx, Hx, Ox) => {
+   7876: (ee, Me, Pe) => {
```

#### 2. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/164.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/164.js#L6-L7)

```diff
-       e: () => Kh,
-       g: () => nO
+       encodeBinaryMessageWithMetricsCookies: () => fe
```

#### 3. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L9-L1605` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/164.js#L8) · [Before (L9-L1605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/164.js#L9-L1605)

```diff
-     var rx = {};
-     Ox.r(rx), Ox.d(rx, {
-       e: () => rr,
-       i: () => cr,
-       g: () => hr,
-       m: () => gO,
-       o: () => ZO,
-       s: () => Gr,
-       u: () => yO,
-       w: () => Qr,
-       y: () => zr,
-       A: () => Mr,
-       B: () => CO,
-       C: () => Yr,
-       E: () => dr,
-       H: () => br,
- ... (1581 more removed lines; see GitHub link above)
+     var Be = Pe(2680);
```

#### 4. `bundles/bloxd.io/chunks/js/164.js` (Changed code · before: `L1608-L3832` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-e292d646f035ba33ad7dab3cb857dca2cbfc93d9ec0a6d63b66a06cf52efb711) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/164.js#L11) · [Before (L1608-L3832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/164.js#L1608-L3832)

```diff
-       if (xx instanceof rH) {
-         const Hx = {};
-         for (const Ox in xx.shape) {
-           const rx = xx.shape[Ox];
-           Hx[Ox] = PH.create(OH(rx))
-         }
-         return new rH({
-           ...xx._def,
-           shape: () => Hx
-         })
-       }
-       return xx instanceof HH ? new HH({
-         ...xx._def,
-         type: OH(xx.element)
-       }) : xx instanceof PH ? PH.create(OH(xx.unwrap())) : xx instanceof zH ? zH.create(OH(xx.unwrap())) : xx instanceof SH ? SH.create(xx.items.map((xx => OH(xx)))) : xx
-     }
- ... (2209 more removed lines; see GitHub link above)
+       return Be.k.toBuffer(ee)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/165.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/165.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c)

#### 1. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/165.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/165.js#L4)

```diff
-   8044: (xx, Hx, Ox) => {
+   7894: (ee, Me, Pe) => {
```

#### 2. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L6-L7` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/165.js#L6-L8) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/165.js#L6-L7)

```diff
-       BloxdMsnAccountSdk: () => ox,
-       MsnSdkAdaptor: () => jx
+       BloxdDiscordSDK: () => Oe,
+       DiscordLoginCancelledError: () => me,
+       discordPopupTimeoutMs: () => de
```

#### 3. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L9-L21` → after: `L10-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L10-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/165.js#L10-L25) · [Before (L9-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/165.js#L9-L21)

```diff
-     var rx = Ox(1597),
-       Kx = Ox(1342),
-       hx = Ox(5056),
-       cx = Ox(730),
-       Jx = Ox(2062);
-     const tx = "https://assets.msn.com/staticsb/statics/latest/msstart-games-sdk/msstart-v1.0.0-rc.23.min.js";
-     let Sx = null;
- 
-     function Dx() {
-       return Sx ??= async function() {
-         await (0, Kx.e)(tx, {}, !1);
-         for (let xx = 0; xx < 50 && !window.$msstart; xx++) await (0, cx.X)(100)
-       }(), Sx
+     var Be = Pe(177),
+       fe = Pe(1400),
+       Ee = Pe(1276),
+       Ne = Pe(1295),
+       Qe = Pe.n(Ne),
+       Fe = Pe(1363),
+       ge = Pe(36),
+       Ue = Pe(666),
+       Ke = Pe(2167),
+       ke = Pe(1605),
+       ie = Pe(1372);
+     const de = 6e5;
+     class me extends Error {
+       constructor() {
+         super(...arguments), this.name = Ee.discordLoginCancelledErrorName
+       }
```

#### 4. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L24-L26` → after: `L28-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L28-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/165.js#L28-L112) · [Before (L24-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/165.js#L24-L26)

```diff
-       constructor() {}
-       static async setup() {
-         if (null !== (0, Jx.d)()) return new ox;
+       constructor() {
+         this.popupWindowPromise = null, this.popupWindowPromiseResolve = null, this.popupWindowPromiseReject = null, this.popupWindow = null, this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.bloxdDiscordRefreshTokenKey = "4PSIDTCPM", this.discordRedirect … [truncated]
+         const ee = new URL(this.discordRedirectUrl).origin;
+         window.addEventListener("message", (Me => {
+           var Pe;
+           if (Me.origin !== ee || "oauth_authentication_discord" !== (null === (Pe = Me.data) || void 0 === Pe ? void 0 : Pe.type)) return;
+           if ("string" !== typeof Me.data.code || !Me.data.code) return void this.failPopup(new me("Discord authentication was cancelled on Discord"));
+           const Be = this.popupWindowPromiseResolve;
+           this.resetPopupState(), null === Be || void 0 === Be || Be(Me.data.code)
+         }))
+       }
+       resetPopupState() {
+         null !== this.popupWindowCheckInterval && window.clearInterval(this.popupWindowCheckInterval), null !== this.popupWindowTimeout && window.clearTimeout(this.popupWindowTimeout), this.popupWindowCheckInterval = null, this.popupWindowTimeout = null, this.popupWindowPromiseRe … [truncated]
+       }
+       failPopup(ee) {
+         var Me;
+ ... (69 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L28-L30` → after: `L114-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L114-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/165.js#L114-L128) · [Before (L28-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/165.js#L28-L30)

```diff
-           await Promise.race([Dx(), (0, cx.X)(1e4).then((() => {
-             throw new Error("Not loaded after 10000ms")
-           }))])
+           const Be = await Qe()((async () => {
+             try {
+               return await (0, Ee.postJsonWithMetricsCookiesAndJsonResponse)(`${Fe.clientSideServerUrls.indexUrl}/index/discord/collect-event`, {
+                 refreshToken: Me
+               }, {
+                 retries: 0
+               }, ee.getMetricsCookies())
+             } catch (Pe) {
+               if (Re(Pe)) throw new(Qe().AbortError)(Pe);
+               (0, Ke.h)(Pe)
+             }
+           }), {
+             retries: 3
+           });
+           Pe = Be.accessToken, ge.c.setItem(this.bloxdDiscordRefreshTokenKey, Be.refreshToken)
```

#### 6. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L32` → after: `L130-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L130-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/165.js#L130-L132) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/165.js#L32)

```diff
-           return console.error("MSN Play SDK failed to load, so MSN Play accounts are unavailable:", xx), null
+           if (Re(Be)) return ge.c.removeItem(this.bloxdDiscordRefreshTokenKey), null;
+           if ((0, Ke.f)(Be)) throw Be;
+           return console.error("Failed to refresh Discord access token:", Be), null
```

#### 7. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L34-L44` → after: `L134-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L134-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/165.js#L134-L135) · [Before (L34-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/165.js#L34-L44)

```diff
-         return window.$msstart ? new ox : (console.error("MSN Play SDK script loaded but window.$msstart is missing, so MSN Play accounts are unavailable"), null)
-       }
-       async getSignedInUser() {
-         const xx = (0, Jx.d)();
-         if (null !== xx) return xx;
-         try {
-           return await Promise.race([window.$msstart.getSignedInUserAsync(), (0, cx.X)(1e4).then((() => {
-             throw new Error("No answer after 10000ms")
-           }))])
-         } catch (Hx) {
-           return "USER_NOT_CONSENTED" !== (null === Hx || void 0 === Hx ? void 0 : Hx.code) && console.error("Failed to get the signed-in MSN Play player:", Hx), null
+         return {
+           accessToken: Pe
```

#### 8. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L47-L182` → after: `L138-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/165.js#L138-L139) · [Before (L47-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/165.js#L47-L182)

```diff
-       async signIn() {
-         var xx;
-         return null !== (xx = (0, Jx.d)()) && void 0 !== xx ? xx : await window.$msstart.signInAsync()
-       }
-     }
-     const ix = 20,
-       Xx = {
-         top: [{
-           width: 970,
-           height: 250
-         }, {
-           width: 728,
-           height: 90
-         }, {
-           width: 320,
-           height: 50
- ... (120 more removed lines; see GitHub link above)
+       signOut() {
+         this.failPopup(new me("Signed out of Discord during login")), ge.c.removeItem(this.bloxdDiscordRefreshTokenKey)
```

#### 9. `bundles/bloxd.io/chunks/js/165.js` (Changed code · before: `L187-L209` → after: `L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066cR144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4d758bfb58545f217dd9b83662ee3b088eac74c644f701dddb45273efef8066c) · [After (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/165.js#L144) · [Before (L187-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/165.js#L187-L209)

```diff
-       let Hx, Ox;
-       switch (xx.placement) {
-         case "top":
-           Hx = (window.innerWidth - xx.width) / 2, Ox = ix;
-           break;
-         case "right":
-           Hx = window.innerWidth - xx.width - ix, Ox = window.innerHeight / 2 - xx.height / 2 - 10;
-           break;
-         case "left":
-           Hx = ix, Ox = window.innerHeight / 2 - xx.height / 2 - 10
-       }
-       return {
-         x1: Hx,
-         y1: Ox,
-         x2: Hx + xx.width,
-         y2: Ox + xx.height
- ... (7 more removed lines; see GitHub link above)
+       return ee instanceof Be.e && 435 === ee.httpCode
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/166.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/166.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122)

#### 1. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L4` → after: `L4-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L4-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/166.js#L4-L23) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/166.js#L4)

```diff
-   8047: (xx, Hx, Ox) => {
+   7900: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       c: () => Ne,
+       d: () => Qe
+     });
+     var Be = Pe(105);
+     const fe = "AW-16469618203",
+       Ee = !(0, Be.isMobileApp)();
+ 
+     function Ne() {
+       Ee && window.gtag("config", fe)
+     }
+ 
+     function Qe() {
+       Ee && (window.gtag ? window.gtag("event", "conversion", {
+         send_to: `${fe}/ipUBCJKWoJUZEJvcqa09`
+ ... (4 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L6` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/166.js#L25) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/166.js#L6)

```diff
-       GameDistributionSdkAdaptor: () => hx
+       BloxdFirebaseSdk: () => ie
```

#### 3. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L8-L12` → after: `L27-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L27-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/166.js#L27-L51) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/166.js#L8-L12)

```diff
-     var rx = Ox(1597),
-       Kx = Ox(1342);
-     class hx extends rx.b {
-       constructor(xx) {
-         super(), this.setOnEndCb = xx, this.name = "gamedistribution"
+     var Be = Pe(1342),
+       fe = Pe(4178),
+       Ee = Pe(7900),
+       Ne = Pe(121),
+       Qe = Pe(105),
+       Fe = Pe(1962),
+       ge = Pe(2407);
+     const Ue = {
+       apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
+       authDomain: "bloxd-ee1aa.firebaseapp.com",
+       projectId: "bloxd-ee1aa",
+       storageBucket: "bloxd-ee1aa.appspot.com",
+       messagingSenderId: "758847442742",
+       appId: "1:758847442742:web:7bb74eb261641e30f02d97"
+     };
+     var Ke = Pe(2070),
+ ... (9 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/166.js` (Changed code · before: `L14-L46` → after: `L53-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8c626a05b92aed4f4e5a195c9777a4bc22d3219f125208fae546ec918c712122) · [After (L53-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/166.js#L53-L147) · [Before (L14-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/166.js#L14-L46)

```diff
-       static async setup() {
-         let xx;
-         let Hx;
-         return window.GD_OPTIONS = {
-           gameId: "b35b336d21654aa5a378480d13ed7225",
-           onEvent: Ox => {
-             const rx = () => {
-               Hx && (window.adCompleteSoResume(), Hx = !1), xx && (xx(), xx = null)
-             };
-             switch (Ox.name) {
-               case "SDK_GAME_START":
-                 console.log("Gamedis SDK_GAME_START"), Hx = !1, xx ? (xx(), xx = null, window.adCompleteSoResume()) : console.error("onEndCb is not defined during SDK_GAME_START for gamedis sdk. Probably means error happened before.");
-                 break;
-               case "SDK_GAME_PAUSE":
-                 console.log("Gamedis SDK_GAME_PAUSE"), window.adStartSoPause(null, {
-                   preventMovement: !0
- ... (17 more removed lines; see GitHub link above)
+       static async setupInternal() {
+         const ee = await Promise.all([Pe.e(316), Pe.e(315)]).then((() => Pe(43513))),
+           Me = await Promise.all([Pe.e(316), Pe.e(317)]).then((() => Pe(43538))),
+           de = await Promise.all([Pe.e(316), Pe.e(318)]).then((() => Pe(43545))),
+           me = ee.initializeApp({
+             ...Ue,
+             measurementId: fe.bloxdGa4MeasurementId
+           });
+         (0, fe.setUpGtag)(), window.gtag("config", fe.bloxdGa4MeasurementId), (0, fe.markBloxdGa4Configured)(), (0, Ee.c)();
+         const Oe = Me.getAnalytics(me),
+           Re = {
+             portal: Ne.currentUrl.getSearchParam("portal") || "root",
+             loggedIn: !1
+           };
+         Me.setUserProperties(Oe, Re);
+         const ue = de.initializeAuth(me, {
+ ... (79 more added lines; see GitHub link above)
```
