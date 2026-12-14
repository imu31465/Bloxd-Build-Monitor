# Changed — Bundle Modifications Report (Part 054 / 119)

- **Updated at**: `2026-12-14T23:24 JST`
- **Part**: `54 / 119` (**284** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 053](part-053.md) · [Part 055 →](part-055.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/319.js` (bvbs3a.145410a6 → li2brt.08939313 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/319.js` (71 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L4-L6` → after: `L5-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L5-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/319.js#L5-L18) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/319.js#L4-L6)

```diff
-   42505: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       b: () => tE
+   41805: (TT, wT, NT) => {
+     NT.r(wT), NT.d(wT, {
+       getAnalytics: () => Cw,
+       getGoogleAnalyticsClientId: () => Qw,
+       initializeAnalytics: () => Zw,
+       isSupported: () => Iw,
+       logEvent: () => dN,
+       setAnalyticsCollectionEnabled: () => wN,
+       setConsent: () => yN,
+       setCurrentScreen: () => tw,
+       setDefaultEventParameters: () => NN,
+       setUserId: () => Hw,
+       setUserProperties: () => TN,
+       settings: () => Jw
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L8-L18` → after: `L20-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L20-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/319.js#L20-L41) · [Before (L8-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/319.js#L8-L18)

```diff
-     var Kx = Hx(76),
-       rx = Hx(1311),
-       vx = Hx.n(rx),
-       Bx = Hx(40228),
-       ox = Hx(1391),
-       fx = Hx(1700),
-       cx = Hx(6476),
-       Tx = Hx(42513),
-       px = Hx(40215),
-       hx = Hx(40225),
-       Px = Hx(1482);
+     var dT = NT(41778),
+       yT = NT(41800),
+       rT = NT(41794),
+       xT = NT(41785);
+     let YT, GT;
+     const oT = new WeakMap,
+       VT = new WeakMap,
+       hT = new WeakMap,
+       mT = new WeakMap,
+       WT = new WeakMap;
+     let BT = {
+       get(TT, wT, NT) {
+         if (TT instanceof IDBTransaction) {
+           if ("done" === wT) return VT.get(TT);
+           if ("objectStoreNames" === wT) return TT.objectStoreNames || hT.get(TT);
+           if ("store" === wT) return NT.objectStoreNames[1] ? void 0 : NT.objectStore(NT.objectStoreNames[0])
+ ... (6 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L21-L87` → after: `L44-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L44-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/319.js#L44-L54) · [Before (L21-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/319.js#L21-L87)

```diff
-       let {
-         badge: Ex,
-         rarities: Hx,
-         picked: Kx,
-         onPick: rx,
-         dragProps: Bx,
-         endsIn: fx = null,
-         caption: cx = null
-       } = xx;
-       const {
-         t: Zx,
-         selectedLanguage: jx
-       } = (0, ox.J)(), {
-         face: Yx
-       } = Ex, Sx = Ex.tiers.length > 1, dx = Hx.get(Yx.key), Gx = (0, Tx.k)(Ex), ux = null !== Gx, ax = [(0, hx.C)(Zx, Yx), ...dx ? [(0, hx.p)(Zx, jx.code, dx)] : [], ...ux ? [Zx("achievements:toClaimTag")] : [], ...fx ? [(0, hx.m)(Zx, jx.code, fx)] : [], ...null !== cx ? [cx] :  … [truncated]
-       return (0, Px.jsxs)("button", {
- ... (51 more removed lines; see GitHub link above)
+       return TT !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (GT || (GT = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(TT) ? function() {
+         for (var wT = arguments.length, NT = new Array(wT), dT = 0; dT < wT; dT++) NT[dT] = arguments[dT];
+         return TT.apply(AT(this), NT), ST(oT.get(this))
+       } : function() {
+         for (var wT = arguments.length, NT = new Array(wT), dT = 0; dT < wT; dT++) NT[dT] = arguments[dT];
+         return ST(TT.apply(AT(this), NT))
+       } : function(wT) {
+         for (var NT = arguments.length, dT = new Array(NT > 1 ? NT - 1 : 0), yT = 1; yT < NT; yT++) dT[yT - 1] = arguments[yT];
+         const rT = TT.call(AT(this), wT, ...dT);
+         return hT.set(rT, wT.sort ? wT.sort() : [wT]), ST(rT)
+       }
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L96-L163` → after: `L58-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L58-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/319.js#L58-L62) · [Before (L96-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/319.js#L96-L163)

```diff
-       let {
-         friends: Ex,
-         achievementKey: Hx,
-         companion: rx
-       } = xx;
-       const {
-         t: Bx,
-         selectedLanguage: cx
-       } = (0, ox.J)(), {
-         userContext: Tx
-       } = (0, bx.c)(), [px, hx] = (0, Kx.useState)(null), [Zx, jx] = (0, Kx.useState)(null), Yx = (0, Kx.useRef)(!0);
-       (0, Kx.useEffect)((() => (Yx.current = !0, () => {
-         Yx.current = !1
-       })), []);
-       const Sx = function(xx, Ex, Hx) {
-         const Kx = (0, ux.b)(xx.achHeld, Ex);
- ... (52 more removed lines; see GitHub link above)
+       return "function" === typeof TT ? FT(TT) : (TT instanceof IDBTransaction && function(TT) {
+         if (VT.has(TT)) return;
+         const wT = new Promise(((wT, NT) => {
+           const dT = () => {
+               TT.removeEventListener("complete", yT), TT.removeEventListener("error", rT), TT.removeEventListener("abort", rT)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L165-L178` → after: `L64-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L64-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/319.js#L64-L74) · [Before (L165-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/319.js#L165-L178)

```diff
-             children: Bx("achievements:friendsMore", {
-               count: Ax.toLocaleString(cx.code)
-             })
-           })]
-         })]
-       })
-     }
- 
-     function Dx(xx, Ex, Hx, Kx) {
-       return Kx ? Hx ? xx("achievements:otherFriendsHaveOne") : xx("achievements:otherFriendsHaveMany", {
-         count: Ex
-       }) : Hx ? xx("achievements:friendsHaveOne") : xx("achievements:friendsHaveMany", {
-         count: Ex
-       })
+             yT = () => {
+               wT(), dT()
+             },
+             rT = () => {
+               NT(TT.error || new DOMException("AbortError", "AbortError")), dT()
+             };
+           TT.addEventListener("complete", yT), TT.addEventListener("error", rT), TT.addEventListener("abort", rT)
+         }));
+         VT.set(TT, wT)
+       }(TT), wT = TT, (YT || (YT = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((TT => wT instanceof TT)) ? new Proxy(TT, BT) : TT);
+       var wT
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L182-L203` → after: `L78-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L78-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/319.js#L78-L97) · [Before (L182-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/319.js#L182-L203)

```diff
-       let {
-         friend: Ex
-       } = xx;
-       const Hx = (0, Kx.useRef)(null);
-       return (0, Kx.useEffect)((() => () => {
-         Ax.c.release(Hx)
-       }), []), (0, Px.jsx)("button", {
-         ref: Hx,
-         type: "button",
-         className: "AchievementFriendName",
-         [Ax.g]: !0,
-         onClick: () => {
-           const xx = (0, tx.c)(Ex.achName);
-           Ax.c.toggle(Hx, {
-             playerSocialPreview: null !== xx && void 0 !== xx ? xx : Xx(Ex),
-             isFriend: !0,
- ... (6 more removed lines; see GitHub link above)
+       if (TT instanceof IDBRequest) return function(TT) {
+         const wT = new Promise(((wT, NT) => {
+           const dT = () => {
+               TT.removeEventListener("success", yT), TT.removeEventListener("error", rT)
+             },
+             yT = () => {
+               wT(ST(TT.result)), dT()
+             },
+             rT = () => {
+               NT(TT.error), dT()
+             };
+           TT.addEventListener("success", yT), TT.addEventListener("error", rT)
+         }));
+         return wT.then((wT => {
+           wT instanceof IDBCursor && oT.set(wT, TT)
+         })).catch((() => {})), WT.set(wT, TT), wT
+ ... (4 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L206-L217` → after: `L104-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L104-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/319.js#L104-L117) · [Before (L206-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/319.js#L206-L217)

```diff
-     function Xx(xx) {
-       return {
-         isError: !1,
-         name: xx.achName,
-         urlId: xx.achUrlId,
-         ranks: [],
-         cosmetics: {},
-         nameColour: Gx.b,
-         location: {
-           status: "offline"
-         }
-       }
+     function fT(TT, wT) {
+       if (!(TT instanceof IDBDatabase) || wT in TT || "string" !== typeof wT) return;
+       if (uT.get(wT)) return uT.get(wT);
+       const NT = wT.replace(/FromIndex$/, ""),
+         dT = wT !== NT,
+         yT = MT.includes(NT);
+       if (!(NT in (dT ? IDBIndex : IDBObjectStore).prototype) || !yT && !DT.includes(NT)) return;
+       const rT = async function(TT) {
+         const wT = this.transaction(TT, yT ? "readwrite" : "readonly");
+         let rT = wT.store;
+         for (var xT = arguments.length, YT = new Array(xT > 1 ? xT - 1 : 0), GT = 1; GT < xT; GT++) YT[GT - 1] = arguments[GT];
+         return dT && (rT = rT.index(YT.shift())), (await Promise.all([rT[NT](...YT), yT && wT.done]))[0]
+       };
+       return uT.set(wT, rT), rT
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L219-L223` → after: `L119-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L119-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/319.js#L119-L138) · [Before (L219-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/319.js#L219-L223)

```diff
-     var qx = Hx(42541),
-       gx = Hx(42549),
-       Vx = Hx(42558),
-       Ix = Hx(42560),
-       lx = Hx(1475);
+     BT = (TT => ({
+       ...TT,
+       get: (wT, NT, dT) => fT(wT, NT) || TT.get(wT, NT, dT),
+       has: (wT, NT) => !!fT(wT, NT) || TT.has(wT, NT)
+     }))(BT);
+     const kT = "@firebase/installations",
+       XT = "0.6.4",
+       UT = 1e4,
+       lT = `w:${XT}`,
+       bT = "FIS_v2",
+       gT = 36e5,
+       eT = {
+         "missing-app-config-values": 'Missing App configuration value: "{$valueName}"',
+         "not-registered": "Firebase Installation is not registered.",
+         "installation-not-found": "Firebase Installation not found.",
+         "request-failed": '{$requestName} request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"',
+ ... (4 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L226-L339` → after: `L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/319.js#L141) · [Before (L226-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/319.js#L226-L339)

```diff
-       let {
-         badge: Ex,
-         snapshot: Hx,
-         context: rx,
-         shownKey: Bx,
-         onShowTier: Zx,
-         onClose: Yx,
-         nowMs: Gx
-       } = xx;
-       const {
-         t: ux,
-         selectedLanguage: ax
-       } = (0, ox.J)(), Rx = (0, Tx.y)(Ex, Bx), tx = (0, Tx.u)(Ex, Rx), Ax = null === Rx.unlockedAt, bx = (0, hx.g)(ux, Rx), Qx = Ax ? Rx : Ex.next, nx = null === Qx || null === Qx.countsIn || Qx.hidden ? null : (0, hx.e)(ux, Qx.countsIn, Qx.scope, Qx.countsInMaxPerMinute), Dx = r … [truncated]
-         after: yx
-       } = (0, cx.h)(gx, "y", Rx.key), ex = (0, Kx.useRef)(!0);
-       return (0, Kx.useEffect)((() => {
- ... (98 more removed lines; see GitHub link above)
+       return TT instanceof rT.i && TT.code.includes("request-failed")
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L344` → after: `L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/319.js#L146) · [Before (L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/319.js#L344)

```diff
-         view: Ex
+         projectId: wT
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L346-L361` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/319.js#L148) · [Before (L346-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/319.js#L346-L361)

```diff
-       const {
-         t: Hx,
-         selectedLanguage: Kx
-       } = (0, ox.J)();
-       return null !== Ex.unlockedAt ? (0, Px.jsx)("span", {
-         className: "AchievementCabinetDetailDate",
-         children: Ex.undated ? Hx("achievements:earned") : Hx("achievements:unlockedOn", {
-           date: (0, hx.c)(Kx.code, Ex.unlockedAt)
-         })
-       }) : Ex.hidden ? (0, Px.jsx)("span", {
-         className: "AchievementCabinetDetailSecret",
-         children: Hx("achievements:secretProgress")
-       }) : Ex.progress && (0, Px.jsx)(Vx.d, {
-         value: Ex.progress.value,
-         target: Ex.progress.target
-       })
+       return `https://firebaseinstallations.googleapis.com/v1/projects/${wT}/installations`
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L365-L413` → after: `L152-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L152-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/319.js#L152-L158) · [Before (L365-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/319.js#L365-L413)

```diff
-       let {
-         view: Ex,
-         next: Hx,
-         onPick: Kx
-       } = xx;
-       const {
-         t: rx,
-         selectedLanguage: Bx
-       } = (0, ox.J)(), fx = null === Ex.unlockedAt, cx = fx ? (0, hx.I)(rx, Bx.code, Ex.xp) : Ex.undated ? rx("achievements:earned") : (0, hx.c)(Bx.code, Ex.unlockedAt);
-       return (0, Px.jsxs)("button", {
-         type: "button",
-         className: vx()("AchievementCabinetTier", (0, dx.f)(Ex.difficulty), {
-           Locked: fx,
-           Next: Hx
-         }),
-         onClick: Kx,
- ... (33 more removed lines; see GitHub link above)
+       return {
+         token: TT.token,
+         requestStatus: 2,
+         expiresIn: (wT = TT.expiresIn, Number(wT.replace("s", "000"))),
+         creationTime: Date.now()
+       };
+       var wT
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L415-L435` → after: `L160-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L160-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/319.js#L160-L166) · [Before (L415-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/319.js#L415-L435)

```diff
- 
-     function Mx(xx) {
-       let {
-         text: Ex
-       } = xx;
-       return (0, Px.jsx)(Yx.g, {
-         delayShow: 0,
-         tapToggles: !0,
-         edgeGap: 8,
-         tooltipInner: (0, Px.jsx)("div", {
-           className: "CircleInfoTooltip",
-           children: Ex
-         }),
-         children: (0, Px.jsx)("button", {
-           type: "button",
-           className: "AchievementCabinetDetailCountsIn",
- ... (5 more removed lines; see GitHub link above)
+     async function KT(TT, wT) {
+       const NT = (await wT.json()).error;
+       return LT.create("request-failed", {
+         requestName: TT,
+         serverCode: NT.code,
+         serverMessage: NT.message,
+         serverStatus: NT.status
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L441-L443` → after: `L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/319.js#L172) · [Before (L441-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/319.js#L441-L443)

```diff
-         badge: Ex,
-         snapshot: Hx,
-         save: rx
+         apiKey: wT
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L445-L471` → after: `L174-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L174-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/319.js#L174-L177) · [Before (L445-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/319.js#L445-L471)

```diff
-       const {
-         t: vx
-       } = (0, ox.J)(), [cx, px] = (0, Kx.useState)(!1), hx = (0, gx.e)(), [Zx, Sx] = (0, Kx.useState)(null), dx = xx => (0, Tx.e)(Ex, xx), Gx = Hx.showcase.some(dx), ux = !Gx && Hx.showcase.length >= Bx.f;
-       return (0, Px.jsxs)(Px.Fragment, {
-         children: [(0, Px.jsx)(Yx.g, {
-           tooltipInner: vx("achievements:showcaseFull"),
-           hideTooltip: !ux,
-           children: (0, Px.jsxs)(jx.ab, {
-             className: "AchievementCabinetDetailAction",
-             active: Gx,
-             disabled: ux || cx || hx,
-             onClick: () => {
-               const xx = Ex.face.key;
-               px(!0), Sx(null), rx(Gx ? Hx.showcase.filter((xx => !dx(xx))) : [...Hx.showcase, xx]).catch((Ex => {
-                 console.warn("Couldn't save the achievement showcase", Ex), Sx(xx)
-               })).finally((() => {
- ... (11 more removed lines; see GitHub link above)
+       return new Headers({
+         "Content-Type": "application/json",
+         Accept: "application/json",
+         "x-goog-api-key": wT
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L475` → after: `L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/319.js#L181) · [Before (L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/319.js#L475)

```diff
-     function ex(xx) {
+     function PT(TT, wT) {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L477-L481` → after: `L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/319.js#L183) · [Before (L477-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/319.js#L477-L481)

```diff
-         groups: Ex,
-         rarities: Hx,
-         picked: Kx,
-         onPick: rx,
-         dragProps: vx
+         refreshToken: NT
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L483-L525` → after: `L185-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L185-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/319.js#L185-L188) · [Before (L483-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/319.js#L483-L525)

```diff
-       const {
-         t: Bx,
-         selectedLanguage: fx
-       } = (0, ox.J)();
-       return (0, Px.jsxs)("section", {
-         className: "AchievementCabinetShelf AchievementCabinetLimitedTime",
-         children: [(0, Px.jsx)("div", {
-           className: "AchievementCabinetShelfLabel",
-           children: (0, Px.jsx)("span", {
-             children: Bx("achievements:limitedTime")
-           })
-         }), Ex.map((xx => {
-           var Ex;
-           let {
-             set: ox,
-             badges: cx
- ... (27 more removed lines; see GitHub link above)
+       const dT = jT(TT);
+       return dT.append("Authorization", function(TT) {
+         return `${bT} ${TT}`
+       }(NT)), dT
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L527-L592` → after: `L190-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L190-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/319.js#L190-L192) · [Before (L527-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/319.js#L527-L592)

```diff
-     var mx = Hx(42562),
-       Lx = Hx(42517),
-       Ox = Hx(42579);
- 
-     function Wx(xx) {
-       let {
-         snapshot: Ex,
-         sets: Hx,
-         onPick: rx,
-         onCreatorGames: Bx
-       } = xx;
-       const {
-         t: fx
-       } = (0, ox.J)(), Tx = (0, Ox.e)(Ex), px = (0, Kx.useRef)(null), Zx = `${Hx.map((xx=>xx.scope)).join()}/${Tx.length>0}`, {
-         before: jx,
-         after: Yx
- ... (50 more removed lines; see GitHub link above)
+     async function qT(TT) {
+       const wT = await TT();
+       return wT.status >= 500 && wT.status < 600 ? TT() : wT
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L596-L614` → after: `L196-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L196-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/319.js#L196-L198) · [Before (L596-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/319.js#L596-L614)

```diff
-       let {
-         direction: Ex,
-         onClick: Hx
-       } = xx;
-       const {
-         t: Kx
-       } = (0, ox.J)();
-       return (0, Px.jsx)("button", {
-         type: "button",
-         className: vx()("AchievementSetPickerArrow", Ex < 0 ? "AchievementSetPickerArrowBefore" : "AchievementSetPickerArrowAfter"),
-         "aria-label": Kx(Ex < 0 ? "achievements:setsBack" : "achievements:setsMore"),
-         "data-pad-ignore": !0,
-         onClick: xx => {
-           Hx(Ex, xx.currentTarget)
-         },
-         children: (0, Px.jsx)(fx.c, {
- ... (3 more removed lines; see GitHub link above)
+       return new Promise((wT => {
+         setTimeout(wT, TT)
+       }))
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L617-L651` → after: `L202-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L202-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/319.js#L202-L214) · [Before (L617-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/319.js#L617-L651)

```diff
-     function zx(xx) {
-       let {
-         name: Ex,
-         count: Hx,
-         toClaim: Kx = 0,
-         mastered: rx,
-         onClick: Bx
-       } = xx;
-       const {
-         t: fx,
-         selectedLanguage: cx
-       } = (0, ox.J)(), Tx = fx("achievements:toClaim", {
-         count: Kx.toLocaleString(cx.code)
-       });
-       return (0, Px.jsxs)("div", {
-         ...(0, jx.hb)({
- ... (19 more removed lines; see GitHub link above)
+     function aT() {
+       try {
+         const TT = new Uint8Array(17);
+         (self.crypto || self.msCrypto).getRandomValues(TT), TT[0] = 112 + TT[0] % 16;
+         const wT = function(TT) {
+           const wT = (NT = TT, btoa(String.fromCharCode(...NT)).replace(/\+/g, "-").replace(/\//g, "_"));
+           var NT;
+           return wT.substr(0, 22)
+         }(TT);
+         return sT.test(wT) ? wT : ""
+       } catch (TT) {
+         return ""
+       }
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L654-L656` → after: `L217-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L217-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/319.js#L217-L218) · [Before (L654-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/319.js#L654-L656)

```diff
-     function Nx(xx, Ex, Hx) {
-       const Kx = [...xx];
-       return Hx < Kx.length ? [Kx[Ex], Kx[Hx]] = [Kx[Hx], Kx[Ex]] : Kx.push(...Kx.splice(Ex, 1)), Kx
+     function pT(TT) {
+       return `${TT.appName}!${TT.appId}`
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L659-L675` → after: `L222-L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L222-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/319.js#L222-L232) · [Before (L659-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/319.js#L659-L675)

```diff
-     function Cx(xx, Ex, Hx) {
-       let Kx;
-       if ("shelf" === Ex.from) {
-         if (null === Ex.badge.face.unlockedAt || "off" === Hx) return null;
-         Kx = function(xx, Ex, Hx) {
-           const Kx = xx.findIndex((xx => (0, Tx.e)(Ex, xx))),
-             rx = [...xx];
-           return -1 !== Kx ? (rx[Kx] = Ex.face.key, Nx(rx, Kx, Hx)) : (Hx < rx.length ? rx[Hx] = Ex.face.key : rx.push(Ex.face.key), rx)
-         }(xx, Ex.badge, Hx)
-       } else {
-         if (Ex.index < 0 || Ex.index >= xx.length) return null;
-         const {
-           index: rx
-         } = Ex;
-         Kx = "off" === Hx ? xx.filter(((xx, Ex) => Ex !== rx)) : Nx(xx, rx, Hx)
-       }
- ... (1 more removed lines; see GitHub link above)
+     function vT(TT, wT) {
+       const NT = pT(TT);
+       JT(NT, wT),
+         function(TT, wT) {
+           const NT = CT();
+           NT && NT.postMessage({
+             key: TT,
+             fid: wT
+           });
+           ZT()
+         }(NT, wT)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L692-L695` → after: `L236-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L236-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/319.js#L236-L238) · [Before (L692-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/319.js#L692-L695)

```diff
-       return {
-         state: xx,
-         effect: Ex
-       }
+       const NT = nT.get(TT);
+       if (NT)
+         for (const dT of NT) dT(wT)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L698-L703` → after: `L242-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L242-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/319.js#L242-L245) · [Before (L698-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/319.js#L698-L703)

```diff
-     function cE(xx) {
-       return fE(BE, "dragging" === xx.phase ? {
-         type: "cancel"
-       } : "pending" === xx.phase ? {
-         type: "release"
-       } : oE)
+     function CT() {
+       return !OT && "BroadcastChannel" in self && (OT = new BroadcastChannel("[Firebase] FID Change"), OT.onmessage = TT => {
+         JT(TT.data.key, TT.data.fid)
+       }), OT
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L706-L707` → after: `L248-L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L248-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/319.js#L248-L249) · [Before (L706-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/319.js#L706-L707)

```diff
-     function TE(xx, Ex, Hx) {
-       return Math.hypot(Ex - xx.startX, Hx - xx.startY) > xE
+     function ZT() {
+       0 === nT.size && OT && (OT.close(), OT = null)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L710-L711` → after: `L254-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L254-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/319.js#L254-L273) · [Before (L710-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/319.js#L710-L711)

```diff
-     function pE(xx) {
-       return String(xx)
+     function QT() {
+       return tT || (tT = function(TT, wT) {
+         let {
+           blocked: NT,
+           upgrade: dT,
+           blocking: yT,
+           terminated: rT
+         } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+         const xT = indexedDB.open(TT, wT),
+           YT = ST(xT);
+         return dT && xT.addEventListener("upgradeneeded", (TT => {
+           dT(ST(xT.result), TT.oldVersion, TT.newVersion, ST(xT.transaction))
+         })), NT && xT.addEventListener("blocked", (() => NT())), YT.then((TT => {
+           rT && TT.addEventListener("close", (() => rT())), yT && TT.addEventListener("versionchange", (() => yT()))
+         })).catch((() => {})), YT
+       }("firebase-installations-database", 1, {
+ ... (4 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L713-L719` → after: `L275-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L275-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/319.js#L275-L280) · [Before (L713-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/319.js#L713-L719)

```diff
-     var hE = Hx(11604);
-     const PE = 600,
-       ZE = 150;
- 
-     function jE(xx, Ex) {
-       var Hx, Kx, rx;
-       return "off" === (rx = null === (Hx = document.elementFromPoint(xx, Ex)) || void 0 === Hx || null === (Kx = Hx.closest(`[${vE}]`)) || void 0 === Kx ? void 0 : Kx.getAttribute(vE)) || "row" === rx ? rx : null !== rx && void 0 !== rx && /^\d+$/.test(rx) ? Number(rx) : null
+     async function HT(TT, wT) {
+       const NT = pT(TT),
+         dT = (await QT()).transaction(IT, "readwrite"),
+         yT = dT.objectStore(IT),
+         rT = await yT.get(NT);
+       return await yT.put(wT, NT), await dT.done, rT && rT.fid === wT.fid || vT(TT, wT.fid), wT
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L721-L731` → after: `L282-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L282-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/319.js#L282-L285) · [Before (L721-L731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/319.js#L721-L731)

```diff
- 
-     function YE(xx) {
-       const Ex = new AbortController;
-       window.addEventListener("click", (Hx => {
-         Hx.target instanceof Node && xx.contains(Hx.target) && (Hx.preventDefault(), Hx.stopPropagation()), Ex.abort()
-       }), {
-         capture: !0,
-         signal: Ex.signal
-       }), setTimeout((() => {
-         Ex.abort()
-       }), PE)
+     async function Tw(TT) {
+       const wT = pT(TT),
+         NT = (await QT()).transaction(IT, "readwrite");
+       await NT.objectStore(IT).delete(wT), await NT.done
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L733-L804` → after: `L287-L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L287-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/319.js#L287-L307) · [Before (L733-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/319.js#L733-L804)

```diff
- 
-     function SE(xx, Ex, Hx, Kx, rx, vx, Bx) {
-       let ox, fx = BE,
-         cx = 0,
-         Tx = 0,
-         px = null,
-         hx = {
-           x: xx.clientX,
-           y: xx.clientY
-         },
-         Px = !1,
-         Zx = !1;
-       const jx = new AbortController,
-         Yx = xx.target instanceof Node && xx.target !== Ex ? xx.target : null;
-       null === Yx || void 0 === Yx || Yx.addEventListener("touchmove", rx, {
-         passive: !1,
- ... (56 more removed lines; see GitHub link above)
+     async function ww(TT, wT) {
+       const NT = pT(TT),
+         dT = (await QT()).transaction(IT, "readwrite"),
+         yT = dT.objectStore(IT),
+         rT = await yT.get(NT),
+         xT = wT(rT);
+       return void 0 === xT ? await yT.delete(NT) : await yT.put(xT, NT), await dT.done, !xT || rT && rT.fid === xT.fid || vT(TT, xT.fid), xT
+     }
+     async function Nw(TT) {
+       let wT;
+       const NT = await ww(TT.appConfig, (NT => {
+         const dT = function(TT) {
+             const wT = TT || {
+               fid: aT(),
+               registrationStatus: 0
+             };
+ ... (5 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L806-L812` → after: `L309-L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L309-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/319.js#L309-L310) · [Before (L806-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/319.js#L806-L812)

```diff
-                   height: vx.height,
-                   moveTo: (xx, Ex) => {
-                     rx.style.transform = `translate(${xx-vx.left-vx.width/2}px, ${Ex-vx.top-vx.height/2}px)`
-                   },
-                   remove: () => {
-                     rx.remove()
-                   }
+                   installationEntry: wT,
+                   registrationPromise: Promise.reject(LT.create("app-offline"))
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L854-L876` → after: `L313-L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L313-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/319.js#L313-L369) · [Before (L854-L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/319.js#L854-L876)

```diff
-               case "pointerDown":
-                 return "idle" === xx.phase || Ex.pointerId === xx.pointerId ? fE(xx, oE) : cE(xx);
-               case "move": {
-                 if ("idle" === xx.phase || Ex.pointerId !== xx.pointerId) return fE(xx, oE);
-                 const {
-                   x: Hx,
-                   y: Kx
-                 } = Ex;
-                 if ("pending" === xx.phase) return TE(xx, Hx, Kx) ? cE(xx) : fE({
-                   ...xx,
-                   x: Hx,
-                   y: Kx
-                 }, oE);
-                 const rx = xx.moved || TE(xx, Hx, Kx);
-                 return fE({
-                   ...xx,
- ... (7 more removed lines; see GitHub link above)
+               const NT = {
+                   fid: wT.fid,
+                   registrationStatus: 1,
+                   registrationTime: Date.now()
+                 },
+                 dT = async function(TT, wT) {
+                   try {
+                     const NT = await async function(TT, wT) {
+                       let {
+                         appConfig: NT,
+                         heartbeatServiceProvider: dT
+                       } = TT, {
+                         fid: yT
+                       } = wT;
+                       const rT = iT(NT),
+                         xT = jT(NT),
+ ... (41 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L878-L901` → after: `L371-L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L371-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/319.js#L371-L376) · [Before (L878-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/319.js#L878-L901)

```diff
-               case "hold":
-                 return "pending" !== xx.phase ? fE(xx, oE) : fE({
-                   phase: "dragging",
-                   pointerId: xx.pointerId,
-                   startX: xx.startX,
-                   startY: xx.startY,
-                   moved: !1
-                 }, {
-                   type: "pickUp",
-                   x: xx.x,
-                   y: xx.y
-                 });
-               case "up":
-                 return "idle" === xx.phase || Ex.pointerId !== xx.pointerId ? fE(xx, oE) : "pending" === xx.phase ? fE(BE, {
-                   type: "release"
-                 }) : fE(BE, xx.moved || TE(xx, Ex.x, Ex.y) ? {
- ... (8 more removed lines; see GitHub link above)
+             }
+             return 1 === wT.registrationStatus ? {
+               installationEntry: wT,
+               registrationPromise: dw(TT)
+             } : {
+               installationEntry: wT
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L904-L966` → after: `L379-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L379-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/319.js#L379-L385) · [Before (L904-L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/319.js#L904-L966)

```diff
-           fx = Ex.state, ax(Ex.effect)
-         },
-         {
-           signal: tx
-         } = jx;
-       return window.addEventListener("pointerdown", (xx => {
-         Rx({
-           type: "pointerDown",
-           pointerId: xx.pointerId
-         })
-       }), {
-         capture: !0,
-         signal: tx
-       }), window.addEventListener("pointermove", (xx => {
-         Rx({
-           type: "move",
- ... (47 more removed lines; see GitHub link above)
+         return wT = yT.registrationPromise, yT.installationEntry
+       }));
+       return "" === NT.fid ? {
+         installationEntry: await wT
+       } : {
+         installationEntry: NT,
+         registrationPromise: wT
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L969-L1115` → after: `L388-L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L388-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/319.js#L388-L396) · [Before (L969-L1115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/319.js#L969-L1115)

```diff
- 
-     function dE(xx, Ex, Hx) {
-       const [rx, vx] = (0, Kx.useState)(null), [Bx, ox] = (0, Kx.useState)(null), [fx, cx] = (0, Kx.useState)((() => window.matchMedia("(pointer: fine)").matches)), Tx = (0, Kx.useRef)(void 0), px = () => {
-         clearTimeout(Tx.current), vx(null), ox(null)
-       }, hx = function(xx, Ex) {
-         const Hx = (0, Kx.useRef)(Ex);
-         Hx.current = Ex;
-         const rx = (0, Kx.useRef)(null),
-           vx = (0, Kx.useCallback)((() => {
-             var xx;
-             null === (xx = rx.current) || void 0 === xx || xx.dispatch({
-               type: "cancel"
-             })
-           }), []);
-         (0, Kx.useEffect)((() => vx), [vx]);
-         const Bx = (0, Kx.useRef)({
- ... (131 more removed lines; see GitHub link above)
+     async function dw(TT) {
+       let wT = await yw(TT.appConfig);
+       for (; 1 === wT.registrationStatus;) await zT(100), wT = await yw(TT.appConfig);
+       if (0 === wT.registrationStatus) {
+         const {
+           installationEntry: wT,
+           registrationPromise: NT
+         } = await Nw(TT);
+         return NT || wT
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1122-L1123` → after: `L401-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L401-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/319.js#L401-L405) · [Before (L1122-L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/319.js#L1122-L1123)

```diff
-     function RE(xx, Ex) {
-       return Ex.offsetHeight + (parseFloat(getComputedStyle(xx).rowGap) || 0)
+     function yw(TT) {
+       return ww(TT, (TT => {
+         if (!TT) throw LT.create("installation-not-found");
+         return rw(TT)
+       }))
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1128-L1130` → after: `L417-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L417-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/319.js#L417-L418) · [Before (L1128-L1130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/319.js#L1128-L1130)

```diff
-         snapshot: Ex,
-         context: Hx,
-         openOnKey: rx = null
+         appConfig: NT,
+         heartbeatServiceProvider: dT
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1132-L1260` → after: `L420-L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L420-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/319.js#L420-L428) · [Before (L1132-L1260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/319.js#L1132-L1260)

```diff
-       const {
-         t: jx,
-         selectedLanguage: Yx
-       } = (0, ox.J)(), [Sx, dx] = (0, Kx.useState)(null), Gx = (0, Kx.useRef)(new Map), ux = (0, Kx.useRef)(null), ax = (0, Kx.useRef)(null), Rx = (0, Kx.useRef)(null), tx = (0, Kx.useRef)(null), Ax = (0, Kx.useRef)(null), bx = (0, qx.r)(Ex.shown.sets), Qx = (0, Kx.useMemo)((() = … [truncated]
-         const [Hx, rx] = (0, Kx.useState)(null), vx = Ex && !1 !== Hx, {
-           cabinet: Bx,
-           column: ox,
-           showcase: fx,
-           shelves: cx
-         } = xx;
-         (0, Kx.useLayoutEffect)((() => {
-           const xx = Bx.current,
-             Ex = ox.current,
-             Hx = fx.current;
-           if (null === xx || null === Ex || null === Hx) return;
-           const Kx = () => {
- ... (113 more removed lines; see GitHub link above)
+       const yT = function(TT, wT) {
+           let {
+             fid: NT
+           } = wT;
+           return `${iT(TT)}/${NT}/authTokens:generate`
+         }(NT, wT),
+         rT = PT(NT, wT),
+         xT = dT.getImmediate({
+           optional: !0
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1262-L1284` → after: `L430-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L430-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/319.js#L430-L437) · [Before (L1262-L1284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/319.js#L1262-L1284)

```diff
-       return (0, Px.jsxs)("div", {
-         ref: Ax,
-         className: vx()("AchievementCabinetView", {
-           SheetOpen: zx && null !== EE
-         }),
-         children: [(0, Px.jsx)(Wx, {
-           snapshot: Ex,
-           sets: Qx,
-           onPick: xx => {
-             var Ex, Hx, Kx;
-             const rx = kx.find((Ex => Ex.set.scope === xx)).badges,
-               vx = null !== (Ex = (0, Tx.p)(rx)) && void 0 !== Ex ? Ex : null === (Hx = rx[0]) || void 0 === Hx ? void 0 : Hx.key;
-             vx && (dx(vx), ix(null)), Nx(!1), null === (Kx = Gx.current.get(xx)) || void 0 === Kx || Kx.scrollIntoView({
-               block: "start",
-               behavior: "smooth"
-             })
- ... (7 more removed lines; see GitHub link above)
+       if (xT) {
+         const TT = await xT.getHeartbeatsHeader();
+         TT && rT.append("x-firebase-client", TT)
+       }
+       const YT = {
+           installation: {
+             sdkVersion: lT,
+             appId: NT.appId
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1286-L1377` → after: `L439-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L439-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/319.js#L439-L449) · [Before (L1286-L1377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/319.js#L1286-L1377)

```diff
-         }), (0, Px.jsxs)("div", {
-           className: "AchievementCabinetPanes",
-           children: [(0, Px.jsxs)("div", {
-             ...Ux.off(),
-             ref: Rx,
-             className: "AchievementCabinetShelvesColumn",
-             children: [Dx && KE, (0, Px.jsxs)("div", {
-               ref: ax,
-               className: vx()("AchievementCabinetShelves", {
-                 MoreBelow: Xx
-               }),
-               children: [!Dx && KE, kx.map((xx => {
-                 let {
-                   set: Kx,
-                   badges: rx,
-                   mastered: vx,
- ... (76 more removed lines; see GitHub link above)
+         },
+         GT = {
+           method: "POST",
+           headers: rT,
+           body: JSON.stringify(YT)
+         },
+         oT = await qT((() => fetch(yT, GT)));
+       if (oT.ok) {
+         return cT(await oT.json())
+       }
+       throw await KT("Generate Auth Token", oT)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1379-L1403` → after: `L451-L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L451-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/319.js#L451-L497) · [Before (L1379-L1403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/319.js#L1379-L1403)

```diff
-   },
-   42520: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       e: () => px,
-       g: () => Tx,
-       j: () => cx
-     });
-     var Kx = Hx(76),
-       rx = Hx(1391),
-       vx = Hx(1772),
-       Bx = Hx(42513),
-       ox = Hx(40225),
-       fx = Hx(1482);
- 
-     function cx(xx) {
-       const [Ex, Hx] = (0, Kx.useState)(null), [rx, vx] = (0, Kx.useState)(null);
- ... (9 more removed lines; see GitHub link above)
+     async function Yw(TT) {
+       let wT, NT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+       const dT = await ww(TT.appConfig, (dT => {
+         if (!ow(dT)) throw LT.create("not-registered");
+         const yT = dT.authToken;
+         if (!NT && function(TT) {
+             return 2 === TT.requestStatus && ! function(TT) {
+               const wT = Date.now();
+               return wT < TT.creationTime || TT.creationTime + TT.expiresIn < wT + gT
+             }(TT)
+           }(yT)) return dT;
+         if (1 === yT.requestStatus) return wT = async function(TT, wT) {
+           let NT = await Gw(TT.appConfig);
+           for (; 1 === NT.authToken.requestStatus;) await zT(100), NT = await Gw(TT.appConfig);
+           const dT = NT.authToken;
+           return 0 === dT.requestStatus ? Yw(TT, wT) : dT
+ ... (31 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1405` → after: `L499-L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L499-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/319.js#L499-L500) · [Before (L1405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/319.js#L1405)

```diff
-       }
+       }));
+       return wT ? await wT : dT.authToken
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1409-L1437` → after: `L504-L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L504-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/319.js#L504-L513) · [Before (L1409-L1437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/319.js#L1409-L1437)

```diff
-       let {
-         badge: Ex,
-         claims: Hx,
-         className: Kx,
-         failedClassName: Tx
-       } = xx;
-       const {
-         t: px,
-         selectedLanguage: hx
-       } = (0, rx.J)(), Px = cx(Ex.key), Zx = (0, Bx.k)(Ex);
-       return Zx ? Zx.here ? (0, fx.jsxs)(fx.Fragment, {
-         children: [(0, fx.jsx)(vx.m, {
-           className: Kx,
-           disabled: Px.claiming,
-           onClick: () => {
-             Px.send((() => Hx.claim(Zx.keys)))
- ... (13 more removed lines; see GitHub link above)
+       return ww(TT, (TT => {
+         if (!ow(TT)) throw LT.create("not-registered");
+         const wT = TT.authToken;
+         return 1 === (NT = wT).requestStatus && NT.requestTime + UT < Date.now() ? Object.assign(Object.assign({}, TT), {
+           authToken: {
+             requestStatus: 0
+           }
+         }) : TT;
+         var NT
+       }))
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1441-L1469` → after: `L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/319.js#L517) · [Before (L1441-L1469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/319.js#L1441-L1469)

```diff
-       let {
-         snapshot: Ex,
-         claims: Hx,
-         className: Kx,
-         failedClassName: Bx
-       } = xx;
-       const {
-         t: ox,
-         selectedLanguage: Tx
-       } = (0, rx.J)(), px = cx("all"), hx = Ex.claimable.length;
-       return 0 === hx ? null : (0, fx.jsxs)(fx.Fragment, {
-         children: [(0, fx.jsx)(vx.m, {
-           className: Kx,
-           disabled: px.claiming,
-           analyticsClick: {
-             id: "achievements.claim_all",
- ... (13 more removed lines; see GitHub link above)
+       return void 0 !== TT && 2 === TT.registrationStatus
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1471-L1496` → after: `L519-L528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L519-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/319.js#L519-L528) · [Before (L1471-L1496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/319.js#L1471-L1496)

```diff
-   },
-   42562: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       c: () => Zx,
-       e: () => hx
-     });
-     Hx(42570);
-     var Kx = Hx(1311),
-       rx = Hx.n(Kx),
-       vx = Hx(1391),
-       Bx = Hx(1475),
-       ox = Hx(40215),
-       fx = Hx(42558),
-       cx = Hx(40225),
-       Tx = Hx(42579),
-       px = Hx(1482);
- ... (10 more removed lines; see GitHub link above)
+     async function Vw(TT) {
+       let wT = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+       const NT = TT;
+       await async function(TT) {
+         const {
+           registrationPromise: wT
+         } = await Nw(TT);
+         wT && await wT
+       }(NT);
+       return (await Yw(NT, wT)).token
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1500-L1533` → after: `L532-L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L532-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/319.js#L532-L533) · [Before (L1500-L1533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/319.js#L1500-L1533)

```diff
-       let {
-         snapshot: Ex
-       } = xx;
-       const {
-         t: Hx,
-         selectedLanguage: Kx
-       } = (0, vx.J)(), Bx = Kx.code, ox = (0, Tx.e)(Ex);
-       return (0, px.jsxs)("div", {
-         className: "AchievementCreatorGames",
-         children: [(0, px.jsx)("p", {
-           className: "AchievementCreatorGamesNotice",
-           children: 0 === ox.length ? Hx("achievements:creatorGamesEmpty") : Hx("achievements:creatorGamesNotice")
-         }), ox.map((xx => (0, px.jsxs)("section", {
-           className: rx()("AchievementCreatorGame", {
-             Current: xx.current
-           }),
- ... (18 more removed lines; see GitHub link above)
+       return LT.create("missing-app-config-values", {
+         valueName: TT
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1538-L1552` → after: `L595-L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L595-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/319.js#L595-L601) · [Before (L1538-L1552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/319.js#L1538-L1552)

```diff
-       let {
-         snapshot: Ex
-       } = xx;
-       const {
-         t: Hx
-       } = (0, vx.J)();
-       return 0 === (0, Tx.e)(Ex).length ? null : (0, px.jsxs)("section", {
-         className: "AchievementCreatorGamesSection",
-         children: [(0, px.jsx)("h3", {
-           className: "AchievementCreatorGamesSectionTitle",
-           children: Hx("achievements:creatorGames")
-         }), (0, px.jsx)(Px, {
-           snapshot: Ex
-         })]
-       })
+       if (!TT.startsWith(Rw)) {
+         const wT = Dw.create("invalid-gtag-resource", {
+           gtagURL: TT
+         });
+         return Sw.warn(wT.message), ""
+       }
+       return TT
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1556-L1594` → after: `L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/319.js#L605) · [Before (L1556-L1594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/319.js#L1556-L1594)

```diff
-       let {
-         view: Ex
-       } = xx;
-       const {
-         t: Hx,
-         selectedLanguage: Kx
-       } = (0, vx.J)(), Tx = null === Ex.unlockedAt;
-       return (0, px.jsxs)(Bx.b, {
-         level: 2,
-         surface: Tx ? "panel" : "card",
-         className: rx()("AchievementRow", {
-           Locked: Tx
-         }),
-         children: [(0, px.jsx)(ox.e, {
-           className: "AchievementRowIcon",
-           scope: Ex.scope,
- ... (23 more removed lines; see GitHub link above)
+       return Promise.all(TT.map((TT => TT.catch((TT => TT)))))
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1609-L1627` → after: `L608-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L608-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/319.js#L608-L613) · [Before (L1609-L1627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/319.js#L1609-L1627)

```diff
-     function Tx(xx) {
-       let {
-         level: Ex,
-         totalXp: Hx,
-         wide: Kx = !1
-       } = xx;
-       const {
-         t: Tx,
-         selectedLanguage: px
-       } = (0, Bx.J)();
-       if (!vx.e) return null;
-       const hx = px.code,
-         Px = (0, fx.K)(Tx, hx, Ex);
-       let Zx;
-       return Kx ? Zx = Px : void 0 !== Hx && (Zx = Tx("achievements:xp", {
-         xp: Hx.toLocaleString(hx)
- ... (3 more removed lines; see GitHub link above)
+     function fw(TT, wT) {
+       const NT = function(TT, wT) {
+           let NT;
+           return window.trustedTypes && (NT = window.trustedTypes.createPolicy(TT, wT)), NT
+         }("firebase-js-sdk-policy", {
+           createScriptURL: Mw
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1629-L1647` → after: `L615-L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L615-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/319.js#L615-L645) · [Before (L1629-L1647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/319.js#L1629-L1647)

```diff
-         title: Px,
-         children: [(0, cx.jsxs)("span", {
-           className: "AchievementLevelChipBadge",
-           style: {
-             color: (0, vx.f)(Ex.level)
-           },
-           children: [(0, cx.jsx)(ox.c, {
-             name: "trophy"
-           }), Tx("achievements:accountLevel", {
-             level: Ex.level.toLocaleString(hx)
-           })]
-         }), (Kx || void 0 !== Zx) && (0, cx.jsxs)("span", {
-           className: "AchievementLevelChipBody",
-           children: [Kx && (0, cx.jsx)("span", {
-             className: "AchievementLevelChipBar",
-             children: (0, cx.jsx)("span", {
- ... (3 more removed lines; see GitHub link above)
+         dT = document.createElement("script"),
+         yT = `${Rw}?l=${TT}&id=${wT}`;
+       dT.src = NT ? null === NT || void 0 === NT ? void 0 : NT.createScriptURL(yT) : yT, dT.async = !0, document.head.appendChild(dT)
+     }
+ 
+     function kw(TT, wT, NT, dT) {
+       return async function(yT) {
+         try {
+           for (var rT = arguments.length, xT = new Array(rT > 1 ? rT - 1 : 0), YT = 1; YT < rT; YT++) xT[YT - 1] = arguments[YT];
+           if ("event" === yT) {
+             const [dT, yT] = xT;
+             await async function(TT, wT, NT, dT, yT) {
+               try {
+                 let rT = [];
+                 if (yT && yT.send_to) {
+                   let TT = yT.send_to;
+ ... (15 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1649-L1654` → after: `L647-L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L647-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/319.js#L647-L698) · [Before (L1649-L1654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/319.js#L1649-L1654)

```diff
-             })
-           }), void 0 !== Zx && (0, cx.jsx)("span", {
-             className: "AchievementLevelChipText",
-             children: Zx
-           })]
-         })]
+             }(TT, wT, NT, dT, yT)
+           } else if ("config" === yT) {
+             const [yT, rT] = xT;
+             await async function(TT, wT, NT, dT, yT, rT) {
+               const xT = dT[yT];
+               try {
+                 if (xT) await wT[xT];
+                 else {
+                   const TT = (await uw(NT)).find((TT => TT.measurementId === yT));
+                   TT && await wT[TT.appId]
+                 }
+               } catch (YT) {
+                 Sw.error(YT)
+               }
+               TT("config", yT, rT)
+             }(TT, wT, NT, dT, yT, rT)
+ ... (36 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1668-L1669` → after: `L702-L739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L702-L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/319.js#L702-L739) · [Before (L1668-L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/319.js#L1668-L1669)

```diff
-       const Ex = await vx.userContextManager.getCurrentUserContext(),
-         Hx = [];
+       let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Xw,
+         NT = arguments.length > 2 ? arguments[2] : void 0;
+       const {
+         appId: dT,
+         apiKey: yT,
+         measurementId: rT
+       } = TT.options;
+       if (!dT) throw Dw.create("no-app-id");
+       if (!yT) {
+         if (rT) return {
+           measurementId: rT,
+           appId: dT
+         };
+         throw Dw.create("no-api-key")
+       }
+       const xT = wT.getThrottleMetadata(dT) || {
+ ... (22 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1671-L1684` → after: `L741-L779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L741-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/319.js#L741-L779) · [Before (L1671-L1684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/319.js#L1671-L1684)

```diff
-         for (let vx = 0; vx < xx.length; vx += Kx) {
-           const ox = {
-               achKeys: xx.slice(vx, vx + Kx)
-             },
-             fx = await rx.d.makeSocialApiRequest("/social/claim-achievements", Ex, ox, {
-               retries: 0
-             });
-           if (Hx.push(...fx.achClaimed), fx.achPass) {
-             const {
-               achPassSeasonId: xx,
-               achPassXp: Hx,
-               achPassGainedXp: Kx
-             } = fx.achPass;
-             Bx.c.noteClaimedXp(Ex, xx, Hx, Kx)
+         await
+         function(TT, wT) {
+           return new Promise(((NT, dT) => {
+             const yT = Math.max(wT - Date.now(), 0),
+               rT = setTimeout(NT, yT);
+             TT.addEventListener((() => {
+               clearTimeout(rT), dT(Dw.create("fetch-throttle", {
+                 throttleEndTimeMillis: wT
+               }))
+             }))
+           }))
+         }(NT, dT)
+       } catch (VT) {
+         if (oT) return Sw.warn(`Timed out fetching this Firebase app's measurement ID from the server. Falling back to the measurement ID ${oT} provided in the "measurementId" field in the local Firebase config. [${null===VT||void 0===VT?void 0:VT.message}]`), {
+           appId: GT,
+           measurementId: oT
+ ... (23 more added lines; see GitHub link above)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1687-L1688` → after: `L797-L802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L797-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/319.js#L797-L802) · [Before (L1687-L1688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/319.js#L1687-L1688)

```diff
-       } finally {
-         (0, ox.f)()
+         const dT = 503 === Number(null === (YT = null === wT || void 0 === wT ? void 0 : wT.customData) || void 0 === YT ? void 0 : YT.httpStatus) ? (0, rT.t)(yT, xT.intervalMillis, 30) : (0, rT.t)(yT, xT.intervalMillis),
+           hT = {
+             throttleEndTimeMillis: Date.now() + dT,
+             backoffCount: yT + 1
+           };
+         return xT.setThrottleMetadata(GT, hT), Sw.debug(`Calling attemptFetch again in ${dT} millis`), bw(TT, hT, NT, xT)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1692-L1703` → after: `L805-L816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L805-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/319.js#L805-L816) · [Before (L1692-L1703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/319.js#L1692-L1703)

```diff
-   },
-   42549: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       d: () => px,
-       e: () => Tx
-     });
-     var Kx = Hx(76),
-       rx = Hx(1834),
-       vx = Hx(1331),
-       Bx = Hx(40234);
-     let ox = 0;
-     const fx = new Set;
+     class gw {
+       constructor() {
+         this.listeners = []
+       }
+       addEventListener(TT) {
+         this.listeners.push(TT)
+       }
+       abort() {
+         this.listeners.forEach((TT => TT()))
+       }
+     }
+     let ew, Lw;
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1706-L1707` → after: `L819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/319.js#L819) · [Before (L1706-L1707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/319.js#L1706-L1707)

```diff
-       ox = xx;
-       for (const Ex of fx) Ex()
+       Lw = TT
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1710-L1717` → after: `L822-L840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L822-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/319.js#L822-L840) · [Before (L1710-L1717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/319.js#L1710-L1717)

```diff
-     function Tx() {
-       const [xx, Ex] = (0, Kx.useState)(ox > 0);
-       return (0, Kx.useEffect)((() => {
-         const xx = () => {
-           Ex(ox > 0)
-         };
-         return xx(), fx.add(xx), () => {
-           fx.delete(xx)
+     function iw(TT) {
+       ew = TT
+     }
+     async function Kw(TT, wT, NT, dT, yT, xT, YT) {
+       var GT;
+       const oT = lw(TT);
+       oT.then((wT => {
+         NT[wT.measurementId] = wT.appId, TT.options.measurementId && wT.measurementId !== TT.options.measurementId && Sw.warn(`The measurement ID in the local Firebase config (${TT.options.measurementId}) does not match the measurement ID fetched from the server (${wT.measurement … [truncated]
+       })).catch((TT => Sw.error(TT))), wT.push(oT);
+       const VT = async function() {
+         if (!(0, rT.X)()) return Sw.warn(Dw.create("indexeddb-unavailable", {
+           errorInfo: "IndexedDB is not available in this environment."
+         }).message), !1;
+         try {
+           await (0, rT.db)()
+         } catch (TT) {
+ ... (3 more added lines; see GitHub link above)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1719` → after: `L842-L851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L842-L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/319.js#L842-L851) · [Before (L1719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/319.js#L1719)

```diff
-       }), []), xx
+         return !0
+       }().then((TT => TT ? dT.getId() : void 0)), [hT, mT] = await Promise.all([oT, VT]);
+       (function(TT) {
+         const wT = window.document.getElementsByTagName("script");
+         for (const NT of Object.values(wT))
+           if (NT.src && NT.src.includes(Rw) && NT.src.includes(TT)) return NT;
+         return null
+       })(xT) || fw(xT, hT.measurementId), Lw && (yT("consent", "default", Lw), Ew(void 0)), yT("js", new Date);
+       const WT = null !== (GT = null === YT || void 0 === YT ? void 0 : YT.config) && void 0 !== GT ? GT : {};
+       return WT.origin = "firebase", WT.update = !0, null != mT && (WT.firebase_id = mT), yT("config", hT.measurementId, WT), ew && (yT("set", ew), iw(void 0)), hT.measurementId
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1721-L1732` → after: `L853-L855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L853-L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/319.js#L853-L855) · [Before (L1721-L1732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/319.js#L1721-L1732)

```diff
-     async function px(xx) {
-       cx(ox + 1);
-       try {
-         const Ex = {
-             achKeys: [...xx]
-           },
-           Hx = await rx.d.makeSocialApiRequest("/social/set-achievement-showcase", await vx.userContextManager.getCurrentUserContext(), Ex, {
-             retries: 0
-           });
-         return (0, Bx.f)(), Hx.achShowcase
-       } finally {
-         cx(ox - 1)
+     class jw {
+       constructor(TT) {
+         this.app = TT
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1734-L1747` → after: `L857-L858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L857-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/319.js#L857-L858) · [Before (L1734-L1747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/319.js#L1734-L1747)

```diff
-     }
-   },
-   42579: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       d: () => Bx,
-       e: () => vx
-     });
-     var Kx = Hx(4199);
- 
-     function rx(xx, Ex) {
-       let Hx = 0;
-       for (const vx in xx.unlocks) {
-         var rx;
-         (null === (rx = (0, Kx.i)(vx)) || void 0 === rx ? void 0 : rx.scope) === Ex && Hx++
+       _delete() {
+         return delete Pw[this.app.options.appId], Promise.resolve()
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1753-L1756` → after: `L869-L897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L869-L897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/319.js#L869-L897) · [Before (L1753-L1756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/319.js#L1753-L1756)

```diff
-       const {
-         creatorSet: Ex
-       } = xx, Hx = [];
-       if (Ex) {
+       if (vw) throw Dw.create("already-initialized");
+       TT.dataLayerName && (pw = TT.dataLayerName), TT.gtagName && (nw = TT.gtagName)
+     }
+ 
+     function Ow(TT, wT, NT) {
+       ! function() {
+         const TT = [];
+         if ((0, rT.Q)() && TT.push("This is a browser extension environment."), (0, rT.m)() || TT.push("Cookies are not available."), TT.length > 0) {
+           const wT = TT.map(((TT, wT) => `(${wT+1}) ${TT}`)).join(" "),
+             NT = Dw.create("invalid-analytics-context", {
+               errorInfo: wT
+             });
+           Sw.warn(NT.message)
+         }
+       }();
+       const dT = TT.options.appId;
+ ... (13 more added lines; see GitHub link above)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1758-L1774` → after: `L899-L908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L899-L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/319.js#L899-L908) · [Before (L1758-L1774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/319.js#L1758-L1774)

```diff
-           scope: vx,
-           name: Bx
-         } = Ex.game, ox = Ex.achievements.map((Ex => {
-           const Hx = (0, Kx.f)(vx, Ex.id),
-             rx = Object.hasOwn(xx.unlocks, Hx) ? xx.unlocks[Hx] : null,
-             Bx = Object.hasOwn(xx.counters, Hx) ? xx.counters[Hx] : 0;
-           return {
-             key: Hx,
-             scope: vx,
-             id: Ex.id,
-             title: Ex.title,
-             description: Ex.description,
-             unlockedAt: rx,
-             progress: null === rx && void 0 !== Ex.target ? {
-               value: Math.min(Bx, Ex.target),
-               target: Ex.target
- ... (1 more removed lines; see GitHub link above)
+           wrappedGtag: TT,
+           gtagCore: wT
+         } = function(TT, wT, NT, dT, yT) {
+           let rT = function() {
+             for (var TT = arguments.length, wT = new Array(TT), NT = 0; NT < TT; NT++) wT[NT] = arguments[NT];
+             window[dT].push(arguments)
+           };
+           return window[yT] && "function" === typeof window[yT] && (rT = window[yT]), window[yT] = kw(rT, TT, wT, NT), {
+             gtagCore: rT,
+             wrappedGtag: window[yT]
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1776-L1784` → after: `L910-L911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L910-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/319.js#L910-L911) · [Before (L1776-L1784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/319.js#L1776-L1784)

```diff
-         }));
-         Hx.push({
-           scope: vx,
-           name: Bx,
-           current: !0,
-           unlocked: rx(xx, vx),
-           total: ox.length,
-           achievements: [...ox.filter((xx => null !== xx.unlockedAt)), ...ox.filter((xx => null === xx.unlockedAt))]
-         })
+         }(Pw, qw, zw, pw, nw);
+         aw = TT, sw = wT, vw = !0
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1786-L1794` → after: `L913-L914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L913-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/319.js#L913-L914) · [Before (L1786-L1794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/319.js#L1786-L1794)

```diff
-       for (const Kx of xx.creatorGames) Kx.scope !== (null === Ex || void 0 === Ex ? void 0 : Ex.game.scope) && Hx.push({
-         scope: Kx.scope,
-         name: Kx.name,
-         current: !1,
-         unlocked: rx(xx, Kx.scope),
-         total: null,
-         achievements: []
-       });
-       return Hx
+       Pw[dT] = Kw(TT, qw, zw, wT, sw, pw, NT);
+       return new jw(TT)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1797-L1804` → after: `L917-L921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L917-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/319.js#L917-L921) · [Before (L1797-L1804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/319.js#L1797-L1804)

```diff
-     function Bx(xx, Ex) {
-       const Hx = (0, Kx.i)(Ex);
-       if (!Hx || !(0, Kx.g)(Hx.scope)) return null;
-       const [rx] = vx(xx), Bx = null !== rx && void 0 !== rx && rx.current && rx.scope === Hx.scope ? rx.achievements.find((xx => xx.key === Ex)) : void 0;
-       return Bx ? {
-         ...Bx,
-         gameName: rx.name
-       } : null
+     function Cw() {
+       let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, dT.G)();
+       TT = (0, rT.J)(TT);
+       const wT = (0, dT.w)(TT, Fw);
+       return wT.isInitialized() ? wT.getImmediate() : Zw(TT)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1818-L1846` → after: `L924-L944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L924-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/319.js#L924-L944) · [Before (L1818-L1846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/319.js#L1818-L1846)

```diff
-     function fx() {
-       const {
-         userContext: xx,
-         isUserContextUpdating: Ex
-       } = (0, vx.c)(), [Hx, fx] = (0, Kx.useState)(null);
-       return (0, Kx.useEffect)((() => {
-         if (Ex) return;
-         let Hx = !0;
-         return fx(null),
-           function(xx, Ex) {
-             var Hx;
-             if ((null === (Hx = ox) || void 0 === Hx ? void 0 : Hx.userContext) === xx && Ex - ox.requestedAtMs < Bx) return ox.response;
-             const Kx = rx.d.makeSocialApiRequest("/social/get-friends-achievements", xx, {}),
-               vx = {
-                 userContext: xx,
-                 response: Kx,
- ... (13 more removed lines; see GitHub link above)
+     function Zw(TT) {
+       let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       const NT = (0, dT.w)(TT, Fw);
+       if (NT.isInitialized()) {
+         const TT = NT.getImmediate();
+         if ((0, rT.z)(wT, NT.getOptions())) return TT;
+         throw Dw.create("already-initialized")
+       }
+       return NT.initialize({
+         options: wT
+       })
+     }
+     async function Iw() {
+       if ((0, rT.Q)()) return !1;
+       if (!(0, rT.m)()) return !1;
+       if (!(0, rT.X)()) return !1;
+ ... (5 more added lines; see GitHub link above)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1850-L1855` → after: `L947-L992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L947-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/319.js#L947-L992) · [Before (L1850-L1855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/319.js#L1850-L1855)

```diff
-     function Tx(xx, Ex) {
-       if (cx) return cx(Ex);
-       const Hx = {
-         achKey: Ex
-       };
-       return rx.d.makeSocialApiRequest("/social/get-achievement-friends", xx, Hx).then((xx => xx.achFriends))
+     function tw(TT, wT, NT) {
+       TT = (0, rT.J)(TT), async function(TT, wT, NT, dT) {
+         if (dT && dT.global) return TT("set", {
+           screen_name: NT
+         }), Promise.resolve();
+         TT("config", await wT, {
+           update: !0,
+           screen_name: NT
+         })
+       }(aw, Pw[TT.app.options.appId], wT, NT).catch((TT => Sw.error(TT)))
+     }
+     async function Qw(TT) {
+       return TT = (0, rT.J)(TT), async function(TT, wT) {
+         const NT = await wT;
+         return new Promise(((wT, dT) => {
+           TT("get", NT, "client_id", (TT => {
+ ... (30 more added lines; see GitHub link above)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1879-L1908` → after: `L996-L1008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L996-L1008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/319.js#L996-L1008) · [Before (L1879-L1908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/319.js#L1879-L1908)

```diff
-       const [Hx, Bx] = (0, Kx.useState)(null), ox = (0, Kx.useRef)(xx);
-       (0, Kx.useEffect)((() => {
-         ox.current = xx
-       }), [xx]);
-       const cx = (0, Kx.useMemo)((() => {
-         var Ex;
-         if (null === xx || void 0 === xx || !xx.achView || !xx.achAll) return null;
-         const Kx = (null === Hx || void 0 === Hx ? void 0 : Hx.over) === xx ? Hx : null,
-           Bx = null === (Ex = xx.achOwnClaimable) || void 0 === Ex ? void 0 : Ex.filter((xx => !(null !== Kx && void 0 !== Kx && Kx.claimed.includes(xx))));
-         let ox;
-         if (Bx && xx.achOwnAll) ox = function(xx, Ex, Hx) {
-           var Kx;
-           const rx = {
-             ...Ex.achClaims
-           };
-           for (const vx of Object.keys(Ex.achUnlocks)) Object.hasOwn(rx, vx) || Hx.includes(vx) || (rx[vx] = 0);
- ... (14 more removed lines; see GitHub link above)
+       TT = (0, rT.J)(TT), async function(TT, wT) {
+         const NT = await TT;
+         window[`ga-disable-${NT}`] = !wT
+       }(Pw[TT.app.options.appId], wT).catch((TT => Sw.error(TT)))
+     }
+ 
+     function NN(TT) {
+       aw ? aw("set", TT) : iw(TT)
+     }
+ 
+     function dN(TT, wT, NT, dT) {
+       TT = (0, rT.J)(TT), async function(TT, wT, NT, dT, yT) {
+         if (yT && yT.global) TT("event", NT, dT);
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1910-L1924` → after: `L1010-L1013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1010-L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/319.js#L1010-L1013) · [Before (L1910-L1924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/319.js#L1910-L1924)

```diff
-           const Ex = (0, fx.c)(xx.achView, xx.achAll, xx.achReleasedScopes);
-           ox = Bx ? function(xx, Ex) {
-             const Hx = {
-               ...xx.claims
-             };
-             for (const rx of Ex) delete Hx[rx];
-             const Kx = Ex.filter((xx => rx.c.isClaimableIn(xx, [])));
-             return {
-               ...xx,
-               hasRecord: xx.xp > 0 || Object.keys(xx.unlocks).length > 0,
-               claims: Hx,
-               unclaimed: Ex,
-               claimable: Kx
-             }
-           }(Ex, Bx) : Ex
+           const yT = await wT;
+           TT("event", NT, Object.assign(Object.assign({}, dT), {
+             send_to: yT
+           }))
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1926-L1967` → after: `L1015-L1032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1015-L1032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/319.js#L1015-L1032) · [Before (L1926-L1967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/319.js#L1926-L1967)

```diff
-         return null !== Kx && void 0 !== Kx && Kx.showcase ? {
-           ...ox,
-           showcase: Kx.showcase
-         } : ox
-       }), [xx, Hx]);
-       if (!Ex) return {
-         snapshot: cx,
-         saveShowcase: null,
-         claims: null
-       };
-       const Tx = xx => {
-           const Ex = ox.current;
-           Ex && Bx((Hx => xx((null === Hx || void 0 === Hx ? void 0 : Hx.over) === Ex ? Hx : {
-             over: Ex,
-             showcase: null,
-             claimed: []
- ... (26 more removed lines; see GitHub link above)
+       }(aw, Pw[TT.app.options.appId], wT, NT, dT).catch((TT => Sw.error(TT)))
+     }
+ 
+     function yN(TT) {
+       aw ? aw("consent", "update", TT) : Ew(TT)
+     }
+     const rN = "@firebase/analytics",
+       xN = "0.10.0";
+     (0, dT.y)(new xT.i(Fw, ((TT, wT) => {
+       let {
+         options: NT
+       } = wT;
+       return Ow(TT.getProvider("app").getImmediate(), TT.getProvider("installations-internal").getImmediate(), NT)
+     }), "PUBLIC")), (0, dT.y)(new xT.i("analytics-internal", (function(TT) {
+       try {
+         const wT = TT.getProvider(Fw).getImmediate();
+ ... (2 more added lines; see GitHub link above)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L1970` → after: `L1039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR1039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/319.js#L1039) · [Before (L1970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/319.js#L1970)

```diff
-     }
+     }), "PRIVATE")), (0, dT.O)(rN, xN), (0, dT.O)(rN, xN, "esm2017")
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/320.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/320.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68)

#### 1. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L4-L75` → after: `L5-L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L5-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/320.js#L5-L389) · [Before (L4-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/320.js#L4-L75)

```diff
-   42609: (xx, Ex, Hx) => {
-     Hx.r(Ex), Hx.d(Ex, {
-       BloxdInformation: () => Px
-     });
-     var Kx = Hx(1391),
-       rx = Hx(76),
-       vx = Hx(113),
-       Bx = Hx(1772),
-       ox = Hx(799),
-       fx = Hx(1700),
-       cx = Hx(1482);
-     const Tx = (0, rx.lazy)((() => Promise.all([Hx.e(163), Hx.e(686)]).then((() => Hx(8941))))),
-       px = (0, rx.lazy)((() => Hx.e(166).then((() => Hx(8955)))));
- 
-     function hx() {
-       return (0, cx.jsxs)("div", {
- ... (56 more removed lines; see GitHub link above)
+     41813: (TT, wT, NT) => {
+         NT.r(wT), NT.d(wT, {
+           ActionCodeOperation: () => mT,
+           ActionCodeURL: () => Qw,
+           AuthCredential: () => zw,
+           AuthErrorCodes: () => ST,
+           EmailAuthCredential: () => Ow,
+           EmailAuthProvider: () => TN,
+           FacebookAuthProvider: () => yN,
+           FactorId: () => GT,
+           GithubAuthProvider: () => xN,
+           GoogleAuthProvider: () => rN,
+           OAuthCredential: () => Zw,
+           OAuthProvider: () => dN,
+           OperationType: () => hT,
+           PhoneAuthCredential: () => tw,
+ ... (369 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L77-L93` → after: `L391-L848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L391-L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/320.js#L391-L848) · [Before (L77-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/320.js#L77-L93)

```diff
-         }), (0, cx.jsx)("p", {
-           children: "A: Yes, as long as you follow the rules laid out with respect to the exploit you are reporting. I.e. don't abuse or share the exploit, etc."
-         })]
-       })
-     }
- 
-     function Px() {
-       const {
-         t: xx
-       } = (0, Kx.J)(), [Ex, Hx] = (0, rx.useState)("partnersAndCredits"), Px = {
-         partnersAndCredits: {
-           title: vx.featureFlags.usePartnerLinks ? xx("homePage:partnersAndCredits") : xx("homePage:credits"),
-           content: (0, cx.jsxs)(cx.Fragment, {
-             children: [(0, cx.jsx)("div", {
-               className: "BloxdInformationHeader FullyFancyText",
-               children: vx.featureFlags.usePartnerLinks ? xx("homePage:partnersAndCredits") : xx("homePage:credits")
- ... (1 more removed lines; see GitHub link above)
+         }
+ 
+         function kT(TT, wT, NT) {
+           if (!(wT instanceof NT)) throw NT.name !== wT.constructor.name && MT(TT, "argument-error"), fT(TT, "argument-error", `Type of ${wT.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)
+         }
+ 
+         function XT(TT) {
+           for (var wT = arguments.length, NT = new Array(wT > 1 ? wT - 1 : 0), dT = 1; dT < wT; dT++) NT[dT - 1] = arguments[dT];
+           if ("string" !== typeof TT) {
+             const wT = NT[0],
+               dT = [...NT.slice(1)];
+             return dT[0] && (dT[0].appName = TT.name), TT._errorFactory.create(wT, ...dT)
+           }
+           return RT.create(TT, ...NT)
+         }
+ 
+ ... (442 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L95-L102` → after: `L850-L1526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L850-L1526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/320.js#L850-L1526) · [Before (L95-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/320.js#L95-L102)

```diff
-         },
-         bloxdIngameRules: {
-           title: xx("homePage:bloxdIngameRules"),
-           content: (0, cx.jsxs)(cx.Fragment, {
-             children: [(0, cx.jsx)("div", {
-               className: "BloxdInformationHeader FullyFancyText",
-               children: xx("homePage:bloxdIngameRules")
-             }), "\n\t\t\t\t\t1. Be respectful of others.\n\n\t\t\t\t\t2. Don't harass or bully other players.\n\n\t\t\t\t\t3. Discriminatory jokes and hate speech (attacks on an individual or group based on their race, ethnicity, national origin, sex, gender, sexual orientation,  … [truncated]
+         }
+         class dw {
+           constructor(TT) {
+             var {
+               uid: wT,
+               auth: NT,
+               stsTokenManager: dT
+             } = TT, yT = rT(TT, ["uid", "auth", "stsTokenManager"]);
+             this.providerId = "firebase", this.proactiveRefresh = new tT(this), this.reloadUserInfo = null, this.reloadListener = null, this.uid = wT, this.auth = NT, this.stsTokenManager = dT, this.accessToken = dT.accessToken, this.displayName = yT.displayName || null, this.ema … [truncated]
+           }
+           async getIdToken(TT) {
+             const wT = await IT(this, this.stsTokenManager.getToken(this.auth, TT));
+             return UT(wT, this.auth, "internal-error"), this.accessToken !== wT && (this.accessToken = wT, await this.auth._persistUserIfCurrent(this), this.auth._notifyListenersIfCurrent(this)), wT
+           }
+           getIdTokenResult(TT) {
+             return OT(this, TT)
+ ... (661 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L104-L109` → after: `L1528-L2381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R1528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L1528-L2381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/320.js#L1528-L2381) · [Before (L104-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/320.js#L104-L109)

```diff
-         },
-         privacyPolicy: {
-           title: xx("homePage:privacyPolicy"),
-           content: (0, cx.jsx)(rx.Suspense, {
-             fallback: null,
-             children: (0, cx.jsx)(Tx, {})
+         }
+ 
+         function jw(TT, wT, NT) {
+           const dT = Ew(TT);
+           UT(dT._canInitEmulator, dT, "emulator-config-failed"), UT(/^https?:\/\//.test(wT), dT, "invalid-emulator-scheme");
+           const yT = !!(null === NT || void 0 === NT ? void 0 : NT.disableWarnings),
+             rT = Pw(wT),
+             {
+               host: xT,
+               port: YT
+             } = function(TT) {
+               const wT = Pw(TT),
+                 NT = /(\/\/)?([^?#/]+)/.exec(TT.substr(wT.length));
+               if (!NT) return {
+                 host: "",
+                 port: null
+ ... (838 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L111-L116` → after: `L2383-L2388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R2383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L2383-L2388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/320.js#L2383-L2388) · [Before (L111-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/320.js#L111-L116)

```diff
-         },
-         termsOfService: {
-           title: xx("homePage:termsOfService"),
-           content: (0, cx.jsx)(rx.Suspense, {
-             fallback: null,
-             children: (0, cx.jsx)(px, {})
+         }
+         async function iN(TT, wT) {
+           await async function(TT, wT) {
+             return qT(TT, "POST", "/v1/accounts:update", PT(TT, wT))
+           }((0, dT.J)(TT), {
+             oobCode: wT
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L118-L131` → after: `L2390-L2539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R2390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L2390-L2539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/320.js#L2390-L2539) · [Before (L118-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/320.js#L118-L131)

```diff
-         },
-         securityExploitBounties: {
-           title: xx("homePage:securityExploitBounties"),
-           content: (0, cx.jsx)(hx, {})
-         }
-       };
-       return (0, cx.jsxs)("div", {
-         className: "BloxdInformation",
-         children: [(0, cx.jsxs)("div", {
-           className: "BloxdInformationSectionList",
-           children: [Object.keys(Px).map((Kx => (0, cx.jsx)(Bx.ab, {
-             active: Ex === Kx,
-             onClick: () => {
-               Hx(Kx)
+         }
+         async function cN(TT, wT) {
+           const NT = (0, dT.J)(TT),
+             yT = await sw(NT, {
+               oobCode: wT
+             }),
+             rT = yT.requestType;
+           switch (UT(rT, NT, "internal-error"), rT) {
+             case "EMAIL_SIGNIN":
+               break;
+             case "VERIFY_AND_CHANGE_EMAIL":
+               UT(yT.newEmail, NT, "internal-error");
+               break;
+             case "REVERT_SECOND_FACTOR_ADDITION":
+               UT(yT.mfaInfo, NT, "internal-error");
+             default:
+ ... (134 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L133-L137` → after: `L2541-L2846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R2541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L2541-L2846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/320.js#L2541-L2846) · [Before (L133-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/320.js#L133-L137)

```diff
-             children: xx(Px[Kx].title)
-           }, Kx))), vx.featureFlags.usePartnerLinks && (0, cx.jsx)(cx.Fragment, {
-             children: (0, cx.jsxs)(Bx.ab, {
-               onClick: () => {
-                 window.open("https://www.crazygames.com/c/io")
+             YT = await IT(rT, async function(TT, wT) {
+               return qT(TT, "POST", "/v1/accounts:update", wT)
+             }(rT.auth, xT));
+           rT.displayName = YT.displayName || null, rT.photoURL = YT.photoUrl || null;
+           const GT = rT.providerData.find((TT => {
+             let {
+               providerId: wT
+             } = TT;
+             return "password" === wT
+           }));
+           GT && (GT.displayName = rT.displayName, GT.photoURL = rT.photoURL), await rT._updateTokensIfNecessary(YT)
+         }
+ 
+         function JN(TT, wT) {
+           return CN((0, dT.J)(TT), wT, null)
+         }
+ ... (290 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L139-L141` → after: `L2848-L2953`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R2848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L2848-L2953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/320.js#L2848-L2953) · [Before (L139-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/320.js#L139-L141)

```diff
-               children: [(0, cx.jsx)(fx.c, {
-                 name: "arrow-up-right-from-square"
-               }), " Crazy Games"]
+               rT = this.storage.getItem(NT);
+             (0, dT.U)() && 10 === document.documentMode && rT !== TT.newValue && TT.newValue !== TT.oldValue ? setTimeout(yT, 10) : yT()
+           }
+           notifyListeners(TT, wT) {
+             this.localCache[TT] = wT;
+             const NT = this.listeners[TT];
+             if (NT)
+               for (const dT of Array.from(NT)) dT(wT ? JSON.parse(wT) : wT)
+           }
+           startPolling() {
+             this.stopPolling(), this.pollTimer = setInterval((() => {
+               this.forAllChangedKeys(((TT, wT, NT) => {
+                 this.onStorageEvent(new StorageEvent("storage", {
+                   key: TT,
+                   oldValue: wT,
+                   newValue: NT
+ ... (90 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L143-L156` → after: `L2955-L4026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R2955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L2955-L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/320.js#L2955-L4026) · [Before (L143-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/320.js#L143-L156)

```diff
-           })]
-         }), (0, cx.jsx)("div", {
-           className: "BloxdInformationContentWrapper",
-           children: Px[Ex].content
-         }), (0, cx.jsxs)("div", {
-           className: "BloxdInformationText",
-           children: ["SiteUsed: ", ox.siteUsed, " | SubSiteUsed: ", ox.subsiteUsed]
-         })]
-       })
-     }
-   }
- };
- Object.freeze(modules);
- for (const xx in modules) Object.freeze(modules[xx]);
+           }
+           _subscribe(TT, wT) {
+             0 === Object.keys(this.handlersMap).length && this.eventTarget.addEventListener("message", this.boundEventHandler), this.handlersMap[TT] || (this.handlersMap[TT] = new Set), this.handlersMap[TT].add(wT)
+           }
+           _unsubscribe(TT, wT) {
+             this.handlersMap[TT] && wT && this.handlersMap[TT].delete(wT), wT && 0 !== this.handlersMap[TT].size || delete this.handlersMap[TT], 0 === Object.keys(this.handlersMap).length && this.eventTarget.removeEventListener("message", this.boundEventHandler)
+           }
+         }
+ 
+         function Xd() {
+           let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "",
+             wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 10,
+             NT = "";
+           for (let dT = 0; dT < wT; dT++) NT += Math.floor(10 * Math.random());
+           return TT + NT
+         }
+ ... (1056 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/321.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/321.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80)

#### 1. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/321.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/321.js#L4)

```diff
-   42616: (xx, Ex, Hx) => {
+   41822: (TT, wT, NT) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L6-L7` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/321.js#L6-L9) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/321.js#L6-L7)

```diff
-       blankPhotoCode: () => fx,
-       reportBlankPhoto: () => cx
+       VenatusHashedEmailId: () => hT,
+       hashEmailForVenatus: () => VT,
+       normaliseEmailForVenatus: () => oT,
+       startVenatusHashedEmailId: () => mT
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L9-L13` → after: `L11-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L11-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/321.js#L11-L16) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/321.js#L9-L13)

```diff
-     var Kx = Hx(2225),
-       rx = Hx(1520),
-       vx = Hx(113),
-       Bx = Hx(937),
-       ox = Hx(6321);
+     var dT = NT(1056),
+       yT = NT(1180),
+       rT = NT(1693),
+       xT = NT(5755),
+       YT = NT(32),
+       GT = NT(1345);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L15-L16` → after: `L18-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L18-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/321.js#L18-L41) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/321.js#L15-L16)

```diff
-     function fx(xx, Ex, Hx, Kx, rx) {
-       return `${xx}-${Ex}-${null===Hx?"noloss":Hx>=Kx?"loss_photo":`loss_${(0,ox.d)(Kx-Hx)}`}-${rx}`
+     function oT(TT) {
+       const wT = TT.trim().toLowerCase(),
+         NT = wT.lastIndexOf("@");
+       return "gmail.com" !== wT.slice(NT + 1) ? wT : `${wT.slice(0,NT).replace(/\+.*$/,"").replaceAll(".","")}@gmail.com`
+     }
+     async function VT(TT) {
+       const wT = await crypto.subtle.digest("SHA-256", (new TextEncoder).encode(oT(TT)));
+       return (0, xT.j)(new Uint8Array(wT))
+     }
+     class hT {
+       constructor(TT, wT, NT) {
+         this.firebaseSdk = TT, this.setHashedEmail = wT, this.clearHashedEmail = NT, this.sentHash = null, this.latestUpdate = 0
+       }
+       async onLogin(TT) {
+         const wT = ++this.latestUpdate,
+           NT = (0, dT.j)(yT.o, TT) ? await this.emailOf(TT) : null,
+ ... (8 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L19-L24` → after: `L44-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L44-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/321.js#L44-L60) · [Before (L19-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/321.js#L19-L24)

```diff
-     function cx(xx, Ex, Hx, ox) {
-       var cx, Tx;
-       const px = (0, vx.getOperatingSystem)(),
-         hx = "ios" === px ? `ios_${(0,Bx.d)()}` : px,
-         Px = fx(null !== (cx = null === (Tx = (0, rx.W)().gameRender()) || void 0 === Tx ? void 0 : Tx.renderer) && void 0 !== cx ? cx : "unknown", hx, ox, Hx, Ex);
-       (0, Kx.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${xx} times on ${(0,vx.getBrowserName)()}, then ${Ex}`), Px)
+     function mT() {
+       const TT = new hT((() => rT.bloxdSdkManager.firebase()), (TT => {
+           window.__VM.push(((wT, NT) => {
+             NT.Instances.userIdentityManager.setUserHashedUserEmail(TT), console.log("AD: Gave Venatus the hashed email ID", TT)
+           }))
+         }), (() => {
+           window.__VM.push(((TT, wT) => {
+             wT.Instances.userIdentityManager.clear(), console.log("AD: Cleared Venatus's hashed email ID")
+           }))
+         })),
+         wT = wT => {
+           TT.onLogin(wT.type).catch((TT => {
+             console.error("AD: Failed to give Venatus the hashed email ID:", TT)
+           }))
+         },
+         NT = GT.userContextManager.peekCurrentUserContext();
+ ... (1 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/322.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/322.js` (27 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L4-L6` → after: `L4-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L4-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/322.js#L4-L143) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/322.js#L4-L6)

```diff
-   42628: (xx, Ex, Hx) => {
-     Hx.r(Ex), Hx.d(Ex, {
-       LobbyManageView: () => uE
+   41830: (TT, wT, NT) => {
+     NT.d(wT, {
+       $c: () => xw,
+       $d: () => aw,
+       $e: () => pN,
+       A: () => mT,
+       Ab: () => Ww,
+       Ae: () => ZN,
+       Bc: () => lT,
+       Bd: () => KT,
+       Bg: () => FN,
+       Cb: () => Yw,
+       De: () => ON,
+       Df: () => Nd,
+       E: () => yw,
+       Ec: () => ow,
+ ... (124 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L8-L14` → after: `L145-L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L145-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/322.js#L145-L801) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/322.js#L8-L14)

```diff
-     var Kx = Hx(76),
-       rx = Hx(1811),
-       vx = Hx(40989),
-       Bx = Hx(4049),
-       ox = Hx(4053),
-       fx = Hx(4028),
-       cx = Hx(40522);
+     const dT = -2147483648,
+       yT = 12,
+       rT = 12,
+       xT = 4095,
+       YT = {
+         Lifeform: 1,
+         Throwable: 2,
+         Mesh: 3,
+         Audio: 4,
+         Item: 5
+       },
+       GT = {
+         Alive: 1,
+         Crouching: 2,
+         OnGround: 4,
+         InFluid: 8,
+ ... (641 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L16-L27` → after: `L803-L857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L803-L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/322.js#L803-L857) · [Before (L16-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/322.js#L16-L27)

```diff
-     function Tx() {
-       const [xx, Ex] = (0, Kx.useState)(new Map);
-       return {
-         get: Ex => xx.get(Ex),
-         hold: (0, Kx.useCallback)(((xx, Hx, Kx) => {
-           Ex((Ex => new Map(Ex).set(xx, Hx))), Kx.then((() => {
-             Ex((Ex => {
-               const Hx = new Map(Ex);
-               return Hx.delete(xx), Hx
-             }))
-           }))
-         }), [])
+     function oN(TT, wT, NT, dT, yT) {
+       var rT, xT, YT, GT, oT, VT, hT, mT, WT, BT, FT, RT, ST, AT, DT, MT, uT, fT, kT, XT, UT, lT, bT, gT, eT;
+       switch (TT) {
+         case 32:
+           return 4 === dT && (null === (rT = yT.tickEnd) || void 0 === rT || rT.call(yT, Sw.wm(wT, NT)), !0);
+         case 33:
+           return 12 === dT && (null === (xT = yT.entitySpawned) || void 0 === xT || xT.call(yT, Aw.serverId(wT, NT), Aw.index(wT, NT), Aw.kind(wT, NT)), !0);
+         case 34:
+           return 12 === dT && (null === (YT = yT.entityDespawned) || void 0 === YT || YT.call(yT, Aw.serverId(wT, NT), Aw.index(wT, NT), Aw.kind(wT, NT)), !0);
+         case 39:
+           return !(dT < 20) && (null === (GT = yT.changeBlockFail) || void 0 === GT || GT.call(yT, Dw.pos(wT, NT, 0), Dw.pos(wT, NT, 1), Dw.pos(wT, NT, 2), Dw.actual(wT, NT), Dw.dataLen(wT, NT), NT + 20, dT - 20), !0);
+         case 46:
+           return 0 === dT && (null === (oT = yT.changeBlockFailEnd) || void 0 === oT || oT.call(yT), !0);
+         case 48:
+           return 20 === dT && (null === (VT = yT.inventoryEvent) || void 0 === VT || VT.call(yT, Mw.what(wT, NT), Mw.value(wT, NT), Mw.pos(wT, NT, 0), Mw.pos(wT, NT, 1), Mw.pos(wT, NT, 2), Mw.block(wT, NT)), !0);
+         case 49:
+ ... (39 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L30-L45` → after: `L860-L918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L860-L918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/322.js#L860-L918) · [Before (L30-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/322.js#L30-L45)

```diff
-     var px = Hx(1311),
-       hx = Hx.n(px),
-       Px = Hx(1391),
-       Zx = Hx(1700),
-       jx = Hx(1781),
-       Yx = Hx(5083),
-       Sx = Hx(4667),
-       dx = Hx(5896);
-     var Gx = Hx(2487),
-       ux = Hx(1772),
-       ax = Hx(40530),
-       Rx = Hx(4944),
-       tx = Hx(5087),
-       Ax = Hx(40788),
-       bx = Hx(5038),
-       Qx = Hx(468);
+     const VN = {
+       SetChunkAddDistance: 2,
+       WatchEntityInfo: 66,
+       EventResync: 67,
+       WatchPromptPick: 68,
+       SetLocalDbId: 69,
+       SetAltVeto: 128,
+       EnchantOfferRequest: 130,
+       ClearPickupDelay: 131,
+       SyncOpMarker: 132,
+       SetHooks: 133,
+       SetPublicLobby: 144,
+       ClickCodeBlock: 145,
+       Send: 256,
+       Leave: 257,
+       SetPaused: 258,
+ ... (43 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L48-L52` → after: `L921-L923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L921-L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/322.js#L921-L923) · [Before (L48-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/322.js#L48-L52)

```diff
-       return Ex.map((Ex => {
-         if ("string" === typeof Ex) return Ex;
-         const Kx = "str" in Ex ? Ex.str : Ex;
-         return "string" === typeof Kx ? Kx : "entityName" in Kx ? Kx.entityName : "translationKey" in Kx ? xx(Kx.translationKey, (0, Px.v)(Kx.params, Hx)) : ""
-       })).join("")
+       const dT = TT.Jh(66, wT, 4);
+       if (dT < 0) return !1;
+       return TT.view.setUint8(dT + 0, NT), !0
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L55-L58` → after: `L926-L929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L926-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/322.js#L926-L929) · [Before (L55-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/322.js#L55-L58)

```diff
-     function wx(xx, Ex, Hx, Kx, rx) {
-       return rx - Kx < 6e4 ? xx(`${Hx}JustNow`) : xx(Hx, {
-         time: (0, Qx.cb)((0, Px.r)(Ex, Hx), Kx, rx)
-       })
+     function BN(TT, wT, NT) {
+       const dT = TT.Jh(67, wT, 4);
+       if (dT < 0) return !1;
+       return TT.view.setUint32(dT + 0, NT, !0), !0
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L64-L75` → after: `L932-L935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L932-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/322.js#L932-L935) · [Before (L64-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/322.js#L64-L75)

```diff
-     function qx(xx) {
-       let {
-         status: Ex
-       } = xx;
-       return (0, Xx.jsx)("span", {
-         className: hx()("LobbyManageStatus", {
-           LobbyManageStatusRefused: !Ex.ok
-         }),
-         children: (0, Xx.jsx)(Dx.c, {
-           text: Ex.text
-         })
-       })
+     function FN(TT, wT, NT) {
+       const dT = TT.Jh(68, wT, 4);
+       if (dT < 0) return !1;
+       return TT.view.setUint8(dT + 0, NT), !0
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L78-L115` → after: `L938-L942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L938-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/322.js#L938-L942) · [Before (L78-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/322.js#L78-L115)

```diff
-     function gx(xx) {
-       let {
-         names: Ex,
-         cap: Hx,
-         filterFrom: rx,
-         moreLabel: vx,
-         reveal: Bx = null,
-         renderRow: ox
-       } = xx;
-       const {
-         t: fx
-       } = (0, Px.J)(), [cx, Tx] = (0, Kx.useState)(!1), [px, hx] = (0, Kx.useState)(""), jx = cx || null !== Bx && Ex.indexOf(Bx) >= Hx, Sx = (jx || Ex.length <= Hx) && null !== rx && Ex.length > rx, dx = px.trim().toLowerCase();
-       let Gx = jx ? Ex : Ex.slice(0, Hx);
-       return Sx && "" !== dx && (Gx = Gx.filter((xx => xx.toLowerCase().includes(dx)))), (0, Xx.jsxs)(Xx.Fragment, {
-         children: [Sx && (0, Xx.jsx)(Fx.b, {
-           className: "LobbyManageFilter",
- ... (22 more removed lines; see GitHub link above)
+     function RN(TT, wT, NT, dT) {
+       const yT = TT.Jh(69, wT, 4 + dT.length);
+       if (yT < 0) return !1;
+       const rT = TT.view;
+       return rT.setUint8(yT + 0, NT), mN(rT).set(dT, rT.byteOffset + yT + 4), !0
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L118-L165` → after: `L945-L949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L945-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/322.js#L945-L949) · [Before (L118-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/322.js#L118-L165)

```diff
-     function Vx(xx) {
-       let {
-         value: Ex,
-         placeholder: Hx,
-         ariaLabel: rx,
-         maxLength: vx,
-         wide: Bx = !1,
-         onSave: ox
-       } = xx;
-       const fx = (0, Kx.useRef)(null),
-         [cx, Tx] = (0, Kx.useState)(0),
-         px = (0, Kx.useRef)(!0),
-         Px = (0, Kx.useRef)(null),
-         Zx = (0, Kx.useRef)({
-           value: Ex,
-           onSave: ox
- ... (32 more removed lines; see GitHub link above)
+     function SN(TT, wT, NT, dT, yT) {
+       const rT = TT.Jh(128, wT, 4 + yT.length);
+       if (rT < 0) return !1;
+       const xT = TT.view;
+       return xT.setUint8(rT + 0, NT), xT.setUint16(rT + 2, dT, !0), mN(xT).set(yT, xT.byteOffset + rT + 4), !0
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L175-L383` → after: `L952-L955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L952-L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/322.js#L952-L955) · [Before (L175-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/322.js#L175-L383)

```diff
-     function yx(xx) {
-       var Ex, Hx, vx;
-       let {
-         name: Bx,
-         place: ox,
-         openedIn: fx,
-         isYou: cx,
-         manage: px,
-         hiddenNames: hx,
-         zIndex: jx
-       } = xx;
-       const {
-         t: Yx,
-         selectedLanguage: Sx
-       } = (0, Px.J)(), [dx, Gx] = (0, Kx.useState)(null), {
-         state: Qx
- ... (193 more removed lines; see GitHub link above)
+     function AN(TT, wT, NT) {
+       const dT = TT.Jh(131, wT, 4);
+       if (dT < 0) return !1;
+       return TT.view.setInt32(dT + 0, NT, !0), !0
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L387-L510` → after: `L958-L961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L958-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/322.js#L958-L961) · [Before (L387-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/322.js#L387-L510)

```diff
-     function kx(xx) {
-       var Ex, Hx, rx, vx;
-       let {
-         manage: Bx,
-         focusRequest: ox,
-         onFocused: fx
-       } = xx;
-       const {
-         t: cx
-       } = (0, Px.J)(), Tx = (0, Gx.m)("players"), px = (0, Gx.m)("hiddenPlayerNames"), hx = (0, Kx.useRef)(null), {
-         state: jx
-       } = Bx, Sx = null === Tx.localId ? null : null !== (Ex = null === (Hx = Tx.byId[Tx.localId]) || void 0 === Hx ? void 0 : Hx.name) && void 0 !== Ex ? Ex : null, [dx] = (0, Kx.useState)((() => (0, ax.u)(jx, Sx))), Rx = (0, ax.n)(dx, jx, Sx), [tx, Ax] = (0, Kx.useState)(!1), b … [truncated]
-       (0, Kx.useEffect)((() => {
-         var xx, Ex;
-         if (null === ox) return;
-         const Hx = null === (xx = hx.current) || void 0 === xx ? void 0 : xx.querySelector(`[data-lobby-manage-row="${CSS.escape(ox.name)}"]`);
- ... (108 more removed lines; see GitHub link above)
+     function DN(TT, wT, NT) {
+       const dT = TT.Jh(132, wT, 4);
+       if (dT < 0) return !1;
+       return TT.view.setUint32(dT + 0, NT, !0), !0
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L522-L525` → after: `L964-L967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L964-L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/322.js#L964-L967) · [Before (L522-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/322.js#L522-L525)

```diff
-     function Nx(xx) {
-       const Ex = new Set;
-       for (const Hx of xx) Ex.add(Hx.toLowerCase());
-       return Ex
+     function MN(TT, wT, NT) {
+       const dT = TT.Jh(133, wT, 4);
+       if (dT < 0) return !1;
+       return TT.view.setUint32(dT + 0, NT, !0), !0
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L528-L639` → after: `L970-L973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L970-L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/322.js#L970-L973) · [Before (L528-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/322.js#L528-L639)

```diff
-     function Cx(xx) {
-       var Ex, Hx;
-       let {
-         state: rx,
-         lobbyName: vx,
-         listed: Bx,
-         isListed: ox,
-         wG: fx,
-         qD: cx,
-         statusOf: Tx
-       } = xx;
-       const {
-         t: px,
-         selectedLanguage: hx
-       } = (0, Px.J)(), Zx = (0, Jx.j)(), jx = (0, Gx.m)("players"), Sx = null === jx.localId ? null : null !== (Ex = null === (Hx = jx.byId[jx.localId]) || void 0 === Hx ? void 0 : Hx.name) && void 0 !== Ex ? Ex : null, dx = (0, Kx.useMemo)((() => (0, Ox.f)(Zx.friends, vx, rx.her … [truncated]
-         let {
- ... (96 more removed lines; see GitHub link above)
+     function uN(TT, wT, NT) {
+       const dT = TT.Jh(144, wT, 4);
+       if (dT < 0) return !1;
+       return TT.view.setUint8(dT + 0, NT), !0
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L642-L703` → after: `L976-L980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L976-L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/322.js#L976-L980) · [Before (L642-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/322.js#L642-L703)

```diff
-     function sx(xx) {
-       let {
-         manage: Ex,
-         listing: Hx
-       } = xx;
-       const {
-         t: Kx
-       } = (0, Px.J)(), vx = (xx, Hx) => ((0, rx.reportAnalyticsClick)({
-         id: "lobby_manage.set_listing",
-         value: xx
-       }), Ex.send({
-         type: "setListing",
-         field: xx,
-         value: Hx
-       }, `listing:${xx}`)), Bx = xx => {
-         const Hx = Ex.statusOf(`listing:${xx}`);
- ... (46 more removed lines; see GitHub link above)
+     function fN(TT, wT, NT, dT, yT) {
+       const rT = TT.Jh(145, wT, 12);
+       if (rT < 0) return !1;
+       const xT = TT.view;
+       return xT.setInt32(rT + 0, NT, !0), xT.setInt32(rT + 4, dT, !0), xT.setInt32(rT + 8, yT, !0), !0
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L706-L748` → after: `L983-L987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L983-L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/322.js#L983-L987) · [Before (L706-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/322.js#L706-L748)

```diff
-     function xE(xx) {
-       let {
-         value: Ex,
-         ariaLabel: Hx,
-         onSave: rx
-       } = xx;
-       const vx = (0, Kx.useRef)(null),
-         Bx = (0, Kx.useRef)({
-           value: Ex,
-           onSave: rx
-         });
-       Bx.current = {
-         value: Ex,
-         onSave: rx
-       };
-       const ox = (0, Kx.useRef)(null),
- ... (27 more removed lines; see GitHub link above)
+     function kN(TT, wT, NT, dT) {
+       const yT = TT.Jh(256, wT, 4 + dT.length);
+       if (yT < 0) return !1;
+       const rT = TT.view;
+       return rT.setUint16(yT + 0, NT, !0), mN(rT).set(dT, rT.byteOffset + yT + 4), !0
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L751-L766` → after: `L990-L993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L990-L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/322.js#L990-L993) · [Before (L751-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/322.js#L751-L766)

```diff
-     function EE(xx) {
-       let {
-         manage: Ex
-       } = xx;
-       const {
-         lobbyName: Hx,
-         shownLobbyName: Kx
-       } = (0, Gx.m)("connectedGame");
-       return Ex.state.you.canSetVisibility && null !== Hx ? (0, Xx.jsx)(KE, {
-         manage: Ex,
-         lobbyName: Hx,
-         worldCode: null !== Kx && void 0 !== Kx ? Kx : Hx
-       }, Hx) : (0, Xx.jsx)(rE, {
-         manage: Ex,
-         lobbyName: null !== Hx && void 0 !== Hx ? Hx : ""
-       })
+     function XN(TT, wT, NT) {
+       const dT = TT.Jh(258, wT, 4);
+       if (dT < 0) return !1;
+       return TT.view.setUint8(dT + 0, NT), !0
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L769-L770` → after: `L996-L1003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L996-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/322.js#L996-L1003) · [Before (L769-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/322.js#L769-L770)

```diff
-     function HE(xx) {
-       return xx.map((xx => xx.toLowerCase())).sort().join(",")
+     function UN(TT, wT, NT, dT, yT, rT, xT, YT, GT) {
+       const oT = TT.Jh(320, wT, 48 + GT.length);
+       if (oT < 0) return !1;
+       const VT = TT.view;
+       VT.setUint32(oT + 0, NT, !0), VT.setUint16(oT + 4, dT, !0), VT.setUint16(oT + 6, yT, !0), VT.setUint32(oT + 8, rT, !0);
+       for (let hT = 0; hT < 3; hT++) VT.setFloat64(oT + 12 + 8 * hT, xT[hT], !0);
+       for (let hT = 0; hT < 3; hT++) VT.setFloat32(oT + 36 + 4 * hT, YT[hT], !0);
+       return mN(VT).set(GT, VT.byteOffset + oT + 48), !0
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L773-L912` → after: `L1006-L1013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1006-L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/322.js#L1006-L1013) · [Before (L773-L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/322.js#L773-L912)

```diff
-     function KE(xx) {
-       var Ex;
-       let {
-         manage: Hx,
-         lobbyName: vx,
-         worldCode: Bx
-       } = xx;
-       const {
-         t: ox
-       } = (0, Px.J)(), {
-         settings: fx,
-         loading: cx,
-         change: Tx,
-         retry: px,
-         refresh: hx
-       } = (0, ex.e)(vx), Zx = (0, Jx.j)(), {
- ... (124 more removed lines; see GitHub link above)
+     function lN(TT, wT, NT, dT, yT, rT, xT, YT, GT) {
+       const oT = TT.Jh(321, wT, 48 + GT.length);
+       if (oT < 0) return !1;
+       const VT = TT.view;
+       VT.setUint32(oT + 0, NT, !0), VT.setInt32(oT + 4, dT, !0), VT.setUint16(oT + 8, yT, !0), VT.setUint16(oT + 10, rT, !0);
+       for (let hT = 0; hT < 3; hT++) VT.setFloat64(oT + 12 + 8 * hT, xT[hT], !0);
+       for (let hT = 0; hT < 3; hT++) VT.setFloat32(oT + 36 + 4 * hT, YT[hT], !0);
+       return mN(VT).set(GT, VT.byteOffset + oT + 48), !0
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L915-L983` → after: `L1016-L1023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1016-L1023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/322.js#L1016-L1023) · [Before (L915-L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/322.js#L915-L983)

```diff
-     function rE(xx) {
-       var Ex;
-       let {
-         manage: Hx,
-         lobbyName: Kx
-       } = xx;
-       const {
-         t: vx
-       } = (0, Px.J)(), {
-         state: Bx
-       } = Hx, ox = Tx(), fx = null !== (Ex = Bx.whitelist) && void 0 !== Ex ? Ex : [];
-       return (0, Xx.jsxs)("div", {
-         className: "LobbyManagePage",
-         children: [(0, Xx.jsxs)(Ux.e, {
-           className: "LobbyManageBox",
-           children: [(0, Xx.jsx)(Yx.e, {
- ... (53 more removed lines; see GitHub link above)
+     function bN(TT, wT, NT, dT, yT, rT, xT) {
+       const YT = TT.Jh(322, wT, 44 + xT.length);
+       if (YT < 0) return !1;
+       const GT = TT.view;
+       GT.setUint32(YT + 0, NT, !0), GT.setUint32(YT + 4, dT, !0);
+       for (let oT = 0; oT < 3; oT++) GT.setFloat64(YT + 8 + 8 * oT, yT[oT], !0);
+       for (let oT = 0; oT < 3; oT++) GT.setFloat32(YT + 32 + 4 * oT, rT[oT], !0);
+       return mN(GT).set(xT, GT.byteOffset + YT + 44), !0
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1099-L1149` → after: `L1026-L1038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1026-L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/322.js#L1026-L1038) · [Before (L1099-L1149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/322.js#L1099-L1149)

```diff
-     function cE(xx) {
-       let {
-         names: Ex,
-         pending: Hx,
-         onAction: rx
-       } = xx;
-       const {
-         t: vx
-       } = (0, Px.J)(), Bx = (0, Kx.useRef)(null), [ox, fx] = (0, Kx.useState)(""), cx = () => {
-         const xx = ox.trim();
-         "" !== xx && (rx(xx, "add"), Bx.current && (Bx.current.value = ""), fx(""))
-       };
-       return (0, Xx.jsxs)("div", {
-         className: "LobbyManageNames",
-         children: [Ex.map((xx => (0, Xx.jsxs)("div", {
-           className: "LobbyManageName",
- ... (35 more removed lines; see GitHub link above)
+     function gN(TT, wT, NT) {
+       const dT = TT.Jh(323, wT, 4);
+       if (dT < 0) return !1;
+       return TT.view.setUint32(dT + 0, NT, !0), !0
+     }
+ 
+     function eN(TT, wT, NT, dT, yT, rT) {
+       const xT = TT.Jh(324, wT, 32 + rT.length);
+       if (xT < 0) return !1;
+       const YT = TT.view;
+       YT.setUint32(xT + 0, NT, !0), YT.setUint32(xT + 4, dT, !0);
+       for (let GT = 0; GT < 3; GT++) YT.setFloat64(xT + 8 + 8 * GT, yT[GT], !0);
+       return mN(YT).set(rT, YT.byteOffset + xT + 32), !0
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1160-L1177` → after: `L1042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/322.js#L1042) · [Before (L1160-L1177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/322.js#L1160-L1177)

```diff
-       return TE.map((Hx => {
-         let {
-           group: Kx,
-           title: rx
-         } = Hx;
-         const vx = xx.filter((xx => xx.group === Kx && void 0 === xx.parent)).map((Hx => {
-           const Kx = !0 === Ex(Hx) ? xx.filter((xx => xx.parent === Hx.key)) : [];
-           return {
-             rule: Hx,
-             children: Kx
-           }
-         }));
-         return {
-           group: Kx,
-           title: rx,
-           items: vx
- ... (2 more removed lines; see GitHub link above)
+       return !(TT.Jh(325, wT, 0) < 0)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1180-L1192` → after: `L1045-L1049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1045-L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/322.js#L1045-L1049) · [Before (L1180-L1192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/322.js#L1180-L1192)

```diff
-     function hE(xx) {
-       return xx.flatMap((xx => {
-         let {
-           items: Ex
-         } = xx;
-         return Ex.flatMap((xx => {
-           let {
-             rule: Ex,
-             children: Hx
-           } = xx;
-           return [Ex, ...Hx]
-         }))
-       }))
+     function EN(TT, wT, NT, dT, yT, rT) {
+       const xT = TT.Jh(384, wT, 16);
+       if (xT < 0) return !1;
+       const YT = TT.view;
+       return YT.setUint32(xT + 0, NT, !0), YT.setUint32(xT + 4, dT, !0), YT.setFloat32(xT + 8, yT, !0), YT.setFloat32(xT + 12, rT, !0), !0
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1195-L1275` → after: `L1052-L1058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1052-L1058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/322.js#L1052-L1058) · [Before (L1195-L1275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/322.js#L1195-L1275)

```diff
-     function PE(xx) {
-       let {
-         manage: Ex,
-         rowsShown: Hx
-       } = xx;
-       const {
-         t: vx
-       } = (0, Px.J)(), Bx = (0, Gx.m)("hiddenPlayerNames"), {
-         rules: ox
-       } = Ex.state, fx = Tx(), cx = xx => {
-         const Ex = fx.get(xx.key);
-         return void 0 === Ex ? xx.value : Ex
-       }, px = pE(ox, cx), [hx] = (0, Kx.useState)((() => hE(px).map((xx => xx.key)))), Zx = Hx === 1 / 0 ? null : new Set(hx.slice(0, Hx)), jx = xx => null === Zx || Zx.has(xx.key), {
-         hold: Sx
-       } = fx, dx = (0, Kx.useCallback)(((xx, Hx) => {
-         (0, rx.reportAnalyticsClick)({
- ... (65 more removed lines; see GitHub link above)
+     function iN(TT, wT, NT, dT, yT, rT, xT) {
+       const YT = TT.Jh(385, wT, 36 + xT.length);
+       if (YT < 0) return !1;
+       const GT = TT.view;
+       GT.setUint32(YT + 0, NT, !0), GT.setUint32(YT + 4, dT, !0);
+       for (let oT = 0; oT < 3; oT++) GT.setFloat64(YT + 8 + 8 * oT, yT[oT], !0);
+       return GT.setUint32(YT + 32, rT, !0), mN(GT).set(xT, GT.byteOffset + YT + 36), !0
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1323-L1337` → after: `L1061-L1068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1061-L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/322.js#L1061-L1068) · [Before (L1323-L1337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/322.js#L1323-L1337)

```diff
-     function SE(xx) {
-       let {
-         page: Ex
-       } = xx;
-       const {
-         t: Hx
-       } = (0, Px.J)(), Kx = ZE[Ex];
-       return (0, Xx.jsxs)(Xx.Fragment, {
-         children: [(0, Xx.jsx)(Zx.c, {
-           name: Kx.icon
-         }), " ", (0, Xx.jsx)("span", {
-           className: "LobbyManagePageTitle",
-           children: Hx(Kx.title)
-         })]
-       })
+     function cN(TT, wT, NT, dT, yT, rT, xT, YT, GT) {
+       const oT = TT.Jh(386, wT, 56 + GT.length);
+       if (oT < 0) return !1;
+       const VT = TT.view;
+       VT.setUint32(oT + 0, NT, !0), VT.setUint8(oT + 4, dT);
+       for (let hT = 0; hT < 4; hT++) VT.setFloat32(oT + 8 + 4 * hT, yT[hT], !0);
+       for (let hT = 0; hT < 3; hT++) VT.setFloat64(oT + 24 + 8 * hT, rT[hT], !0);
+       return VT.setUint32(oT + 48, xT, !0), VT.setUint32(oT + 52, YT, !0), mN(VT).set(GT, VT.byteOffset + oT + 56), !0
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1340-L1493` → after: `L1071-L1080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1071-L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/322.js#L1071-L1080) · [Before (L1340-L1493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/322.js#L1340-L1493)

```diff
-     function dE(xx) {
-       var Ex;
-       const {
-         t: Hx
-       } = (0, Px.J)(), {
-         pages: vx,
-         landing: Bx
-       } = xx, fx = (0, Kx.useRef)(null), cx = (0, Kx.useRef)(null), Tx = (0, Kx.useRef)(null), px = (0, Kx.useRef)(new Map), [Zx, jx] = (0, Kx.useState)(null), Gx = (0, Kx.useRef)(Zx), ux = (0, Kx.useRef)(0), [ax, Rx] = (0, Kx.useState)(vx[0]), tx = null !== Zx && void 0 !== Zx ? … [truncated]
-         const Ex = hE(pE(xx.manage.state.rules, (xx => xx.value)));
-         return Math.max(1, Math.ceil(Ex.length / jE))
-       })), nx = bx.flatMap((xx => "rules" === xx ? Array(Qx).fill(xx) : [xx])), wx = function(xx, Ex) {
-         const [Hx, rx] = (0, Kx.useState)(xx), vx = Hx >= Ex;
-         return vx && Hx !== 1 / 0 && rx(1 / 0), (0, Kx.useLayoutEffect)((() => {
-           if (vx) return;
-           let xx = !0;
-           return (0, dx.d)().then((() => {
- ... (138 more removed lines; see GitHub link above)
+     function KN(TT, wT, NT, dT, yT, rT, xT, YT, GT) {
+       const oT = TT.Jh(387, wT, 56);
+       if (oT < 0) return !1;
+       const VT = TT.view;
+       VT.setUint32(oT + 0, NT, !0), VT.setUint16(oT + 4, dT, !0), VT.setUint8(oT + 6, yT);
+       for (let hT = 0; hT < 3; hT++) VT.setFloat64(oT + 8 + 8 * hT, rT[hT], !0);
+       for (let hT = 0; hT < 2; hT++) VT.setFloat32(oT + 32 + 4 * hT, xT[hT], !0);
+       VT.setFloat32(oT + 40, YT, !0);
+       for (let hT = 0; hT < 3; hT++) VT.setFloat32(oT + 44 + 4 * hT, GT[hT], !0);
+       return !0
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1496-L1500` → after: `L1083-L1086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1083-L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/322.js#L1083-L1086) · [Before (L1496-L1500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/322.js#L1496-L1500)

```diff
-     function GE(xx) {
-       return void 0 === (null === xx || void 0 === xx ? void 0 : xx.page) ? null : {
-         page: xx.page,
-         seq: xx.seq
-       }
+     function jN(TT, wT, NT) {
+       const dT = TT.Jh(388, wT, 4);
+       if (dT < 0) return !1;
+       return TT.view.setUint32(dT + 0, NT, !0), !0
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L1503-L1557` → after: `L1089-L1409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R1089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L1089-L1409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/322.js#L1089-L1409) · [Before (L1503-L1557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/322.js#L1503-L1557)

```diff
-     function uE(xx) {
-       let {
-         leaderboard: Ex
-       } = xx;
-       const Hx = function() {
-           const xx = (0, fx.l)("lobbyManage"),
-             [Ex, Hx] = (0, Kx.useReducer)((xx => xx + 1), 0),
-             [rx] = (0, Kx.useState)((() => new cx.d(Hx)));
-           return (0, Kx.useEffect)((() => {
-             const xx = rx.nextDeadline();
-             if (null === xx) return;
-             const Ex = setTimeout((() => {
-               rx.expire(Date.now()), Hx()
-             }), Math.max(0, xx - Date.now()));
-             return () => {
-               clearTimeout(Ex)
- ... (39 more removed lines; see GitHub link above)
+     function PN(TT, wT, NT, dT) {
+       const yT = TT.Jh(389, wT, 8);
+       if (yT < 0) return !1;
+       const rT = TT.view;
+       return rT.setInt32(yT + 0, NT, !0), rT.setFloat32(yT + 4, dT, !0), !0
+     }
+ 
+     function qN(TT, wT, NT, dT) {
+       const yT = TT.Jh(390, wT, 8);
+       if (yT < 0) return !1;
+       const rT = TT.view;
+       return rT.setInt32(yT + 0, NT, !0), rT.setFloat32(yT + 4, dT, !0), !0
+     }
+ 
+     function zN(TT, wT, NT, dT, yT, rT) {
+       const xT = TT.Jh(391, wT, 12);
+ ... (305 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/323.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/323.js` (38 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/323.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/323.js#L4)

```diff
-   43457: (xx, Ex, Hx) => {
+   41867: (TT, wT, NT) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L7-L12` → after: `L7-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L7-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/323.js#L7-L32) · [Before (L7-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/323.js#L7-L12)

```diff
-       f: () => Kx,
-       j: () => cx,
-       k: () => rx,
-       o: () => Bx,
-       r: () => ox,
-       s: () => fx
+       d: () => YT,
+       g: () => xT
+     });
+     var dT = NT(41871),
+       yT = NT(7249),
+       rT = NT(41875);
+ 
+     function xT(TT) {
+       return TT.payloadKind === yT.tc.Msgpack ? (0, dT.b)(TT.payload) : void 0
+     }
+ 
+     function YT(TT, wT) {
+       if (wT.payloadKind === yT.tc.Bytes || wT.payloadKind === yT.tc.MsgpackBin) return (0, rT.d)(TT, wT.payload)
+     }
+ 
+     function GT(TT) {
+ ... (10 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L14-L21` → after: `L34-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L34-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/323.js#L34-L47) · [Before (L14-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/323.js#L14-L21)

```diff
-     const Kx = 1.001,
-       rx = .501,
-       vx = .025,
-       Bx = .75,
-       ox = .375,
-       fx = 1 - (1 - Bx) / (1 - ox);
-     const cx = .08,
-       Tx = 4;
+     var dT = NT(7249),
+       yT = NT(39863);
+     const rT = new Map,
+       xT = new Set,
+       YT = new Set;
+     let GT = 0,
+       oT = 0;
+ 
+     function VT(TT, wT) {
+       let NT = rT.get(TT);
+       return NT || (NT = new Set, rT.set(TT, NT)), NT.add(wT), () => {
+         NT.delete(wT)
+       }
+     }
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L24-L33` → after: `L50-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L50-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/323.js#L50-L86) · [Before (L24-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/323.js#L24-L33)

```diff
-       const xx = rx,
-         Ex = vx,
-         Hx = xx - Ex / 2,
-         Kx = (2 * xx - 2 * Ex) / (2 * Tx - 1),
-         Bx = [];
-       for (const rx of [-Hx, Hx])
-         for (const vx of [-Hx, Hx])
-           for (let Hx = 0; Hx < Tx; Hx++) {
-             const ox = -xx + Ex + Kx * (2 * Hx + .5);
-             Bx.push([Kx, Ex, Ex, ox, rx, vx]), Bx.push([Ex, Kx, Ex, rx, ox, vx]), Bx.push([Ex, Ex, Kx, rx, vx, ox])
+       return 0 !== GT
+     }
+ 
+     function mT(TT) {
+       return xT.add(TT), () => {
+         xT.delete(TT)
+       }
+     }
+ 
+     function WT(TT) {
+       return YT.add(TT), () => {
+         YT.delete(TT)
+       }
+     }
+     const BT = "A raw message listener threw";
+ 
+ ... (21 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L35-L38` → after: `L88-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L88-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/323.js#L88-L91) · [Before (L35-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/323.js#L35-L38)

```diff
-       for (const rx of [-Hx, Hx])
-         for (const xx of [-Hx, Hx])
-           for (const Kx of [-Hx, Hx]) Bx.push([Ex, Ex, Ex, rx, xx, Kx]);
-       return Bx
+       },
+       close: function(TT) {
+         oT = Math.max(oT, TT, GT), 0 !== GT && (GT = 0, FT(!1))
+       }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L41` → after: `L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/323.js#L94) · [Before (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/323.js#L41)

```diff
-   43500: (xx, Ex, Hx) => {
+   41871: (TT, wT, NT) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L49-L58` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/323.js#L97) · [Before (L49-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/323.js#L49-L58)

```diff
-       c: () => fx,
-       f: () => Gx,
-       i: () => cx,
-       j: () => ox,
-       k: () => Bx,
-       n: () => vx,
-       q: () => Px,
-       r: () => Rx,
-       v: () => tx,
-       w: () => ax
+       d: () => VT
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L60-L168` → after: `L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/323.js#L99) · [Before (L60-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/323.js#L60-L168)

```diff
-     var Kx = Hx(12141);
- 
-     function rx(xx) {
-       return Math.floor(xx).toLocaleString("en-US")
-     }
-     const vx = 2e3,
-       Bx = .005,
-       ox = .001,
-       fx = 2,
-       cx = "Fluid Tank",
-       Tx = "Coolant Mixer",
-       px = 144;
- 
-     function hx(xx) {
-       const Ex = xx.split("|")[0];
-       return (0, Kx.j)(Ex) ? Ex === Kx.c ? "cryo" : "water" : null
- ... (93 more removed lines; see GitHub link above)
+     const dT = new TextDecoder;
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L170-L171` → after: `L101-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L101-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/323.js#L101-L105) · [Before (L170-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/323.js#L170-L171)

```diff
-     function ux(xx, Ex) {
-       return 1e3 * (null !== Ex && void 0 !== Ex ? Ex : 0) / xx.opMs
+     function yT(TT) {
+       const wT = new rT(TT),
+         NT = wT.value();
+       if (wT.at !== TT.length) throw new Error(`msgpack: ${TT.length-wT.at} bytes after the value`);
+       return NT
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L175-L177` → after: `L269-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L269-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/323.js#L269-L342) · [Before (L175-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/323.js#L175-L177)

```diff
-       let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-       const Hx = ux(Gx["Coolant Mixer"], px) * Ex;
-       return xx <= 0 ? 0 : Math.ceil(xx / Hx - 1e-9)
+       const wT = new hT;
+       return wT.value(TT, 0), wT.bytes()
+     }
+     class hT {
+       constructor() {
+         this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
+       }
+       bytes() {
+         return this.buf.subarray(0, this.at)
+       }
+       value(TT, wT) {
+         if (wT > 512) throw new Error("msgpack: nested too deep");
+         switch (typeof TT) {
+           case "undefined":
+             return this.u8(212), this.u8(0), void this.u8(0);
+           case "boolean":
+ ... (58 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L182` → after: `L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/323.js#L345) · [Before (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/323.js#L182)

```diff
-   43483: (xx, Ex, Hx) => {
+   41875: (TT, wT, NT) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L185` → after: `L472-L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L472-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/323.js#L472-L484) · [Before (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/323.js#L185)

```diff
-       f: () => Ix
+       eb: () => FT,
+       g: () => RT,
+       hb: () => GT,
+       k: () => ST,
+       kb: () => gT,
+       n: () => AT,
+       o: () => kT,
+       q: () => dT,
+       s: () => rT,
+       t: () => MT,
+       x: () => mT,
+       y: () => oT,
+       z: () => xT
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L187-L205` → after: `L486-L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L486-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/323.js#L486-L682) · [Before (L187-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/323.js#L187-L205)

```diff
-     var Kx = Hx(12047),
-       rx = Hx(12090);
-     const vx = [
-       [1, 0, 0],
-       [-1, 0, 0],
-       [0, 0, 1],
-       [0, 0, -1],
-       [0, 1, 0],
-       [0, -1, 0]
-     ];
-     var Bx = Hx(12104),
-       ox = Hx(43313),
-       fx = Hx(12101);
-     const cx = {
-       1: [0, -1],
-       2: [-1, 0],
- ... (3 more removed lines; see GitHub link above)
+     const dT = 2,
+       yT = 12,
+       rT = 27,
+       xT = 40,
+       YT = 52,
+       GT = 59,
+       oT = 63,
+       VT = 83,
+       hT = 84,
+       mT = 89,
+       WT = 91,
+       BT = 93,
+       FT = 94,
+       RT = 95,
+       ST = 97,
+       AT = 101,
+ ... (181 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L208-L209` → after: `L685-L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L685-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/323.js#L685-L687) · [Before (L208-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/323.js#L208-L209)

```diff
-       let [Ex, Hx] = xx;
-       return [-Hx, Ex]
+       return {
+         entityName: TT.str()
+       }
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L212-L213` → after: `L690-L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L690-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/323.js#L690-L692) · [Before (L212-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/323.js#L212-L213)

```diff
-     function px(xx, Ex) {
-       return xx[0] === Ex[0] && xx[1] === Ex[1]
+     function LT(TT) {
+       const wT = TT.index(4);
+       return 0 === wT ? TT.str() : 1 === wT ? TT.long() : 2 === wT ? TT.bool() : eT(TT)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L216-L217` → after: `L695-L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L695-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/323.js#L695-L698) · [Before (L216-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/323.js#L216-L217)

```diff
-     function hx(xx, Ex) {
-       return xx[0] * Ex[0] + xx[1] * Ex[1] === 0
+     function ET(TT) {
+       return 0 === TT.index(2) ? null : function(TT) {
+         return TT.map(LT)
+       }(TT)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L227-L228` → after: `L701-L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L701-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/323.js#L701-L705) · [Before (L227-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/323.js#L227-L228)

```diff
-     function jx(xx, Ex, Hx, Kx, rx) {
-       return Ex < Zx.q || Ex >= Zx.q + Zx.s || Math.floor(xx / Zx.z) === Math.floor(Kx / Zx.z) && Math.floor(Hx / Zx.z) === Math.floor(rx / Zx.z)
+     function iT(TT) {
+       return {
+         translationKey: TT.str(),
+         params: ET(TT)
+       }
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L245-L246` → after: `L709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/323.js#L709) · [Before (L245-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/323.js#L245-L246)

```diff
-       var Ex, Hx;
-       return null !== (Ex = null === (Hx = Kx.h[xx]) || void 0 === Hx ? void 0 : Hx.meta.rootName) && void 0 !== Ex ? Ex : ""
+       return 0 === TT.index(2) ? null : TT.str()
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L250` → after: `L713-L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L713-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/323.js#L713-L719) · [Before (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/323.js#L250)

```diff
-       return Rx(xx) === Zx.h && (0, Zx.U)(Kx.h[xx].name)
+       return 0 === TT.index(2) ? null : function(TT) {
+         return {
+           color: cT(TT),
+           colour: cT(TT),
+           fontSize: cT(TT)
+         }
+       }(TT)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L262-L266` → after: `L723-L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L723-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/323.js#L723-L725) · [Before (L262-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/323.js#L262-L266)

```diff
-       var Ex, Hx;
-       const rx = null === (Ex = Kx.h[xx]) || void 0 === Ex ? void 0 : Ex.meta;
-       return (null === rx || void 0 === rx ? void 0 : rx.rootName) !== bx.o ? null : {
-         rot: null !== (Hx = rx.rot) && void 0 !== Hx ? Hx : 1,
-         half: (0, bx.e)(rx.rootName, rx.metaStr)
+       return {
+         icon: TT.str(),
+         style: KT(TT)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L270-L271` → after: `L729-L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L729-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/323.js#L729-L737) · [Before (L270-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/323.js#L270-L271)

```diff
-     function wx(xx, Ex, Hx, Kx) {
-       return nx(xx(Ex, Hx, Kx))
+     function PT(TT) {
+       const wT = TT.index(3);
+       return 0 === wT ? {
+         string: TT.str()
+       } : 1 === wT ? {
+         styledEntityName: eT(TT)
+       } : {
+         styledTranslatedText: iT(TT)
+       }
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L274-L275` → after: `L740-L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L740-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/323.js#L740-L742) · [Before (L274-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/323.js#L274-L275)

```diff
-     function Dx(xx, Ex) {
-       return null !== Ex ? (0, bx.b)(bx.o, xx, Ex) : 1 === xx ? bx.o : `${bx.o}|meta|rot${xx}`
+     function qT(TT) {
+       const wT = TT.index(3);
+       return 0 === wT ? null : 1 === wT ? TT.str() : TT.long()
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L278-L284` → after: `L745-L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L745-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/323.js#L745-L746) · [Before (L278-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/323.js#L278-L284)

```diff
-     function Fx(xx, Ex, Hx, Kx, rx) {
-       let {
-         rot: vx,
-         half: Bx
-       } = rx;
-       const [ox, fx] = (0, bx.k)(vx, Bx), cx = wx(xx, Ex + ox, Hx, Kx + fx);
-       return null !== cx && cx.rot === vx && cx.half === bx.p[Bx]
+     function zT(TT) {
+       return 0 === TT.index(2) ? null : TT.float()
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L286-L309` → after: `L748-L750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L748-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/323.js#L748-L750) · [Before (L286-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/323.js#L286-L309)

```diff
-     var Xx = Hx(12166);
-     var qx = Hx(43492);
-     const gx = [new class {
-       constructor() {
-         this.reshapeOffsets = Px
-       }
-       handles(xx) {
-         var Ex;
-         return "Stairs" === (null === (Ex = Kx.h[xx]) || void 0 === Ex ? void 0 : Ex.model)
-       }
-       affects(xx) {
-         return this.handles(xx)
-       }
-       shape(xx, Ex, Hx, rx, vx) {
-         const Bx = this.stairsOf(vx),
-           ox = this.cornerAt(xx, Ex, Hx, rx, Bx),
- ... (8 more removed lines; see GitHub link above)
+ 
+     function sT(TT) {
+       return 0 === TT.index(2) ? null : function(TT) {
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L311-L312` → after: `L752-L757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L752-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/323.js#L752-L757) · [Before (L311-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/323.js#L311-L312)

```diff
-           rot: Ex,
-           half: Hx
+           color: cT(TT),
+           colour: cT(TT),
+           fontWeight: qT(TT),
+           fontStyle: cT(TT),
+           fontSize: cT(TT),
+           opacity: zT(TT)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L315-L333` → after: `L768-L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L768-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/323.js#L768-L843) · [Before (L315-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/323.js#L315-L333)

```diff
-       stairsAt(xx, Ex, Hx, Kx) {
-         const rx = xx(Ex, Hx, Kx);
-         return this.handles(rx) ? this.stairsOf(rx) : null
-       }
-       cornerAt(xx, Ex, Hx, Kx, rx) {
-         let {
-           rot: vx,
-           half: Bx
-         } = rx;
-         const ox = cx[vx],
-           fx = rx => {
-             let [ox, fx] = rx;
-             const cx = this.stairsAt(xx, Ex + ox, Hx, Kx + fx);
-             return null !== cx && cx.rot === vx && cx.half === Bx
-           },
-           Px = this.stairsAt(xx, Ex + ox[0], Hx, Kx + ox[1]);
- ... (3 more removed lines; see GitHub link above)
+     }
+ 
+     function pT(TT) {
+       return TT.str()
+     }
+ 
+     function nT(TT) {
+       return TT.Eh(pT)
+     }
+ 
+     function vT(TT) {
+       return 0 === TT.index(2) ? null : nT(TT)
+     }
+ 
+     function JT(TT) {
+       return {
+ ... (60 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L335-L338` → after: `L845-L879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L845-L879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/323.js#L845-L879) · [Before (L335-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/323.js#L335-L338)

```diff
-         const Zx = this.stairsAt(xx, Ex - ox[0], Hx, Kx - ox[1]);
-         if (null !== Zx && Zx.half === Bx) {
-           const xx = cx[Zx.rot];
-           if (hx(ox, xx) && !fx(xx)) return px(xx, Tx(ox)) ? "innerLeft" : "innerRight"
+       }(TT)
+     }
+ 
+     function Tw(TT) {
+       return 0 === TT.index(2) ? null : TT.bool()
+     }
+ 
+     function ww(TT) {
+       return 0 === TT.index(2) ? null : function(TT) {
+         return {
+           Yr: TT.double(),
+           icon: TT.str(),
+           label: ZT(TT),
+           Gr: TT.bool(),
+           scale: QT(TT),
+           rotation: QT(TT),
+ ... (19 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L340` → after: `L881-L921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L881-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/323.js#L881-L921) · [Before (L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/323.js#L340)

```diff
-         return null
+       }(TT)
+     }
+ 
+     function dw(TT) {
+       return 0 === TT.index(2) ? null : function(TT) {
+         return {
+           speed: TT.double(),
+           Dr: TT.double(),
+           label: ZT(TT),
+           icon: cT(TT),
+           scale: QT(TT),
+           rotation: QT(TT)
+         }
+       }(TT)
+     }
+ 
+ ... (25 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L342-L443` → after: `L923-L962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L923-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/323.js#L923-L962) · [Before (L342-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/323.js#L342-L443)

```diff
-     }, new class {
-       constructor() {
-         this.reshapeOffsets = vx, this.rootIds = new Set(rx.h.map((xx => (0, Kx.l)(xx))))
-       }
-       handles(xx) {
-         var Ex;
-         const Hx = null === (Ex = Kx.h[xx]) || void 0 === Ex ? void 0 : Ex.meta;
-         return void 0 !== Hx && this.rootIds.has(Hx.rootId)
-       }
-       affects(xx) {
-         return this.handles(xx)
-       }
-       placedBy(xx) {
-         return Kx.h[xx].meta.rootName === rx.n ? null : rx.n
-       }
-       shape(xx, Ex, Hx, vx, Bx) {
- ... (86 more removed lines; see GitHub link above)
+     }
+     const Yw = ["playerGone", "rateLimited"];
+ 
+     function Gw(TT) {
+       return 0 === TT.index(2) ? null : function(TT) {
+         return Yw[TT.index(2)]
+       }(TT)
+     }
+ 
+     function ow(TT) {
+       return TT.float()
+     }
+ 
+     function Vw(TT) {
+       return TT.Eh(ow)
+     }
+ ... (24 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L445` → after: `L964-L998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L964-L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/323.js#L964-L998) · [Before (L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/323.js#L445)

```diff
-         return null
+       }(TT)
+     }
+ 
+     function Rw(TT) {
+       const wT = TT.index(3);
+       return 0 === wT ? null : 1 === wT ? TT.str() : iT(TT)
+     }
+ 
+     function Sw(TT) {
+       return {
+         MN: TT.str(),
+         uN: TT.str(),
+         fN: TT.str()
+       }
+     }
+ 
+ ... (19 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L447-L451` → after: `L1000-L1011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1000-L1011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/323.js#L1000-L1011) · [Before (L447-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/323.js#L447-L451)

```diff
-       reshapedHalf(xx, Ex, Hx, Kx, rx) {
-         if (null !== rx.half && Fx(xx, Ex, Hx, Kx, rx)) return rx.half;
-         for (const vx of ["right", "left"]) {
-           const [Bx, ox] = (0, bx.k)(rx.rot, vx), fx = wx(xx, Ex + Bx, Hx, Kx + ox);
-           if (null !== fx && fx.rot === rx.rot && fx.half === bx.p[vx]) return vx
+     }
+ 
+     function uw(TT) {
+       return TT.Eh(Mw)
+     }
+ 
+     function fw(TT) {
+       return 0 === TT.index(2) ? null : function(TT) {
+         return {
+           Hd: TT.float(),
+           Ty: TT.long(),
+           wy: TT.long()
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L453` → after: `L1013-L1025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1013-L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/323.js#L1013-L1025) · [Before (L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/323.js#L453)

```diff
-         return null
+       }(TT)
+     }
+ 
+     function kw(TT) {
+       return {
+         blockName: TT.str(),
+         nd: TT.bool(),
+         vd: TT.bool(),
+         Jd: TT.bool(),
+         Od: TT.float(),
+         Cd: TT.float(),
+         Zd: TT.long(),
+         Id: fw(TT)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L486-L488` → after: `L1030-L1038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1030-L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/323.js#L1030-L1038) · [Before (L486-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/323.js#L486-L488)

```diff
-       for (const Kx of gx) {
-         var Ex, Hx;
-         if (Kx.handles(xx)) return null !== (Ex = null === (Hx = Kx.placedBy) || void 0 === Hx ? void 0 : Hx.call(Kx, xx)) && void 0 !== Ex ? Ex : null
+       return 0 === TT.index(2) ? null : function(TT) {
+         return TT.Eh(kw)
+       }(TT)
+     }
+ 
+     function Uw(TT) {
+       return {
+         zd: TT.str(),
+         sd: Xw(TT)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L492-L510` → after: `L1041-L1042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1041-L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/323.js#L1041-L1042) · [Before (L492-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/323.js#L492-L510)

```diff
-   },
-   43492: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       d: () => bx,
-       g: () => ux,
-       k: () => Gx
-     });
-     var Kx = Hx(12047),
-       rx = Hx(12073),
-       vx = Hx(12141),
-       Bx = Hx(43500),
-       ox = Hx(12133);
-     const fx = (0, Bx.H)("pipe"),
-       cx = (0, Bx.H)("tank"),
-       Tx = (0, Bx.H)("port"),
-       px = "Reactor Port";
- ... (3 more removed lines; see GitHub link above)
+ 
+     function lw(TT) {
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L512-L513` → after: `L1044-L1045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1044-L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/323.js#L1044-L1045) · [Before (L512-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/323.js#L512-L513)

```diff
-         makers: new Set(Ex),
-         roots: Kx
+         blockName: TT.str(),
+         frequency: TT.float()
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L516-L599` → after: `L1048-L1050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1048-L1050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/323.js#L1048-L1050) · [Before (L516-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/323.js#L516-L599)

```diff
-     const Px = {
-         water: hx(!0, ["Condenser"], ["Centrifuge", "Synthesizer", Bx.b]),
-         cryo: hx(!1, [Bx.b], [])
-       },
-       Zx = new Set([...Px.water.roots, ...Px.cryo.roots]),
-       jx = {
-         nx: [-1, 0, 0],
-         ny: [0, -1, 0],
-         nz: [0, 0, -1],
-         px: [1, 0, 0],
-         py: [0, 1, 0],
-         pz: [0, 0, 1]
-       },
-       Yx = rx.e.map((xx => jx[xx])),
-       Sx = Yx.map((xx => {
-         let [Ex, Hx, Kx] = xx;
- ... (68 more removed lines; see GitHub link above)
+ 
+     function bw(TT) {
+       return TT.Eh(lw)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L601-L639` → after: `L1052-L1058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1052-L1058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/323.js#L1052-L1058) · [Before (L601-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/323.js#L601-L639)

```diff
-     class bx {
-       constructor() {
-         this.reshapeOffsets = Yx
-       }
-       handles(xx) {
-         return null !== ux(xx)
-       }
-       affects(xx) {
-         var Ex, Hx;
-         return Zx.has(null !== (Ex = null === (Hx = Kx.h[xx]) || void 0 === Hx ? void 0 : Hx.meta.rootName) && void 0 !== Ex ? Ex : "")
-       }
-       placedBy(xx) {
-         var Ex;
-         return (null === (Ex = Kx.h[xx]) || void 0 === Ex ? void 0 : Ex.meta.rootName) === vx.c ? vx.e : null
-       }
-       shape(xx, Ex, Hx, rx, ox, cx) {
- ... (23 more removed lines; see GitHub link above)
+ 
+     function gw(TT) {
+       return {
+         xy: TT.str(),
+         Yy: TT.str(),
+         frequency: TT.float(),
+         Gy: bw(TT)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/323.js` (Changed code · before: `L642-L670` → after: `L1061-L1121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0aR1061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-720299fae9fab884edd51a10ecafebffd57a7991f87fce4894eea263d4e46f0a) · [After (L1061-L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/323.js#L1061-L1121) · [Before (L642-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/323.js#L642-L670)

```diff
-   },
-   43255: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       d: () => Kx,
-       e: () => vx
-     });
-     const Kx = ["Chest", "Loot Chest", "Moonstone Chest"],
-       rx = [{
-         name: "Workbench",
-         exactMatch: !0
-       }, {
-         name: "Furnace",
-         exactMatch: !0
-       }, {
-         name: "Artisan Bench",
-         exactMatch: !0
- ... (13 more removed lines; see GitHub link above)
+ 
+     function ew(TT) {
+       return TT.Eh(gw)
+     }
+ 
+     function Lw(TT) {
+       return {
+         blockName: TT.str(),
+         radius: TT.long(),
+         my: TT.long(),
+         Ld: TT.long(),
+         Ed: TT.long(),
+         Wy: TT.float()
+       }
+     }
+ 
+ ... (45 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/324.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/324.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05)

#### 1. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/324.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/324.js#L4)

```diff
-   43572: (xx, Ex, Hx) => {
+   42051: (TT, wT, NT) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L7` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/324.js#L7) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/324.js#L7)

```diff
-       f: () => Gx
+       g: () => rT
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L9-L19` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/324.js#L9-L13) · [Before (L9-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/324.js#L9-L19)

```diff
-     var Kx = Hx(41556),
-       rx = Hx(41563),
-       vx = Hx(41363),
-       Bx = Hx(41527),
-       ox = Hx(41554),
-       fx = Hx(41552),
-       cx = Hx(41432),
-       Tx = Hx(41442),
-       px = Hx(41651),
-       hx = Hx(41760),
-       Px = Hx(41612);
+     let dT = Number.NEGATIVE_INFINITY;
+ 
+     function yT() {
+       dT = performance.now()
+     }
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L22-L32` → after: `L16-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L16-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/324.js#L16-L52) · [Before (L22-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/324.js#L22-L32)

```diff
-       let Hx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-       const Kx = Ex.width,
-         rx = Ex.height;
-       if (xx instanceof Float32Array) {
-         let Ex = xx.byteLength / xx.BYTES_PER_ELEMENT;
-         const Hx = new Uint8Array(Ex);
-         for (; --Ex >= 0;) {
-           let Kx = xx[Ex];
-           Kx < 0 ? Kx = 0 : Kx > 1 && (Kx = 1), Hx[Ex] = 255 * Kx
-         }
-         xx = Hx
+       return wT - dT <= TT
+     }
+   },
+   42029: (TT, wT, NT) => {
+     NT.d(wT, {
+       b: () => dT
+     });
+     const dT = {
+       stop: () => dT,
+       fade: () => dT,
+       rate: () => dT,
+       getVolume: () => 0,
+       getRelativeVolume: () => 0,
+       setRelativeVolume: () => dT,
+       setPannerAttr: () => dT,
+       setPosition: () => dT,
+ ... (21 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L34-L43` → after: `L54-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L54-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/324.js#L54-L70) · [Before (L34-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/324.js#L34-L43)

```diff
-       const vx = document.createElement("canvas");
-       vx.width = Kx, vx.height = rx;
-       const Bx = vx.getContext("2d");
-       if (!Bx) return null;
-       const ox = Bx.createImageData(Kx, rx);
-       if (ox.data.set(xx), Bx.putImageData(ox, 0, 0), Hx) {
-         const xx = document.createElement("canvas");
-         xx.width = Kx, xx.height = rx;
-         const Ex = xx.getContext("2d");
-         return Ex ? (Ex.translate(0, rx), Ex.scale(1, -1), Ex.drawImage(vx, 0, 0), xx.toDataURL("image/png")) : null
+     }
+ 
+     function oT(TT, wT) {
+       if (xT) return !1;
+       switch (TT) {
+         case dT.Q.MouseDown:
+         case dT.Q.MouseUp:
+         case dT.Q.TouchStart:
+         case dT.Q.TouchEnd:
+         case dT.Q.TouchCancel:
+         case dT.Q.TouchButton:
+           return !0;
+         case dT.Q.KeyDown:
+         case dT.Q.KeyUp:
+           return 0 === (wT & yT.d.Repeat) && !(0, rT.f)(document.activeElement);
+         default:
+ ... (1 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L49-L54` → after: `L75-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L75-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/324.js#L75-L77) · [Before (L49-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/324.js#L49-L54)

```diff
-       let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-         Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       const Kx = xx.getInternalTexture();
-       if (!Kx) return null;
-       const rx = xx._readPixelsSync(Ex, Hx);
-       return rx ? Zx(rx, xx.getSize(), Kx.invertY) : null
+       YT || (YT = !0, queueMicrotask((() => {
+         YT = !1, TT()
+       })))
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L56-L62` → after: `L79-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L79-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/324.js#L79-L95) · [Before (L56-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/324.js#L56-L62)

```diff
-     async function Yx(xx) {
-       let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-         Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       const Kx = xx.getInternalTexture();
-       if (!Kx) return null;
-       const rx = await xx.readPixels(Ex, Hx);
-       return rx ? Zx(rx, xx.getSize(), Kx.invertY) : null
+   },
+   42141: (TT, wT, NT) => {
+     NT.d(wT, {
+       d: () => dT
+     });
+     const dT = 2e3
+   },
+   42149: (TT, wT, NT) => {
+     NT.d(wT, {
+       c: () => xT,
+       d: () => rT,
+       e: () => yT
+     });
+     let dT = null;
+ 
+     function yT(TT) {
+ ... (1 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L64-L536` → after: `L97-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L97-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/324.js#L97-L100) · [Before (L64-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/324.js#L64-L536)

```diff
-     var Sx = Hx(41962),
-       dx = Hx(41586);
-     let Gx = (() => {
-         var xx;
-         let Ex, Hx, Zx, Gx, ux, ax, Rx, tx, Ax, bx, Qx, nx, wx, Dx = ox.b,
-           Fx = [],
-           Xx = [],
-           qx = [],
-           gx = [],
-           Vx = [],
-           Ix = [],
-           lx = [],
-           yx = [],
-           Ux = [],
-           kx = [],
-           Mx = [],
- ... (457 more removed lines; see GitHub link above)
+ 
+     function rT(TT) {
+       dT === TT && (dT = null)
+     }
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/324.js` (Changed code · before: `L539` → after: `L103-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-5c54cd11f76185fd2304bb7fc6877ee9e5a9daf193807f49944c8b1b41e4ea05) · [After (L103-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/324.js#L103-L123) · [Before (L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/324.js#L539)

```diff
-       ux || (ux = !0, (0, fx.f)("BABYLON.Texture", Gx), dx.b._TextureParser = Gx.Parse)
+       var TT;
+       null === (TT = dT) || void 0 === TT || TT()
+     }
+   },
+   42031: (TT, wT, NT) => {
+     function dT(TT, wT) {
+       if (!Object.prototype.hasOwnProperty.call(TT, wT)) throw new TypeError("attempted to use private field on non-instance");
+       return TT
+     }
+     NT.d(wT, {
+       c: () => dT
+     })
+   },
+   42038: (TT, wT, NT) => {
+     NT.d(wT, {
+       e: () => yT
+ ... (5 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/325.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/325.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02)

#### 1. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L4` → after: `L4-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L4-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/325.js#L4-L146) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/325.js#L4)

```diff
-   53031: (xx, Ex, Hx) => {
+   42177: (TT, wT, NT) => {
+     NT.d(wT, {
+       e: () => mT,
+       g: () => GT,
+       j: () => VT
+     });
+     var dT = NT(2499),
+       yT = NT(1544),
+       rT = NT(41860),
+       xT = NT(41867),
+       YT = NT(41879);
+     const GT = new class {
+       constructor() {
+         this.members = new Map
+       }
+       apply(TT) {
+ ... (127 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L6` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/325.js#L148) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/325.js#L6)

```diff
-       default: () => Kx
+       packetTapSource: () => mT
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/325.js` (Changed code · before: `L8-L63` → after: `L150-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-18e124f57a49900facd122898d02346513cdc6aef905e2bf64ef92d12f016a02) · [After (L150-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/325.js#L150-L274) · [Before (L8-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/325.js#L8-L63)

```diff
-     const Kx = {
-       welcome: Hx.p + "static/media/welcome.be414805a7c783d387a7.svg",
-       games_10: Hx.p + "static/media/games_10.dec8738350e8ca033dfd.svg",
-       games_25: Hx.p + "static/media/games_25.ee8d0b5789e37a993e67.svg",
-       games_100: Hx.p + "static/media/games_100.7c5a5363be5ad161affa.svg",
-       games_1000: Hx.p + "static/media/games_1000.0fe023ec367e2a894903.svg",
-       play_hour: Hx.p + "static/media/play_hour.e5c21282e59766955a85.svg",
-       play_3_hours: Hx.p + "static/media/play_3_hours.e1ad1717a53c198adf24.svg",
-       play_10_hours: Hx.p + "static/media/play_10_hours.6e77a3d24a27474ed76e.svg",
-       first_win: Hx.p + "static/media/first_win.61235402b633372c130b.svg",
-       wins_25: Hx.p + "static/media/wins_25.18a43f30215d6a26c84d.svg",
-       wins_250: Hx.p + "static/media/wins_250.ddee71edf476f3b4f320.svg",
-       try_again: Hx.p + "static/media/try_again.cc21320de2af593b8f51.svg",
-       losses_100: Hx.p + "static/media/losses_100.f8513593a160579d325e.svg",
-       losses_1000: Hx.p + "static/media/losses_1000.fdb33ec214bdc4028bcc.svg",
-       blocks_placed_100: Hx.p + "static/media/blocks_placed_100.51ed3e3a13f9cbc7af1d.svg",
- ... (40 more removed lines; see GitHub link above)
+     var dT = NT(2517),
+       yT = NT(41830),
+       rT = NT(7235),
+       xT = NT(42177),
+       YT = NT(39907),
+       GT = NT(26),
+       oT = (NT(1706), NT(40458), NT(7249));
+ 
+     function VT(TT) {
+       const wT = TT.host(),
+         NT = [],
+         dT = [NaN, NaN, NaN];
+       let rT = Number.MAX_SAFE_INTEGER,
+         xT = !1;
+       if (null !== wT && void 0 !== wT && wT.isCoreRunning)
+         if (wT.api.readPosition(wT.api.localId, dT)) {
+ ... (109 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/326.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/326.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea)

#### 1. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/326.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/326.js#L4)

```diff
-   53411: (xx, Ex, Hx) => {
+   42240: (TT, wT, NT) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L8-L115` → after: `L11-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L11-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/326.js#L11-L48) · [Before (L8-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/326.js#L8-L115)

```diff
-     var Kx = Hx(53415),
-       rx = Hx(53462),
-       vx = Hx(53464),
-       Bx = Hx(76),
-       ox = Hx(89),
-       fx = Hx(53482),
-       cx = Hx(53485),
-       Tx = Hx(7126),
-       px = Hx(53494),
-       hx = Hx(2395),
-       Px = Hx(53501),
-       Zx = Hx(53517),
-       jx = Hx.n(Zx),
-       Yx = Hx(53470),
-       Sx = Hx(53476),
-       dx = Hx(1781),
- ... (92 more removed lines; see GitHub link above)
+     NT(40036);
+     var dT = NT(78),
+       yT = NT(425),
+       rT = NT(26),
+       xT = NT(1414),
+       YT = NT(1860),
+       GT = NT(42247),
+       oT = NT(42285),
+       VT = NT(42288),
+       hT = NT(42312),
+       mT = NT(42358),
+       WT = NT(42321),
+       BT = NT(42364),
+       FT = NT(40071),
+       RT = NT(42371),
+       ST = NT(1513);
+ ... (22 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L117-L151` → after: `L50-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L50-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/326.js#L50-L53) · [Before (L117-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/326.js#L117-L151)

```diff
-     const Ox = nx.P.define({
-       create: () => ({
-         cursors: new Map,
-         mK: wx.c.none
-       }),
-       update(xx, Ex) {
-         let Hx = xx.cursors,
-           Kx = !1;
-         if (Ex.docChanged) {
-           const xx = new Map;
-           for (const [Kx, rx] of Hx) xx.set(Kx, {
-             ...rx,
-             anchor: Ex.changes.mapPos(rx.anchor, 1),
-             head: Ex.changes.mapPos(rx.head, 1)
-           });
-           Hx = xx, Kx = !0
- ... (19 more removed lines; see GitHub link above)
+     const MT = {
+       claim: async TT => {
+         if (!GT.achievementClientState.claim(TT)) throw new Error("The claim request wasn't sent");
+         (0, FT.e)()
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L153-L177` → after: `L55-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L55-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/326.js#L55-L59) · [Before (L153-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/326.js#L153-L177)

```diff
-       provide: xx => wx.h.mK.from(xx, (xx => xx.mK))
-     });
-     const Wx = nx.L.define(),
-       ix = wx.c.mark({
-         class: "CodeInsertFlash"
-       }),
-       zx = nx.P.define({
-         create: () => wx.c.none,
-         update(xx, Ex) {
-           let Hx = xx.map(Ex.changes);
-           for (const Kx of Ex.effects) Kx.is(Wx) && (Hx = Kx.value ? wx.c.set(ix.range(Kx.value.from, Kx.value.to)) : wx.c.none);
-           return Hx
-         },
-         provide: xx => wx.h.mK.from(xx)
-       }),
-       Nx = nx.P.define({
- ... (9 more removed lines; see GitHub link above)
+       claimAll: async () => {
+         if (!GT.achievementClientState.claimAll(null)) throw new Error("The claim request wasn't sent");
+         (0, FT.e)()
+       }
+     };
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L179-L180` → after: `L61-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L61-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/326.js#L61-L65) · [Before (L179-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/326.js#L179-L180)

```diff
-     function EE(xx, Ex) {
-       const Hx = (0, Bx.useRef)(null);
+     function uT() {
+       const TT = (0, oT.f)(),
+         wT = (0, oT.h)(),
+         NT = (0, WT.g)(),
+         [yT] = (0, dT.useState)(RT.g);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L182-L251` → after: `L67-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L67-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/326.js#L67-L82) · [Before (L182-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/326.js#L182-L251)

```diff
-         var xx;
-         (null === (xx = Hx.current) || void 0 === xx ? void 0 : xx.path) !== Ex && (Hx.current = null)
-       }), [Ex]);
-       const Kx = xx => {
-         var Kx;
-         const rx = Hx.current;
-         if (null === xx || void 0 === xx || !xx.dom.isConnected || !rx || rx.path !== Ex) return;
-         Hx.current = null;
-         const {
-           Ap: Bx
-         } = rx;
-         if (Bx && null !== Bx.text && performance.now() - Bx.at < xE) {
-           const Ex = function(xx, Ex) {
-             if (xx === Ex) return null;
-             const Hx = Math.min(xx.length, Ex.length);
-             let Kx = 0;
- ... (54 more removed lines; see GitHub link above)
+         (0, YT.reportAnalyticsClick)({
+           id: "achievements.open_menu"
+         }), (0, RT.d)()
+       }), []);
+       const rT = (0, FT.f)(wT ? null : BT.f),
+         xT = (0, BT.h)("loaded" === rT.status ? rT.response : null, BT.b);
+       return wT || null !== xT.snapshot ? (0, ST.jsx)(UT, {
+         snapshot: wT ? TT : xT.snapshot,
+         canChange: wT,
+         saveShowcase: wT ? XT : xT.saveShowcase,
+         claims: wT ? MT : xT.claims,
+         friends: NT,
+         openOnKey: yT
+       }) : (0, ST.jsx)(fT, {
+         failed: "loading" !== rT.status
+       })
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L256` → after: `L85-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L85-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/326.js#L85-L88) · [Before (L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/326.js#L256)

```diff
-     function rE(xx, Ex) {
+     function fT(TT) {
+       let {
+         failed: wT
+       } = TT;
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L259-L477` → after: `L91-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L91-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/326.js#L91-L100) · [Before (L259-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/326.js#L259-L477)

```diff
-       } = (0, KE.J)();
-       (0, tx.g)("CodeEditorInsertText", (Kx => {
-         let {
-           text: rx,
-           focus: vx
-         } = Kx;
-         const Bx = xx.current,
-           ox = null !== Bx && void 0 !== Bx && Bx.dom.isConnected ? function(xx, Ex) {
-             if (!sx(xx)) return null;
-             const {
-               from: Hx,
-               to: Kx
-             } = xx.selection.main, rx = Hx + Ex.length;
-             return {
-               changes: {
-                 from: Hx,
- ... (203 more removed lines; see GitHub link above)
+       } = (0, xT.G)();
+       return (0, ST.jsx)("div", {
+         className: "AchievementsMenu",
+         children: (0, ST.jsx)("div", {
+           className: "AchievementsMenuInner",
+           children: (0, ST.jsx)("div", {
+             className: "AchievementsMenuHeader",
+             children: wT && (0, ST.jsx)("span", {
+               className: "AchievementsMenuNotice",
+               children: NT("achievements:loadFailed")
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L648-L659` → after: `L103-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L103-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/326.js#L103-L104) · [Before (L648-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/326.js#L648-L659)

```diff
-         }
-         return Kx
-       }
-       const Kx = [];
-       if (Kx.push(...Hx(xx.prefixDisplayParts, XE.text)), xx.parameters.length > 0) {
-         Kx.push("\n");
-         for (let rx = 0; rx < xx.parameters.length; rx++) {
-           const vx = xx.parameters[rx];
-           Kx.push("\t"), Kx.push(...Hx(vx.displayParts, XE.parameter, null !== Ex && rx !== Ex)), Kx.push("\n")
-         }
-       }
-       return Kx.push(...Hx(xx.suffixDisplayParts, XE.suffix)), xx.documentation && (Kx.push("\n\n"), Kx.push(...Hx(xx.documentation, XE.docs))), Kx
+         })
+       })
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L670` → after: `L108-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L108-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/326.js#L108-L125) · [Before (L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/326.js#L670)

```diff
-       return "/" + xx
+       let {
+         children: wT
+       } = TT;
+       const {
+         hidden: NT
+       } = (0, oT.f)(), {
+         openEverythingMenuName: xT
+       } = (0, rT.i)(["openEverythingMenuName"]), YT = !0 === NT && xT === yT.q;
+       return (0, dT.useEffect)((() => {
+         YT && rT.b.set({
+           openEverythingMenuName: yT.i.SETTINGS
+         })
+       }), [YT]), !0 === NT ? null : (0, ST.jsx)(ST.Fragment, {
+         children: wT
+       })
+     }
+ ... (2 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L674-L687` → after: `L129-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L129-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/326.js#L129-L182) · [Before (L674-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/326.js#L674-L687)

```diff
-       return !!xx && ((0, ax.l)(xx) || (0, ax.k)(xx))
-     }
- 
-     function ME(xx, Ex, Hx) {
-       return () => {
-         let Kx = [...Ex.languageService.getSemanticDiagnostics(Hx), ...Ex.languageService.getSyntacticDiagnostics(Hx)];
-         return Kx = Kx.filter((xx => !(0, Ax.F)(xx.start) && !(0, Ax.F)(xx.length) && !VE.has(xx.code))), xx || (Kx = Kx.filter((xx => !IE.has(xx.code)))), Kx.map((xx => ({
-           from: xx.start,
-           to: xx.start + xx.length,
-           message: "string" === typeof xx.messageText ? xx.messageText : xx.messageText.messageText,
-           severity: lE.has(xx.code) ? "warning" : "error"
-         })))
-       }
-     }
+       let {
+         snapshot: wT,
+         canChange: NT,
+         saveShowcase: dT = (NT ? XT : null),
+         claims: yT = (NT ? MT : null),
+         friends: rT,
+         openOnKey: YT = null
+       } = TT;
+       const {
+         t: GT
+       } = (0, xT.G)(), WT = {
+         claims: yT,
+         saveShowcase: dT,
+         rarities: (0, oT.b)(),
+         friends: rT
+       };
+ ... (38 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L690-L728` → after: `L185-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L185-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/326.js#L185-L187) · [Before (L690-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/326.js#L690-L728)

```diff
-       return Ex => {
-         const Hx = document.createElement("div");
-         Hx.className = "CodeEditorTooltip";
-         let Kx = !1;
-         return queueMicrotask((() => {
-           Kx || (ox.render((0, wE.jsx)(hx.c, {
-             text: xx
-           }), Hx), Ex.requestMeasure())
-         })), {
-           dom: Hx,
-           destroy() {
-             Kx = !0, queueMicrotask((() => {
-               ox.unmountComponentAtNode(Hx)
-             }))
-           }
-         }
- ... (23 more removed lines; see GitHub link above)
+       yT = {
+         key: TT,
+         atMs: performance.now()
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L732-L794` → after: `L191-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L191-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/326.js#L191-L192) · [Before (L732-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/326.js#L732-L794)

```diff
-     function mE(xx, Ex) {
-       return (Hx, Kx, rx) => {
-         const vx = xx.languageService.getQuickInfoAtPosition(Ex, Kx);
-         if (!vx) return [];
-         const Bx = vx.textSpan.start,
-           ox = vx.textSpan.start + vx.textSpan.length;
-         if (Kx < Bx || Kx >= ox) return [];
-         if (vx.kind === jx().ScriptElementKind.memberFunctionElement || vx.kind === jx().ScriptElementKind.variableElement && "declare" === vx.kindModifiers) {
-           const xx = vx.displayParts.findIndex((xx => "space" === xx.kind)); - 1 !== xx && (vx.displayParts = vx.displayParts.slice(xx));
-           const Ex = {
-               prefixDisplayParts: [],
-               parameters: [],
-               suffixDisplayParts: [],
-               documentation: []
-             },
-             Hx = vx.displayParts.findIndex((xx => "punctuation" === xx.kind && "(" === xx.text)); - 1 !== Hx && (Ex.prefixDisplayParts = vx.displayParts.slice(0, Hx + 1), vx.displayParts = vx.displayParts.slice(Hx + 1));
- ... (47 more removed lines; see GitHub link above)
+     function xT() {
+       return yT && performance.now() - yT.atMs < dT ? yT.key : null
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/326.js` (Changed code · before: `L823-L1234` → after: `L195-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aeaR195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-b62f6e152e4e0bf18f538866beba366849546b8ad3f7edf8e08273b4a2a34aea) · [After (L195-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/326.js#L195-L196) · [Before (L823-L1234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/326.js#L823-L1234)

```diff
-     function iE(xx) {
-       let {
-         isLobbyCode: Ex,
-         code: Hx,
-         onChange: ox,
-         canEditCode: hx,
-         setTemporaryMessage: Zx,
-         onEscape: Ax,
-         showTooltips: mx,
-         lightMode: Lx,
-         collabState: Wx,
-         onRemoteDocChange: ix,
-         files: zx,
-         activePath: Nx,
-         pluginName: sx,
-         pluginFile: xE,
- ... (396 more removed lines; see GitHub link above)
+     function YT() {
+       yT = null
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/327.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/327.js` (74 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/327.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/327.js#L4)

```diff
-   53415: (xx, Ex, Hx) => {
+   42255: (TT, wT, NT) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L6-L12` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/327.js#L6-L8) · [Before (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/327.js#L6-L12)

```diff
-       c: () => qE,
-       g: () => AE,
-       h: () => dE,
-       j: () => fx,
-       l: () => gE,
-       n: () => cx,
-       o: () => hE
+       d: () => rT,
+       e: () => xT,
+       g: () => yT
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L14-L48` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/327.js#L10) · [Before (L14-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/327.js#L14-L48)

```diff
-     var Kx = Hx(53421),
-       rx = Hx(53423),
-       vx = Hx(53441);
-     class Bx {
-       constructor(xx, Ex, Hx, Kx) {
-         this.state = xx, this.pos = Ex, this.explicit = Hx, this.view = Kx, this.abortListeners = [], this.abortOnDocChange = !1
-       }
-       tokenBefore(xx) {
-         let Ex = (0, vx.sb)(this.state).resolveInner(this.pos, -1);
-         for (; Ex && xx.indexOf(Ex.name) < 0;) Ex = Ex.parent;
-         return Ex ? {
-           from: Ex.from,
-           to: this.pos,
-           text: this.state.sliceDoc(Ex.from, this.pos),
-           type: Ex.type
-         } : null
- ... (19 more removed lines; see GitHub link above)
+     var dT = NT(40076);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L51-L53` → after: `L13-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L13-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/327.js#L13-L24) · [Before (L51-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/327.js#L51-L53)

```diff
-       let Ex = Object.keys(xx).join(""),
-         Hx = /\w/.test(Ex);
-       return Hx && (Ex = Ex.replace(/\w/g, "")), `[${Hx?"\\w":""}${Ex.replace(/[^\w\s]/g,"\\$&")}]`
+       const wT = new Map;
+       for (const dT of TT) {
+         var NT;
+         if (dT) wT.set(dT.currency, (null !== (NT = wT.get(dT.currency)) && void 0 !== NT ? NT : 0) + dT.amount)
+       }
+       return [...wT].map((TT => {
+         let [wT, NT] = TT;
+         return {
+           currency: wT,
+           amount: NT
+         }
+       }))
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L57-L68` → after: `L28-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L28-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/327.js#L28-L44) · [Before (L57-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/327.js#L57-L68)

```diff
-       let Ex = xx.map((xx => "string" == typeof xx ? {
-           label: xx
-         } : xx)),
-         [Hx, Kx] = Ex.every((xx => /^\w+$/.test(xx.label))) ? [/\w*$/, /\w+$/] : function(xx) {
-           let Ex = Object.create(null),
-             Hx = Object.create(null);
-           for (let {
-               label: rx
-             }
-             of xx) {
-             Ex[rx[0]] = !0;
-             for (let xx = 1; xx < rx.length; xx++) Hx[rx[xx]] = !0
+       let wT = 0;
+       for (const NT of TT.achClaims) wT += NT.achXp;
+       return {
+         keys: TT.achClaims.map((TT => {
+           let {
+             achKey: wT
+           } = TT;
+           return wT
+         })),
+         xp: wT,
+         rewards: yT(TT.achClaims.map((TT => {
+           let {
+             achReward: wT
+           } = TT;
+           return wT && {
+             currency: wT.achCurrency,
+ ... (1 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L70-L79` → after: `L46-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L46-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/327.js#L46-L47) · [Before (L70-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/327.js#L70-L79)

```diff
-           let Kx = ox(Ex) + ox(Hx) + "*$";
-           return [new RegExp("^" + Kx), new RegExp(Kx)]
-         }(Ex);
-       return xx => {
-         let rx = xx.matchBefore(Kx);
-         return rx || xx.explicit ? {
-           from: rx ? rx.from : xx.pos,
-           options: Ex,
-           validFor: Hx
-         } : null
+         }))),
+         newLevel: dT.b ? TT.achNewLevel : null
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L84-L89` → after: `L52-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L52-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/327.js#L52-L57) · [Before (L84-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/327.js#L84-L89)

```diff
-       return Hx => {
-         for (let Ex = (0, vx.sb)(Hx.state).resolveInner(Hx.pos, -1); Ex; Ex = Ex.parent) {
-           if (xx.indexOf(Ex.name) > -1) return null;
-           if (Ex.type.isTop) break
-         }
-         return Ex(Hx)
+       const NT = [TT.newLevel, wT.newLevel].filter((TT => null !== TT));
+       return {
+         keys: [...TT.keys, ...wT.keys],
+         xp: TT.xp + wT.xp,
+         rewards: yT([...TT.rewards, ...wT.rewards]),
+         newLevel: 0 === NT.length ? null : Math.max(...NT)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L93-L94` → after: `L75-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L75-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/327.js#L75-L78) · [Before (L93-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/327.js#L93-L94)

```diff
-       constructor(xx, Ex, Hx, Kx) {
-         this.completion = xx, this.source = Ex, this.match = Hx, this.score = Kx
+       constructor(TT, wT) {
+         let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0,
+           dT = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, YT.e)(wT, "all");
+         this.record = TT, this.Ph = wT, this.isScopeUnlockable = NT, this.releaseNow = dT
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L96-L131` → after: `L80-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L80-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/327.js#L80-L81) · [Before (L96-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/327.js#L96-L131)

```diff
-     }
- 
-     function px(xx) {
-       return xx.selection.main.from
-     }
- 
-     function hx(xx, Ex) {
-       var Hx;
-       let {
-         source: Kx
-       } = xx, rx = Ex && "^" != Kx[0], vx = "$" != Kx[Kx.length - 1];
-       return rx || vx ? new RegExp(`${rx?"^":""}(?:${Kx})${vx?"$":""}`, null !== (Hx = xx.flags) && void 0 !== Hx ? Hx : xx.ignoreCase ? "i" : "") : xx
-     }
-     const Px = Kx.d.define();
- 
-     function Zx(xx, Ex, Hx, rx) {
- ... (20 more removed lines; see GitHub link above)
+       get release() {
+         return "function" === typeof this.releaseNow ? this.releaseNow() : this.releaseNow
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L133-L154` → after: `L83-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L83-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/327.js#L83-L84) · [Before (L133-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/327.js#L133-L154)

```diff
-     }
-     const jx = new WeakMap;
- 
-     function Yx(xx) {
-       if (!Array.isArray(xx)) return xx;
-       let Ex = jx.get(xx);
-       return Ex || jx.set(xx, Ex = fx(xx)), Ex
-     }
-     const Sx = Kx.L.define(),
-       dx = Kx.L.define();
-     class Gx {
-       constructor(xx) {
-         this.pattern = xx, this.chars = [], this.folded = [], this.any = [], this.precise = [], this.byWord = [], this.score = 0, this.matched = [];
-         for (let Ex = 0; Ex < xx.length;) {
-           let Hx = (0, Kx.Y)(xx, Ex),
-             rx = (0, Kx.ab)(Hx);
- ... (6 more removed lines; see GitHub link above)
+       isUnlocked(TT) {
+         return Object.hasOwn(this.record.unlocks, TT)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L156-L157` → after: `L86-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L86-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/327.js#L86-L87) · [Before (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/327.js#L156-L157)

```diff
-       ret(xx, Ex) {
-         return this.score = xx, this.matched = Ex, this
+       isClaimed(TT) {
+         return Object.hasOwn(this.record.claims, TT)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L159-L203` → after: `L89-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L89-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/327.js#L89-L114) · [Before (L159-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/327.js#L159-L203)

```diff
-       match(xx) {
-         if (0 == this.pattern.length) return this.ret(-100, []);
-         if (xx.length < this.pattern.length) return null;
-         let {
-           chars: Ex,
-           folded: Hx,
-           any: rx,
-           precise: vx,
-           byWord: Bx
-         } = this;
-         if (1 == Ex.length) {
-           let rx = (0, Kx.Y)(xx, 0),
-             vx = (0, Kx.ab)(rx),
-             Bx = vx == xx.length ? 0 : -100;
-           if (rx == Ex[0]);
-           else {
- ... (29 more removed lines; see GitHub link above)
+       isClaimable(TT) {
+         return this.isUnlocked(TT) && !this.isClaimed(TT) && null !== this.Ph.getDefinition(TT) && this.release.isKeyShown(TT)
+       }
+       getClaimableKeys() {
+         let TT = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+         return Object.keys(this.record.unlocks).filter((wT => {
+           var NT;
+           return this.isClaimable(wT) && (null === TT || (null === (NT = (0, dT.l)(wT)) || void 0 === NT ? void 0 : NT.scope) === TT)
+         })).sort(((TT, wT) => this.record.unlocks[TT] - this.record.unlocks[wT]))
+       }
+       getCounter(TT, wT) {
+         var NT;
+         return TT === yT.cb && yT.A.includes(wT) ? this.getDerivedCounters()[wT] : null !== (NT = this.record.counters[(0, dT.f)(TT, wT)]) && void 0 !== NT ? NT : 0
+       }
+       getDerivedCounters() {
+         const {
+ ... (10 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L207-L212` → after: `L117-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L117-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/327.js#L117-L122) · [Before (L207-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/327.js#L207-L212)

```diff
-       result(xx, Ex, Hx) {
-         let rx = [],
-           vx = 0;
-         for (let Bx of Ex) {
-           let xx = Bx + (this.astral ? (0, Kx.ab)((0, Kx.Y)(Hx, Bx)) : 1);
-           vx && rx[vx - 1] == Bx ? rx[vx - 1] = xx : (rx[vx++] = Bx, rx[vx++] = xx)
+       getShownDerivedCounters() {
+         const TT = this.getDerivedCounters(),
+           wT = {};
+         for (const NT of yT.A) {
+           const rT = (0, dT.f)(yT.cb, NT);
+           this.release.isCounterShown(rT) && (wT[rT] = TT[NT])
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L214` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/327.js#L124) · [Before (L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/327.js#L214)

```diff
-         return this.ret(xx - Hx.length, rx)
+         return wT
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L216-L219` → after: `L126-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L126-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/327.js#L126-L132) · [Before (L216-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/327.js#L216-L219)

```diff
-     }
-     class ux {
-       constructor(xx) {
-         this.pattern = xx, this.matched = [], this.score = 0, this.folded = xx.toLowerCase()
+       getAchievementXp() {
+         let TT = 0;
+         for (const wT in this.record.claims) {
+           const NT = this.Ph.getDefinition(wT);
+           NT && this.isUnlocked(wT) && (TT += (0, yT.Y)(NT))
+         }
+         return TT
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L221-L225` → after: `L134-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L134-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/327.js#L134-L136) · [Before (L221-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/327.js#L221-L225)

```diff
-       match(xx) {
-         if (xx.length < this.pattern.length) return null;
-         let Ex = xx.slice(0, this.pattern.length),
-           Hx = Ex == this.pattern ? 0 : Ex.toLowerCase() == this.folded ? -200 : null;
-         return null == Hx ? null : (this.matched = [0, Ex.length], this.score = Hx + (xx.length == this.pattern.length ? 0 : -100), this)
+       getPlayXp() {
+         var TT;
+         return Math.floor(null !== (TT = this.record.counters[dT.e]) && void 0 !== TT ? TT : 0) * GT.d
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L227-L276` → after: `L138-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/327.js#L138-L139) · [Before (L227-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/327.js#L227-L276)

```diff
-     }
-     const ax = Kx.s.define({
-       combine: xx => (0, Kx.bb)(xx, {
-         activateOnTyping: !0,
-         activateOnCompletion: () => !1,
-         activateOnTypingDelay: 100,
-         selectOnOpen: !0,
-         override: null,
-         closeOnBlur: !0,
-         maxRenderedOptions: 100,
-         defaultKeymap: !0,
-         tooltipClass: () => "",
-         optionClass: () => "",
-         aboveCursor: !1,
-         icons: !0,
-         addToOptions: [],
- ... (34 more removed lines; see GitHub link above)
+       getXp() {
+         return this.getPlayXp() + this.getAchievementXp()
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L278-L280` → after: `L141-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/327.js#L141-L142) · [Before (L278-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/327.js#L278-L280)

```diff
-       return {
-         style: `${hx}: ${ox/((Ex.bottom-Ex.top)/Bx.offsetHeight)}px; max-width: ${fx/((Ex.right-Ex.left)/Bx.offsetWidth)}px`,
-         class: "cm-completionInfo-" + (px ? cx ? "left-narrow" : "right-narrow" : Tx ? "left" : "right")
+       getLevel() {
+         return (0, oT.h)(this.getXp())
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L282-L295` → after: `L144-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L144-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/327.js#L144-L146) · [Before (L282-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/327.js#L282-L295)

```diff
-     }
-     const Ax = Kx.L.define();
- 
-     function bx(xx, Ex, Hx) {
-       if (xx <= Hx) return {
-         from: 0,
-         to: xx
-       };
-       if (Ex < 0 && (Ex = 0), Ex <= xx >> 1) {
-         let xx = Math.floor(Ex / Hx);
-         return {
-           from: xx * Hx,
-           to: (xx + 1) * Hx
-         }
+       isSetMastered(TT) {
+         const wT = (0, yT.ab)(TT);
+         return (0, yT.ab)(TT, Number.POSITIVE_INFINITY).length > 0 && wT.length > 0 && wT.every((wT => this.isUnlocked((0, dT.f)(TT.scope, wT))))
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L297-L300` → after: `L148-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L148-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/327.js#L148-L150) · [Before (L297-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/327.js#L297-L300)

```diff
-       let Kx = Math.floor((xx - Ex) / Hx);
-       return {
-         from: xx - (Kx + 1) * Hx,
-         to: xx - Kx * Hx
+       applyIncrement(TT, wT, NT, dT) {
+         const yT = this.addToSum(TT, wT, NT);
+         return yT ? this.unlockReachedTargets(yT, wT, dT) : []
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L302-L365` → after: `L152-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L152-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/327.js#L152-L154) · [Before (L302-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/327.js#L302-L365)

```diff
-     }
-     class Qx {
-       constructor(xx, Ex, Hx) {
-         this.view = xx, this.stateField = Ex, this.applyCompletion = Hx, this.info = null, this.infoDestroy = null, this.placeInfoReq = {
-           read: () => this.measureInfo(),
-           write: xx => this.placeInfo(xx),
-           key: this
-         }, this.space = null, this.currentClass = "";
-         let Kx = xx.state.field(Ex),
-           {
-             options: rx,
-             selected: vx
-           } = Kx.open,
-           Bx = xx.state.facet(ax);
-         this.optionContent = function(xx) {
-           let Ex = xx.addToOptions.slice();
- ... (48 more removed lines; see GitHub link above)
+       unlockCounterTargets(TT, wT, NT) {
+         const dT = this.getStoredCounterSet(TT, wT, "sum");
+         return dT ? this.unlockReachedTargets(dT, wT, NT) : []
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L367-L368` → after: `L156-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/327.js#L156-L157) · [Before (L367-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/327.js#L367-L368)

```diff
-       mount() {
-         this.updateSel()
+       applyMax(TT, wT, NT, dT) {
+         return this.raiseCounter(this.getStoredCounterSet(TT, wT, "max"), TT, wT, NT, dT)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L370-L373` → after: `L159-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L159-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/327.js#L159-L161) · [Before (L370-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/327.js#L370-L373)

```diff
-       showOptions(xx, Ex) {
-         this.list && this.list.remove(), this.list = this.dom.appendChild(this.createListBox(xx, Ex, this.range)), this.list.addEventListener("scroll", (() => {
-           this.info && this.view.requestMeasure(this.placeInfoReq)
-         }))
+       seedCounter(TT, wT, NT, dT) {
+         var yT;
+         return this.raiseCounter(null !== (yT = this.getStoredCounterSet(TT, wT, "sum")) && void 0 !== yT ? yT : this.getStoredCounterSet(TT, wT, "max"), TT, wT, NT, dT)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L375` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/327.js#L163) · [Before (L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/327.js#L375)

```diff
-       update(xx) {
+       raiseCounter(TT, wT, NT, yT, rT) {
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L377-L386` → after: `L165-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L165-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/327.js#L165-L167) · [Before (L377-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/327.js#L377-L386)

```diff
-         let Hx = xx.state.field(this.stateField),
-           Kx = xx.startState.field(this.stateField);
-         if (this.updateTooltipClass(xx.state), Hx != Kx) {
-           let {
-             options: rx,
-             selected: vx,
-             disabled: Bx
-           } = Hx.open;
-           Kx.open && Kx.open.options == rx || (this.range = bx(rx.length, vx, xx.state.facet(ax).maxRenderedOptions), this.showOptions(rx, Hx.id)), this.updateSel(), Bx != (null === (Ex = Kx.open) || void 0 === Ex ? void 0 : Ex.disabled) && this.dom.classList.toggle("cm-tooltip-a … [truncated]
-         }
+         if (!TT || !(Number.isSafeInteger(yT) && yT >= 0)) return console.warn(`Ignored achievement counter ${wT}/${NT} raised to ${yT}`), [];
+         const YT = (0, dT.f)(wT, NT);
+         return yT <= (null !== (xT = this.record.counters[YT]) && void 0 !== xT ? xT : 0) ? [] : (this.record.counters[YT] = yT, this.unlockReachedTargets(TT, NT, rT))
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L388-L394` → after: `L169-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L169-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/327.js#L169-L170) · [Before (L388-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/327.js#L388-L394)

```diff
-       updateTooltipClass(xx) {
-         let Ex = this.tooltipClass(xx);
-         if (Ex != this.currentClass) {
-           for (let xx of this.currentClass.split(" ")) xx && this.dom.classList.remove(xx);
-           for (let xx of Ex.split(" ")) xx && this.dom.classList.add(xx);
-           this.currentClass = Ex
-         }
+       unlock(TT, wT, NT) {
+         return this.unlockWithoutMeta(TT, wT, NT) ? [(0, dT.f)(TT, wT), ...this.evaluateDerivedUnlocks(NT)] : []
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L396-L397` → after: `L172-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L172-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/327.js#L172-L175) · [Before (L396-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/327.js#L396-L397)

```diff
-       positioned(xx) {
-         this.space = xx, this.info && this.view.requestMeasure(this.placeInfoReq)
+       unlockWithoutMeta(TT, wT, NT) {
+         const rT = (0, dT.f)(TT, wT),
+           xT = this.Ph.getDefinition(rT);
+         return !xT || xT.progress || (0, yT.fb)(xT, 1e3 * NT) ? (console.warn(`Ignored direct unlock of achievement ${rT}`), !1) : !(this.isUnlocked(rT) || !this.isScopeUnlockable(TT)) && (this.record.unlocks[rT] = NT, !0)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L399-L417` → after: `L177-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L177-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/327.js#L177-L181) · [Before (L399-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/327.js#L399-L417)

```diff
-       updateSel() {
-         let xx = this.view.state.field(this.stateField),
-           Ex = xx.open;
-         (Ex.selected > -1 && Ex.selected < this.range.from || Ex.selected >= this.range.to) && (this.range = bx(Ex.options.length, Ex.selected, this.view.state.facet(ax).maxRenderedOptions), this.showOptions(Ex.options, xx.id));
-         let Hx = this.updateSelectedOption(Ex.selected);
-         if (Hx) {
-           this.destroyInfo();
-           let {
-             completion: Kx
-           } = Ex.options[Ex.selected], {
-             info: vx
-           } = Kx;
-           if (!vx) return;
-           let Bx = "string" === typeof vx ? document.createTextNode(vx) : vx(Kx);
-           if (!Bx) return;
-           "then" in Bx ? Bx.then((Ex => {
- ... (3 more removed lines; see GitHub link above)
+       takeUnannouncedOutOfGame() {
+         const {
+           announcedOutOfGame: TT
+         } = this.record, wT = hT.c.filter((wT => this.isUnlocked(wT) && !TT.includes(wT)));
+         return this.record.announcedOutOfGame = (0, xT.n)([...TT, ...wT]), wT
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L419-L430` → after: `L183-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L183-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/327.js#L183-L185) · [Before (L419-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/327.js#L419-L430)

```diff
-       addInfoPane(xx, Ex) {
-         this.destroyInfo();
-         let Hx = this.info = document.createElement("div");
-         if (Hx.className = "cm-tooltip cm-completionInfo", Hx.id = "cm-completionInfo-" + Math.floor(65535 * Math.random()).toString(16), null != xx.nodeType) Hx.appendChild(xx), this.infoDestroy = null;
-         else {
-           let {
-             dom: Ex,
-             destroy: Kx
-           } = xx;
-           Hx.appendChild(Ex), this.infoDestroy = Kx || null
-         }
-         this.dom.appendChild(Hx), this.view.requestMeasure(this.placeInfoReq)
+       markModePlayed(TT, wT) {
+         const NT = this.Ph.getModeKey(TT);
+         return !this.record.modesPlayed.includes(NT) && this.record.modesPlayed.length < xT.d && this.record.modesPlayed.push(NT), this.evaluateDerivedUnlocks(wT)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L432-L440` → after: `L187-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L187-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/327.js#L187-L196) · [Before (L432-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/327.js#L432-L440)

```diff
-       updateSelectedOption(xx) {
-         let Ex = null;
-         for (let Hx = this.list.firstChild, Kx = this.range.from; Hx; Hx = Hx.nextSibling, Kx++) "LI" == Hx.nodeName && Hx.id ? Kx == xx ? Hx.hasAttribute("aria-selected") || (Hx.setAttribute("aria-selected", "true"), Ex = Hx) : Hx.hasAttribute("aria-selected") && (Hx.removeAttri … [truncated]
-         return Ex && function(xx, Ex) {
-           let Hx = xx.getBoundingClientRect(),
-             Kx = Ex.getBoundingClientRect(),
-             rx = Hx.height / xx.offsetHeight;
-           Kx.top < Hx.top ? xx.scrollTop -= (Hx.top - Kx.top) / rx : Kx.bottom > Hx.bottom && (xx.scrollTop += (Kx.bottom - Hx.bottom) / rx)
-         }(this.list, Ex), Ex
+       evaluateDerivedUnlocks(TT) {
+         const wT = this.release.shown.globalSet,
+           NT = [];
+         let dT;
+         do {
+           dT = NT.length;
+           const rT = this.getDerivedCounters();
+           for (const dT of yT.A) Object.hasOwn(wT.counters, dT) && NT.push(...this.unlockTargetsAt(wT, dT, rT[dT], TT))
+         } while (NT.length > dT);
+         return NT
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L442-L455` → after: `L198-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L198-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/327.js#L198-L204) · [Before (L442-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/327.js#L442-L455)

```diff
-       measureInfo() {
-         let xx = this.dom.querySelector("[aria-selected]");
-         if (!xx || !this.info) return null;
-         let Ex = this.dom.getBoundingClientRect(),
-           Hx = this.info.getBoundingClientRect(),
-           Kx = xx.getBoundingClientRect(),
-           rx = this.space;
-         if (!rx) {
-           let xx = this.dom.ownerDocument.documentElement;
-           rx = {
-             left: 0,
-             top: 0,
-             right: xx.clientWidth,
-             bottom: xx.clientHeight
+       getUnlockSteps(TT) {
+         return TT.map((TT => {
+           const wT = this.Ph.getDefinition(TT);
+           return {
+             key: TT,
+             unlockedAt: this.record.unlocks[TT],
+             xp: wT ? (0, yT.Y)(wT) : 0
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L457-L458` → after: `L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/327.js#L206) · [Before (L457-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/327.js#L457-L458)

```diff
-         }
-         return Kx.top > Math.min(rx.bottom, Ex.bottom) - 10 || Kx.bottom < Math.max(rx.top, Ex.top) + 10 ? null : this.view.state.facet(ax).positionInfo(this.view, Ex, Kx, Hx, rx, this.dom)
+         }))
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L460-L461` → after: `L208-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L208-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/327.js#L208-L210) · [Before (L460-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/327.js#L460-L461)

```diff
-       placeInfo(xx) {
-         this.info && (xx ? (xx.style && (this.info.style.cssText = xx.style), this.info.className = "cm-tooltip cm-completionInfo " + (xx.class || "")) : this.info.style.cssText = "top: -1e6px")
+       claimWithoutMeta(TT, wT) {
+         const NT = (0, dT.l)(TT);
+         return !!(NT && this.isClaimable(TT) && this.isScopeUnlockable(NT.scope)) && (this.record.claims[TT] = wT, !0)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L463-L466` → after: `L212-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L212-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/327.js#L212-L215) · [Before (L463-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/327.js#L463-L466)

```diff
-       createListBox(xx, Ex, Hx) {
-         const Kx = document.createElement("ul");
-         Kx.id = Ex, Kx.setAttribute("role", "listbox"), Kx.setAttribute("aria-expanded", "true"), Kx.setAttribute("aria-label", this.view.state.phrase("Completions")), Kx.addEventListener("mousedown", (xx => {
-           xx.target == Kx && xx.preventDefault()
+       getClaimSteps(TT) {
+         const wT = TT.map((TT => {
+           const wT = this.Ph.getDefinition(TT);
+           return wT ? (0, yT.Y)(wT) : 0
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L468-L493` → after: `L217-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L217-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/327.js#L217-L229) · [Before (L468-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/327.js#L468-L493)

```diff
-         let rx = null;
-         for (let vx = Hx.from; vx < Hx.to; vx++) {
-           let {
-             completion: Bx,
-             match: ox
-           } = xx[vx], {
-             section: fx
-           } = Bx;
-           if (fx) {
-             let xx = "string" == typeof fx ? fx : fx.name;
-             if (xx != rx && (vx > Hx.from || 0 == Hx.from))
-               if (rx = xx, "string" != typeof fx && fx.header) Kx.appendChild(fx.header(fx));
-               else {
-                 Kx.appendChild(document.createElement("completion-section")).textContent = xx
-               }
-           }
- ... (10 more removed lines; see GitHub link above)
+         let NT = this.getXp();
+         for (const yT of wT) NT -= yT;
+         let dT = (0, oT.h)(NT).level;
+         return TT.map(((TT, yT) => {
+           NT += wT[yT];
+           const rT = (0, oT.h)(NT).level,
+             xT = {
+               key: TT,
+               xp: wT[yT],
+               newLevel: rT > dT ? rT : null
+             };
+           return dT = rT, xT
+         }))
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L495-L496` → after: `L231-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L231-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/327.js#L231-L234) · [Before (L495-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/327.js#L495-L496)

```diff
-       destroyInfo() {
-         this.info && (this.infoDestroy && this.infoDestroy(), this.info.remove(), this.info = null)
+       setShowcase(TT) {
+         let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
+         const NT = TT.length <= xT.f && new Set(TT).size === TT.length && TT.every((TT => this.isUnlocked(TT) && null !== this.Ph.getDefinition(TT) && this.release.isKeyShown(TT)));
+         return NT && (this.record.showcase = [...TT], this.record.showcaseChosenAt = Math.max(wT, this.record.showcaseChosenAt + 1)), NT
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L498-L499` → after: `L236-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L236-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/327.js#L236-L263) · [Before (L498-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/327.js#L498-L499)

```diff
-       destroy() {
-         this.destroyInfo()
+       unlockStoredTargets(TT, wT) {
+         const NT = this.Ph.getAchievementSet(TT);
+         return NT ? Object.keys(NT.counters).flatMap((TT => "derived" === (0, yT.E)(NT, TT) ? [] : this.unlockReachedTargets(NT, TT, wT))) : []
+       }
+       getStoredCounterSet(TT, wT, NT) {
+         const dT = this.Ph.getAchievementSet(TT);
+         return dT && Object.hasOwn(dT.counters, wT) && (0, yT.E)(dT, wT) === NT ? dT : null
+       }
+       addToSum(TT, wT, NT) {
+         var yT;
+         const rT = this.getStoredCounterSet(TT, wT, "sum");
+         if (!rT || !(Number.isSafeInteger(NT) && NT > 0)) return console.warn(`Ignored achievement increment of ${TT}/${wT} by ${NT}`), null;
+         const xT = (0, dT.f)(TT, wT);
+         return this.record.counters[xT] = (null !== (yT = this.record.counters[xT]) && void 0 !== yT ? yT : 0) + NT, rT
+       }
+       unlockReachedTargets(TT, wT, NT) {
+ ... (12 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L502-L505` → after: `L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/327.js#L266) · [Before (L502-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/327.js#L502-L505)

```diff
- 
-     function nx(xx, Ex) {
-       return Hx => new Qx(Hx, xx, Ex)
-     }
+     const WT = (0, dT.f)(yT.cb, "modes_played");
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L508` → after: `L269-L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L269-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/327.js#L269-L309) · [Before (L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/327.js#L508)

```diff
-       return 100 * (xx.boost || 0) + (xx.apply ? 10 : 0) + (xx.info ? 5 : 0) + (xx.type ? 1 : 0)
+       let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rT.f;
+       const NT = {
+           ...(0, xT.h)(),
+           unlocks: {
+             ...TT.unlocks
+           },
+           claims: {
+             ...TT.claims
+           },
+           counters: {
+             ...TT.counters
+           }
+         },
+         dT = (0, YT.e)(wT, TT.releasedScopes),
+         yT = new mT(NT, wT, void 0, dT),
+         GT = {
+ ... (25 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L511-L515` → after: `L331-L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L331-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/327.js#L331-L332) · [Before (L511-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/327.js#L511-L515)

```diff
-       constructor(xx, Ex, Hx, Kx, rx, vx) {
-         this.options = xx, this.attrs = Ex, this.tooltip = Hx, this.timestamp = Kx, this.selected = rx, this.disabled = vx
-       }
-       setSelected(xx, Ex) {
-         return xx == this.selected || xx >= this.options.length ? this : new Dx(this.options, gx(Ex, xx), this.tooltip, this.timestamp, xx, this.disabled)
+       constructor() {
+         this.listeners = new Set, this.held = []
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L517-L586` → after: `L334-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L334-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/327.js#L334-L340) · [Before (L517-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/327.js#L517-L586)

```diff
-       static build(xx, Ex, Hx, Kx, rx, vx) {
-         if (Kx && !vx && xx.some((xx => xx.isPending))) return Kx.setDisabled();
-         let Bx = function(xx, Ex) {
-           let Hx = [],
-             Kx = null,
-             rx = null,
-             vx = xx => {
-               Hx.push(xx);
-               let {
-                 section: Ex
-               } = xx.completion;
-               if (Ex) {
-                 Kx || (Kx = []);
-                 let xx = "string" == typeof Ex ? Ex : Ex.name;
-                 Kx.some((Ex => Ex.name == xx)) || Kx.push("string" == typeof Ex ? {
-                   name: xx
- ... (54 more removed lines; see GitHub link above)
+       subscribe(TT) {
+         return this.listeners.add(TT), this.held.length > 0 && queueMicrotask((() => {
+           const TT = this.held;
+           this.held = [];
+           for (const wT of TT) this.tell(wT)
+         })), () => {
+           this.listeners.delete(TT)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L594-L598` → after: `L343-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L343-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/327.js#L343-L347) · [Before (L594-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/327.js#L594-L598)

```diff
-       map(xx) {
-         return new Dx(this.options, this.attrs, {
-           ...this.tooltip,
-           pos: xx.mapPos(this.tooltip.pos)
-         }, this.timestamp, this.selected, this.disabled)
+       emit(TT) {
+         0 === this.listeners.size ? this.held.push(TT) : this.tell(TT)
+       }
+       dropHeld() {
+         this.held = []
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L600-L601` → after: `L349-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L349-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/327.js#L349-L350) · [Before (L600-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/327.js#L600-L601)

```diff
-       setDisabled() {
-         return new Dx(this.options, this.attrs, this.tooltip, this.timestamp, this.selected, !0)
+       tell(TT) {
+         for (const wT of this.listeners) wT(TT)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L605-L606` → after: `L354-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L354-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/327.js#L354-L356) · [Before (L605-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/327.js#L605-L606)

```diff
-       constructor(xx, Ex, Hx) {
-         this.active = xx, this.id = Ex, this.open = Hx
+       constructor(TT) {
+         let wT = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : rT.f;
+         this.sender = TT, this.Ph = wT, this.snapshot = void 0, this.listeners = new Set, this.unlocks = new RT, this.backfills = new RT, this.claimed = new RT, this.announced = new Set, this.snapshot = this.buildSnapshot(AT())
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L608-L609` → after: `L358-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L358-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/327.js#L358-L359) · [Before (L608-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/327.js#L608-L609)

```diff
-       static start() {
-         return new Fx(Vx, "cm-ac-" + Math.floor(2e6 * Math.random()).toString(36), null)
+       getSnapshot() {
+         return this.snapshot
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L611-L630` → after: `L361-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L361-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/327.js#L361-L364) · [Before (L611-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/327.js#L611-L630)

```diff
-       update(xx) {
-         let {
-           state: Ex
-         } = xx, Hx = Ex.facet(ax), Kx = (Hx.override || Ex.languageDataAt("autocomplete", px(Ex)).map(Yx)).map((Ex => (this.active.find((xx => xx.source == Ex)) || new lx(Ex, this.active.some((xx => 0 != xx.state)) ? 1 : 0)).update(xx, Hx)));
-         Kx.length == this.active.length && Kx.every(((xx, Ex) => xx == this.active[Ex])) && (Kx = this.active);
-         let rx = this.open,
-           vx = xx.effects.some((xx => xx.is(Ux)));
-         rx && xx.docChanged && (rx = rx.map(xx.changes)), xx.selection || Kx.some((Ex => Ex.hasResult() && xx.changes.touchesRange(Ex.from, Ex.to))) || ! function(xx, Ex) {
-           if (xx == Ex) return !0;
-           for (let Hx = 0, Kx = 0;;) {
-             for (; Hx < xx.length && !xx[Hx].hasResult();) Hx++;
-             for (; Kx < Ex.length && !Ex[Kx].hasResult();) Kx++;
-             let rx = Hx == xx.length,
-               vx = Kx == Ex.length;
-             if (rx || vx) return rx == vx;
-             if (xx[Hx++].result != Ex[Kx++].result) return !1
- ... (4 more removed lines; see GitHub link above)
+       subscribe(TT) {
+         return this.listeners.add(TT), () => {
+           this.listeners.delete(TT)
+         }
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L632-L633` → after: `L366-L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L366-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/327.js#L366-L367) · [Before (L632-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/327.js#L632-L633)

```diff
-       get tooltip() {
-         return this.open ? this.open.tooltip : null
+       onUnlock(TT) {
+         return this.unlocks.subscribe(TT)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L635-L636` → after: `L369-L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L369-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/327.js#L369-L370) · [Before (L635-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/327.js#L635-L636)

```diff
-       get attrs() {
-         return this.open ? this.open.attrs : this.active.length ? Xx : qx
+       onBackfill(TT) {
+         return this.backfills.subscribe(TT)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L638-L657` → after: `L372-L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L372-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/327.js#L372-L373) · [Before (L638-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/327.js#L638-L657)

```diff
-     }
-     const Xx = {
-         "aria-autocomplete": "list"
-       },
-       qx = {};
- 
-     function gx(xx, Ex) {
-       let Hx = {
-         "aria-autocomplete": "list",
-         "aria-haspopup": "listbox",
-         "aria-controls": xx
-       };
-       return Ex > -1 && (Hx["aria-activedescendant"] = xx + "-" + Ex), Hx
-     }
-     const Vx = [];
- 
- ... (4 more removed lines; see GitHub link above)
+       onClaimed(TT) {
+         return this.claimed.subscribe(TT)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L659-L665` → after: `L375-L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L375-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/327.js#L375-L377) · [Before (L659-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/327.js#L659-L665)

```diff
-       let Hx = xx.isUserEvent("input.type");
-       return Hx && Ex.activateOnTyping ? 5 : Hx ? 1 : xx.isUserEvent("delete.backward") ? 2 : xx.selection ? 8 : xx.docChanged ? 16 : 0
-     }
-     class lx {
-       constructor(xx, Ex) {
-         let Hx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         this.source = xx, this.state = Ex, this.explicit = Hx
+       setRequestSender(TT) {
+         const wT = this.sender;
+         return this.sender = TT, wT
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L667-L668` → after: `L379-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L379-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/327.js#L379-L381) · [Before (L667-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/327.js#L667-L668)

```diff
-       hasResult() {
-         return !1
+       applyServerMessage(TT) {
+         const wT = (0, xT.m)(TT);
+         wT && this.apply(wT)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L670-L671` → after: `L383-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L383-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/327.js#L383-L390) · [Before (L670-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/327.js#L670-L671)

```diff
-       get isPending() {
-         return 1 == this.state
+       setShowcase(TT) {
+         return TT.length <= YT.f && new Set(TT).size === TT.length && TT.every((TT => Object.hasOwn(this.snapshot.unlocks, TT) && null !== this.snapshot.shown.getDefinition(TT))) && this.sendShown({
+           achKind: "setShowcase",
+           achKeys: [...TT]
+         }, {
+           ...this.snapshot,
+           showcase: [...TT]
+         })
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L673-L681` → after: `L392-L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L392-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/327.js#L392-L402) · [Before (L673-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/327.js#L673-L681)

```diff
-       update(xx, Ex) {
-         let Hx = Ix(xx, Ex),
-           Kx = this;
-         (8 & Hx || 16 & Hx && this.touches(xx)) && (Kx = new lx(Kx.source, 0)), 4 & Hx && 0 == Kx.state && (Kx = new lx(this.source, 1)), Kx = Kx.updateFor(xx, Hx);
-         for (let rx of xx.effects)
-           if (rx.is(Sx)) Kx = new lx(Kx.source, 1, rx.value);
-           else if (rx.is(dx)) Kx = new lx(Kx.source, 0);
-         else if (rx.is(Ux))
-           for (let xx of rx.value) xx.source == Kx.source && (Kx = xx);
+       claim(TT) {
+         const wT = [...new Set(TT)].filter((TT => this.snapshot.claimable.includes(TT)));
+         let NT = !1;
+         for (let dT = 0; dT < wT.length; dT += xT.e) {
+           const TT = wT.slice(dT, dT + xT.e);
+           if (!this.sendShown({
+               achKind: "claim",
+               achKeys: TT
+             }, this.withClaimed(TT))) break;
+           NT = !0
+         }
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L684-L685` → after: `L405-L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L405-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/327.js#L405-L570) · [Before (L684-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/327.js#L684-L685)

```diff
-       updateFor(xx, Ex) {
-         return this.map(xx.changes)
+       claimAll(TT) {
+         const wT = this.snapshot.claimable.filter((wT => {
+           var NT;
+           return null === TT || (null === (NT = (0, GT.l)(wT)) || void 0 === NT ? void 0 : NT.scope) === TT
+         }));
+         return wT.length > 0 && this.sendShown({
+           achKind: "claimAll",
+           achScope: TT
+         }, this.withClaimed(wT))
+       }
+       sendShown(TT, wT) {
+         const NT = this.snapshot;
+         return this.snapshot = wT, this.notify(), !!this.sender.send(TT) || (this.snapshot === wT && (this.snapshot = NT, this.notify()), !1)
+       }
+       apply(TT) {
+         switch (TT.achKind) {
+ ... (150 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L687-L688` → after: `L572-L573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L572-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/327.js#L572-L573) · [Before (L687-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/327.js#L687-L688)

```diff
-       map(xx) {
-         return this
+       buildSnapshot(TT) {
+         return (0, mT.c)(TT, this.Ph)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L690-L691` → after: `L575-L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L575-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/327.js#L575-L592) · [Before (L690-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/327.js#L690-L691)

```diff
-       touches(xx) {
-         return xx.changes.touchesRange(px(xx.state))
+       notify() {
+         for (const TT of this.listeners) TT()
+       }
+     }
+ 
+     function AT() {
+       return {
+         hasRecord: !1,
+         releasedScopes: VT.d.releasedSets,
+         scopes: [],
+         rewardScopes: [],
+         unlocks: (0, dT.g)(),
+         claims: (0, dT.g)(),
+         counters: (0, dT.g)(),
+         showcase: [],
+         creatorGames: [],
+ ... (2 more added lines; see GitHub link above)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L694-L696` → after: `L595-L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L595-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/327.js#L595-L605) · [Before (L694-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/327.js#L694-L696)

```diff
-     class yx extends lx {
-       constructor(xx, Ex, Hx, Kx, rx, vx) {
-         super(xx, 3, Ex), this.limit = Hx, this.result = Kx, this.from = rx, this.to = vx
+ 
+     function DT(TT) {
+       const wT = (0, dT.g)();
+       for (const NT in TT) wT[NT] = TT[NT];
+       return wT
+     }
+     const MT = new ST(new class {
+       constructor() {
+         this.sentAtMs = [], this.queued = [], this.queuedFor = null, this.timer = null, FT.c.subscribe("connectedGameChanged", (() => {
+           (0, BT.e)().websocketUrl !== this.queuedFor && this.dropQueued()
+         }))
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L698` → after: `L607-L614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L607-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/327.js#L607-L614) · [Before (L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/327.js#L698)

```diff
-       hasResult() {
+       send(TT) {
+         if (null === (0, BT.e)().websocketUrl) return !1;
+         0 === this.queued.length && (this.queuedFor = (0, BT.e)().websocketUrl), this.queued.push(TT);
+         try {
+           this.flush()
+         } catch (wT) {
+           return this.dropQueued(), console.warn("Dropped achievement requests made outside a game", wT), !1
+         }
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L701-L715` → after: `L617-L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L617-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/327.js#L617-L618) · [Before (L701-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/327.js#L701-L715)

```diff
-       updateFor(xx, Ex) {
-         var Hx;
-         if (!(3 & Ex)) return this.map(xx.changes);
-         let Kx = this.result;
-         Kx.map && !xx.changes.empty && (Kx = Kx.map(Kx, xx.changes));
-         let rx = xx.changes.mapPos(this.from),
-           vx = xx.changes.mapPos(this.to, 1),
-           ox = px(xx.state);
-         if (ox > vx || !Kx || 2 & Ex && (px(xx.startState) == this.from || ox < this.limit)) return new lx(this.source, 4 & Ex ? 1 : 0);
-         let fx = xx.changes.mapPos(this.limit);
-         return function(xx, Ex, Hx, Kx) {
-           if (!xx) return !1;
-           let rx = Ex.sliceDoc(Hx, Kx);
-           return "function" == typeof xx ? xx(rx, Hx, Kx, Ex) : hx(xx, !0).test(rx)
-         }(Kx.validFor, xx.state, rx, vx) ? new yx(this.source, this.explicit, fx, Kx, rx, vx) : Kx.update && (Kx = Kx.update(Kx, rx, vx, new Bx(xx.state, ox, !1))) ? new yx(this.source, this.explicit, fx, Kx, Kx.from, null !== (Hx = Kx.to) && void 0 !== Hx ? Hx : px(xx.state)) :  … [truncated]
+       dropQueued() {
+         this.queued.length = 0, null !== this.timer && (clearTimeout(this.timer), this.timer = null)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L717-L722` → after: `L620-L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L620-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/327.js#L620-L634) · [Before (L717-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/327.js#L717-L722)

```diff
-       map(xx) {
-         if (xx.empty) return this;
-         return (this.result.map ? this.result.map(this.result, xx) : this.result) ? new yx(this.source, this.explicit, xx.mapPos(this.limit), this.result, xx.mapPos(this.from), xx.mapPos(this.to, 1)) : new lx(this.source, 0)
-       }
-       touches(xx) {
-         return xx.changes.touchesRange(this.from, this.to)
+       flush() {
+         const TT = Date.now();
+         for (; this.sentAtMs.length > 0 && TT - this.sentAtMs[0] >= 1e4;) this.sentAtMs.shift();
+         for (; this.queued.length > 0 && this.sentAtMs.length < 9;) {
+           const wT = this.queued.shift();
+           WT.gameBridge.send("achievementRequest", wT), this.sentAtMs.push(TT)
+         }
+         this.queued.length > 0 && null === this.timer && (this.timer = setTimeout((() => {
+           this.timer = null;
+           try {
+             this.flush()
+           } catch (TT) {
+             this.dropQueued(), console.warn("Dropped achievement requests", TT)
+           }
+         }), this.sentAtMs[0] + 1e4 - TT))
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L735-L740` → after: `L654-L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L654-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/327.js#L654-L683) · [Before (L735-L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/327.js#L735-L740)

```diff
-       const Hx = Ex.completion.apply || Ex.completion.label;
-       let Kx = xx.state.field(kx).active.find((xx => xx.source == Ex.source));
-       return Kx instanceof yx && ("string" == typeof Hx ? xx.dispatch({
-         ...Zx(xx.state, Hx, Kx.from, Kx.to),
-         annotations: Px.of(Ex.completion)
-       }) : Hx(xx, Ex.completion, Kx.from, Kx.to), !0)
+       let NT = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
+       return (0, yT.g)() || (0, dT.e)(TT, wT, NT)
+     }
+ 
+     function oT(TT, wT) {
+       return wT === xT.cb || (0, rT.h)(wT) || ("all" === TT || TT.includes(wT)) && YT(wT)
+     }
+     const VT = {
+       writes: !0,
+       ui: !0,
+       disabledScopes: [],
+       releasedSets: (0, yT.g)() ? "all" : [],
+       reason: "",
+       by: "",
+       changedAtMs: 0
+     };
+ ... (14 more added lines; see GitHub link above)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L745-L756` → after: `L687-L703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L687-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/327.js#L687-L703) · [Before (L745-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/327.js#L745-L756)

```diff
-       let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "option";
-       return Hx => {
-         let Kx = Hx.state.field(kx, !1);
-         if (!Kx || !Kx.open || Kx.open.disabled || Date.now() - Kx.open.timestamp < Hx.state.facet(ax).interactionDelay) return !1;
-         let vx, Bx = 1;
-         "page" == Ex && (vx = (0, rx.z)(Hx, Kx.open.tooltip)) && (Bx = Math.max(2, Math.floor(vx.dom.offsetHeight / vx.dom.querySelector("li").offsetHeight) - 1));
-         let {
-           length: ox
-         } = Kx.open.options, fx = Kx.open.selected > -1 ? Kx.open.selected + Bx * (xx ? 1 : -1) : xx ? 0 : ox - 1;
-         return fx < 0 ? fx = "page" == Ex ? 0 : ox - 1 : fx >= ox && (fx = "page" == Ex ? ox - 1 : 0), Hx.dispatch({
-           effects: Ax.of(fx)
-         }), !0
+       return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : GT(TT)).reduce(((wT, NT) => wT + (0, YT.Y)(TT.achievements[NT])), 0)
+     }
+ 
+     function VT(TT, wT, NT) {
+       return GT(TT).filter((dT => {
+         const yT = TT.achievements[dT].progress;
+         return (null === yT || void 0 === yT ? void 0 : yT.counter) === wT && yT.target > NT
+       }))
+     }
+ 
+     function hT(TT) {
+       const wT = wT => (0, yT.h)(TT.scope, wT),
+         NT = wT => (0, yT.h)(TT.scope, wT, "counter");
+       return Object.keys(TT.achievements).every(wT) && Object.keys(TT.counters).every(NT) ? TT : {
+         ...TT,
+         achievements: (0, dT.k)(TT.achievements, wT),
+ ... (1 more added lines; see GitHub link above)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L764-L819` → after: `L708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/327.js#L708) · [Before (L764-L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/327.js#L764-L819)

```diff
-         this.active = xx, this.context = Ex, this.time = Date.now(), this.updates = [], this.done = void 0
-       }
-     }
-     const Ox = rx.m.fromClass(class {
-         constructor(xx) {
-           this.view = xx, this.debounceUpdate = -1, this.running = [], this.debounceAccept = -1, this.pendingStart = !1, this.composing = 0;
-           for (let Ex of xx.state.field(kx).active) Ex.isPending && this.startQuery(Ex)
-         }
-         update(xx) {
-           let Ex = xx.state.field(kx),
-             Hx = xx.state.facet(ax);
-           if (!xx.selectionSet && !xx.docChanged && xx.startState.field(kx) == Ex) return;
-           let Kx = xx.transactions.some((xx => {
-             let Ex = Ix(xx, Hx);
-             return 8 & Ex || (xx.selection || xx.docChanged) && !(3 & Ex)
-           }));
- ... (40 more removed lines; see GitHub link above)
+         this.shown = void 0, this.scopes = void 0, this.isScopeShown = TT => (0, rT.h)(TT) || null !== this.shown.getAchievementSet(TT), this.isKeyShown = TT => {
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L821-L1179` → after: `L710-L717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L710-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/327.js#L710-L717) · [Before (L821-L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/327.js#L821-L1179)

```diff
-           this.debounceAccept > -1 && clearTimeout(this.debounceAccept), this.debounceAccept = -1;
-           let Ex = [],
-             Hx = this.view.state.facet(ax),
-             Kx = this.view.state.field(kx);
-           for (let rx = 0; rx < this.running.length; rx++) {
-             let vx = this.running[rx];
-             if (void 0 === vx.done) continue;
-             if (this.running.splice(rx--, 1), vx.done) {
-               let Kx = px(vx.updates.length ? vx.updates[0].startState : this.view.state),
-                 rx = Math.min(Kx, vx.done.from + (vx.active.explicit ? 0 : 1)),
-                 Bx = new yx(vx.active.source, vx.active.explicit, rx, vx.done, vx.done.from, null !== (xx = vx.done.to) && void 0 !== xx ? xx : Kx);
-               for (let xx of vx.updates) Bx = Bx.update(xx, Hx);
-               if (Bx.hasResult()) {
-                 Ex.push(Bx);
-                 continue
-               }
- ... (343 more removed lines; see GitHub link above)
+           const NT = null === (wT = (0, rT.l)(TT)) || void 0 === wT ? void 0 : wT.scope;
+           return void 0 !== NT && ((0, rT.h)(NT) || null !== this.shown.getDefinition(TT))
+         }, this.isCounterShown = TT => {
+           const wT = (0, rT.l)(TT);
+           if (!wT) return !1;
+           if ((0, rT.h)(wT.scope)) return !0;
+           const NT = this.shown.getAchievementSet(wT.scope);
+           return null !== NT && Object.hasOwn(NT.counters, wT.name)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L1181-L1212` → after: `L719-L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L719-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/327.js#L719-L747) · [Before (L1181-L1212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/327.js#L1181-L1212)

```diff
-         if (ox.length && (cx.selection = BE(ox, 0)), ox.some((xx => xx.field > 0))) {
-           let Ex = new HE(ox, 0),
-             Hx = cx.effects = [KE.of(Ex)];
-           void 0 === xx.state.field(vE, !1) && Hx.push(Kx.L.appendConfig.of([vE, pE, PE, zx]))
-         }
-         xx.dispatch(xx.state.update(cx))
-       }
-     }
- 
-     function fE(xx) {
-       return Ex => {
-         let {
-           state: Hx,
-           dispatch: Kx
-         } = Ex, rx = Hx.field(vE, !1);
-         if (!rx || xx < 0 && 0 == rx.active) return !1;
- ... (16 more removed lines; see GitHub link above)
+         const NT = TT.sets.filter((NT => NT !== TT.globalSet && (0, yT.j)(wT, NT.scope))).map(hT),
+           dT = function(TT, wT) {
+             const NT = wT.reduce(((TT, wT) => TT + GT(wT).length), 0),
+               dT = wT.filter((TT => GT(TT).length > 0)).length,
+               yT = [...VT(TT, "achievements_unlocked", NT), ...VT(TT, "games_mastered", dT)],
+               rT = GT(TT).flatMap((wT => {
+                 const NT = TT.achievements[wT].progress;
+                 return "achievement_xp" === (null === NT || void 0 === NT ? void 0 : NT.counter) ? [{
+                   id: wT,
+                   target: NT.target
+                 }] : []
+               })).sort(((TT, wT) => TT.target - wT.target)),
+               xT = GT(TT).filter((TT => !yT.includes(TT) && !rT.some((wT => wT.id === TT))));
+             let hT = oT(TT, xT) + wT.reduce(((TT, wT) => TT + oT(wT)), 0),
+               mT = 0;
+             for (; mT < rT.length && rT[mT].target <= hT;) hT += (0, YT.Y)(TT.achievements[rT[mT].id]), mT++;
+ ... (13 more added lines; see GitHub link above)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L1214-L1215` → after: `L749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/327.js#L749) · [Before (L1214-L1215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/327.js#L1214-L1215)

```diff
-             state: Ex,
-             dispatch: Hx
+             scope: wT
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L1217-L1273` → after: `L751-L752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L751-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/327.js#L751-L752) · [Before (L1217-L1273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/327.js#L1217-L1273)

```diff
-           return !!Ex.field(vE, !1) && (Hx(Ex.update({
-             effects: KE.of(null)
-           })), !0)
-         }
-       }],
-       TE = Kx.s.define({
-         combine: xx => xx.length ? xx[0] : cE
-       }),
-       pE = Kx.w.highest(rx.K.compute([TE], (xx => xx.facet(TE))));
- 
-     function hE(xx, Ex) {
-       return {
-         ...Ex,
-         apply: oE(xx)
-       }
-     }
- ... (41 more removed lines; see GitHub link above)
+           return wT
+         }))
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L1491-L1507` → after: `L759-L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L759-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/327.js#L759-L763) · [Before (L1491-L1507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/327.js#L1491-L1507)

```diff
-       let Hx = (0, vx.sb)(xx).resolveInner(Ex + 1);
-       return Hx.parent && Hx.from == Ex
-     }
- 
-     function XE(xx, Ex, Hx) {
-       let rx = xx.charCategorizer(Ex);
-       if (rx(xx.sliceDoc(Ex - 1, Ex)) != Kx.k.Word) return Ex;
-       for (let vx of Hx) {
-         let Hx = Ex - vx.length;
-         if (xx.sliceDoc(Hx, Ex) == vx && rx(xx.sliceDoc(Hx - 1, Hx)) != Kx.k.Word) return Hx
-       }
-       return -1
-     }
- 
-     function qE() {
-       let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
- ... (1 more removed lines; see GitHub link above)
+       const NT = "all" === wT ? "*" : [...wT].sort().join(",");
+       let dT = WT.get(TT);
+       dT || (dT = new Map, WT.set(TT, dT));
+       let yT = dT.get(NT);
+       return yT || (dT.size >= BT && dT.clear(), yT = new mT(TT, wT), dT.set(NT, yT)), yT
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L1547` → after: `L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/327.js#L766) · [Before (L1547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/327.js#L1547)

```diff
-   53573: (xx, Ex, Hx) => {
+   42276: (TT, wT, NT) => {
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L1549-L1552` → after: `L768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/327.js#L768) · [Before (L1549-L1552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/327.js#L1549-L1552)

```diff
-       b: () => cx,
-       d: () => hx,
-       f: () => Tx,
-       j: () => px
+       e: () => YT
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L1554-L1596` → after: `L770-L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L770-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/327.js#L770-L771) · [Before (L1554-L1596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/327.js#L1554-L1596)

```diff
-     var Kx = Hx(53421);
-     class rx {
-       constructor(xx, Ex, Hx, Kx) {
-         this.origin = xx, this.changes = Ex, this.effects = Hx, this.clientID = Kx
-       }
-     }
-     class vx {
-       constructor(xx, Ex) {
-         this.version = xx, this.unconfirmed = Ex
-       }
-     }
-     const Bx = Kx.s.define({
-         combine(xx) {
-           let Ex = (0, Kx.bb)(xx, {
-             startVersion: 0,
-             clientID: null,
- ... (27 more removed lines; see GitHub link above)
+     var dT = NT(4253),
+       yT = NT(4260);
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L1599-L1627` → after: `L774-L778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L774-L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/327.js#L774-L778) · [Before (L1599-L1627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/327.js#L1599-L1627)

```diff
-       let {
-         version: Hx,
-         unconfirmed: cx
-       } = xx.field(fx), {
-         clientID: Tx
-       } = xx.facet(Bx);
-       Hx += Ex.length;
-       let px = [],
-         hx = null,
-         Px = 0;
-       for (let rx of Ex) {
-         let xx = Px < cx.length ? cx[Px] : null;
-         xx && xx.clientID == rx.clientID ? (hx && (hx = hx.map(xx.changes, !0)), px = Kx.L.mapEffects(px, rx.changes), Px++) : (px = Kx.L.mapEffects(px, rx.changes), rx.effects && (px = px.concat(rx.effects)), hx = hx ? hx.compose(rx.changes) : rx.changes)
-       }
-       if (Px && (cx = cx.slice(Px)), cx.length && (hx && (cx = cx.map((xx => {
-           let Ex = xx.changes.map(hx);
- ... (13 more removed lines; see GitHub link above)
+       var NT, rT;
+       const xT = (0, dT.l)(wT),
+         YT = xT && TT.getAchievementSet(xT.scope),
+         GT = null === (NT = TT.getDefinition(wT)) || void 0 === NT || null === (rT = NT.progress) || void 0 === rT ? void 0 : rT.counter;
+       return YT && void 0 !== GT ? (0, yT.T)(YT, GT).map((TT => (0, dT.f)(YT.scope, TT))) : []
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L1630-L16097` → after: `L781-L783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L781-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/327.js#L781-L783) · [Before (L1630-L16097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/327.js#L1630-L16097)

```diff
-     function px(xx) {
-       return xx.field(fx).unconfirmed
-     }
- 
-     function hx(xx) {
-       return xx.field(fx).version
-     }
-   },
-   53462: (xx, Ex, Hx) => {
-     Hx.d(Ex, {
-       d: () => jE
-     });
-     var Kx = Hx(53449);
-     class rx {
-       constructor(xx, Ex, Hx, Kx, rx, vx, Bx, ox, fx) {
-         let cx = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
- ... (14452 more removed lines; see GitHub link above)
+     function xT(TT, wT, NT) {
+       const dT = TT.indexOf(wT);
+       return dT >= 0 && dT < TT.indexOf(NT) ? NT : wT
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/327.js` (Changed code · before: `L16101-L17227` → after: `L787-L789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9R787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-8d303efff963a7b3397d2cd7560898519c7eb086870a72e7956f6b549166eee9) · [After (L787-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/327.js#L787-L789) · [Before (L16101-L17227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/327.js#L16101-L17227)

```diff
-       if (xx.readOnly) return !1;
-       let Kx = [];
-       for (let vx of XE(xx)) Hx ? Kx.push({
-         from: vx.from,
-         insert: xx.doc.slice(vx.from, vx.to) + xx.lineBreak
-       }) : Kx.push({
-         from: vx.to,
-         insert: xx.lineBreak + xx.doc.slice(vx.from, vx.to)
-       });
-       let rx = xx.changes(Kx);
-       return Ex(xx.update({
-         changes: rx,
-         selection: xx.selection.map(rx, Hx ? 1 : -1),
-         scrollIntoView: !0,
-         userEvent: "input.copyline"
-       })), !0
- ... (1111 more removed lines; see GitHub link above)
+       const dT = rT(TT, wT),
+         yT = NT.map((TT => xT(dT, TT, wT)));
+       return [...new Set(yT)]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/328.js` (bvbs3a.145410a6 → li2brt.08939313)

- **File**: `bundles/preprod.bloxd.io/chunks/js/328.js` (55 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/328.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/328.js#L4)

```diff
-   53421: (xx, Ex, Hx) => {
+   42288: (TT, wT, NT) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L6-L28` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/328.js#L6) · [Before (L6-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/328.js#L6-L28)

```diff
-       d: () => dE,
-       h: () => Xx,
-       ChangeSet: () => qx,
-       k: () => DE,
-       o: () => Mx,
-       p: () => gE,
-       s: () => mx,
-       v: () => Fx,
-       w: () => rE,
-       D: () => ME,
-       A: () => JE,
-       H: () => IE,
-       L: () => aE,
-       P: () => Cx,
-       R: () => jx,
-       V: () => RE,
- ... (7 more removed lines; see GitHub link above)
+       d: () => Uw
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L30-L31` → after: `L8-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L8-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/328.js#L8-L104) · [Before (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/328.js#L30-L31)

```diff
-     let Kx = [],
-       rx = [];
+     var dT = NT(78),
+       yT = NT(1318),
+       rT = NT.n(yT),
+       xT = NT(40062),
+       YT = NT(1414),
+       GT = NT(1763),
+       oT = NT(6542),
+       VT = NT(42297),
+       hT = NT(433),
+       mT = NT(40041),
+       WT = NT(40056),
+       BT = NT(1513);
+     const FT = (0, dT.memo)((function(TT) {
+       let {
+         badge: wT,
+         rarities: NT,
+ ... (81 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L34-L40` → after: `L107-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L107-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/328.js#L107-L132) · [Before (L34-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/328.js#L34-L40)

```diff
-       if (xx < 768) return !1;
-       for (let Ex = 0, Hx = Kx.length;;) {
-         let vx = Ex + Hx >> 1;
-         if (xx < Kx[vx]) Hx = vx;
-         else {
-           if (!(xx >= rx[vx])) return !0;
-           Ex = vx + 1
+       let {
+         friends: wT,
+         achievementKey: NT,
+         companion: yT
+       } = TT;
+       const {
+         t: xT,
+         selectedLanguage: oT
+       } = (0, YT.G)(), {
+         userContext: VT
+       } = (0, bT.b)(), [hT, mT] = (0, dT.useState)(null), [WT, FT] = (0, dT.useState)(null), RT = (0, dT.useRef)(!0);
+       (0, dT.useEffect)((() => (RT.current = !0, () => {
+         RT.current = !1
+       })), []);
+       const ST = function(TT, wT, NT) {
+         const dT = (0, fT.b)(TT.achHeld, wT);
+ ... (10 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L42-L43` → after: `L134-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L134-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/328.js#L134-L181) · [Before (L42-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/328.js#L42-L43)

```diff
-         if (Ex == Hx) return !1
-       }
+       }(wT, NT, yT);
+       if (!ST) return null;
+       const AT = (null === hT || void 0 === hT ? void 0 : hT.key) === NT ? function(TT, wT) {
+           return TT.filter((TT => !XT(TT, wT)))
+         }(hT.friends, yT) : null,
+         DT = AT && AT.length > 0 ? AT : null,
+         MT = null !== DT && void 0 !== DT ? DT : ST.named,
+         uT = DT ? 0 : ST.count - ST.named.length,
+         UT = DT ? DT.length : ST.count;
+       return (0, BT.jsxs)("div", {
+         className: "AchievementFriendsLine",
+         children: [(0, BT.jsxs)("span", {
+           className: "AchievementFriendsLineCount",
+           children: [(0, BT.jsx)(GT.d, {
+             name: "user-group"
+           }), ET(xT, UT.toLocaleString(oT.code), 1 === UT, ST.others)]
+ ... (32 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L46-L52` → after: `L184-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L184-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/328.js#L184-L190) · [Before (L46-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/328.js#L46-L52)

```diff
-     function Bx(xx) {
-       return xx >= 127462 && xx <= 127487
-     }(() => {
-       let xx = "lc,34,7n,7,7b,19,,,,2,,2,,,20,b,1c,l,g,,2t,7,2,6,2,2,,4,z,,u,r,2j,b,1m,9,9,,o,4,,9,,3,,5,17,3,3b,f,,w,1j,,,,4,8,4,,3,7,a,2,t,,1m,,,,2,4,8,,9,,a,2,q,,2,2,1l,,4,2,4,2,2,3,3,,u,2,3,,b,2,1l,,4,5,,2,4,,k,2,m,6,,,1m,,,2,,4,8,,7,3,a,2,u,,1n,,,,c,,9,,14,,3,,1l,3,5,3,,4,7, … [truncated]
-       for (let Ex = 0, Hx = 0; Ex < xx.length; Ex++)(Ex % 2 ? rx : Kx).push(Hx += xx[Ex])
-     })();
-     const ox = 8205;
+     function ET(TT, wT, NT, dT) {
+       return dT ? NT ? TT("achievements:otherFriendsHaveOne") : TT("achievements:otherFriendsHaveMany", {
+         count: wT
+       }) : NT ? TT("achievements:friendsHaveOne") : TT("achievements:friendsHaveMany", {
+         count: wT
+       })
+     }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L54-L55` → after: `L192-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L192-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/328.js#L192-L214) · [Before (L54-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/328.js#L54-L55)

```diff
-     function fx(xx, Ex) {
-       return (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? cx : Tx)(xx, Ex, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
+     function iT(TT) {
+       let {
+         friend: wT
+       } = TT;
+       const NT = (0, dT.useRef)(null);
+       return (0, dT.useEffect)((() => () => {
+         lT.b.release(NT)
+       }), []), (0, BT.jsx)("button", {
+         ref: NT,
+         type: "button",
+         className: "AchievementFriendName",
+         [lT.e]: !0,
+         onClick: () => {
+           const TT = (0, UT.c)(wT.achName);
+           lT.b.toggle(NT, {
+             playerSocialPreview: null !== TT && void 0 !== TT ? TT : cT(wT),
+ ... (7 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L58-L73` → after: `L217-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L217-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/328.js#L217-L226) · [Before (L58-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/328.js#L58-L73)

```diff
-     function cx(xx, Ex, Hx) {
-       if (Ex == xx.length) return Ex;
-       Ex && hx(xx.charCodeAt(Ex)) && Px(xx.charCodeAt(Ex - 1)) && Ex--;
-       let Kx = px(xx, Ex);
-       for (Ex += Zx(Kx); Ex < xx.length;) {
-         let rx = px(xx, Ex);
-         if (Kx == ox || rx == ox || Hx && vx(rx)) Ex += Zx(rx), Kx = rx;
-         else {
-           if (!Bx(rx)) break;
-           {
-             let Hx = 0,
-               Kx = Ex - 2;
-             for (; Kx >= 0 && Bx(px(xx, Kx));) Hx++, Kx -= 2;
-             if (Hx % 2 == 0) break;
-             Ex += 2
-           }
+     function cT(TT) {
+       return {
+         isError: !1,
+         name: TT.achName,
+         urlId: TT.achUrlId,
+         ranks: [],
+         cosmetics: {},
+         nameColour: uT.c,
+         location: {
+           status: "offline"
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L79-L85` → after: `L236-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L236-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/328.js#L236-L350) · [Before (L79-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/328.js#L79-L85)

```diff
-     function Tx(xx, Ex, Hx) {
-       for (; Ex > 0;) {
-         let Kx = cx(xx, Ex - 2, Hx);
-         if (Kx < Ex) return Kx;
-         Ex--
-       }
-       return 0
+     function sT(TT) {
+       let {
+         badge: wT,
+         snapshot: NT,
+         context: yT,
+         shownKey: xT,
+         onShowTier: hT,
+         onClose: FT,
+         nowMs: RT
+       } = TT;
+       const {
+         t: AT,
+         selectedLanguage: uT
+       } = (0, YT.G)(), fT = (0, VT.r)(wT, xT), kT = (0, VT.n)(wT, fT), XT = null === fT.unlockedAt, UT = (0, WT.i)(AT, fT), lT = XT ? fT : wT.next, bT = null === lT || null === lT.countsIn || lT.hidden ? null : (0, WT.e)(AT, lT.countsIn, lT.scope, lT.countsInMaxPerMinute), gT = y … [truncated]
+         after: jT
+       } = (0, oT.f)(iT, "y", fT.key), PT = (0, dT.useRef)(!0);
+ ... (99 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L88-L92` → after: `L353-L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L353-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/328.js#L353-L372) · [Before (L88-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/328.js#L88-L92)

```diff
-     function px(xx, Ex) {
-       let Hx = xx.charCodeAt(Ex);
-       if (!Px(Hx) || Ex + 1 == xx.length) return Hx;
-       let Kx = xx.charCodeAt(Ex + 1);
-       return hx(Kx) ? Kx - 56320 + (Hx - 55296 << 10) + 65536 : Hx
+     function aT(TT) {
+       let {
+         view: wT
+       } = TT;
+       const {
+         t: NT,
+         selectedLanguage: dT
+       } = (0, YT.G)();
+       return null !== wT.unlockedAt ? (0, BT.jsx)("span", {
+         className: "AchievementCabinetDetailDate",
+         children: wT.undated ? NT("achievements:earned") : NT("achievements:unlockedOn", {
+           date: (0, WT.c)(dT.code, wT.unlockedAt)
+         })
+       }) : wT.hidden ? (0, BT.jsx)("span", {
+         className: "AchievementCabinetDetailSecret",
+         children: NT("achievements:secretProgress")
+ ... (4 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L96` → after: `L376-L424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L376-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/328.js#L376-L424) · [Before (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/328.js#L96)

```diff
-       return xx >= 56320 && xx < 57344
+       let {
+         view: wT,
+         next: NT,
+         onPick: dT
+       } = TT;
+       const {
+         t: yT,
+         selectedLanguage: xT
+       } = (0, YT.G)(), GT = null === wT.unlockedAt, oT = GT ? (0, WT.N)(yT, xT.code, wT.xp) : wT.undated ? yT("achievements:earned") : (0, WT.c)(xT.code, wT.unlockedAt);
+       return (0, BT.jsxs)("button", {
+         type: "button",
+         className: rT()("AchievementCabinetTier", (0, MT.h)(wT.difficulty), {
+           Locked: GT,
+           Next: NT
+         }),
+         onClick: dT,
+ ... (33 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L100` → after: `L428-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L428-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/328.js#L428-L447) · [Before (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/328.js#L100)

```diff
-       return xx >= 55296 && xx < 56320
+       let {
+         text: wT
+       } = TT;
+       return (0, BT.jsx)(AT.e, {
+         delayShow: 0,
+         tapToggles: !0,
+         edgeGap: 8,
+         tooltipInner: (0, BT.jsx)("div", {
+           className: "CircleInfoTooltip",
+           children: wT
+         }),
+         children: (0, BT.jsx)("button", {
+           type: "button",
+           className: "AchievementCabinetDetailCountsIn",
+           "aria-label": wT,
+           children: (0, BT.jsx)(GT.d, {
+ ... (4 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L104-L236` → after: `L451-L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L451-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/328.js#L451-L483) · [Before (L104-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/328.js#L104-L236)

```diff
-       return xx < 65536 ? 1 : 2
-     }
-     class jx {
-       lineAt(xx) {
-         if (xx < 0 || xx > this.length) throw new RangeError(`Invalid position ${xx} in document of length ${this.length}`);
-         return this.lineInner(xx, !1, 1, 0)
-       }
-       line(xx) {
-         if (xx < 1 || xx > this.lines) throw new RangeError(`Invalid line number ${xx} in ${this.lines}-line document`);
-         return this.lineInner(xx, !0, 1, 0)
-       }
-       replace(xx, Ex, Hx) {
-         [xx, Ex] = Ax(this, xx, Ex);
-         let Kx = [];
-         return this.decompose(0, xx, Kx, 2), Hx.length && Hx.decompose(0, Hx.length, Kx, 3), this.decompose(Ex, this.length, Kx, 1), Sx.from(Kx, this.length - (Ex - xx) + Hx.length)
-       }
- ... (117 more removed lines; see GitHub link above)
+       let {
+         badge: wT,
+         snapshot: NT,
+         save: yT
+       } = TT;
+       const {
+         t: rT
+       } = (0, YT.G)(), [oT, hT] = (0, dT.useState)(!1), mT = (0, jT.g)(), [WT, FT] = (0, dT.useState)(null), RT = TT => (0, VT.b)(wT, TT), DT = NT.showcase.some(RT), MT = !DT && NT.showcase.length >= xT.f;
+       return (0, BT.jsxs)(BT.Fragment, {
+         children: [(0, BT.jsx)(AT.e, {
+           tooltipInner: rT("achievements:showcaseFull"),
+           hideTooltip: !MT,
+           children: (0, BT.jsxs)(ST.W, {
+             className: "AchievementCabinetDetailAction",
+             active: DT,
+             disabled: MT || oT || mT,
+ ... (17 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L325-L330` → after: `L486-L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L486-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/328.js#L486-L601) · [Before (L325-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/328.js#L325-L330)

```diff
-         function Tx(xx) {
-           let Ex;
-           if (xx.lines > rx && xx instanceof Sx)
-             for (let Hx of xx.children) Tx(Hx);
-           else xx.lines > vx && (ox > vx || !ox) ? (px(), Bx.push(xx)) : xx instanceof Yx && ox && (Ex = cx[cx.length - 1]) instanceof Yx && xx.lines + Ex.lines <= 32 ? (ox += xx.lines, fx += xx.length + 1, cx[cx.length - 1] = new Yx(Ex.text.concat(xx.text), Ex.length + 1 + xx.le … [truncated]
-         }
+     function JT(TT) {
+       let {
+         groups: wT,
+         rarities: NT,
+         picked: dT,
+         onPick: yT,
+         dragProps: rT
+       } = TT;
+       const {
+         t: xT,
+         selectedLanguage: GT
+       } = (0, YT.G)();
+       return (0, BT.jsxs)("section", {
+         className: "AchievementCabinetShelf AchievementCabinetLimitedTime",
+         children: [(0, BT.jsx)("div", {
+           className: "AchievementCabinetShelfLabel",
+ ... (100 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L332-L337` → after: `L603-L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L603-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/328.js#L603-L622) · [Before (L332-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/328.js#L332-L337)

```diff
-         function px() {
-           0 != ox && (Bx.push(1 == cx.length ? cx[0] : Sx.from(cx, fx)), fx = -1, ox = cx.length = 0)
-         }
-         for (let hx of xx) Tx(hx);
-         return px(), 1 == Bx.length ? Bx[0] : new Sx(Bx, Ex)
-       }
+     function tT(TT) {
+       let {
+         direction: wT,
+         onClick: NT
+       } = TT;
+       const {
+         t: dT
+       } = (0, YT.G)();
+       return (0, BT.jsx)("button", {
+         type: "button",
+         className: rT()("AchievementSetPickerArrow", wT < 0 ? "AchievementSetPickerArrowBefore" : "AchievementSetPickerArrowAfter"),
+         "aria-label": dT(wT < 0 ? "achievements:setsBack" : "achievements:setsMore"),
+         "data-pad-ignore": !0,
+         onClick: TT => {
+           NT(wT, TT.currentTarget)
+         },
+ ... (4 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L340-L348` → after: `L625-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L625-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/328.js#L625-L659) · [Before (L340-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/328.js#L340-L348)

```diff
-     function dx(xx, Ex) {
-       let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-         Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1e9;
-       for (let rx = 0, vx = 0, Bx = !0; vx < xx.length && rx <= Kx; vx++) {
-         let ox = xx[vx],
-           fx = rx + ox.length;
-         fx >= Hx && (fx > Kx && (ox = ox.slice(0, Kx - rx)), rx < Hx && (ox = ox.slice(Hx - rx)), Bx ? (Ex[Ex.length - 1] += ox, Bx = !1) : Ex.push(ox)), rx = fx + 1
-       }
-       return Ex
+     function QT(TT) {
+       let {
+         name: wT,
+         count: NT,
+         toClaim: dT = 0,
+         mastered: yT,
+         onClick: xT
+       } = TT;
+       const {
+         t: GT,
+         selectedLanguage: oT
+       } = (0, YT.G)(), VT = GT("achievements:toClaim", {
+         count: dT.toLocaleString(oT.code)
+       });
+       return (0, BT.jsxs)("div", {
+         ...(0, ST.ab)({
+ ... (19 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L352-L408` → after: `L663-L664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L663-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/328.js#L663-L664) · [Before (L352-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/328.js#L352-L408)

```diff
-       return dx(xx, [""], Ex, Hx)
-     }
-     jx.empty = new Yx([""], 0);
-     class ux {
-       constructor(xx) {
-         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-         this.dir = Ex, this.done = !1, this.lineBreak = !1, this.value = "", this.nodes = [xx], this.offsets = [Ex > 0 ? 1 : (xx instanceof Yx ? xx.text.length : xx.children.length) << 1]
-       }
-       nextInner(xx, Ex) {
-         for (this.done = this.lineBreak = !1;;) {
-           let Hx = this.nodes.length - 1,
-             Kx = this.nodes[Hx],
-             rx = this.offsets[Hx],
-             vx = rx >> 1,
-             Bx = Kx instanceof Yx ? Kx.text.length : Kx.children.length;
-           if (vx == (Ex > 0 ? Bx : 0)) {
- ... (41 more removed lines; see GitHub link above)
+       const dT = [...TT];
+       return NT < dT.length ? [dT[wT], dT[NT]] = [dT[NT], dT[wT]] : dT.push(...dT.splice(wT, 1)), dT
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L410-L424` → after: `L666-L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L666-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/328.js#L666-L702) · [Before (L410-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/328.js#L410-L424)

```diff
-     class Rx {
-       constructor(xx) {
-         this.inner = xx, this.afterBreak = !0, this.value = "", this.done = !1
-       }
-       next() {
-         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           {
-             done: Ex,
-             lineBreak: Hx,
-             value: Kx
-           } = this.inner.next(xx);
-         return Ex && this.afterBreak ? (this.value = "", this.afterBreak = !1) : Ex ? (this.done = !0, this.value = "") : Hx ? this.afterBreak ? this.value = "" : (this.afterBreak = !0, this.next()) : (this.value = Kx, this.afterBreak = !1), this
-       }
-       get lineBreak() {
-         return !1
+ 
+     function Tw(TT, wT, NT) {
+       let dT;
+       if ("shelf" === wT.from) {
+         if (null === wT.badge.face.unlockedAt || "off" === NT) return null;
+         dT = function(TT, wT, NT) {
+           const dT = TT.findIndex((TT => (0, VT.b)(wT, TT))),
+             yT = [...TT];
+           return -1 !== dT ? (yT[dT] = wT.face.key, HT(yT, dT, NT)) : (NT < yT.length ? yT[NT] = wT.face.key : yT.push(wT.face.key), yT)
+         }(TT, wT.badge, NT)
+       } else {
+         if (wT.index < 0 || wT.index >= TT.length) return null;
+         const {
+           index: yT
+         } = wT;
+         dT = "off" === NT ? TT.filter(((TT, wT) => wT !== yT)) : HT(TT, yT, NT)
+ ... (21 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L427-L438` → after: `L705-L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L705-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/328.js#L705-L711) · [Before (L427-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/328.js#L427-L438)

```diff
-     "undefined" != typeof Symbol && (jx.prototype[Symbol.iterator] = function() {
-       return this.iter()
-     }, ux.prototype[Symbol.iterator] = ax.prototype[Symbol.iterator] = Rx.prototype[Symbol.iterator] = function() {
-       return this
-     });
-     class tx {
-       constructor(xx, Ex, Hx, Kx) {
-         this.from = xx, this.to = Ex, this.number = Hx, this.text = Kx
-       }
-       get length() {
-         return this.to - this.from
-       }
+ 
+     function hw(TT) {
+       return Vw(Gw, "dragging" === TT.phase ? {
+         type: "cancel"
+       } : "pending" === TT.phase ? {
+         type: "release"
+       } : ow)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L442` → after: `L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/328.js#L715) · [Before (L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/328.js#L442)

```diff
-       return [Ex = Math.max(0, Math.min(xx.length, Ex)), Math.max(Ex, Math.min(xx.length, Hx))]
+       return Math.hypot(wT - TT.startX, NT - TT.startY) > Nw
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L445-L446` → after: `L718-L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L718-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/328.js#L718-L719) · [Before (L445-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/328.js#L445-L446)

```diff
-     function bx(xx, Ex) {
-       return fx(xx, Ex, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2], !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
+     function Ww(TT) {
+       return String(TT)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L450-L456` → after: `L726-L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L726-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/328.js#L726-L727) · [Before (L450-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/328.js#L450-L456)

```diff
-       let Hx = xx.charCodeAt(Ex);
-       if (!((Kx = Hx) >= 55296 && Kx < 56320) || Ex + 1 == xx.length) return Hx;
-       var Kx;
-       let rx = xx.charCodeAt(Ex + 1);
-       return function(xx) {
-         return xx >= 56320 && xx < 57344
-       }(rx) ? rx - 56320 + (Hx - 55296 << 10) + 65536 : Hx
+       var NT, dT, yT;
+       return "off" === (yT = null === (NT = document.elementFromPoint(TT, wT)) || void 0 === NT || null === (dT = NT.closest(`[${Yw}]`)) || void 0 === dT ? void 0 : dT.getAttribute(Yw)) || "row" === yT ? yT : null !== yT && void 0 !== yT && /^\d+$/.test(yT) ? Number(yT) : null
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L460` → after: `L731-L739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L731-L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/328.js#L731-L739) · [Before (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/328.js#L460)

```diff
-       return xx <= 65535 ? String.fromCharCode(xx) : (xx -= 65536, String.fromCharCode(55296 + (xx >> 10), 56320 + (1023 & xx)))
+       const wT = new AbortController;
+       window.addEventListener("click", (NT => {
+         NT.target instanceof Node && TT.contains(NT.target) && (NT.preventDefault(), NT.stopPropagation()), wT.abort()
+       }), {
+         capture: !0,
+         signal: wT.signal
+       }), setTimeout((() => {
+         wT.abort()
+       }), Fw)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L463-L531` → after: `L742-L838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L742-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/328.js#L742-L838) · [Before (L463-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/328.js#L463-L531)

```diff
-     function wx(xx) {
-       return xx < 65536 ? 1 : 2
-     }
-     const Dx = /\r\n?|\n/;
-     var Fx = function(xx) {
-       return xx[xx.Simple = 0] = "Simple", xx[xx.TrackDel = 1] = "TrackDel", xx[xx.TrackBefore = 2] = "TrackBefore", xx[xx.TrackAfter = 3] = "TrackAfter", xx
-     }(Fx || (Fx = {}));
-     class Xx {
-       constructor(xx) {
-         this.sections = xx
-       }
-       get length() {
-         let xx = 0;
-         for (let Ex = 0; Ex < this.sections.length; Ex += 2) xx += this.sections[Ex];
-         return xx
-       }
- ... (53 more removed lines; see GitHub link above)
+     function Dw(TT, wT, NT, dT, yT, rT, xT) {
+       let YT, GT = Gw,
+         oT = 0,
+         VT = 0,
+         hT = null,
+         mT = {
+           x: TT.clientX,
+           y: TT.clientY
+         },
+         WT = !1,
+         BT = !1;
+       const FT = new AbortController,
+         RT = TT.target instanceof Node && TT.target !== wT ? TT.target : null;
+       null === RT || void 0 === RT || RT.addEventListener("touchmove", yT, {
+         passive: !1,
+         signal: FT.signal
+ ... (81 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L533-L564` → after: `L840-L974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L840-L974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/328.js#L840-L974) · [Before (L533-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/328.js#L533-L564)

```diff
-           Kx = fx
-         }
-         if (xx > Kx) throw new RangeError(`Position ${xx} is out of range for changeset of length ${Kx}`);
-         return rx
-       }
-       touchesRange(xx) {
-         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xx;
-         for (let Hx = 0, Kx = 0; Hx < this.sections.length && Kx <= Ex;) {
-           let rx = Kx + this.sections[Hx++];
-           if (this.sections[Hx++] >= 0 && Kx <= Ex && rx >= xx) return !(Kx < xx && rx > Ex) || "cover";
-           Kx = rx
-         }
-         return !1
-       }
-       toString() {
-         let xx = "";
- ... (16 more removed lines; see GitHub link above)
+         },
+         fT = TT => {
+           const wT = function(TT, wT) {
+             switch (wT.type) {
+               case "press": {
+                 if ("idle" !== TT.phase) return Vw(TT, ow);
+                 const {
+                   pointerId: NT,
+                   x: dT,
+                   y: yT
+                 } = wT;
+                 return Vw({
+                   phase: "pending",
+                   pointerId: NT,
+                   startX: dT,
+                   startY: yT,
+ ... (119 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L567-L588` → after: `L977-L1017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L977-L1017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/328.js#L977-L1017) · [Before (L567-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/328.js#L567-L588)

```diff
-     class qx extends Xx {
-       constructor(xx, Ex) {
-         super(xx), this.inserted = Ex
-       }
-       apply(xx) {
-         if (this.length != xx.length) throw new RangeError("Applying change set to a document with the wrong length");
-         return Ix(this, ((Ex, Hx, Kx, rx, vx) => xx = xx.replace(Kx, Kx + (Hx - Ex), vx)), !1), xx
-       }
-       mapDesc(xx) {
-         return lx(this, xx, arguments.length > 1 && void 0 !== arguments[1] && arguments[1], !0)
-       }
-       invert(xx) {
-         let Ex = this.sections.slice(),
-           Hx = [];
-         for (let Kx = 0, rx = 0; Kx < Ex.length; Kx += 2) {
-           let vx = Ex[Kx],
- ... (6 more removed lines; see GitHub link above)
+ 
+     function Mw(TT, wT, NT) {
+       const [yT, rT] = (0, dT.useState)(null), [xT, YT] = (0, dT.useState)(null), [GT, oT] = (0, dT.useState)((() => window.matchMedia("(pointer: fine)").matches)), VT = (0, dT.useRef)(void 0), hT = (0, dT.useCallback)((() => {
+         clearTimeout(VT.current), rT(null), YT(null)
+       }), []), mT = function(TT, wT) {
+         const NT = (0, dT.useRef)(wT);
+         NT.current = wT;
+         const yT = (0, dT.useRef)(null),
+           rT = (0, dT.useCallback)((() => {
+             var TT;
+             null === (TT = yT.current) || void 0 === TT || TT.dispatch({
+               type: "cancel"
+             })
+           }), []);
+         (0, dT.useEffect)((() => rT), [rT]);
+         const xT = (0, dT.useRef)({
+ ... (25 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L590` → after: `L1019-L1039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R1019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L1019-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/328.js#L1019-L1039) · [Before (L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/328.js#L590)

```diff
-           rx += vx
+         }), [TT]);
+         const YT = (0, dT.useCallback)((TT => {
+             var wT;
+             null !== (wT = yT.current) && void 0 !== wT && wT.dragging() && TT.cancelable && TT.preventDefault()
+           }), []),
+           GT = (0, dT.useCallback)((TT => {
+             null === TT || void 0 === TT || TT.addEventListener("touchmove", YT, {
+               passive: !1
+             })
+           }), [YT]);
+         return {
+           press: (0, dT.useCallback)(((wT, dT, rT) => {
+             if (!wT.isPrimary || null !== yT.current) return;
+             if (xT.current.swiped && performance.now() - xT.current.lastScrollAt < Rw) return;
+             const GT = Dw(wT, dT, rT, TT.current, YT, (() => NT.current), (() => {
+               yT.current === GT && (yT.current = null)
+ ... (5 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L592-L619` → after: `L1041-L1079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R1041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L1041-L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/328.js#L1041-L1079) · [Before (L592-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/328.js#L592-L619)

```diff
-         return new qx(Ex, Hx)
-       }
-       compose(xx) {
-         return this.empty ? xx : xx.empty ? this : yx(this, xx, !0)
-       }
-       map(xx) {
-         let Ex = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         return xx.empty ? this : lx(this, xx, Ex, !0)
-       }
-       iterChanges(xx) {
-         Ix(this, xx, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
-       }
-       get desc() {
-         return Xx.create(this.sections)
-       }
-       filter(xx) {
- ... (12 more removed lines; see GitHub link above)
+       }(NT, {
+         pickUp: rT,
+         over: (wT, NT) => {
+           YT(null !== NT && null !== Tw(TT, wT, NT) ? NT : null)
+         },
+         drop: (NT, dT) => {
+           const yT = null === dT ? null : Tw(TT, NT, dT);
+           hT(), null !== yT && (null === wT || void 0 === wT || wT(yT))
+         },
+         cancel: hT
+       }), WT = TT.join("\n"), {
+         cancel: BT
+       } = mT;
+       (0, dT.useEffect)((() => {
+         BT(), clearTimeout(VT.current), rT(null), YT(null)
+       }), [WT, BT]);
+ ... (23 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L621-L625` → after: `L1081-L1108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R1081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L1081-L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/328.js#L1081-L1108) · [Before (L621-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/328.js#L621-L625)

```diff
-           let fx = xx[vx++];
-           for (; Bx < fx;) {
-             if (rx.done) break xx;
-             let xx = Math.min(rx.len, fx - Bx);
-             gx(Ex, xx, -1), gx(Kx, xx, -1 == rx.ins ? -1 : 0 == rx.off ? rx.ins : 0), rx.forward(xx), Bx += xx
+         }),
+         {
+           press: ST,
+           scrollBlocker: AT
+         } = mT,
+         DT = (0, dT.useCallback)((TT => ({
+           ref: AT,
+           draggable: GT,
+           onPointerDown: wT => {
+             oT("mouse" === wT.pointerType), "mouse" !== wT.pointerType && ST(wT.nativeEvent, wT.currentTarget, TT)
+           },
+           onDragStart: wT => {
+             ! function(TT) {
+               TT.dataTransfer.effectAllowed = "move", TT.dataTransfer.setData("text/plain", "")
+             }(wT), clearTimeout(VT.current), VT.current = setTimeout((() => {
+               rT(TT)
+ ... (12 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L627-L640` → after: `L1110-L1134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R1110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L1110-L1134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/328.js#L1110-L1134) · [Before (L627-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/328.js#L627-L640)

```diff
-         }
-         return {
-           changes: new qx(Ex, Hx),
-           filtered: Xx.create(Kx)
-         }
-       }
-       toJSON() {
-         let xx = [];
-         for (let Ex = 0; Ex < this.sections.length; Ex += 2) {
-           let Hx = this.sections[Ex],
-             Kx = this.sections[Ex + 1];
-           Kx < 0 ? xx.push(Hx) : 0 == Kx ? xx.push([Hx]) : xx.push([Hx].concat(this.inserted[Ex >> 1].toJSON()))
-         }
-         return xx
+         }), [DT]);
+       return {
+         shelfBadge: TT => null !== wT && null !== TT.face.unlockedAt ? MT(TT) : void 0,
+         slot: (TT, NT) => ({
+           props: null === wT ? {} : {
+             ...NT ? DT({
+               from: "showcase",
+               index: TT
+             }) : {},
+             ...RT(TT)
+           },
+           dragged: "showcase" === (null === yT || void 0 === yT ? void 0 : yT.from) && yT.index === TT,
+           target: null !== FT(TT),
+           over: xT === TT
+         }),
+         row: () => null === wT ? {} : {
+ ... (9 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L642-L646` → after: `L1136-L1139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R1136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L1136-L1139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/328.js#L1136-L1139) · [Before (L642-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/328.js#L642-L646)

```diff
-       static of (xx, Ex, Hx) {
-         let Kx = [],
-           rx = [],
-           vx = 0,
-           Bx = null;
+     }
+     const uw = "(max-width: 600px)",
+       fw = .6,
+       kw = 120;
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L648-L670` → after: `L1141-L1173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R1141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L1141-L1173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/328.js#L1141-L1173) · [Before (L648-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/328.js#L648-L670)

```diff
-         function ox() {
-           if (!(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && !Kx.length) return;
-           vx < Ex && gx(Kx, Ex - vx, -1);
-           let xx = new qx(Kx, rx);
-           Bx = Bx ? Bx.compose(xx.map(Bx)) : xx, Kx = [], rx = [], vx = 0
-         }
-         return function xx(fx) {
-           if (Array.isArray(fx))
-             for (let Ex of fx) xx(Ex);
-           else if (fx instanceof qx) {
-             if (fx.length != Ex) throw new RangeError(`Mismatched change set length (got ${fx.length}, expected ${Ex})`);
-             ox(), Bx = Bx ? Bx.compose(fx.map(Bx)) : fx
-           } else {
-             let {
-               from: xx,
-               to: Bx = xx,
- ... (7 more removed lines; see GitHub link above)
+     function Xw(TT, wT) {
+       return wT.offsetHeight + (parseFloat(getComputedStyle(TT).rowGap) || 0)
+     }
+ 
+     function Uw(TT) {
+       let {
+         snapshot: wT,
+         context: NT,
+         openOnKey: yT = null
+       } = TT;
+       const {
+         t: hT,
+         selectedLanguage: RT
+       } = (0, YT.G)(), [ST, AT] = (0, dT.useState)(null), DT = (0, dT.useRef)(new Map), MT = (0, dT.useRef)(null), uT = (0, dT.useRef)(null), fT = (0, dT.useRef)(null), kT = (0, dT.useRef)(null), XT = (0, dT.useRef)(null), UT = (0, KT.s)(wT.shown.sets), lT = (0, dT.useMemo)((() = … [truncated]
+         const [NT, yT] = (0, dT.useState)(null), rT = wT && !1 !== NT, {
+           cabinet: xT,
+ ... (17 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L672-L690` → after: `L1175-L1188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R1175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L1175-L1188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/328.js#L1175-L1188) · [Before (L672-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/328.js#L672-L690)

```diff
-         }(xx), ox(!Bx), Bx
-       }
-       static empty(xx) {
-         return new qx(xx ? [xx, -1] : [], [])
-       }
-       static fromJSON(xx) {
-         if (!Array.isArray(xx)) throw new RangeError("Invalid JSON representation of ChangeSet");
-         let Ex = [],
-           Hx = [];
-         for (let Kx = 0; Kx < xx.length; Kx++) {
-           let rx = xx[Kx];
-           if ("number" == typeof rx) Ex.push(rx, -1);
-           else {
-             if (!Array.isArray(rx) || "number" != typeof rx[0] || rx.some(((xx, Ex) => Ex && "string" != typeof xx))) throw new RangeError("Invalid JSON representation of ChangeSet");
-             if (1 == rx.length) Ex.push(rx[0], 0);
-             else {
- ... (3 more removed lines; see GitHub link above)
+         }), [xT, YT, GT, rT]);
+         const VT = (0, dT.useRef)(null);
+         return (0, dT.useLayoutEffect)((() => {
+           if (null === NT) return;
+           const TT = VT.current;
+           if (VT.current = rT, !1 !== TT || !rT) return;
+           const wT = YT.current,
+             dT = GT.current,
+             yT = oT.current,
+             xT = null === yT || void 0 === yT ? void 0 : yT.querySelector(".AchievementCabinetBadge.Picked");
+           if (wT && dT && yT && xT) {
+             const TT = xT.getBoundingClientRect(),
+               NT = yT.getBoundingClientRect().top - TT.top;
+             NT > 0 && NT < Xw(wT, dT) + TT.height && (yT.scrollTop -= NT)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/328.js` (Changed code · before: `L700-L704` → after: `L1427-L1456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9R1427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/14c2b8b0ed81c833f76166e11b66d923beedc8e8...build/preprod.bloxd.io/li2brt.08939313#diff-9b7348ded9a26b73f390205e93e025f758951b767b3f0fbec01bd707ef53bbb9) · [After (L1427-L1456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/li2brt.08939313/bundles/preprod.bloxd.io/chunks/js/328.js#L1427-L1456) · [Before (L700-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/14c2b8b0ed81c833f76166e11b66d923beedc8e8/bundles/preprod.bloxd.io/chunks/js/328.js#L700-L704)

```diff
-     function gx(xx, Ex, Hx) {
-       let Kx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       if (0 == Ex && Hx <= 0) return;
-       let rx = xx.length - 2;
-       rx >= 0 && Hx <= 0 && Hx == xx[rx + 1] ? xx[rx] += Ex : rx >= 0 && 0 == Ex && 0 == xx[rx] ? xx[rx + 1] += Hx : Kx ? (xx[rx] += Ex, xx[rx + 1] += Hx) : xx.push(Ex, Hx)
+     function VT(TT) {
+       let {
+         badge: wT,
+         claims: NT,
+         className: dT,
+         failedClassName: VT
+       } = TT;
+       const {
+         t: hT,
+         selectedLanguage: mT
+       } = (0, yT.G)(), WT = oT(wT.key), BT = (0, xT.g)(wT);
+       return BT ? BT.here ? (0, GT.jsxs)(GT.Fragment, {
+         children: [(0, GT.jsx)(rT.m, {
+           className: dT,
+           disabled: WT.claiming,
+           onClick: () => {
+ ... (14 more added lines; see GitHub link above)
```
