# Changed — Bundle Modifications Report (Part 042 / 118)

- **Updated at**: `2026-12-12T01:22 JST`
- **Part**: `42 / 118` (**299** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 041](part-041.md) · [Part 043 →](part-043.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/192.js` (u5xdw.1043d2f9 → bvbs3a.145410a6 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/192.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07)

#### 13. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L1317-L1345` → after: `L117-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L117-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/192.js#L117-L128) · [Before (L1317-L1345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/192.js#L1317-L1345)

```diff
-       const Xr = Wr => {
-           const or = rr.querySelector(`.InGameUi ${Wr}`);
-           return null !== or && !or.classList.contains("Hidden")
-         },
-         nr = [...rr.querySelectorAll(".InGameUi .HotBarContainer.Touch .HotBarGameItemsContainer .InvenItem")].map((rr => rr.cloneNode(!0)));
-       return {
-         faces: Object.keys(Vr).length > 0 ? Vr : null,
-         names: Zr,
-         shop: Xr(".TouchInventoryKey.ShopKey"),
-         bag: Xr(".TouchInventoryKey.BagKey"),
-         sprint: Xr(".TouchSprintHit"),
-         items: nr.length > 0 ? nr : null,
-         rowIcons: Wr,
-         pinnedIcons: or
-       }
-     }
- ... (13 more removed lines; see GitHub link above)
+       static async setup() {
+         const xx = "mobileIos" === Gx.siteUsed ? "mobileIos" : "mobileAndroid";
+         return console.log(`AD: AdMobSDK initialised for ${xx}`), new Ax(xx)
+       }
+       muteGameDuring(xx) {
+         return this.fullScreenAdsInFlight++, rx.d.set({
+           soundOnFromAd: !1
+         }), xx.finally((() => {
+           this.fullScreenAdsInFlight--, 0 === this.fullScreenAdsInFlight && (rx.d.set({
+             soundOnFromAd: !0
+           }), vx.d.recoverAudio())
+         }))
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L1347-L1392` → after: `L130-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L130-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/192.js#L130-L135) · [Before (L1347-L1392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/192.js#L1347-L1392)

```diff
-       return or
-     }
- 
-     function nr(rr, Wr) {
-       const {
-         faces: or
-       } = rr;
-       if (null === or) return [];
-       const mr = new Set(Object.keys(or).map((rr => Vr[rr])));
-       return Zr(Wr).filter((rr => !mr.has(Vr[rr])))
-     }
- 
-     function Sr(rr, Wr) {
-       rr.replaceChildren(...[...Wr.childNodes].map((rr => rr.cloneNode(!0))))
-     }
-   },
- ... (30 more removed lines; see GitHub link above)
+       playRewarded(xx, Ex) {
+         const Hx = this.adUnitIds.rewarded,
+           Kx = Bx.appBridge.request("ads.showRewarded", {
+             placementId: Hx
+           });
+         Sx("rewarded", "ads.showRewarded", Kx, this.muteGameDuring(Kx).then((Hx => {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L1394` → after: `L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/192.js#L137) · [Before (L1394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/192.js#L1394)

```diff
-             id: or
+             rewarded: Kx
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L1396-L1588` → after: `L139-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L139-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/192.js#L139-L147) · [Before (L1396-L1588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/192.js#L1396-L1588)

```diff
-           return Er ? Er.has(or) && !nr(or) : or === rr
-         })),
-         Nr = new Set;
-       for (const xr of Wr) xr.id === rr || null !== Er && void 0 !== Er && Er.has(xr.id) || Nr.has(xr.id) || nr(xr.id) || Rr.has(xr.id) || Br.some((rr => {
-         let {
-           id: Wr,
-           box: Vr
-         } = rr;
-         return !gr(Wr, xr.id, or) && (Sr(Wr) || Sr(xr.id)) && (0, mr.l)(Vr, xr.box, dr)
-       })) && Nr.add(xr.id);
-       return [...Nr]
-     }
-   },
-   11188: (rr, Wr, or) => {
-     or.d(Wr, {
-       b: () => xr,
- ... (177 more removed lines; see GitHub link above)
+           Kx ? xx() : Ex()
+         }), (xx => {
+           console.warn(`AD ${Hx}: AdMob rewarded failed:`, xx), Ex()
+         })), (xx => {
+           let {
+             rewarded: Ex
+           } = xx;
+           return Ex ? "rewarded" : "not_rewarded"
+         }))
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L1590-L1597` → after: `L149-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L149-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/192.js#L149-L163) · [Before (L1590-L1597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/192.js#L1590-L1597)

```diff
-     };
- 
-     function dr() {
-       return (0, Vr.isMobile)() && "function" === typeof navigator.vibrate
-     }
-     const Rr = new class {
-       constructor(rr) {
-         this.deps = rr, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
+       playVideoAd(xx, Ex) {
+         const Hx = this.adUnitIds.interstitial,
+           Kx = Bx.appBridge.request("ads.showInterstitial", {
+             placementId: Hx
+           });
+         Sx(Ex, "ads.showInterstitial", Kx, this.muteGameDuring(Kx).then((() => {
+           xx()
+         }), (Ex => {
+           console.warn(`AD ${Hx}: AdMob interstitial failed:`, Ex), xx()
+         })), (xx => {
+           let {
+             shown: Ex
+           } = xx;
+           return Ex ? "shown" : "not_shown"
+         }))
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L1599-L1606` → after: `L165-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L165-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/192.js#L165-L191) · [Before (L1599-L1606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/192.js#L1599-L1606)

```diff
-       play(rr, Wr) {
-         var or;
-         if (!this.deps.enabled()) return;
-         const mr = Zr[rr],
-           xr = null !== Wr && void 0 !== Wr ? Wr : mr.pattern;
-         if (null === xr) return void console.warn("No vibration pattern for", rr);
-         const Vr = this.deps.now();
-         Vr - this.lastAnyAt < 40 && mr.priority < this.playingPriority || Vr - (null !== (or = this.lastAt.get(rr)) && void 0 !== or ? or : -1 / 0) < mr.minGapMs || Vr < this.playingUntil && mr.priority < this.playingPriority || (this.lastAt.set(rr, Vr), this.lastAnyAt = Vr, this … [truncated]
+       renderBanner(xx) {
+         const Ex = (0, ux.c)(xx),
+           Hx = this.adUnitIds.banners[Ex];
+         if (void 0 === Hx) return;
+         const Kx = document.getElementById(xx.divId);
+         if (!Kx) return void console.warn(`AD ${Ex}: AdMob renderBanner called but div ${xx.divId} is not in DOM`);
+         const rx = Kx.getBoundingClientRect(),
+           vx = window.innerWidth,
+           ox = window.innerHeight;
+         if (0 === vx || 0 === ox) return void console.warn(`AD ${Ex}: AdMob renderBanner skipped \u2014 viewport has zero dimension`);
+         const fx = {
+           x1: ax.e.clamp(rx.left / vx * 100, 0, 100),
+           y1: ax.e.clamp(rx.top / ox * 100, 0, 100),
+           x2: ax.e.clamp(rx.right / vx * 100, 0, 100),
+           y2: ax.e.clamp(rx.bottom / ox * 100, 0, 100)
+         };
+ ... (11 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/192.js` (Changed code · before: `L1608-L1653` → after: `L193-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07R193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-2a54cf28871ad021719d9e5d576d96dd9ce2d0581a63ef1467c7b421ec18cd07) · [After (L193-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/192.js#L193-L194) · [Before (L1608-L1653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/192.js#L1608-L1653)

```diff
-     }({
-       vibrate: rr => {
-         navigator.vibrate([...rr])
-       },
-       now: () => performance.now(),
-       enabled: () => dr() && mr.d.get("isTouchScreen") && mr.d.get("clientEscMenuOptions").vibration && !(0, xr.f)()
-     })
-   },
-   11417: (rr, Wr, or) => {
-     or.d(Wr, {
-       d: () => xr,
-       g: () => Zr,
-       i: () => dr,
-       l: () => Rr
-     });
-     var mr = or(25);
- ... (30 more removed lines; see GitHub link above)
+       canShowBloxdAd(xx) {
+         return !1
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/193.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/193.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081)

#### 1. `bundles/preprod.bloxd.io/chunks/js/193.js` (Changed code · before: `L4-L12` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/193.js#L4-L6) · [Before (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/193.js#L4-L12)

```diff
-   40486: (rr, Wr, or) => {
-     or.d(Wr, {
-       c: () => Ur,
-       d: () => Dr,
-       h: () => Er,
-       j: () => Kr,
-       k: () => Sr,
-       n: () => pr,
-       r: () => zr
+   9196: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       AdsenseForGamesSdkAdaptor: () => vx
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/193.js` (Changed code · before: `L14-L90` → after: `L8-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0120d657a3ef94b17f5d76232f411334dbc8db2a61f9c0af284334b1e8e16081) · [After (L8-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/193.js#L8-L48) · [Before (L14-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/193.js#L14-L90)

```diff
-     var mr = or(37380),
-       xr = or(3976),
-       Vr = or(3978),
-       Zr = or(11231),
-       dr = or(1725),
-       Rr = or(40055),
-       gr = or(68),
-       Xr = or(79),
-       nr = or(1425);
- 
-     function Sr() {
-       var rr;
-       return (0, dr.i)(xr.h, (0, xr.y)()), (0, nr.jsx)(nr.Fragment, {
-         children: null === (rr = (0, xr.y)()) || void 0 === rr ? void 0 : rr.content
-       })
-     }
- ... (61 more removed lines; see GitHub link above)
+     var Kx = Hx(1639),
+       rx = Hx(1369);
+     class vx extends Kx.d {
+       constructor() {
+         super(), this.name = "adsense"
+       }
+       static async setup() {
+         return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(xx) {
+           window.adsbygoogle.push(xx)
+         }, window.adConfig({
+           preloadAdBreaks: "on",
+           sound: "on",
+           onReady: () => {
+             console.log("adsense for games ready")
+           }
+         }), await (0, rx.d)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
+ ... (25 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/194.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/194.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67)

#### 1. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L4-L12` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/194.js#L4-L6) · [Before (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/194.js#L4-L12)

```diff
-   40486: (rr, Wr, or) => {
-     or.d(Wr, {
-       c: () => Ur,
-       d: () => Dr,
-       h: () => Er,
-       j: () => Kr,
-       k: () => Sr,
-       n: () => pr,
-       r: () => zr
+   9201: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       AditudeSdkAdaptor: () => Bx
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L14-L38` → after: `L8-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L8-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/194.js#L8-L41) · [Before (L14-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/194.js#L14-L38)

```diff
-     var mr = or(37380),
-       xr = or(3976),
-       Vr = or(3978),
-       Zr = or(11231),
-       dr = or(1725),
-       Rr = or(40055),
-       gr = or(68),
-       Xr = or(79),
-       nr = or(1425);
- 
-     function Sr() {
-       var rr;
-       return (0, dr.i)(xr.h, (0, xr.y)()), (0, nr.jsx)(nr.Fragment, {
-         children: null === (rr = (0, xr.y)()) || void 0 === rr ? void 0 : rr.content
-       })
-     }
- ... (9 more removed lines; see GitHub link above)
+     var Kx = Hx(1639),
+       rx = Hx(1369);
+     const vx = {
+       video: "pb-slot-interstitial-video",
+       rewarded: "pb-slot-rewarded-video"
+     };
+     class Bx extends Kx.d {
+       constructor() {
+         super(), this.name = "aditude"
+       }
+       static async setup() {
+         return window.tude = window.tude || {
+           cmd: []
+         }, await (0, rx.d)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new Bx
+       }
+       playVideoAd(xx, Ex) {
+ ... (18 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L40-L152` → after: `L43-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L43-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/194.js#L43-L48) · [Before (L40-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/194.js#L40-L152)

```diff
-         or || (null === Rr || void 0 === Rr || null === (rr = Rr.onClose) || void 0 === rr || rr.call(Rr), (0, Vr.n)())
-       }), [or, Rr]), (0, gr.useEffect)((() => or ? (0, Zr.f)(Vr.w, Vr.e) : void 0), [or]), (0, nr.jsx)(mr.b, {
-         showing: or,
-         globallyUniqueKey: "clientGameMenu",
-         children: null === Rr || void 0 === Rr ? void 0 : Rr.content
-       })
-     }
-     const Br = new Map;
- 
-     function Nr(rr) {
-       let Wr = Br.get(rr);
-       return Wr || (Wr = new Rr.d, Br.set(rr, Wr)), Wr
-     }
- 
-     function Ur(rr) {
-       let {
- ... (97 more removed lines; see GitHub link above)
+         let rx = !1;
+         const Bx = () => {
+             document.getElementById("GenericVideoWrapper").style.display = "none", rx = !0
+           },
+           ox = (xx, Ex) => {
+             console.error(`AD: Error while playing Aditude video ad: ${xx}:`, Ex), Bx(), Hx()
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/194.js` (Changed code · before: `L154-L283` → after: `L50-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8ff2301ac486b21fb90c73702107ee25518416cdca8a7ee3d2f403350b818f67) · [After (L50-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/194.js#L50-L78) · [Before (L154-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/194.js#L154-L283)

```diff
-         mr();
-         const xr = new ResizeObserver(mr);
-         return xr.observe(rr), Wr && xr.observe(Wr), or && xr.observe(or), () => {
-           xr.disconnect()
-         }
-       }), [rr, Wr]), or
-     }
-     const Er = `.InGameUi .${gr}`,
-       Br = [Er, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
-       Nr = `.InGameUi .${Xr}`,
-       Ur = `${Nr} .${dr.c}`,
-       zr = "cornerPushed",
-       Dr = 1e3;
- 
-     function pr(rr, Wr, or) {
-       for (const mr of or) Wr.includes(mr) || rr.observe(mr);
- ... (114 more removed lines; see GitHub link above)
+         if (console.log(`AD: Requesting Aditude ${xx} ad`), void 0 === (null === (Kx = window.tude) || void 0 === Kx ? void 0 : Kx.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${xx} ad playing`), void ox("Aditude ad lib not loaded", null);
+         document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
+           console.log("AD: Inside Aditude window.tude.cmd.push");
+           try {
+             window.tude.requestInstreamPlayer({
+               code: vx[xx],
+               divId: "GenericVideoInner",
+               mode: "adOnly"
+             }).then((Hx => {
+               console.log("AD: Inside Aditude window.tude.requestInstreamPlayer.then"), Hx.on("playerClose", ((Hx, Kx) => {
+                 console.log("AD: Inside Aditude player.on playerClose"), console.log(`AD: Successfully finished Aditude ${xx} ad`), Bx(), Ex()
+               })).on("adPrefetchError", ((xx, Ex) => {
+                 console.log("AD: Inside Aditude player.on adPrefetchError"), ox("Prefetch error", Ex)
+               })).on("adError", ((xx, Ex) => {
+                 console.log("AD: Inside Aditude player.on adError"), ox("Generic error", Ex)
+               }));
+ ... (13 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/195.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/195.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359)

#### 1. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L4-L114` → after: `L5-L2997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L5-L2997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/195.js#L5-L2997) · [Before (L4-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/195.js#L4-L114)

```diff
-   40486: (rr, Wr, or) => {
-     or.d(Wr, {
-       c: () => Ur,
-       d: () => Dr,
-       h: () => Er,
-       j: () => Kr,
-       k: () => Sr,
-       n: () => pr,
-       r: () => zr
-     });
-     var mr = or(37380),
-       xr = or(3976),
-       Vr = or(3978),
-       Zr = or(11231),
-       dr = or(1725),
-       Rr = or(40055),
- ... (95 more removed lines; see GitHub link above)
+   9232: (xx, Ex, Hx) => {
+     var Kx = Hx(9240);
+     Ex.d = {
+       prefix: Kx.prefix,
+       iconName: Kx.iconName,
+       icon: [Kx.width, Kx.height, Kx.aliases, Kx.unicode, Kx.svgPathData]
+     }, Ex.e = Ex.d, Kx.prefix, Kx.iconName, Kx.width, Kx.height, Kx.aliases, Kx.unicode, Kx.svgPathData, Kx.aliases
+   },
+   9245: (xx, Ex) => {
+     var Hx = "alarm-clock",
+       Kx = [9200],
+       rx = "f34e",
+       vx = "M504.4 132.5c-4.5 10.5-18.4 9.8-24.9 .4-27.8-40-66.1-72.2-111-92.6-10.4-4.7-13.7-18.3-4.1-24.6 15-9.9 33-15.7 52.3-15.7 52.6 0 95.2 42.6 95.2 95.2 0 13.2-2.7 25.8-7.6 37.3zm-471.9 .4c-6.5 9.4-20.5 10.1-24.9-.4-4.9-11.5-7.6-24.1-7.6-37.3 0-52.6 42.6-95.2 95.2-95.2 19.3 … [truncated]
+     Ex.e = {
+       prefix: "fas",
+       iconName: Hx,
+ ... (2977 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L116-L127` → after: `L2999-L3005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R2999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L2999-L3005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/195.js#L2999-L3005) · [Before (L116-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/195.js#L116-L127)

```diff
-       c: () => Vr,
-       f: () => xr
-     });
-     let mr = null;
-     const xr = function(rr) {
-         const Wr = {
-           cycle: rr,
-           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
-         };
-         return mr = Wr, () => {
-           mr === Wr && (mr = null)
-         }
+       b: () => rx,
+       c: () => vx
+     });
+     var Kx = {
+         prefix: "fas",
+         iconName: "shirt",
+         icon: [640, 512, [128085, "t-shirt", "tshirt"], "f553", "M320.2 112c44.2 0 80-35.8 80-80l53.5 0c17 0 33.3 6.7 45.3 18.7L617.6 169.4c12.5 12.5 12.5 32.8 0 45.3l-50.7 50.7c-12.5 12.5-32.8 12.5-45.3 0l-41.4-41.4 0 224c0 35.3-28.7 64-64 64l-192 0c-35.3 0-64-28.7-64-64l0-224-4 … [truncated]
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/195.js` (Changed code · before: `L129-L286` → after: `L3007-L3008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359R3007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-371b4f1a1ac7fa3428c204815728060e8cfd6c4d5ab5b1013ef1245ae77d8359) · [After (L3007-L3008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/195.js#L3007-L3008) · [Before (L129-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/195.js#L129-L286)

```diff
-       Vr = () => {
-         var rr;
-         return null !== (rr = mr) && void 0 !== rr && rr.canCycle() ? mr.cycle : null
-       }
-   },
-   66473: (rr, Wr, or) => {
-     or.r(Wr), or.d(Wr, {
-       Smp2OnboardingUi: () => Nr
-     });
-     var mr = or(68),
-       xr = or(1247),
-       Vr = or.n(xr),
-       Zr = or(64103),
-       dr = or(25),
-       Rr = or(40486),
-       gr = or(3732),
- ... (142 more removed lines; see GitHub link above)
+       rx = Kx,
+       vx = Kx
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/196.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/196.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/196.js` (Changed code · before: `L4-L6` → after: `L4-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015e) · [After (L4-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/196.js#L4-L28) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/196.js#L4-L6)

```diff
-   11290: (rr, Wr, or) => {
-     or.d(Wr, {
-       c: () => Zr
+   10801: (xx, Ex) => {
+     var Hx = "youtube",
+       Kx = [61802],
+       rx = "f167",
+       vx = "M549.7 124.1C543.5 100.4 524.9 81.8 501.4 75.5 458.9 64 288.1 64 288.1 64S117.3 64 74.7 75.5C51.2 81.8 32.7 100.4 26.4 124.1 15 167 15 256.4 15 256.4s0 89.4 11.4 132.3c6.3 23.6 24.8 41.5 48.3 47.8 42.6 11.5 213.4 11.5 213.4 11.5s170.8 0 213.4-11.5c23.5-6.3 42-24.2 48. … [truncated]
+     Ex.b = {
+       prefix: "fab",
+       iconName: Hx,
+       icon: [576, 512, Kx, rx, vx]
+     }, Ex.c = Ex.b
+   },
+   39843: (xx, Ex) => {
+     var Hx = "anchor",
+       Kx = [9875],
+       rx = "f13d",
+       vx = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
+ ... (9 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/196.js` (Changed code · before: `L8-L29` → after: `L30-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015eR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015e) · [After (L30-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/196.js#L30-L141) · [Before (L8-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/196.js#L8-L29)

```diff
-     var mr = or(11297),
-       xr = or(699),
-       Vr = or(773);
- 
-     function Zr(rr) {
-       var Wr, or;
-       if ((0, xr.E)(rr)) return !0;
-       const Zr = null !== (Wr = null === (or = Vr.siteUsedData[Vr.siteUsed]) || void 0 === or ? void 0 : or.adConfig.showRewardedAds) && void 0 !== Wr && Wr;
-       for (const xr in rr) {
-         const Wr = rr[xr];
-         if (null !== Wr && void 0 !== Wr && Wr.items)
-           for (const rr in Wr.items)
-             if ((0, mr.e)(Wr.items[rr], Zr)) return !1
-       }
-       return !0
-     }
- ... (6 more removed lines; see GitHub link above)
+     var Hx = "bolt",
+       Kx = [9889, "zap"],
+       rx = "f0e7",
+       vx = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
+     Ex.definition = {
+       prefix: "fas",
+       iconName: Hx,
+       icon: [448, 512, Kx, rx, vx]
+     }, Ex.faBolt = Ex.definition, Ex.prefix = "fas", Ex.iconName = Hx, Ex.width = 448, Ex.height = 512, Ex.ligatures = Kx, Ex.unicode = rx, Ex.svgPathData = vx, Ex.aliases = Kx
+   },
+   9481: (xx, Ex) => {
+     var Hx = "circle",
+       Kx = [128308, 128309, 128992, 128993, 128994, 128995, 128996, 9679, 9898, 9899, 11044, 61708, 61915],
+       rx = "f111",
+       vx = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z";
+     Ex.c = {
+ ... (96 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/196.js` (Changed code · before: `L31-L63` → after: `L143-L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015eR143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-116858dd5af8be0ee2506ef4a63e10e59997ab8c01bd25c0986a789e335c015e) · [After (L143-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/196.js#L143-L281) · [Before (L31-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/196.js#L31-L63)

```diff
-     var mr = or(3976),
-       xr = or(11290)
-   },
-   11297: (rr, Wr, or) => {
-     function mr(rr, Wr) {
-       return !rr.hidden && (Wr || !rr.isRewardedAd)
-     }
- 
-     function xr(rr) {
-       return "object" === typeof rr ? rr.option : rr
-     }
- 
-     function Vr(rr, Wr) {
-       var or;
-       if ("dropdown" === (null === (or = rr.userInput) || void 0 === or ? void 0 : or.type) && "object" === typeof rr.userInput.dropdownOptions[0]) {
-         for (const or of rr.userInput.dropdownOptions)
- ... (17 more removed lines; see GitHub link above)
+     var Hx = "plus",
+       Kx = [10133, 61543, "add"],
+       rx = "M256 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 160-160 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0 0 160c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160 160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-160 0 0-160z";
+     Ex.definition = {
+       prefix: "fas",
+       iconName: Hx,
+       icon: [448, 512, Kx, "2b", rx]
+     }, Ex.faPlus = Ex.definition, Ex.prefix = "fas", Ex.iconName = Hx, Ex.width = 448, Ex.height = 512, Ex.ligatures = Kx, Ex.unicode = "2b", Ex.svgPathData = rx, Ex.aliases = Kx
+   },
+   10388: (xx, Ex) => {
+     var Hx = "snowflake",
+       Kx = [10052, 10054],
+       rx = "f2dc",
+       vx = "M288.2 0c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 62.1-15-15c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l49 49 0 70.6-61.2-35.3-17.9-66.9c-3.4-12.8-16.6-20.4-29.4-17S95.3 98 98.7 110.8l5.5 20.5-53.7-31C35.2 91.5 15.6 96.7 6.8 112s-3.6 34.9 11.7 43.7l53.7 31-20.5 5.5c-12.8  … [truncated]
+     Ex.d = {
+       prefix: "fas",
+ ... (123 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/197.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/197.js` (56 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee)

#### 1. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L4-L18` → after: `L4-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L4-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/197.js#L4-L21) · [Before (L4-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/197.js#L4-L18)

```diff
-   43462: (rr, Wr, or) => {
-     var mr = {
-       "./cape_cow_cream.png": 30550,
-       "./cape_cow_normal.png": 30557,
-       "./cape_creator_level1.png": 30560,
-       "./cape_creator_level2.png": 30564,
-       "./cape_creator_level3.png": 30569,
-       "./cape_gift.png": 30576,
-       "./cape_none.png": 30580,
-       "./cape_pig.png": 30585,
-       "./cape_sheep.png": 30587,
-       "./cape_super.png": 30594,
-       "./cape_super_inverted.png": 30596,
-       "./cape_youtuber.png": 30604
-     };
+   11474: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => Sx,
+       f: () => jx,
+       i: () => Yx,
+       k: () => Zx,
+       l: () => Px,
+       m: () => hx
+     });
+     Hx(76);
+     var Kx = Hx(1311),
+       rx = Hx.n(Kx),
+       vx = Hx(759),
+       Bx = Hx(3066),
+       ox = Hx(1391),
+       fx = Hx(4617),
+ ... (2 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L21-L22` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/197.js#L24) · [Before (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/197.js#L21-L22)

```diff
-       var Wr = Vr(rr);
-       return or(Wr)
+       return (0, cx.x)(xx, vx.k, cx.f, cx.h, cx.i)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L26-L28` → after: `L28-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L28-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/197.js#L28-L31) · [Before (L26-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/197.js#L26-L28)

```diff
-       if (!or.o(mr, rr)) {
-         var Wr = new Error("Cannot find module '" + rr + "'");
-         throw Wr.code = "MODULE_NOT_FOUND", Wr
+       const Ex = [];
+       for (let Kx = 0; Kx < vx.k; Kx++) {
+         var Hx;
+         Ex.push(null !== (Hx = xx[Kx]) && void 0 !== Hx ? Hx : null)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L30` → after: `L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/197.js#L33) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/197.js#L30)

```diff
-       return mr[rr]
+       return Ex
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L32-L36` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/197.js#L35) · [Before (L32-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/197.js#L32-L36)

```diff
-     xr.keys = function() {
-       return Object.keys(mr)
-     }, xr.resolve = Vr, rr.exports = xr, xr.id = 43462
-   },
-   43450: (rr, Wr, or) => {
+ 
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L38` → after: `L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/197.js#L37) · [Before (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/197.js#L38)

```diff
-       return void 0 === rr ? void 0 : [rr[0], rr[1], rr[2]]
+       return xx.findIndex((xx => null !== xx))
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L42-L58` → after: `L41-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L41-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/197.js#L41-L81) · [Before (L42-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/197.js#L42-L58)

```diff
-       const Wr = rr.particles;
-       return {
-         opts: {
-           texture: Wr.texture,
-           capacity: Wr.capacity,
-           minLifeTime: Wr.minLifeTime,
-           maxLifeTime: Wr.maxLifeTime,
-           minSize: Wr.minSize,
-           maxSize: Wr.maxSize,
-           minEmitPower: Wr.minEmitPower,
-           maxEmitPower: Wr.maxEmitPower,
-           emitRate: Wr.emitRate,
-           gravity: mr(Wr.gravity),
-           dir1: mr(Wr.dir1),
-           dir2: mr(Wr.dir2),
-           colorGradients: Wr.colorGradients,
- ... (1 more removed lines; see GitHub link above)
+       let {
+         closed: Ex,
+         closedDrawing: Hx,
+         closedHighlight: Kx,
+         pad: vx = !1
+       } = xx;
+       return rx()("EmoteWheelOverlay EmoteWheelOverlayInPlace", {
+         EmoteWheelOverlayPad: vx,
+         EmoteWheelOverlayClosed: Ex,
+         EmoteWheelOverlayClosedDrawing: Ex && Hx,
+         EmoteWheelOverlayClosedHighlight: Ex && Kx
+       })
+     }
+ 
+     function jx(xx) {
+       return xx.flatMap((xx => {
+ ... (25 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L60-L61` → after: `L83-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L83-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/197.js#L83-L130) · [Before (L60-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/197.js#L60-L61)

```diff
-         half: [Wr.width / 2, Wr.height / 2, Wr.depth / 2]
-       }
+         children: [(0, Tx.jsxs)("svg", {
+           className: "EmoteWheelSvg",
+           viewBox: `0 0 ${cx.m} ${cx.m}`,
+           children: [Ex.map(((xx, Ex) => (0, Tx.jsx)("path", {
+             d: px(Ex),
+             className: rx()("EmoteWheelWedge", {
+               EmoteWheelWedgeHighlighted: Ex === Hx,
+               EmoteWheelWedgeDisabled: null === xx
+             }),
+             onClick: Ex => {
+               Ex.stopPropagation(), null !== xx && (null === hx || void 0 === hx || hx(xx))
+             },
+             "aria-label": null !== xx ? (0, Bx.i)(xx).displayName : Px("emotes:emptySlot")
+           }, Ex))), (0, Tx.jsx)("circle", {
+             className: "EmoteWheelOuterRing",
+             cx: cx.f,
+ ... (32 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L67` → after: `L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/197.js#L133) · [Before (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/197.js#L67)

```diff
-   43442: (rr, Wr, or) => {
+   11469: (xx, Ex, Hx) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L231-L233` → after: `L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/197.js#L137) · [Before (L231-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/197.js#L231-L233)

```diff
-       h: () => Xr,
-       k: () => gr,
-       l: () => Sr
+       f: () => nx
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L235-L438` → after: `L139-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L139-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/197.js#L139-L161) · [Before (L235-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/197.js#L235-L438)

```diff
-     var mr = or(128),
-       xr = or(2950),
-       Vr = or(43442);
-     const Zr = {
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
- ... (188 more removed lines; see GitHub link above)
+     var Kx = Hx(76),
+       rx = Hx(6404),
+       vx = Hx(1326),
+       Bx = Hx(1766),
+       ox = Hx(30),
+       fx = Hx(5884),
+       cx = Hx(3066),
+       Tx = Hx(759),
+       px = Hx(2437),
+       hx = Hx(2487),
+       Px = Hx(1391),
+       Zx = Hx(25),
+       jx = Hx(1987),
+       Yx = Hx(11474),
+       Sx = Hx(11486),
+       dx = Hx(11483),
+ ... (7 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L440-L448` → after: `L163-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L163-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/197.js#L163-L164) · [Before (L440-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/197.js#L440-L448)

```diff
-     function Xr(rr, Wr) {
-       let or = Vr.e;
-       for (const Vr of dr) {
-         const dr = rr[Vr];
-         if (void 0 === dr) continue;
-         const Rr = (0, mr.d)(Zr[Vr], dr);
-         void 0 !== Rr && Rr > or && !nr((0, mr.d)(xr.g[Vr], dr), Wr) && (or = Rr)
-       }
-       return (or - Vr.e) / 64
+     function Qx() {
+       return null !== bx
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L451-L457` → after: `L167-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L167-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/197.js#L167-L168) · [Before (L451-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/197.js#L451-L457)

```diff
-     function nr(rr, Wr) {
-       var or;
-       const mr = null !== (or = null === rr || void 0 === rr ? void 0 : rr.attachments) && void 0 !== or ? or : [];
-       return mr.length > 0 && mr.every((rr => {
-         var or, mr;
-         return null !== (or = null === (mr = rr.hideOnArmourPartsEquip) || void 0 === mr ? void 0 : mr.some(Wr)) && void 0 !== or && or
-       }))
+     function nx() {
+       return "pad" === bx
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L460-L462` → after: `L171-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L171-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/197.js#L171-L172) · [Before (L460-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/197.js#L460-L462)

```diff
-     function Sr(rr, Wr, or, mr, xr) {
-       const [Vr, Zr, dr] = or;
-       rr[0] = Wr[0] + Vr * xr + dr * mr, rr[1] = Wr[1] + Zr, rr[2] = Wr[2] - Vr * mr + dr * xr
+     function wx() {
+       return "inGame" === Zx.d.get("gameState") && !(0, jx.r)()
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L465` → after: `L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/197.js#L327) · [Before (L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/197.js#L465)

```diff
-   42281: (rr, Wr, or) => {
+   11421: (xx, Ex, Hx) => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L467-L468` → after: `L329-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L329-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/197.js#L329-L330) · [Before (L467-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/197.js#L467-L468)

```diff
-       b: () => xr,
-       e: () => Zr
+       e: () => Bx,
+       f: () => vx
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L470-L472` → after: `L332-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L332-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/197.js#L332-L341) · [Before (L470-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/197.js#L470-L472)

```diff
-     var mr = or(7047);
-     const xr = "particle-",
-       Vr = new Set(mr.e);
+     var Kx = Hx(2413);
+     const rx = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
+       vx = xx => "string" === typeof xx.icon && "" !== xx.icon && "string" === typeof xx.keycode && rx.test(xx.keycode),
+       Bx = xx => "Space" === xx ? "_" : Kx.j[xx]
+   },
+   11486: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       b: () => rx
+     });
+     var Kx = Hx(25);
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L474-L475` → after: `L343-L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L343-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/197.js#L343-L344) · [Before (L474-L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/197.js#L474-L475)

```diff
-     function Zr(rr) {
-       return Vr.has(rr)
+     function rx() {
+       return !Kx.d.get("isTouchScreen") && null !== document.pointerLockElement
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L478` → after: `L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/197.js#L347) · [Before (L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/197.js#L478)

```diff
-   11360: (rr, Wr, or) => {
+   11517: (xx, Ex, Hx) => {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L480` → after: `L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/197.js#L349) · [Before (L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/197.js#L480)

```diff
-       e: () => Zr,
+       d: () => px,
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L482-L498` → after: `L351-L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L351-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/197.js#L351-L355) · [Before (L482-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/197.js#L482-L498)

```diff
-       i: () => dr
-     });
-     or(25);
-     var mr = or(2319),
-       xr = or(1686),
-       Vr = or(1667);
-     const Zr = rr => {
-         var Wr, or;
-         return (0, Vr.k)() && null !== (Wr = null === (or = (0, xr.f)()) || void 0 === or ? void 0 : or.getGlyphForNoaAction(rr)) && void 0 !== Wr ? Wr : null
-       },
-       dr = "controllerGlyph:",
-       Rr = rr => rr.startsWith(dr);
-     Vr.d, mr.e, mr.d
-   },
-   43432: (rr, Wr, or) => {
-     or.r(Wr), or.d(Wr, {
- ... (1 more removed lines; see GitHub link above)
+       h: () => Zx,
+       l: () => Gx,
+       m: () => Yx,
+       q: () => dx,
+       s: () => Sx
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L500-L521` → after: `L357-L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L357-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/197.js#L357-L367) · [Before (L500-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/197.js#L500-L521)

```diff
-     var mr = or(42513),
-       xr = or(3030),
-       Vr = or(682),
-       Zr = or(40200),
-       dr = or(2957),
-       Rr = or(40212),
-       gr = or(41195),
-       Xr = or(41502),
-       nr = or(42477),
-       Sr = or(41790),
-       Er = or(41660),
-       Br = or(41782),
-       Nr = or(41667),
-       Ur = or(43386),
-       zr = or(42486),
-       Dr = or(43357),
- ... (6 more removed lines; see GitHub link above)
+     var Kx = Hx(76),
+       rx = Hx(4036),
+       vx = Hx(30),
+       Bx = Hx(25),
+       ox = Hx(11524),
+       fx = Hx(11511),
+       cx = Hx(891),
+       Tx = Hx(11540);
+     const px = 2e3,
+       hx = 2,
+       Px = 8;
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L523-L524` → after: `L369-L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L369-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/197.js#L369-L384) · [Before (L523-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/197.js#L523-L524)

```diff
-     function Lr() {
-       return Promise.all([or.e(300), or.e(362), or.e(0)]).then((() => or(63793)))
+     function Zx(xx, Ex) {
+       let {
+         lowPriority: Hx = !1
+       } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const Kx = xx.map((xx => {
+         const Ex = new Image;
+         return Hx && (Ex.fetchPriority = "low"), Ex.src = xx, Ex.decode().catch((() => {}))
+       }));
+       return new Promise((xx => {
+         const Hx = setTimeout((() => {
+           xx("timed out")
+         }), Ex);
+         Promise.all(Kx).then((() => {
+           clearTimeout(Hx), xx("decoded")
+         }))
+       }))
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L526-L554` → after: `L386-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L386-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/197.js#L386-L394) · [Before (L526-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/197.js#L526-L554)

```diff
-     var lr = or(42612),
-       Qr = or(43437),
-       Fr = or(43450),
-       ar = or(42919);
-     var Cr = or(5505),
-       Ar = or(42804);
-     const fr = [0, 1, 0];
-     class wr {
-       constructor(rr) {
-         this.node = rr, this.nodesByName = new Map, this.rests = new Map, this.clips = new Map;
-         for (const Wr of rr.getChildTransformNodes()) this.nodesByName.set(Wr.name, Wr), this.rests.set(Wr.name, (0, Ar.e)(Wr))
-       }
-       play(rr, Wr) {
-         const or = this.clip(rr);
-         or && (or.pose.pose(Wr), (0, Ar.o)(or.pose, or.nodes))
-       }
- ... (13 more removed lines; see GitHub link above)
+ 
+     function jx(xx) {
+       let Ex = 0,
+         Hx = 0;
+       const Kx = () => {
+         Ex++, Ex > hx ? xx() : Hx = requestAnimationFrame(Kx)
+       };
+       return Hx = requestAnimationFrame(Kx), () => {
+         cancelAnimationFrame(Hx)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L559-L623` → after: `L399-L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L399-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/197.js#L399-L402) · [Before (L559-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/197.js#L559-L623)

```diff
-       let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-       return new Sr.l(rr[0] * Wr, rr[1] * Wr, rr[2] * Wr)
-     }
-     class kr {
-       constructor(rr, Wr) {
-         this.xx = rr, this.scale = Wr, this.petNodes = new Map, this.particleTextures = new Map, this.petName = "pet_none", this.shownPet = null, this.petIsolated = !1, this.auraSeq = 0, this.aura = null, this.auraName = "aura_none", this.auraTuning = null, this.auraDrawn = Promi … [truncated]
-       }
-       async setPet(rr) {
-         var Wr;
-         this.petName = rr, null === (Wr = this.shownPet) || void 0 === Wr || Wr.node.YF(!1), this.shownPet = null;
-         const or = (0, lr.g)(rr);
-         if (!or) return;
-         let mr;
-         try {
-           mr = await this.petNode(or.model)
-         } catch {
- ... (49 more removed lines; see GitHub link above)
+       let Ex = () => {};
+       const Hx = () => {
+         Ex = (0, cx.e)((Ex => {
+           Ex.timeRemaining() < Px ? Hx() : xx()
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L626` → after: `L408-L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L408-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/197.js#L408-L419) · [Before (L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/197.js#L626)

```diff
-       writePose(rr) {
+     }
+ 
+     function Sx(xx, Ex) {
+       let Hx = () => {},
+         Kx = null;
+       const rx = () => {
+         Hx = xx((() => {
+           const xx = (0, Tx.e)();
+           null !== xx ? (Kx = xx, Ex(xx)) : Hx = (0, Tx.o)(rx)
+         }))
+       };
+       return rx(), () => {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L628-L640` → after: `L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/197.js#L421) · [Before (L628-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/197.js#L628-L640)

```diff
-         if (!this.shownPet) return;
-         const or = (0, lr.g)(this.petName),
-           {
-             scale: mr
-           } = this;
-         if (this.petIsolated) return void this.writeIsolatedPose(this.shownPet, or);
-         const [xr, Vr, Zr] = or.followOffset, {
-           node: dr
-         } = this.shownPet;
-         dr.position.set(xr * mr, (Vr + (0, Qr.k)(or, rr) - 1) * mr, Zr * mr), dr.rotation.y = or.yawOffset, dr.un.H0(or.scale * mr), null !== (Wr = or.clips) && void 0 !== Wr && Wr.fly && this.shownPet.play(or.clips.fly, rr)
-       }
-       isolatePet() {
-         this.petIsolated = !0
+         Hx(), null === (xx = Kx) || void 0 === xx || xx()
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L642-L672` → after: `L423-L526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L423-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/197.js#L423-L526) · [Before (L642-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/197.js#L642-L672)

```diff
-       writeIsolatedPose(rr, Wr) {
-         var or, mr, xr;
-         const {
-           node: Vr
-         } = rr;
-         Vr.position.H0(0), Vr.rotation.y = Wr.yawOffset, Vr.un.H0(1);
-         const Zr = null !== (or = null === (mr = Wr.clips) || void 0 === mr ? void 0 : mr.perch) && void 0 !== or ? or : null === (xr = Wr.clips) || void 0 === xr ? void 0 : xr.fly;
-         Zr && rr.play(Zr, 0);
-         const {
-           min: dr,
-           max: Rr
-         } = Vr.getHierarchyBoundingVectors(!0), gr = 2 * this.scale / (Rr.y - dr.y);
-         Vr.un.H0(gr), Vr.position.set(-(dr.x + Rr.x) / 2 * gr, -(dr.y + Rr.y) / 2 * gr, -(dr.z + Rr.z) / 2 * gr)
-       }
-       petNode(rr) {
-         let Wr = this.petNodes.get(rr);
- ... (15 more removed lines; see GitHub link above)
+     }
+ 
+     function dx(xx, Ex) {
+       return Sx((Ex => function(xx, Ex) {
+         let Hx, Kx = !1,
+           rx = () => {};
+         const vx = () => {
+           if (Kx) return;
+           const Bx = xx.pollMsUntilIdle();
+           Bx > 0 ? Hx = setTimeout(vx, Bx) : rx = (0, cx.e)((Hx => {
+             Kx || (Hx.timeRemaining() < Px || xx.pollMsUntilIdle() > 0 ? vx() : Ex())
+           }))
+         };
+         return vx(), () => {
+           Kx = !0, clearTimeout(Hx), rx()
+         }
+ ... (88 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L680-L691` → after: `L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/197.js#L531) · [Before (L680-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/197.js#L680-L691)

```diff
-       const Wr = [],
-         or = [],
-         mr = [],
-         xr = [],
-         Vr = void 0 !== rr.width ? rr.width : void 0 !== rr.size ? rr.size : 1,
-         Zr = void 0 !== rr.height ? rr.height : void 0 !== rr.size ? rr.size : 1,
-         dr = 0 === rr.sideOrientation ? 0 : rr.sideOrientation || cr.c.DEFAULTSIDE,
-         Rr = Vr / 2,
-         gr = Zr / 2;
-       or.push(-Rr, -gr, 0), mr.push(0, 0, -1), xr.push(0, br.c ? 1 : 0), or.push(Rr, -gr, 0), mr.push(0, 0, -1), xr.push(1, br.c ? 1 : 0), or.push(Rr, gr, 0), mr.push(0, 0, -1), xr.push(1, br.c ? 0 : 1), or.push(-Rr, gr, 0), mr.push(0, 0, -1), xr.push(0, br.c ? 0 : 1), Wr.push(0) … [truncated]
-       const Xr = new cr.c;
-       return Xr.indices = Wr, Xr.positions = or, Xr.normals = mr, Xr.uvs = xr, Xr
+       return Kx.has(xx)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L695-L699` → after: `L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/197.js#L535) · [Before (L695-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/197.js#L695-L699)

```diff
-       let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
-         or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const mr = new hr.e(rr, or);
-       Wr.sideOrientation = hr.e._GetDefaultSideOrientation(Wr.sideOrientation), mr._originalBuilderSideOrientation = Wr.sideOrientation;
-       return Gr(Wr).applyToMesh(mr, Wr.updatable), Wr.sourcePlane && (mr.translate(Wr.sourcePlane.normal, -Wr.sourcePlane.d), mr.setDirection(Wr.sourcePlane.normal.scale(-1))), mr
+       return `chat effect ${xx}`
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L701-L738` → after: `L537-L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L537-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/197.js#L537-L544) · [Before (L701-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/197.js#L701-L738)

```diff
-     let er = !1;
-     er || (er = !0, cr.c.CreatePlane = Gr, hr.e.CreatePlane = (rr, Wr, or, mr, xr) => tr(rr, {
-       size: Wr,
-       width: Wr,
-       height: Wr,
-       sideOrientation: xr,
-       updatable: mr
-     }, or));
-     var Ir = or(43422),
-       vr = or(43411),
-       Mr = or(39610),
-       Jr = or(39619),
-       qr = or(39682);
-     or(1329), or(1383), or(2466), or(1657), or(440);
-     new WeakMap;
-     or(43061), or(43428);
- ... (22 more removed lines; see GitHub link above)
+ 
+     function Tx() {
+       if (null !== vx) return null;
+       const xx = Symbol("prewarm look");
+       return vx = xx, () => {
+         if (vx === xx) {
+           vx = null;
+           for (const xx of [...Bx]) Bx.delete(xx), xx()
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L770-L801` → after: `L548-L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L548-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/197.js#L548-L554) · [Before (L770-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/197.js#L770-L801)

```diff
-     var Tr = or(128),
-       Yr = or(43442);
-     const sr = 2.2 - .05;
-     class yr {
-       constructor(rr, Wr, or) {
-         this.camera = rr, this.scale = Wr, this.pitch = or, this.worn = new Map, this.fits = !1, this.nametagRise = 0, this.applied = 0
-       }
-       get rise() {
-         return this.nametagRise
-       }
-       wear(rr, Wr) {
-         this.worn.set(rr, Wr), this.raise()
-       }
-       setFits(rr) {
-         this.fits = rr, this.raise()
-       }
- ... (16 more removed lines; see GitHub link above)
+ 
+     function px(xx) {
+       const Ex = () => {
+         xx()
+       };
+       return Bx.add(Ex), () => {
+         Bx.delete(Ex)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L804-L823` → after: `L557-L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L557-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/197.js#L557-L559) · [Before (L804-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/197.js#L804-L823)

```diff
-     var ir = or(43334);
-     const Pr = (jr = 4, rW = ir.n, jr / (8 * rW));
-     var jr, rW;
-     class WW {
-       constructor(rr, Wr) {
-         this.animator = rr, this.attachments = Wr, this.walk = null, this.cycle = 0, this.shown = !1
-       }
-       set(rr) {
-         rr !== this.walk && (this.release(), this.walk = rr, this.cycle = 0)
-       }
-       write(rr) {
-         const {
-           walk: Wr,
-           animator: or
-         } = this;
-         null !== Wr && (or.isAnimationPlaying(Rr.g.Emote) ? this.release() : (this.cycle = (this.cycle + rr * Pr) % 1, Wr.bodyPose(or).apply(or, Wr.clipTime(this.cycle), 1, !0), this.attachments.writeWalk(Wr, this.cycle, 1), this.shown = !0))
- ... (4 more removed lines; see GitHub link above)
+ 
+     function hx() {
+       Kx.clear(), rx++
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L825-L838` → after: `L561-L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L561-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/197.js#L561-L619) · [Before (L825-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/197.js#L825-L838)

```diff
-     var oW = or(42941),
-       mW = or(43349),
-       xW = (or(43359), or(41844), or(43366), or(37486)),
-       VW = or(39574),
-       ZW = or(43456);
-     let dW, RW, gW, XW, nW, SW, EW, BW, NW, UW, zW, DW, pW, KW;
-     const LW = 8.33,
-       lW = document.createElement("canvas");
-     async function QW() {
-       await new Promise((rr => {
-         setTimeout((() => {
-           rr()
-         }), 100)
-       }))
+   },
+   11483: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       C: () => Tx,
+       F: () => hx,
+       G: () => Px,
+       c: () => vx,
+       f: () => ox,
+       h: () => cx,
+       i: () => fx,
+       m: () => Bx,
+       q: () => rx,
+       u: () => Kx,
+       x: () => Zx,
+       y: () => px
+     });
+ ... (43 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L844-L853` → after: `L623-L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L623-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/197.js#L623-L682) · [Before (L844-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/197.js#L844-L853)

```diff
-       if (!XW) return;
-       const Zr = (0, xr.f)();
-       if (Zr.gM(!1), mr.c.Player.meshApi.updatePlayerCosmetic(Zr.ZH, EW, rr, Wr, !0), DW.wear(rr, Wr), "cape" === rr)
-         if (Wr === Vr.f) nW.YF(!1);
-         else {
-           nW.YF(!0);
-           nW.material.diffuseTexture = new Ur.c(or(43462)(`./cape_${Wr}.png`), nW.U_(), {
-             invertY: !1,
-             samplingMode: Ur.c.NEAREST_NEAREST_MIPLINEAR
-           })
+       const [Hx, Tx] = (0, Kx.useState)(!1), [Zx, jx] = (0, Kx.useState)(!1), [Yx, Sx] = (0, Kx.useState)(null), [dx, Gx] = (0, Kx.useState)(0), ux = (0, Kx.useRef)(null), ax = (0, Kx.useRef)(xx);
+       ax.current = xx;
+       const Rx = (0, Kx.useRef)(Ex);
+       Rx.current = Ex;
+       const tx = (0, Kx.useCallback)((() => {
+         const xx = ux.current;
+         null !== xx && (xx(), Gx((xx => xx + 1))), Tx(!0)
+       }), []);
+       return (0, Kx.useEffect)((() => {
+         const xx = Px();
+         if ("off" === xx) return void(0, cx.d)();
+         const Ex = "nearZero" === xx,
+           Hx = (0, vx.b)(),
+           Kx = performance.now();
+         let Zx, Yx = !1,
+           dx = () => {},
+ ... (44 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L855` → after: `L684-L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L684-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/197.js#L684-L690) · [Before (L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/197.js#L855)

```diff
-       "walk" !== rr ? "pet" === rr ? FW.pet = UW.setPet(Wr) : "aura" === rr ? FW.aura = UW.setAura(Wr) : FW[rr] = NW.update(rr, Wr) : KW.set((0, oW.e)(Wr))
+       }), []), {
+         keptInPlace: Hx,
+         closedDrawing: Zx,
+         closedHighlightSlotIdx: Yx,
+         faceKey: dx,
+         noteOpen: tx
+       }
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L858-L860` → after: `L701-L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L701-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/197.js#L701-L706) · [Before (L858-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/197.js#L858-L860)

```diff
-     function CW(rr, Wr) {
-       const [or, mr] = (0, VW.h)(rr, Wr, window.devicePixelRatio);
-       dW.setSize(Math.max(or, Math.floor(rr)), Math.max(mr, Math.floor(Wr)))
+     function Bx() {
+       const xx = (0, vx.l)("shopInfo"),
+         [, Ex] = (0, Kx.useState)((() => (0, rx.e)(xx)));
+       return (0, vx.i)("shopInfo", (xx => {
+         Ex((0, rx.e)(xx))
+       })), !(0, rx.e)(xx)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L862-L902` → after: `L708-L750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L708-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/197.js#L708-L750) · [Before (L862-L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/197.js#L862-L902)

```diff
-     let AW = 0;
-     class fW {
-       constructor(rr, Wr) {
-         var or;
-         this.framing = Wr, this.ready = pW, this.dev = {
-           canvas: () => lW,
-           captureFrame: rr => (0, ZW.b)((() => this.closed ? null : lW), (rr => {
-             const Wr = gW.onAfterRenderObservable.addOnce(rr);
-             return () => {
-               gW.onAfterRenderObservable.remove(Wr)
-             }
-           }), rr),
-           isolateHead(rr) {
-             const Wr = SW.getNodeNames(EW);
-             for (let or = 0; or < Wr.length; or++) "HeadMesh" !== Wr[or] && "__root__" !== Wr[or] && "TorsoNode" !== Wr[or] && SW.setNodeEnabled(EW, or, !1);
-             if (rr) {
- ... (25 more removed lines; see GitHub link above)
+   },
+   11415: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       c: () => vx,
+       d: () => Bx,
+       g: () => ox,
+       h: () => rx
+     });
+     var Kx = Hx(11421);
+     const rx = xx => {
+         const Ex = [];
+         xx.holdingGun && Ex.push({
+           kind: "reload"
+         }), xx.touchscreenActionButton && Ex.push({
+           kind: "touchButton",
+           label: xx.touchscreenActionButton
+ ... (27 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L904-L905` → after: `L752-L780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L752-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/197.js#L752-L780) · [Before (L904-L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/197.js#L904-L905)

```diff
-       isReady() {
-         return !!XW
+   },
+   11406: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => Tx,
+       g: () => Px,
+       j: () => px,
+       n: () => Zx
+     });
+     var Kx = Hx(76),
+       rx = Hx(30),
+       vx = Hx(1766),
+       Bx = Hx(11415),
+       ox = Hx(11428);
+     let fx = null;
+     const cx = () => fx,
+       Tx = xx => {
+ ... (13 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L907-L908` → after: `L782-L831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L782-L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/197.js#L782-L831) · [Before (L907-L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/197.js#L907-L908)

```diff
-       setCosmetic(rr, Wr) {
-         aW(rr, Wr)
+   },
+   11428: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => vx,
+       e: () => Kx,
+       f: () => rx,
+       h: () => ox,
+       i: () => fx,
+       k: () => cx,
+       l: () => Bx
+     });
+     const Kx = "controllerActionHintChanged",
+       rx = "controllerActionWheelHintChanged",
+       vx = "controllerOpenChat",
+       Bx = "controllerSneakToggledChanged",
+       ox = "controllerAttackLatchedChanged",
+ ... (34 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L910-L915` → after: `L833-L867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L833-L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/197.js#L833-L867) · [Before (L910-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/197.js#L910-L915)

```diff
-       setArmour(rr) {}
-       setParked(rr) {}
-       setStill(rr) {}
-       setNametag(rr) {
-         var Wr;
-         null === (Wr = zW) || void 0 === Wr || Wr.set(rr)
+   },
+   11342: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => hx,
+       g: () => ox,
+       j: () => fx,
+       k: () => Bx,
+       o: () => vx,
+       r: () => Tx,
+       u: () => px
+     });
+     let Kx = null;
+     const rx = new Set,
+       vx = xx => (Kx = xx, () => {
+         if (Kx === xx) {
+           Kx = null;
+ ... (19 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L917-L921` → after: `L869-L892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L869-L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/197.js#L869-L892) · [Before (L917-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/197.js#L917-L921)

```diff
-       playEmote(rr) {
-         if (!BW) return;
-         if (!rr) return void BW.stopAnimation(Rr.g.Emote);
-         const Wr = (0, Zr.e)((0, dr.g)(rr).animation);
-         BW.startAnimation(Wr, Rr.g.Emote, 0, dr.b)
+   },
+   11352: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       c: () => vx,
+       d: () => Bx
+     });
+     var Kx = Hx(76);
+     const rx = new WeakMap,
+       vx = xx => {
+         var Ex, Hx;
+         return null !== (Ex = null === (Hx = rx.get(xx)) || void 0 === Hx ? void 0 : Hx.current) && void 0 !== Ex ? Ex : null
+       },
+       Bx = (xx, Ex) => {
+         const Hx = (0, Kx.useRef)(Ex);
+         Hx.current = Ex;
+         const vx = (0, Kx.useRef)(null);
+ ... (8 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L923-L931` → after: `L894-L1010`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L894-L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/197.js#L894-L1010) · [Before (L923-L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/197.js#L923-L931)

```diff
-       async untilDrawn(rr) {
-         if (await QW(), "cape" === rr && nW) {
-           const rr = nW.material,
-             Wr = null === rr || void 0 === rr ? void 0 : rr.diffuseTexture;
-           Wr && !Wr.isReady() && (await new Promise((rr => {
-             Wr.onLoadObservable.addOnce((() => {
-               rr()
-             }))
-           })), await QW())
+   },
+   11554: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => Bx,
+       g: () => fx,
+       i: () => ox
+     });
+     Hx(30);
+     var Kx = Hx(2433),
+       rx = Hx(1729),
+       vx = Hx(1722);
+     const Bx = xx => {
+         var Ex, Hx;
+         return (0, vx.k)() && null !== (Ex = null === (Hx = (0, rx.g)()) || void 0 === Hx ? void 0 : Hx.getGlyphForNoaAction(xx)) && void 0 !== Ex ? Ex : null
+       },
+       ox = "controllerGlyph:",
+ ... (101 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L939-L940` → after: `L1013-L1031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR1013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L1013-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/197.js#L1013-L1031) · [Before (L939-L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/197.js#L939-L940)

```diff
-       setOrbit(rr) {
-         wW(rr)
+   },
+   11376: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       b: () => vx,
+       f: () => rx
+     });
+     let Kx = null;
+     const rx = function(xx) {
+         const Ex = {
+           cycle: xx,
+           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
+         };
+         return Kx = Ex, () => {
+           Kx === Ex && (Kx = null)
+         }
+       },
+ ... (3 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L942-L943` → after: `L1033-L1052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR1033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L1033-L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/197.js#L1033-L1052) · [Before (L942-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/197.js#L942-L943)

```diff
-       resetCamera() {
-         RW.inertialAlphaOffset = 0, RW.inertialBetaOffset = 0, RW.inertialRadiusOffset = 0, DW.setFits("player" === this.framing), wW(xW.c[this.framing])
+   },
+   11499: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       b: () => rx,
+       d: () => Bx,
+       f: () => vx,
+       h: () => Kx,
+       j: () => ox,
+       m: () => cx,
+       o: () => Tx
+     });
+     const Kx = "controllerActionWheelOpen",
+       rx = "controllerActionWheelAim",
+       vx = "controllerActionWheelCommit",
+       Bx = "controllerActionWheelClose",
+       ox = "controllerActionWheelPick";
+ ... (4 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L945-L946` → after: `L1054-L1082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR1054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L1054-L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/197.js#L1054-L1082) · [Before (L945-L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/197.js#L945-L946)

```diff
-       resize(rr, Wr) {
-         CW(rr, Wr)
+   },
+   11493: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => vx,
+       f: () => rx
+     });
+     let Kx = 0;
+     const rx = () => {
+         Kx++
+       },
+       vx = () => Kx
+   },
+   11370: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       b: () => fx,
+       d: () => rx,
+ ... (13 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L948-L950` → after: `L1084-L1104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR1084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L1084-L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/197.js#L1084-L1104) · [Before (L948-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/197.js#L948-L950)

```diff
-       close() {
-         var rr;
-         this.closed || (this.closed = !0, AW--, 0 === AW && (dW.stopRenderLoop(), null === (rr = zW) || void 0 === rr || rr.set(null)))
+   },
+   11524: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => jx,
+       h: () => hx,
+       l: () => Px,
+       o: () => Zx,
+       s: () => px,
+       u: () => Tx
+     });
+     var Kx = Hx(30),
+       rx = Hx(11533),
+       vx = Hx(2888);
+     const Bx = 40;
+     let ox = !1,
+       fx = 0;
+ ... (5 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L954-L962` → after: `L1108-L1123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR1108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L1108-L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/197.js#L1108-L1123) · [Before (L954-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/197.js#L954-L962)

```diff
-     function wW(rr) {
-       let {
-         yaw: Wr,
-         pitch: or,
-         radius: mr,
-         target: xr
-       } = rr;
-       DW.orbit((() => {
-         RW.alpha = Wr, RW.beta = or, mr && (RW.radius = mr), xr && RW.target.set(xr[0], xr[1], xr[2])
+     function Tx() {
+       if (fx = 0, ox) return;
+       ox = !0;
+       const xx = cx();
+       Kx.l.subscribe("cameraZoomSet", (Ex => {
+         0 === fx && Ex > 0 ? xx(`zoom left first person (to ${Ex.toFixed(1)})`) : fx > 0 && 0 === Ex && xx("zoom back to first person"), fx = Ex
+       }));
+       const Ex = cx(),
+         Hx = {
+           requestEmoteWheelHoldOpen: "held key",
+           requestToggleEmoteWheel: "toggle",
+           requestEmoteWheelPadOpen: "pad",
+           requestEmoteRepeatLast: "pad tap, or the last emote"
+         };
+       for (const [rx, vx] of Object.entries(Hx)) Kx.l.subscribe(rx, (() => {
+         Ex(`emote wheel asked for (${vx})`)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L996-L998` → after: `L1128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR1128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/197.js#L1128) · [Before (L996-L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/197.js#L996-L998)

```diff
-       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(rr, Wr).getContext("2d", or);
-       const mr = document.createElement("canvas");
-       return mr.width = rr, mr.height = Wr, mr.getContext("2d", or)
+       (0, vx.q)("frame") && (0, vx.m)("frame", `${xx} prewarm ${Ex} after ${Math.round(Hx)} ms, at ${(0,rx.c)(performance.now())} ms`)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L1011-L1026` → after: `L1132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR1132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L1132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/197.js#L1132) · [Before (L1011-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/197.js#L1011-L1026)

```diff
-       return new Promise((mr => {
-         const xr = setTimeout((() => {
-             Vr(), mr(null)
-           }), or),
-           Vr = Wr((() => {
-             clearTimeout(xr);
-             const Wr = rr();
-             mr(null === Wr ? null : function(rr) {
-               if (0 === rr.width || 0 === rr.height) return null;
-               const Wr = document.createElement("canvas");
-               Wr.width = rr.width, Wr.height = rr.height;
-               const or = Wr.getContext("2d");
-               return or ? (or.drawImage(rr, 0, 0), Wr) : null
-             }(Wr))
-           }))
-       }))
+       (0, vx.q)("frame") && (0, vx.m)("frame", `emote wheel drawn closed (opacity ${Hx}) ${xx} after ${Math.round(Ex)} ms, at ${(0,rx.c)(performance.now())} ms`)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L1041-L1043` → after: `L1136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR1136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/197.js#L1136) · [Before (L1041-L1043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/197.js#L1041-L1043)

```diff
-       let [Vr, Zr] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [rr, Wr], dr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : mr, Rr = Math.min(Number.isFinite(or) && or > 0 ? or : 1, xr);
-       const gr = Math.max(0, Vr, rr) * Math.max(0, Zr, Wr) * Rr * Rr;
-       return gr > dr && (Rr *= Math.sqrt(dr / gr)), [Math.max(1, Math.floor(Math.max(0, rr) * Rr)), Math.max(1, Math.floor(Math.max(0, Wr) * Rr))]
+       (0, vx.q)("frame") && (0, vx.m)("frame", `join wait prewarm ${xx} ${Ex} after ${Math.round(Hx)} ms, at ${(0,rx.c)(performance.now())} ms`)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L1045-L1046` → after: `L1138-L1142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR1138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L1138-L1142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/197.js#L1138-L1142) · [Before (L1045-L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/197.js#L1045-L1046)

```diff
-   },
-   39689: (rr, Wr, or) => {
+ 
+     function Zx(xx) {
+       (0, vx.q)("frame") && (0, vx.m)("frame", `join wait prewarm off (${xx}), at ${(0,rx.c)(performance.now())} ms`)
+     }
+ 
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L1048` → after: `L1144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR1144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/197.js#L1144) · [Before (L1048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/197.js#L1048)

```diff
-       return or(39691)
+       (0, vx.q)("frame") && (0, vx.m)("frame", `emote wheel closed draw off (wheelClosedDraw=off), at ${(0,rx.c)(performance.now())} ms`)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L1052` → after: `L1162-L1201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR1162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L1162-L1201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/197.js#L1162-L1201) · [Before (L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/197.js#L1052)

```diff
-       return or(39699)
+       let xx = performance.now();
+       const Ex = new Set,
+         Hx = new Set,
+         hx = Kx => {
+           xx = performance.now(), Kx instanceof KeyboardEvent ? "keyup" === Kx.type ? ("Meta" === Kx.key && Ex.clear(), Ex.delete(Kx.code)) : Kx.metaKey || Ex.add(Kx.code) : "pointerdown" === Kx.type ? Hx.add(Kx.pointerId) : "pointerup" !== Kx.type && "pointercancel" !== Kx.type  … [truncated]
+         },
+         Px = () => {
+           Ex.clear(), Hx.clear()
+         };
+       for (const Kx of px) window.addEventListener(Kx, hx, {
+         capture: !0,
+         passive: !0
+       });
+       return window.addEventListener("blur", Px), {
+         pollMsUntilIdle: () => {
+           const px = performance.now();
+ ... (24 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L1056` → after: `L1213-L1222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR1213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L1213-L1222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/197.js#L1213-L1222) · [Before (L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/197.js#L1056)

```diff
-       return ["pl", "ru", "tr", "uk", "vi"].includes(rr)
+       var Ex, Hx;
+       if ((0, rx.F)(xx)) return !0;
+       const Bx = null !== (Ex = null === (Hx = vx.siteUsedData[vx.siteUsed]) || void 0 === Hx ? void 0 : Hx.adConfig.showRewardedAds) && void 0 !== Ex && Ex;
+       for (const rx in xx) {
+         const Ex = xx[rx];
+         if (null !== Ex && void 0 !== Ex && Ex.items)
+           for (const xx in Ex.items)
+             if ((0, Kx.m)(Ex.items[xx], Bx)) return !1
+       }
+       return !0
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/197.js` (Changed code · before: `L1067-L1069` → after: `L1225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abeeR1225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-db0806fd614262b922758d53baf950f1e65e77222ef769ca124d6eaf72d4abee) · [After (L1225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/197.js#L1225) · [Before (L1067-L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/197.js#L1067-L1069)

```diff
-   39699: (rr, Wr, or) => {
-     rr.exports = or.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
-   }
+   11545: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/198.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/198.js` (76 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/198.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/198.js#L4)

```diff
-   11417: (rr, Wr, or) => {
+   11652: (xx, Ex, Hx) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/198.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/198.js#L6)

```diff
-       d: () => xr,
+       b: () => cx,
+       f: () => fx,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L8-L9` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/198.js#L9) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/198.js#L8-L9)

```diff
-       i: () => dr,
-       l: () => Rr
+       j: () => Tx
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L11-L13` → after: `L11-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L11-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/198.js#L11-L26) · [Before (L11-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/198.js#L11-L13)

```diff
-     var mr = or(25);
-     const xr = "touchSprintChanged";
-     let Vr = !0;
+     var Kx = Hx(11622),
+       rx = Hx(4149);
+     const vx = [{
+         id: "shop",
+         key: ".TouchInventoryKey.ShopKey",
+         x: "--touch-shop-onscreen-x",
+         y: "--touch-shop-onscreen-y",
+         on: "--touch-shop-onscreen-on"
+       }, {
+         id: "bag",
+         key: ".TouchInventoryKey.BagKey",
+         x: "--touch-bag-onscreen-x",
+         y: "--touch-bag-onscreen-y",
+         on: null
+       }],
+       Bx = ".HotBarContainer.Touch .TouchInventoryKeys";
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L15` → after: `L28-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L28-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/198.js#L28-L217) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/198.js#L15)

```diff
-     function Zr() {
+     function ox(xx) {
+       return vx.find((Ex => xx.matches(Ex.key)))
+     }
+ 
+     function fx(xx) {
+       var Ex, Hx;
+       return null !== (Ex = null === (Hx = ox(xx)) || void 0 === Hx ? void 0 : Hx.id) && void 0 !== Ex ? Ex : null
+     }
+ 
+     function cx(xx) {
+       const Ex = xx.getBoundingClientRect(),
+         Hx = function(xx) {
+           var Ex;
+           const Hx = ox(xx),
+             Kx = null === (Ex = xx.parentElement) || void 0 === Ex ? void 0 : Ex.style;
+           return Hx && Kx ? {
+ ... (174 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L20` → after: `L222-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L222-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/198.js#L222-L267) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/198.js#L20)

```diff
-       rr !== Vr && (Vr = rr, mr.l.Un(xr, rr))
+       return function(xx) {
+         const Ex = [],
+           Hx = (xx, Kx) => {
+             const rx = xx.getBoundingClientRect();
+             if (rx.width > 0 && rx.height > 0) Ex.push(xx);
+             else if (Kx < 2)
+               for (const Ex of Array.from(xx.children)) Hx(Ex, Kx + 1)
+           };
+         for (const Kx of xx) Hx(Kx, 0);
+         return Ex
+       }(Px(xx).flatMap((xx => xx.classList.contains("AuraBarWrapper") ? [] : xx.classList.contains("BottomScreenStatBarList") ? Array.from(xx.children) : [xx]))).filter((xx => !xx.matches(Yx)))
+     }
+     const Yx = "[data-over-keys]",
+       Sx = 8;
+ 
+     function dx(xx, Ex, Hx) {
+ ... (30 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L24` → after: `L271-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L271-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/198.js#L271-L305) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/198.js#L24)

```diff
-       return null !== rr && null !== Wr && rr > Wr
+       var Hx;
+       const Kx = null === (Hx = xx.querySelector(":scope > .AuraBarWrapper")) || void 0 === Hx ? void 0 : Hx.getBoundingClientRect();
+       return (Kx && Kx.height > 0 ? Kx.top : Ex) - vx
+     }
+     const ax = ".BottomScreenMessage, [data-passing-over-row]";
+ 
+     function Rx(xx, Ex, Hx, Kx, rx) {
+       const vx = xx => xx.map((xx => xx.getBoundingClientRect())),
+         Bx = cx({
+           ...Hx,
+           obstacles: vx(Hx.obstacles.filter((xx => !xx.matches(ax))))
+         }),
+         ox = Ex.ownerDocument.defaultView,
+         fx = `${null===ox||void 0===ox?void 0:ox.innerWidth}x${null===ox||void 0===ox?void 0:ox.innerHeight}:${Kx}:${Math.round(Hx.rowTop)}`,
+         Tx = xx.get(Ex),
+         px = (null === Tx || void 0 === Tx ? void 0 : Tx.at) === fx ? (hx = Tx.rise, Px = Bx, null === hx ? Px : null === Px ? hx : Math.max(hx, Px)) : Bx;
+ ... (19 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L27` → after: `L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/198.js#L308) · [Before (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/198.js#L27)

```diff
-   42997: (rr, Wr, or) => {
+   11640: (xx, Ex, Hx) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L29-L30` → after: `L310-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L310-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/198.js#L310-L311) · [Before (L29-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/198.js#L29-L30)

```diff
-       b: () => nr,
-       e: () => Zr
+       d: () => Tx,
+       f: () => px
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L32-L259` → after: `L313-L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L313-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/198.js#L313-L701) · [Before (L32-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/198.js#L32-L259)

```diff
-     var mr = or(11863),
-       xr = or(11845),
-       Vr = or(423);
-     const Zr = {
-       "Maple Door": {
-         positions: [{
-           block: "Maple Door",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Maple Door Top",
-           x: 0,
-           y: 1,
-           z: 0
-         }]
- ... (212 more removed lines; see GitHub link above)
+     var Kx = Hx(11645),
+       rx = Hx(4149),
+       vx = Hx(11652);
+     const Bx = new WeakMap,
+       ox = new WeakMap,
+       fx = new WeakMap,
+       cx = 1.9,
+       Tx = "(orientation: portrait) and (max-width: 600px)";
+ 
+     function px(xx) {
+       hx(xx) && hx(xx)
+     }
+ 
+     function hx(xx) {
+       var Ex, Hx, px;
+       const hx = xx.documentElement,
+ ... (373 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L261-L262` → after: `L703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/198.js#L703) · [Before (L261-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/198.js#L261-L262)

```diff
-           y: 0,
-           z: 0
+           y: cx.top - xx.bottom
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L266-L275` → after: `L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/198.js#L706) · [Before (L266-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/198.js#L266-L275)

```diff
-           y: 1,
-           z: 0
-         }]
-       },
-       "Plum Door|meta|rot2|closed": {
-         positions: [{
-           block: "Plum Door|meta|rot2|closed",
-           x: 0,
-           y: 0,
-           z: 0
+           y: cx.bottom - xx.top
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L277-L288` → after: `L708-L709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L708-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/198.js#L708-L709) · [Before (L277-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/198.js#L277-L288)

```diff
-           block: "_Plum Door Top|meta|rot2|closed",
-           x: 0,
-           y: 1,
-           z: 0
-         }]
-       },
-       "Plum Door|meta|rot2|open": {
-         positions: [{
-           block: "Plum Door|meta|rot2|open",
-           x: 0,
-           y: 0,
-           z: 0
+           x: cx.left - xx.right,
+           y: 0
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L290-L3588` → after: `L711-L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L711-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/198.js#L711-L727) · [Before (L290-L3588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/198.js#L290-L3588)

```diff
-           block: "_Plum Door Top|meta|rot2|open",
-           x: 0,
-           y: 1,
-           z: 0
-         }]
-       },
-       "Plum Door|meta|rot3|closed": {
-         positions: [{
-           block: "Plum Door|meta|rot3|closed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Plum Door Top|meta|rot3|closed",
-           x: 0,
-           y: 1,
- ... (3283 more removed lines; see GitHub link above)
+           x: cx.right - xx.left,
+           y: 0
+         }].sort(((xx, Ex) => Math.abs(xx.x) + Math.abs(xx.y) - (Math.abs(Ex.x) + Math.abs(Ex.y)))),
+         px = Ex => ({
+           left: xx.left + Ex.x,
+           top: xx.top + Ex.y,
+           right: xx.right + Ex.x,
+           bottom: xx.bottom + Ex.y
+         }),
+         hx = xx => {
+           const Ex = px(xx);
+           return Ex.left >= Hx.left && Ex.top >= Hx.top && Ex.right <= Hx.right && Ex.bottom <= Hx.bottom
+         },
+         Px = null !== (Bx = null !== (ox = Tx.find((xx => hx(xx) && (xx => !vx.some((Ex => (0, Kx.h)(px(xx), Ex, 0))))(xx)))) && void 0 !== ox ? ox : Tx.find(hx)) && void 0 !== Bx ? Bx : Tx[0];
+       return {
+         x: Math.round(Px.x),
+ ... (1 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L3592-L3686` → after: `L731-L753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L731-L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/198.js#L731-L753) · [Before (L3592-L3686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/198.js#L3592-L3686)

```diff
-     function Rr(rr) {
-       const Wr = (0, Vr.dc)(rr);
-       return {
-         [Wr]: {
-           positions: [{
-             block: Wr,
-             x: 0,
-             y: 0,
-             z: 0
-           }, {
-             block: `_${Wr} Top Left`,
-             x: 0,
-             y: 1,
-             z: 0
-           }, {
-             block: `_${Wr} Top Right`,
- ... (79 more removed lines; see GitHub link above)
+     function Tx(xx, Ex, Hx, vx) {
+       let Bx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : rx.c;
+       if (!Ex || !(0, Kx.h)(xx, {
+           left: Ex.left - Bx,
+           top: Ex.top - Bx,
+           right: Ex.right + Bx,
+           bottom: Ex.bottom + Bx
+         }, 0)) return {
+         x: 0,
+         y: 0
+       };
+       const ox = (0, rx.M)(Math.floor(Ex.top - Bx - xx.bottom), vx, (Ex => ({
+         left: xx.left,
+         top: xx.top + Ex,
+         right: xx.right,
+         bottom: xx.bottom + Ex
+ ... (7 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L3690-L3765` → after: `L759-L768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L759-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/198.js#L759-L768) · [Before (L3690-L3765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/198.js#L3690-L3765)

```diff
-     function gr(rr) {
-       const Wr = `_${rr} Back`,
-         or = `_${rr} Dish`;
-       return {
-         [rr]: {
-           positions: [{
-             block: rr,
-             x: 0,
-             y: 0,
-             z: 0
-           }, {
-             block: Wr,
-             x: 0,
-             y: 0,
-             z: -1
-           }, {
- ... (60 more removed lines; see GitHub link above)
+     function Px(xx, Ex) {
+       var Hx;
+       const Kx = `${Ex.x},${Ex.y}`;
+       if ((null !== (Hx = px.get(xx)) && void 0 !== Hx ? Hx : "0,0") !== Kx) {
+         px.set(xx, Kx);
+         for (const [Hx, rx] of [
+             [hx[0], 0 === Ex.x ? "" : `${Ex.x}px`],
+             [hx[1], 0 === Ex.y ? "" : `${Ex.y}px`],
+             [hx[2], "0,0" === Kx ? "" : "1"]
+           ]) "" === rx ? xx.style.removeProperty(Hx) : xx.style.setProperty(Hx, rx)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L3770-L3795` → after: `L774-L778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L774-L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/198.js#L774-L778) · [Before (L3770-L3795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/198.js#L3770-L3795)

```diff
-       const Wr = `Small ${rr} Pod`;
-       return {
-         [Wr]: {
-           positions: [{
-             block: Wr,
-             x: 0,
-             y: 0,
-             z: 0
-           }, {
-             block: `_Small ${rr} Pod Mid`,
-             x: 0,
-             y: 1,
-             z: 0
-           }, {
-             block: `_Small ${rr} Pod Top`,
-             x: 0,
- ... (10 more removed lines; see GitHub link above)
+       const {
+         classList: Ex,
+         style: Hx
+       } = xx, Kx = Ex.contains("Resting") || Ex.contains("AutorunHome");
+       return [Ex.contains("Resting"), Kx, Hx.display, Hx.width, Kx ? Hx.transform : "" !== Hx.transform].join("|")
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L3797-L3803` → after: `L780-L838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L780-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/198.js#L780-L838) · [Before (L3797-L3803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/198.js#L3797-L3803)

```diff
-     const nr = {};
-     for (const Sr in Zr)
-       for (const {
-           block: rr,
-           x: Wr,
-           y: or,
-           z: mr
+ 
+     function Yx(xx) {
+       var Ex;
+       const Hx = xx.documentElement.classList,
+         Kx = xx.querySelector(".HotBarContainer.Touch .TouchInventoryKey.ShopKey"),
+         px = null === Kx || void 0 === Kx ? void 0 : Kx.closest(".BottomMiddleElements"),
+         hx = null !== px && void 0 !== px ? px : xx.querySelector(".BottomMiddleElements"),
+         jx = xx.defaultView,
+         Yx = (0, vx.j)(xx.documentElement, "shop"),
+         Sx = (0, rx.v)(Hx) && !Yx;
+       if (!Kx || !px || !jx || !Hx.contains("TouchHotbar") || Yx || !Sx && (!Hx.contains("TouchHotbarKeysAbove") || !0 !== (null === (Ex = jx.matchMedia) || void 0 === Ex ? void 0 : Ex.call(jx, Bx.d).matches)) || "hidden" === getComputedStyle(Kx).visibility) return void(hx && Px( … [truncated]
+         x: 0,
+         y: 0
+       }));
+       if (Kx.closest(".InventoryOpen") || xx.querySelector(".HotBarContainer.Touch .TouchInventoryKey[data-pressing]")) return;
+       const dx = function(xx, Ex) {
+ ... (43 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L3805-L3813` → after: `L840-L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L840-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/198.js#L840-L888) · [Before (L3805-L3813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/198.js#L3805-L3813)

```diff
-         of Zr[Sr].positions) {
-         const Vr = {
-           mainMultiblock: Sr,
-           compX: Wr,
-           compY: or,
-           compZ: mr
-         };
-         nr[rr] = Vr, nr[xr.g[rr].id] = Vr
-       }
+         const px = parseFloat(Hx.style.width);
+         if (!(px > 0)) return null;
+         const hx = fx.left + .15 * Ex.innerWidth,
+           Px = fx.top + .5 * Ex.innerHeight;
+         return {
+           left: hx,
+           top: Px,
+           right: hx + px,
+           bottom: Px + px
+         }
+       }(xx, jx);
+       if ("hold" === dx) return;
+       Px(px, {
+         x: 0,
+         y: 0
+       });
+ ... (33 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L3815` → after: `L890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/198.js#L890) · [Before (L3815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/198.js#L3815)

```diff
-   43140: (rr, Wr, or) => {
+   11649: (xx, Ex, Hx) => {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L3817-L3818` → after: `L892-L894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L892-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/198.js#L892-L894) · [Before (L3817-L3818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/198.js#L3817-L3818)

```diff
-       e: () => Rr,
-       h: () => dr
+       c: () => hx,
+       f: () => px,
+       i: () => jx
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L3820-L3829` → after: `L896-L902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L896-L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/198.js#L896-L902) · [Before (L3820-L3829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/198.js#L3820-L3829)

```diff
-     var mr = or(11845),
-       xr = or(11899),
-       Vr = or(11903);
-     const Zr = xr.m.map((rr => {
-       let {
-         dx: Wr,
-         dz: or
-       } = rr;
-       return [Wr, 0, or]
-     }));
+     var Kx = Hx(76),
+       rx = Hx(30),
+       vx = Hx(11622),
+       Bx = Hx(4149),
+       ox = Hx(11634),
+       fx = Hx(11631),
+       cx = Hx(5866);
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L3832-L3833` → after: `L905-L906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L905-L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/198.js#L905-L906) · [Before (L3832-L3833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/198.js#L3832-L3833)

```diff
-       const Wr = mr.g[rr];
-       return !!Wr && rr !== mr.d && !Wr.model && !Wr.ES && !1 !== Wr.solid && !Wr.dU
+       const Ex = xx.getBoundingClientRect();
+       return Ex.width > 0 && Ex.height > 0 ? (0, vx.f)(Ex) : null
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L3835-L3844` → after: `L908-L928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L908-L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/198.js#L908-L928) · [Before (L3835-L3844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/198.js#L3835-L3844)

```diff
-     class Rr {
-       constructor(rr) {
-         this.model = rr, this.reshapeOffsets = [...Zr, [0, -1, 0]]
-       }
-       handles(rr) {
-         const Wr = mr.g[rr];
-         return (null === Wr || void 0 === Wr ? void 0 : Wr.model) === this.model && void 0 !== Wr.attachedTop
-       }
-       affects(rr) {
-         return this.handles(rr) || dr(rr) || (0, Vr.w)(mr.g[rr])
+ 
+     function px(xx) {
+       if (xx.classList.contains("TouchInventoryKey") && xx.classList.contains("Hidden")) return null;
+       const Ex = xx.ownerDocument.documentElement.classList,
+         Hx = xx.classList.contains("ShopKey") ? "HudHide-shop" : xx.classList.contains("BagKey") ? "HudHide-bag" : null;
+       return null !== Hx && (Ex.contains(Hx) || Ex.contains("HudHide-inventory")) ? null : Tx(xx)
+     }
+ 
+     function hx(xx) {
+       const Ex = Tx(xx),
+         Hx = xx.firstElementChild;
+       if (null === Ex) return null;
+       const {
+         x: Kx,
+         y: rx
+       } = (0, vx.b)(Ex), Bx = Hx.offsetWidth / 2, ox = Hx.offsetHeight / 2;
+ ... (5 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L3846-L3848` → after: `L930-L948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L930-L948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/198.js#L930-L948) · [Before (L3846-L3848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/198.js#L3846-L3848)

```diff
-       shape(rr, Wr, or, Zr, Rr) {
-         let gr = this.handles(rr(Wr, or + 1, Zr)) ? xr.g : 0;
-         return xr.m.forEach(((Rr, Xr) => {
+     }
+     const Px = `.TouchInventoryKey, .TouchSprintKey, ${Bx.d}`;
+ 
+     function Zx(xx, Ex) {
+       const Hx = Ex.map((Ex => {
+         const Hx = xx.ownerDocument.createElement("div");
+         return Hx.className = `TouchSlotProbe TouchSlot${Ex}`, {
+           slot: Ex,
+           probe: Hx
+         }
+       }));
+       xx.append(...Hx.map((xx => {
+         let {
+           probe: Ex
+         } = xx;
+         return Ex
+ ... (3 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L3850-L3851` → after: `L950-L951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L950-L951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/198.js#L950-L951) · [Before (L3850-L3851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/198.js#L3850-L3851)

```diff
-             dx: nr,
-             dz: Sr
+             slot: Ex,
+             probe: Hx
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L3853-L3858` → after: `L953-L988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L953-L988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/198.js#L953-L988) · [Before (L3853-L3858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/198.js#L3853-L3858)

```diff
-           const Er = rr(Wr + nr, or, Zr + Sr);
-           (this.handles(Er) || dr(Er) || function(rr, Wr) {
-             const or = mr.g[rr];
-             return (0, Vr.w)(or) && (0, Vr.q)(or.meta.rot) === (0 !== xr.m[Wr].dx)
-           }(Er, Xr)) && (gr |= 1 << Xr)
-         })), (0, mr.i)((0, xr.h)(mr.g[Rr].meta.rootName, gr))
+           return {
+             slot: Ex,
+             face: Tx(Hx)
+           }
+         }));
+         if (Kx.every((xx => {
+             let {
+               face: Ex
+             } = xx;
+             return null === Ex
+           }))) return null;
+         const rx = [...xx.querySelectorAll(":scope > .TouchKeyHit")].filter((xx => xx.classList.contains("BoostKey") || !Ex.some((Ex => xx.classList.contains(`TouchSlot${Ex}`))))).map(hx),
+           Bx = [...xx.ownerDocument.querySelectorAll(Px)].map(px);
+         return function(xx, Ex) {
+           const Hx = [...Ex],
+             Kx = [],
+ ... (20 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L3861-L3862` → after: `L991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/198.js#L991) · [Before (L3861-L3862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/198.js#L3861-L3862)

```diff
-   },
-   43113: (rr, Wr, or) => {
+ 
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L3864-L3889` → after: `L993-L1012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L993-L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/198.js#L993-L1012) · [Before (L3864-L3889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/198.js#L3864-L3889)

```diff
-       var or;
-       Wr || (Wr = {});
-       const mr = null !== (or = Wr.customAttributes) && void 0 !== or ? or : {};
-       var xr, Vr, Zr;
-       "Gun" === (null === rr || void 0 === rr ? void 0 : rr.type) && (mr.shotsLeft = null !== (xr = null !== (Vr = mr.shotsLeft) && void 0 !== Vr ? Vr : null === (Zr = mr.gunStats) || void 0 === Zr ? void 0 : Zr.clipSize) && void 0 !== xr ? xr : rr.clipSize);
-       if (mr.enchantmentTier && (mr.enchantmentTier = mr.enchantmentTier.toString()), mr.enchantments)
-         for (const nr in mr.enchantments) {
-           const rr = mr.enchantments[nr];
-           if ("number" !== typeof rr) {
-             const Wr = parseInt(rr);
-             isNaN(Wr) || Wr < 0 ? mr.enchantments[nr] = void 0 : mr.enchantments[nr] = Wr > 1e9 ? 1e9 : Wr
-           }
-         }
-       if (mr.enchantmentData)
-         for (const nr in mr.enchantmentData) {
-           const rr = mr.enchantmentData[nr];
- ... (10 more removed lines; see GitHub link above)
+       const [Hx, vx] = (0, Kx.useState)((() => (0, ox.j)(xx)));
+       return (0, Kx.useLayoutEffect)((() => {
+         var Hx;
+         const Kx = Ex.current;
+         if (!Kx) return;
+         const fx = (0, ox.j)(xx),
+           Tx = () => {
+             const xx = Zx(Kx, fx);
+             vx((Ex => {
+               const Hx = null !== xx && void 0 !== xx ? xx : Ex.length === fx.length ? Ex : fx;
+               return Hx.join() === Ex.join() ? Ex : Hx
+             }))
+           };
+         Tx(), window.addEventListener("resize", Tx);
+         const px = "undefined" === typeof ResizeObserver ? null : new ResizeObserver(Tx);
+         null === px || void 0 === px || px.observe(null !== (Hx = Kx.closest(".BottomRightElements")) && void 0 !== Hx ? Hx : Kx);
+ ... (4 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L3891` → after: `L1014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR1014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/198.js#L1014) · [Before (L3891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/198.js#L3891)

```diff
-       return Wr.customAttributes = mr, Wr
+       }), [xx, Ex]), Hx.length === (0, ox.j)(xx).length ? Hx : (0, ox.j)(xx)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L3897` → after: `L1017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR1017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L1017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/198.js#L1017) · [Before (L3897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/198.js#L3897)

```diff
-   43131: (rr, Wr, or) => {
+   11622: (xx, Ex, Hx) => {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L3899` → after: `L1019-L1025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR1019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L1019-L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/198.js#L1019-L1025) · [Before (L3899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/198.js#L3899)

```diff
-       e: () => lr,
+       D: () => cx,
+       F: () => Zx,
+       H: () => vx,
+       b: () => rx,
+       c: () => ox,
+       f: () => Kx,
+       g: () => jx,
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L3901` → after: `L1027-L1038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR1027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L1027-L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/198.js#L1027-L1038) · [Before (L3901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/198.js#L3901)

```diff
-       j: () => Qr
+       i: () => Tx,
+       m: () => Bx,
+       p: () => Yx,
+       t: () => px,
+       v: () => fx,
+       z: () => hx
+     });
+     const Kx = xx => ({
+       left: xx.left,
+       top: xx.top,
+       right: xx.right,
+       bottom: xx.bottom
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L3910` → after: `L1042-L1045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR1042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L1042-L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/198.js#L1042-L1045) · [Before (L3910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/198.js#L3910)

```diff
-       return Zr <= rr && rr <= dr
+       return {
+         x: (xx.left + xx.right) / 2,
+         y: (xx.top + xx.bottom) / 2
+       }
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L3919-L3920` → after: `L1049-L1054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR1049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L1049-L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/198.js#L1049-L1054) · [Before (L3919-L3920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/198.js#L3919-L3920)

```diff
-       var Wr, or;
-       return "string" === typeof(null === rr || void 0 === rr || null === (Wr = rr.persisted) || void 0 === Wr || null === (or = Wr.shared) || void 0 === or ? void 0 : or.text)
+       return 0 === xx.length ? null : xx.reduce(((xx, Ex) => ({
+         left: Math.min(xx.left, Ex.left),
+         top: Math.min(xx.top, Ex.top),
+         right: Math.max(xx.right, Ex.right),
+         bottom: Math.max(xx.bottom, Ex.bottom)
+       })))
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L3924-L3926` → after: `L1058-L1065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR1058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L1058-L1065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/198.js#L1058-L1065) · [Before (L3924-L3926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/198.js#L3924-L3926)

```diff
-       let [or, , mr] = Wr;
-       const [Vr, , Zr] = xr.p[rr][Er];
-       return or * Vr + mr * Zr
+       const Hx = Math.max(0, (Ex - (xx.right - xx.left)) / 2),
+         Kx = Math.max(0, (Ex - (xx.bottom - xx.top)) / 2);
+       return {
+         left: xx.left - Hx,
+         top: xx.top - Kx,
+         right: xx.right + Hx,
+         bottom: xx.bottom + Kx
+       }
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L3929-L3930` → after: `L1068-L1069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR1068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L1068-L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/198.js#L1068-L1069) · [Before (L3929-L3930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/198.js#L3929-L3930)

```diff
-     function Dr(rr, Wr, or) {
-       return or[1] - Wr[1] || zr(rr, Wr) - zr(rr, or)
+     function ox(xx, Ex) {
+       return Ex.x >= xx.left && Ex.x <= xx.right && Ex.y >= xx.top && Ex.y <= xx.bottom
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L3933-L3938` → after: `L1072-L1095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR1072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L1072-L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/198.js#L1072-L1095) · [Before (L3933-L3938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/198.js#L3933-L3938)

```diff
-     function pr(rr, Wr, or, Vr, dr) {
-       var Rr;
-       let Xr = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : rr(Wr[0], Wr[1], Wr[2]);
-       if (!(gr[Xr - Zr] & 1 << or)) return null;
-       const [nr, Sr, Er] = xr.p[dr][or], Br = [Wr[0] + nr, Wr[1] + Sr, Wr[2] + Er], Nr = rr(Br[0], Br[1], Br[2]), Ur = null === (Rr = mr.g[Nr]) || void 0 === Rr ? void 0 : Rr.meta;
-       return (null === Ur || void 0 === Ur ? void 0 : Ur.rootId) === Vr && Ur.rot === dr && gr[Nr - Zr] & 1 << (1 ^ or) ? Br : null
+     function fx(xx, Ex, Hx) {
+       let Kx = null,
+         vx = 1 / 0;
+       for (const {
+           id: rx,
+           box: Bx
+         }
+         of Ex) {
+         const Ex = (Bx.right - Bx.left) * (Bx.bottom - Bx.top);
+         ox(Bx, xx) && Ex < vx && (vx = Ex, Kx = rx)
+       }
+       if (null !== Kx) return Kx;
+       let fx = 1 / 0;
+       for (const {
+           id: cx,
+           box: Tx
+ ... (8 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L3941-L3959` → after: `L1098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR1098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L1098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/198.js#L1098) · [Before (L3941-L3959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/198.js#L3941-L3959)

```diff
-     function Kr(rr, Wr, or, Vr) {
-       const Zr = rr(Wr, or, Vr);
-       if (!Rr(Zr)) return null;
-       const {
-         rootId: dr,
-         rot: gr
-       } = mr.g[Zr].meta, nr = (Wr, or) => {
-         let mr = Wr,
-           xr = 1;
-         for (let Vr = pr(rr, mr, or, dr, gr); Vr && xr < Xr; Vr = pr(rr, mr, or, dr, gr)) mr = Vr, xr++;
-         return {
-           end: mr,
-           cells: xr
-         }
-       }, Ur = nr(nr([Wr, or, Vr], Sr).end, Br).end, zr = nr(Ur, Er).cells, [Dr, , Kr] = xr.p[gr][Er];
-       let Lr = 1;
- ... (3 more removed lines; see GitHub link above)
+     function cx(xx, Ex, Hx) {
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L3961-L3965` → after: `L1100-L1103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR1100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L1100-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/198.js#L1100-L1103) · [Before (L3961-L3965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/198.js#L3961-L3965)

```diff
-         anchor: Ur,
-         rootId: dr,
-         rot: gr,
-         width: zr,
-         height: Lr
+         left: Hx.left,
+         top: Hx.top,
+         right: xx - Hx.right,
+         bottom: Ex - Hx.bottom
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L3969-L3983` → after: `L1107-L1112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR1107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L1107-L1112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/198.js#L1107-L1112) · [Before (L3969-L3983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/198.js#L3969-L3983)

```diff
-     function Lr(rr, Wr) {
-       for (const or of function(rr) {
-           let {
-             anchor: Wr,
-             rot: or,
-             width: mr,
-             height: Vr
-           } = rr;
-           const [Zr, , dr] = xr.p[or][Er], Rr = [];
-           for (let xr = 0; xr < Vr; xr++)
-             for (let rr = 0; rr < mr; rr++) Rr.push([Wr[0] + Zr * rr, Wr[1] - xr, Wr[2] + dr * rr]);
-           return Rr
-         }(rr))
-         if (Ur(Wr(or[0], or[1], or[2]))) return or;
-       return null
+     function Tx(xx, Ex, Hx, Kx) {
+       const rx = (xx, Ex, Hx) => Math.max(Math.min(Ex, 0), Math.min(Math.max(Hx, 0), xx));
+       return {
+         x: rx(Ex, Kx.left - xx.left, Kx.right - xx.right),
+         y: rx(Hx, Kx.top - xx.top, Kx.bottom - xx.bottom)
+       }
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L3987-L4012` → after: `L1116-L1121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR1116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L1116-L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/198.js#L1116-L1121) · [Before (L3987-L4012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/198.js#L3987-L4012)

```diff
-       const Zr = rr(or, xr, Vr);
-       if (!Rr(Zr)) return null;
-       const {
-         rootId: dr,
-         rot: gr
-       } = mr.g[Zr].meta, Xr = [
-         [or, xr, Vr]
-       ], Sr = new Set([Xr[0].join()]);
-       let Er = Xr[0],
-         Br = null;
-       for (let mr = 0; mr < Xr.length; mr++) {
-         const or = Xr[mr];
-         if (Dr(gr, or, Er) < 0 && (Er = or), Ur(Wr(or[0], or[1], or[2]))) {
-           const Wr = Kr(rr, or[0], or[1], or[2]);
-           (!Br || Dr(gr, Wr.anchor, Br.anchor) < 0) && (Br = Wr)
-         }
- ... (10 more removed lines; see GitHub link above)
+       const vx = xx.dx * Kx + Ex,
+         Bx = xx.dy * rx + Hx,
+         ox = xx => Math.max(-1, Math.min(1, xx));
+       return {
+         dx: ox(vx / Kx),
+         dy: ox(Bx / rx)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L4016-L4030` → after: `L1125-L1134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR1125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L1125-L1134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/198.js#L1125-L1134) · [Before (L4016-L4030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/198.js#L4016-L4030)

```diff
-     function Qr(rr, Wr, or, Zr, dr) {
-       if (null !== or && Rr(or)) {
-         const {
-           rootName: rr,
-           rot: Wr
-         } = mr.g[or].meta;
-         if (xr.p[Wr].some((rr => {
-             let [Wr, or, mr] = rr;
-             return Wr === Zr[0] && or === Zr[1] && mr === Zr[2]
-           }))) return {
-           root: rr,
-           rot: Wr
-         }
-       }
-       const [gr, Xr] = xr.h[dr], nr = rr(Wr[0] - gr, Wr[1], Wr[2] - Xr);
+     function hx(xx, Ex, Hx, Kx) {
+       return Ex <= 0 || Hx <= 0 ? 1 : Math.max(.05, Math.min(1, xx / Ex, Kx / Hx))
+     }
+ 
+     function Px(xx, Ex, Hx) {
+       return Math.min(xx.right, Ex.right) - Math.max(xx.left, Ex.left) > Hx && Math.min(xx.bottom, Ex.bottom) - Math.max(xx.top, Ex.top) > Hx
+     }
+ 
+     function Zx(xx, Ex) {
+       const Hx = (xx, Ex, Hx, Kx) => Ex - xx > Kx - Hx ? Hx - xx > Ex - Kx ? Kx - Ex : Hx - xx : xx < Hx ? Hx - xx : Ex > Kx ? Kx - Ex : 0;
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L4032-L4033` → after: `L1136-L1137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR1136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L1136-L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/198.js#L1136-L1137) · [Before (L4032-L4033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/198.js#L4032-L4033)

```diff
-         root: (0, Vr.h)(nr) ? xr.u : xr.t,
-         rot: dr
+         x: Hx(xx.left, xx.right, Ex.left, Ex.right),
+         y: Hx(xx.top, xx.bottom, Ex.top, Ex.bottom)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L4036-L4078` → after: `L1140-L1160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR1140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L1140-L1160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/198.js#L1140-L1160) · [Before (L4036-L4078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/198.js#L4036-L4078)

```diff
-   },
-   43127: (rr, Wr, or) => {
-     or.d(Wr, {
-       e: () => mr
-     });
-     const mr = {
-       nn: 1,
-       fluidDrag: -1,
-       fluidDragHorizontal: -1,
-       fluidDragVertical: -1,
-       gravityMultiplier: 2,
-       width: .5,
-       height: 1.8,
-       canRun: !0,
-       jumpMultiplier: 1,
-       upwardImpulseOnUse: 0,
- ... (27 more removed lines; see GitHub link above)
+ 
+     function jx(xx, Ex, Hx) {
+       return Px(xx, {
+         left: 0,
+         top: 0,
+         right: Ex,
+         bottom: Hx
+       }, 0)
+     }
+ 
+     function Yx(xx, Ex) {
+       let {
+         avoid: Hx = null,
+         bounds: Kx = null
+       } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {}, rx = 0, vx = 1 / 0;
+       return xx.forEach(((xx, Bx) => {
+ ... (5 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L4081` → after: `L1163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR1163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L1163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/198.js#L1163) · [Before (L4081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/198.js#L4081)

```diff
-   43125: (rr, Wr, or) => {
+   11614: (xx, Ex, Hx) => {
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L4083` → after: `L1165-L1169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR1165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L1165-L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/198.js#L1165-L1169) · [Before (L4083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/198.js#L4083)

```diff
-       b: () => Mr,
+       A: () => ax,
+       E: () => cx,
+       H: () => Px,
+       L: () => hx,
+       P: () => px,
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L4086-L4087` → after: `L1172-L1177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR1172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L1172-L1177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/198.js#L1172-L1177) · [Before (L4086-L4087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/198.js#L4086-L4087)

```diff
-       h: () => Yr,
-       i: () => tr
+       i: () => Gx,
+       l: () => dx,
+       p: () => fx,
+       q: () => Zx,
+       u: () => Tx,
+       x: () => Rx
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L4089-L4092` → after: `L1179-L1180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR1179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L1179-L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/198.js#L1179-L1180) · [Before (L4089-L4092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/198.js#L4089-L4092)

```diff
-     var mr = or(8664),
-       xr = or(11845),
-       Vr = or(43127),
-       Zr = or(423);
+     var Kx = Hx(11622),
+       rx = Hx(4088);
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L4094-L4142` → after: `L1182-L1221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR1182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L1182-L1221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/198.js#L1182-L1221) · [Before (L4094-L4142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/198.js#L4094-L4142)

```diff
-         nn: .25,
-         fluidDrag: 2,
-         fluidDragHorizontal: 0,
-         fluidDragVertical: 2,
-         gravityMultiplier: 2,
-         width: .5,
-         height: 1.2,
-         canRun: !1,
-         jumpMultiplier: 0,
-         canAutoStep: !1,
-         canAutoStepByBlock: Object.fromEntries(Zr.zc.map((rr => [rr, !0]))),
-         pose: "sitting",
-         effect: {
-           name: "Boating",
-           icon: "Boating"
-         },
- ... (33 more removed lines; see GitHub link above)
+         sprint: "joystick",
+         quickChat: "chat",
+         jump: "cluster",
+         crouch: "cluster",
+         attack: "cluster",
+         use: "cluster",
+         extra: "cluster",
+         game: "cluster",
+         zoom: "cluster",
+         drop: "cluster",
+         inventory: "hotbar",
+         shop: "inventory",
+         bag: "inventory",
+         ...Object.fromEntries(rx.J.map((xx => [xx, "menu"])))
+       },
+       Bx = xx => rx.B.filter((Ex => vx[Ex] === xx)),
+ ... (24 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L4144-L4283` → after: `L1223-L1245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR1223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L1223-L1245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/198.js#L1223-L1245) · [Before (L4144-L4283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/198.js#L4144-L4283)

```diff
-         }
-       },
-       gr = {
-         turnRate: 3,
-         corneringSpeedDamping: .25,
-         gripStrength: 10,
-         gripInFluid: !1
-       },
-       Xr = {
-         nn: 2.5,
-         fluidDrag: 1,
-         fluidDragHorizontal: 1,
-         fluidDragVertical: 0,
-         gravityMultiplier: 3,
-         width: .25,
-         height: 1.1,
- ... (124 more removed lines; see GitHub link above)
+         };
+         return xx.flatMap((xx => {
+           const Bx = Ex[xx];
+           if ("inventory" !== xx || !Bx || Bx.right - Bx.left <= Hx.right - Hx.left && Bx.bottom - Bx.top <= Hx.bottom - Hx.top) return [xx];
+           const [ox, fx] = [vx("shop"), vx("bag")];
+           return ox && fx && !(0, Kx.h)(ox, fx, 0) ? ["shop", "bag"].filter(rx) : [xx]
+         }))
+       },
+       Zx = new Map([
+         ["cluster", ox],
+         ["inventory", fx]
+       ]),
+       jx = ["cluster"],
+       Yx = [...jx, ...rx.B.filter((xx => !jx.includes(xx) && !vx[xx]))],
+       Sx = xx => [xx, ...Bx(xx).flatMap(Sx)],
+       dx = Yx.flatMap(Sx).map((xx => ({
+ ... (7 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L4285-L4295` → after: `L1247-L1255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR1247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L1247-L1255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/198.js#L1247-L1255) · [Before (L4285-L4295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/198.js#L4285-L4295)

```diff
-     function Nr(rr) {
-       return {
-         model: "cameraDirection",
-         maxSpeed: rr,
-         minSpeed: .5,
-         pitchAcceleration: .0125,
-         friction: 0,
-         impulseDecayTicks: 100,
-         biasMagnitude: 1.5,
-         excessVelocityBleedPerTick: .5
-       }
+     function ax(xx, Ex, Hx, Kx) {
+       const rx = Hx(function(xx, Ex) {
+           return "attack" !== xx || Ex ? Gx[xx].label : "hudLayout:attackContext"
+         }(xx, Ex)),
+         vx = Kx[xx];
+       return vx ? Hx("hudLayout:slotWithKey", {
+         slot: rx,
+         key: vx
+       }) : rx
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L4364-L4371` → after: `L1258-L1259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR1258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L1258-L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/198.js#L1258-L1259) · [Before (L4364-L4371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/198.js#L4364-L4371)

```diff
-     function Kr(rr) {
-       return {
-         effect: {
-           name: "Floating",
-           icon: `${rr} Balloon`,
-           duration: 16e3
-         }
-       }
+     function Rx(xx, Ex, Hx, Kx) {
+       return xx.map((xx => ax(xx, Ex, Hx, Kx))).join(", ")
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L4373-L4437` → after: `L1261-L1316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR1261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L1261-L1316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/198.js#L1261-L1316) · [Before (L4373-L4437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/198.js#L4373-L4437)

```diff
-     const Lr = {
-       [mr.r.ROTATION_1]: {
-         fixedHeading: 0
-       },
-       [mr.r.ROTATION_2]: {
-         fixedHeading: Math.PI / 2
-       },
-       [mr.r.ROTATION_3]: {
-         fixedHeading: Math.PI
-       },
-       [mr.r.ROTATION_4]: {
-         fixedHeading: -Math.PI / 2
-       }
-     };
-     var lr = function(rr) {
-       return rr[rr.Unset = 0] = "Unset", rr[rr.Off = 1] = "Off", rr[rr.On = 2] = "On", rr
- ... (49 more removed lines; see GitHub link above)
+   },
+   11634: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       c: () => ox,
+       d: () => vx,
+       g: () => rx,
+       j: () => Bx,
+       m: () => hx,
+       n: () => cx,
+       o: () => px,
+       q: () => Tx,
+       t: () => fx
+     });
+     var Kx = Hx(4088);
+     const rx = ["J", "C", "A", "P", "U", "X", "G", "Z", "D"],
+       vx = {
+ ... (40 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L4441-L4451` → after: `L1319-L1332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR1319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L1319-L1332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/198.js#L1319-L1332) · [Before (L4441-L4451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/198.js#L4441-L4451)

```diff
-       getAllSettingsForTier(rr) {
-         return null === rr ? this.baseSettings : this.tierSettings[rr]
-       }
-       getBlockLookupsForTier(rr) {
-         return null === rr ? this.baseBlockLookups : this.tierBlockLookups[rr]
-       }
-       getMinSetting(rr) {
-         return this.minSettings[rr]
-       }
-       getMaxSetting(rr) {
-         return this.maxSettings[rr]
+       const Tx = Ex => {
+           const Hx = xx.querySelector(`.InGameUi ${Ex}`);
+           return null !== Hx && !Hx.classList.contains("Hidden")
+         },
+         px = [...xx.querySelectorAll(".InGameUi .HotBarContainer.Touch .HotBarGameItemsContainer .InvenItem")].map((xx => xx.cloneNode(!0)));
+       return {
+         faces: Object.keys(vx).length > 0 ? vx : null,
+         names: Bx,
+         shop: Tx(".TouchInventoryKey.ShopKey"),
+         bag: Tx(".TouchInventoryKey.BagKey"),
+         sprint: Tx(".TouchSprintHit"),
+         items: px.length > 0 ? px : null,
+         rowIcons: Ex,
+         pinnedIcons: Hx
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L4453-L4465` → after: `L1334-L1347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR1334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L1334-L1347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/198.js#L1334-L1347) · [Before (L4453-L4465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/198.js#L4453-L4465)

```diff
-       buildTierLookups(rr, Wr) {
-         const or = rr(this.baseSettings),
-           mr = Wr(or),
-           xr = {};
-         for (const Vr in this.tierSettings) {
-           const Zr = Number(Vr),
-             dr = rr(this.tierSettings[Zr]);
-           xr[Zr] = dr === or ? mr : Wr(dr)
-         }
-         return {
-           base: mr,
-           tiers: xr
-         }
+     }
+ 
+     function cx(xx, Ex) {
+       const {
+         faces: Hx
+       } = xx;
+       return null === Hx || rx.some((xx => vx[xx] === Ex && void 0 !== Hx[xx]))
+     }
+ 
+     function Tx(xx, Ex) {
+       const Hx = {};
+       for (const Kx of [...Bx(Ex), "G"]) {
+         const Ex = xx.names[Kx];
+         Ex && (Hx[vx[Kx]] = Ex)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L4469-L4473` → after: `L1352-L1358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR1352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L1352-L1358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/198.js#L1352-L1358) · [Before (L4469-L4473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/198.js#L4469-L4473)

```diff
-     function Fr(rr) {
-       return (0, Zr.Gc)(rr) ? null : (0, Zr.fb)(xr.k, (Wr => {
-         var or;
-         return null !== (or = rr[(0, xr.e)(Wr)]) && void 0 !== or ? or : 1
-       }), Float64Array)
+     function px(xx, Ex) {
+       const {
+         faces: Hx
+       } = xx;
+       if (null === Hx) return [];
+       const Kx = new Set(Object.keys(Hx).map((xx => vx[xx])));
+       return Bx(Ex).filter((xx => !Kx.has(vx[xx])))
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L4476-L4480` → after: `L1361-L1362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR1361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L1361-L1362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/198.js#L1361-L1362) · [Before (L4476-L4480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/198.js#L4476-L4480)

```diff
-     function ar(rr) {
-       return (0, Zr.Gc)(rr) ? null : (0, Zr.fb)(xr.k, (Wr => {
-         const or = rr[(0, xr.e)(Wr)];
-         return void 0 === or ? lr.Unset : or ? lr.On : lr.Off
-       }), Uint8Array)
+     function hx(xx, Ex) {
+       xx.replaceChildren(...[...Ex.childNodes].map((xx => xx.cloneNode(!0))))
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L4482-L4559` → after: `L1364-L1383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR1364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L1364-L1383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/198.js#L1364-L1383) · [Before (L4482-L4559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/198.js#L4482-L4559)

```diff
-     const Cr = {
-       [mr.q.DEFAULT]: new Qr(Vr.e, {}),
-       [mr.q.BOAT]: new Qr(dr, Rr),
-       [mr.q.GLIDER]: new Qr(Ur, zr),
-       [mr.q.BALLOON]: new Qr(Dr, pr),
-       [mr.q.SLEEPING]: new Qr({
-         canRun: !1,
-         jumpMultiplier: 0,
-         speedMultiplier: 0,
-         pose: "sleeping",
-         effect: {
-           name: "Sleeping",
-           icon: "Red Bed"
-         },
-         movementForceMultiplier: 0,
-         disableBaseMovement: !0
- ... (62 more removed lines; see GitHub link above)
+   },
+   11631: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       e: () => ox,
+       g: () => Tx
+     });
+     var Kx = Hx(11622),
+       rx = Hx(11614),
+       vx = Hx(4088),
+       Bx = Hx(4133);
+     const ox = 2,
+       fx = new Set(["effects"]),
+       cx = (xx, Ex, Hx) => {
+         const Kx = (0, rx.u)(Ex).includes(xx) ? xx : (0, rx.u)(xx).includes(Ex) ? Ex : null;
+         if (null === Kx || "joystick" === Kx || "chat" === Kx) return !1;
+         const ox = Kx === xx ? Ex : xx;
+ ... (4 more added lines; see GitHub link above)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L4562-L4567` → after: `L1386-L1391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR1386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L1386-L1391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/198.js#L1386-L1391) · [Before (L4562-L4567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/198.js#L4562-L4567)

```diff
-     function hr(rr, Wr, or) {
-       return {
-         meshItemName: `INTERNAL_MESH_${rr}`,
-         physicsState: {
-           type: mr.q.CAR,
-           tier: Wr
+     function Tx(xx, Ex, Hx, Tx) {
+       const px = xx => (0, rx.P)(xx).some((xx => (0, vx.v)(Hx.hudElements, xx) || (0, Bx.C)(xx, Hx, Tx)));
+       if (px(xx) || fx.has(xx)) return [];
+       const hx = xx => {
+           var Ex, Kx;
+           return "shop" === xx && 1 !== (null !== (Ex = null === (Kx = Hx.hudElements.bag) || void 0 === Kx ? void 0 : Kx[2]) && void 0 !== Ex ? Ex : 1) || (0, rx.P)(xx).some((xx => void 0 !== Hx.hudElements[xx]))
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L4569-L4583` → after: `L1393-L1408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR1393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L1393-L1408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/198.js#L1393-L1408) · [Before (L4569-L4583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/198.js#L4569-L4583)

```diff
-         validBlockIds: "solidBlocks",
-         meshSize: 4,
-         placeSound: null,
-         seats: [{
-           role: "driver",
-           localOffset: [0, .25, -.2]
-         }],
-         settings: {
-           effect: {
-             name: "Driving",
-             icon: rr
-           },
-           ...or
-         }
-       }
+         Px = rx.q.get(xx),
+         Zx = Ex.filter((Ex => {
+           let {
+             id: Hx
+           } = Ex;
+           return Px ? Px.has(Hx) && !px(Hx) : Hx === xx
+         })),
+         jx = new Set;
+       for (const rx of Ex) rx.id === xx || null !== Px && void 0 !== Px && Px.has(rx.id) || jx.has(rx.id) || px(rx.id) || fx.has(rx.id) || Zx.some((xx => {
+         let {
+           id: Ex,
+           box: vx
+         } = xx;
+         return !cx(Ex, rx.id, Hx) && (hx(Ex) || hx(rx.id)) && (0, Kx.h)(vx, rx.box, ox)
+       })) && jx.add(rx.id);
+       return [...jx]
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L4585-L4712` → after: `L1410-L1459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR1410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L1410-L1459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/198.js#L1410-L1459) · [Before (L4585-L4712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/198.js#L4585-L4712)

```diff
-     const cr = {
-       Boat: {
-         meshItemName: "INTERNAL_MESH_Boat",
-         physicsState: {
-           type: mr.q.BOAT,
-           tier: mr.e.WOOD
-         },
-         validBlockIds: [Ar, fr],
-         meshSize: 1.2,
-         placeSound: "splash1"
-       },
-       "Obsidian Boat": {
-         meshItemName: "INTERNAL_MESH_Obsidian Boat",
-         physicsState: {
-           type: mr.q.BOAT,
-           tier: mr.e.OBSIDIAN
- ... (112 more removed lines; see GitHub link above)
+   },
+   11324: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       e: () => rx,
+       h: () => Kx
+     });
+     const Kx = "controllerOpenKeyboard",
+       rx = "controllerKeyboardVisible"
+   },
+   11464: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => Sx,
+       e: () => ax,
+       i: () => ux,
+       m: () => Gx,
+       q: () => Rx,
+ ... (34 more added lines; see GitHub link above)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L4714-L4720` → after: `L1461-L1493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR1461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L1461-L1493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/198.js#L1461-L1493) · [Before (L4714-L4720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/198.js#L4714-L4720)

```diff
-       },
-       "Iron Mining Drill": {
-         ...kr,
-         meshItemName: "INTERNAL_MESH_Iron Mining Drill",
-         physicsState: {
-           type: mr.q.CAR,
-           tier: mr.i.IRON_MINING_DRILL
+         return Ex
+       };
+     let jx = Zx(fx.j.getItem(Tx));
+     const Yx = () => {
+       jx = Zx(fx.j.getItem(Tx))
+     };
+     "undefined" !== typeof window && window.addEventListener("storage", (xx => {
+       xx.key !== fx.j.userKeyToStorageKey(Tx) && null !== xx.key || (Yx(), ox.l.ap(px, jx))
+     }));
+     const Sx = () => jx,
+       dx = xx => {
+         jx = xx;
+         const Ex = (xx => cx.d.flatMap((Ex => {
+           const Hx = xx[Ex];
+           return void 0 === Hx ? [] : [
+             [hx[Ex], Hx]
+ ... (17 more added lines; see GitHub link above)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L4723-L4729` → after: `L1496-L1497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR1496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L1496-L1497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/198.js#L1496-L1497) · [Before (L4723-L4729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/198.js#L4723-L4729)

```diff
-       "Diamond Mining Drill": {
-         ...kr,
-         meshItemName: "INTERNAL_MESH_Diamond Mining Drill",
-         physicsState: {
-           type: mr.q.CAR,
-           tier: mr.i.DIAMOND_MINING_DRILL
-         }
+       ax = () => {
+         Object.keys(jx).length > 0 && dx({})
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L4731-L4736` → after: `L1499-L1519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR1499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L1499-L1519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/198.js#L1499-L1519) · [Before (L4731-L4736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/198.js#L4731-L4736)

```diff
-       "Moonstone Mining Drill": {
-         ...kr,
-         meshItemName: "INTERNAL_MESH_Moonstone Mining Drill",
-         physicsState: {
-           type: mr.q.CAR,
-           tier: mr.i.MOONSTONE_MINING_DRILL
+       Rx = () => (0, vx.j)(px, jx),
+       tx = () => {
+         const {
+           t: xx
+         } = (0, Bx.J)(), Ex = Rx();
+         return (0, rx.useMemo)((() => cx.d.map((Hx => {
+           var Kx;
+           return null !== (Kx = Ex[Hx]) && void 0 !== Kx ? Kx : xx(Hx)
+         }))), [xx, Ex])
+       }
+   },
+   11460: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       c: () => vx,
+       d: () => Kx,
+       g: () => rx
+ ... (5 more added lines; see GitHub link above)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L4738-L4786` → after: `L1521-L1525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR1521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L1521-L1525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/198.js#L1521-L1525) · [Before (L4738-L4786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/198.js#L4738-L4786)

```diff
-       },
-       "Armored Car": {
-         meshItemName: "INTERNAL_MESH_Armored Car",
-         physicsState: {
-           type: mr.q.CAR,
-           tier: mr.i.ARMORED_CAR
-         },
-         validBlockIds: "solidBlocks",
-         meshSize: 4,
-         placeSound: null,
-         seats: [{
-           role: "driver",
-           localOffset: [0, .25, -.2]
-         }, {
-           role: "passenger",
-           localOffset: [0, .25, -1.2]
- ... (33 more removed lines; see GitHub link above)
+         claim(xx) {
+           return !(xx - this.lastSendMs < 2e3) && (this.lastSendMs = xx, !0)
+         }
+         nextClaimMs() {
+           return this.lastSendMs + 2e3
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L4789` → after: `L1528-L1591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR1528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L1528-L1591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/198.js#L1528-L1591) · [Before (L4789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/198.js#L4789)

```diff
-       Motorcycle: hr("Motorcycle", mr.i.KART)
+       vx = (xx, Ex, Hx) => {
+         if (!xx.startsWith("/")) return [];
+         const Kx = [];
+         for (let rx = Ex.length - 1; rx >= 0 && Kx.length < Hx; rx--) {
+           const Hx = Ex[rx].trim();
+           Hx.startsWith(xx) && Hx !== xx && !Kx.includes(Hx) && Kx.push(Hx)
+         }
+         return Kx
+       }
+   },
+   11604: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       c: () => ox,
+       g: () => fx
+     });
+     var Kx = Hx(25),
+ ... (48 more added lines; see GitHub link above)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L4794-L4800` → after: `L1594-L1595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR1594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L1594-L1595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/198.js#L1594-L1595) · [Before (L4794-L4800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/198.js#L4794-L4800)

```diff
-     function er(rr, Wr) {
-       const or = rr.validBlockIds;
-       if (Array.isArray(or)) return or.includes(Wr);
-       if (Wr === wr) return !1;
-       if ("solidBlocks" === or) return !0 !== xr.g[Wr].ES;
-       if ("solidBlocksOrFluid" === or) return !0;
-       throw new Error(`Unsupported validBlockIds for ${Wr}: ${JSON.stringify(or)}`)
+     function ox() {
+       return (0, vx.isMobile)() && "function" === typeof navigator.vibrate
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L4802-L4807` → after: `L1597-L1612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR1597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L1597-L1612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/198.js#L1597-L1612) · [Before (L4802-L4807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/198.js#L4802-L4807)

```diff
-     const Ir = {
-         meshAttachment: {
-           size: .12,
-           offset: [0, 1.8, -.24],
-           rotation: [0, 0, 0]
-         }
+     const fx = new class {
+       constructor(xx) {
+         this.deps = xx, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
+       }
+       play(xx, Ex) {
+         var Hx;
+         if (!this.deps.enabled()) return;
+         const Kx = Bx[xx],
+           rx = null !== Ex && void 0 !== Ex ? Ex : Kx.pattern;
+         if (null === rx) return void console.warn("No vibration pattern for", xx);
+         const vx = this.deps.now();
+         vx - this.lastAnyAt < 40 && Kx.priority < this.playingPriority || vx - (null !== (Hx = this.lastAt.get(xx)) && void 0 !== Hx ? Hx : -1 / 0) < Kx.minGapMs || vx < this.playingUntil && Kx.priority < this.playingPriority || (this.lastAt.set(xx, vx), this.lastAnyAt = vx, this … [truncated]
+       }
+     }({
+       vibrate: xx => {
+         navigator.vibrate([...xx])
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L4809-L4922` → after: `L1614-L1627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR1614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L1614-L1627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/198.js#L1614-L1627) · [Before (L4809-L4922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/198.js#L4809-L4922)

```diff
-       vr = {
-         "Yellow Balloon": {
-           ...Ir,
-           physicsState: {
-             type: mr.q.BALLOON,
-             tier: mr.c.YELLOW
-           }
-         },
-         "White Balloon": {
-           ...Ir,
-           physicsState: {
-             type: mr.q.BALLOON,
-             tier: mr.c.WHITE
-           }
-         },
-         "Red Balloon": {
- ... (98 more removed lines; see GitHub link above)
+       now: () => performance.now(),
+       enabled: () => ox() && Kx.d.get("isTouchScreen") && Kx.d.get("clientEscMenuOptions").vibration && !(0, rx.e)()
+     })
+   },
+   11598: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       b: () => rx,
+       d: () => Bx,
+       e: () => ox,
+       f: () => fx
+     });
+     var Kx = Hx(30);
+     const rx = "touchSprintChanged";
+     let vx = !0;
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L4924-L4926` → after: `L1629-L1630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR1629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L1629-L1630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/198.js#L1629-L1630) · [Before (L4924-L4926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/198.js#L4924-L4926)

```diff
-     function Mr(rr) {
-       var Wr;
-       return null === rr || void 0 === rr ? null : null !== (Wr = vr[rr]) && void 0 !== Wr ? Wr : null
+     function Bx() {
+       return vx
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L4969-L4971` → after: `L1634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR1634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L1634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/198.js#L1634) · [Before (L4969-L4971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/198.js#L4969-L4971)

```diff
-       return rr === mr.q.DEFAULT || function(rr) {
-         return Hr.has(rr) || ur.has(rr)
-       }(rr)
+       xx !== vx && (vx = xx, Kx.l.ap(rx, xx))
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L4974-L4975` → after: `L1637-L1638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR1637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L1637-L1638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/198.js#L1637-L1638) · [Before (L4974-L4975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/198.js#L4974-L4975)

```diff
-     function Yr(rr) {
-       return !Tr(rr) && rr !== mr.q.SLEEPING
+     function fx(xx, Ex) {
+       return null !== xx && null !== Ex && xx > Ex
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L4978-L4987` → after: `L1641-L1644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR1641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L1641-L1644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/198.js#L1641-L1644) · [Before (L4978-L4987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/198.js#L4978-L4987)

```diff
-   43143: (rr, Wr, or) => {
-     or.d(Wr, {
-       d: () => Vr,
-       g: () => Zr,
-       j: () => xr,
-       m: () => dr
-     });
-     var mr = or(431);
-     const xr = ["Snowball", "Snowball Launcher", "Pebble", "Reinforced Pebble", "Ball", "Reinforced Ball", "Mango", "Moonstone Orb", ...or(697).o.map((rr => `${rr} Spawn Orb`)), "Fireball", "RPG", "Obby RPG", "Super RPG", "Grenade Launcher", "Iceball", "Bouncy Bomb", "Coconut", " … [truncated]
-       Vr = ["Obby RPG"];
+   11457: (xx, Ex, Hx) => {
+     function Kx(xx, Ex) {
+       return !xx.hidden && (Ex || !xx.isRewardedAd)
+     }
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L4990-L4996` → after: `L1647-L1655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR1647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L1647-L1655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/198.js#L1647-L1655) · [Before (L4990-L4996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/198.js#L4990-L4996)

```diff
-       const Wr = rr.indexOf("|");
-       return -1 === Wr ? {
-         item: rr,
-         clientPredictedThrower: null
-       } : {
-         item: rr.slice(0, Wr),
-         clientPredictedThrower: rr.slice(Wr + 1)
+       return "object" === typeof xx ? xx.option : xx
+     }
+ 
+     function vx(xx, Ex) {
+       var Hx;
+       if ("dropdown" === (null === (Hx = xx.userInput) || void 0 === Hx ? void 0 : Hx.type) && "object" === typeof xx.userInput.dropdownOptions[0]) {
+         for (const Hx of xx.userInput.dropdownOptions)
+           if (rx(Hx) === Ex) return "object" === typeof Hx ? Hx.cost : xx.cost;
+         console.error("Didn't find matching option for dropdown item. Item:", xx, "input:", Ex)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/198.js` (Changed code · before: `L4999` → after: `L1665-L1670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272fR1665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-60d55a53e575aeeeeb65dfcd91d538cd38eabf7a8ccabfaff68108b88215272f) · [After (L1665-L1670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/198.js#L1665-L1670) · [Before (L4999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/198.js#L4999)

```diff
-     const dr = [...xr, "Arrow", "Arrow of Speed", "Arrow of Slowness", "Arrow of Poison", "Arrow of Weakness", "Arrow of Knockback", "Arrow of Strength", "Arrow of Defense", "Arrow of Invisibility", "Arrow of Jumping", "Arrow of Milk", "Arrow of Instant Damage", "Arrow of Regener … [truncated]
+     Hx.d(Ex, {
+       c: () => vx,
+       f: () => rx,
+       j: () => Bx,
+       m: () => Kx
+     })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/199.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/199.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df)

#### 1. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/199.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/199.js#L2)

```diff
- export const ids = [199, 260];
+ export const ids = [199];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L4-L20` → after: `L4-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L4-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/199.js#L4-L32) · [Before (L4-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/199.js#L4-L20)

```diff
-   40007: (rr, Wr, or) => {
-     or.d(Wr, {
-       b: () => Ur,
-       e: () => Er,
-       h: () => Nr
-     });
-     var mr = or(1247),
-       xr = or.n(mr),
-       Vr = or(4122),
-       Zr = or(40019),
-       dr = or(40032),
-       Rr = or(1329),
-       gr = or(40013),
-       Xr = or(40026),
-       nr = or(1425);
- 
- ... (1 more removed lines; see GitHub link above)
+   40687: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => Yx,
+       g: () => dx,
+       h: () => Px,
+       i: () => ux,
+       l: () => hx,
+       n: () => Gx,
+       p: () => Sx
+     });
+     var Kx = Hx(37471),
+       rx = Hx(4058),
+       vx = Hx(4066),
+       Bx = Hx(11376),
+       ox = Hx(1766),
+       fx = Hx(40256),
+ ... (13 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L22-L23` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/199.js#L34) · [Before (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/199.js#L22-L23)

```diff
-         achievementKey: Wr,
-         unlockedAt: or
+         show: Hx
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L25-L37` → after: `L36-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L36-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/199.js#L36-L90) · [Before (L25-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/199.js#L25-L37)

```diff
-       const {
-         t: mr,
-         selectedLanguage: xr
-       } = (0, Rr.v)(), dr = (0, Vr.k)(Wr), Sr = Zr.h.getDefinition(Wr);
-       if (!dr || !Sr) return null;
-       const Er = null === or ? Sr.title : `${Sr.title}\n${mr("achievements:unlockedOn",{date:(0,Xr.d)(xr.code,or)})}`;
-       return (0, nr.jsx)("span", {
-         className: "UnlockedAchievementIcon",
-         title: Er,
-         children: (0, nr.jsx)(gr.c, {
-           scope: dr.scope,
-           id: dr.name,
-           locked: !1
+       (0, ox.j)(rx.i, (0, rx.C)());
+       const fx = null === (Ex = (0, rx.C)()) || void 0 === Ex ? void 0 : Ex.menu;
+       return (0, cx.useEffect)((() => {
+         var xx;
+         Hx || (null === fx || void 0 === fx || null === (xx = fx.onClose) || void 0 === xx || xx.call(fx), (0, vx.s)())
+       }), [Hx, fx]), (0, cx.useEffect)((() => Hx ? (0, Bx.f)(vx.z, vx.f) : void 0), [Hx]), (0, px.jsx)(Kx.b, {
+         showing: Hx,
+         globallyUniqueKey: "clientGameMenu",
+         children: null === fx || void 0 === fx ? void 0 : fx.content
+       })
+     }
+     const Zx = new Map;
+ 
+     function jx(xx) {
+       let Ex = Zx.get(xx);
+       return Ex || (Ex = new fx.e, Zx.set(xx, Ex)), Ex
+ ... (39 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L41-L43` → after: `L94-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L94-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/199.js#L94-L102) · [Before (L41-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/199.js#L41-L43)

```diff
- 
-     function Er(rr) {
-       var Wr;
+   },
+   37471: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       b: () => vx
+     });
+     var Kx = Hx(6418),
+       rx = Hx(6404);
+ 
+     function vx(xx) {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L45-L46` → after: `L104-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L104-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/199.js#L104-L109) · [Before (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/199.js#L45-L46)

```diff
-         unlock: or,
-         onPick: mr
+         children: Ex,
+         showing: Hx,
+         globallyUniqueKey: vx,
+         alwaysMountChildren: Bx = !1,
+         doGameplayStartStopOnShow: ox = !0,
+         keepsMovement: fx = !1
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L48-L398` → after: `L111-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L111-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/199.js#L111-L118) · [Before (L48-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/199.js#L48-L398)

```diff
-       const {
-         t: xr
-       } = (0, Rr.v)(), Vr = null === or.achKey ? null : Zr.h.getDefinition(or.achKey);
-       if (null !== or.achKey && !Vr) return null;
-       const dr = null !== or.achKey ? (0, nr.jsx)(Sr, {
-         achievementKey: or.achKey,
-         unlockedAt: or.achUnlockedAt
-       }) : (0, nr.jsx)("span", {
-         className: "UnlockedAchievementIcon",
-         title: xr("achievements:secretTitle"),
-         children: (0, nr.jsx)(Br, {
-           scope: or.achScope
-         })
-       });
-       return mr ? (0, nr.jsx)("button", {
-         type: "button",
- ... (335 more removed lines; see GitHub link above)
+       return (0, rx.b)(!0, Hx, vx, fx), (0, Kx.e)(ox, Hx), Hx || Bx ? Ex : null
+     }
+   },
+   37679: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       B: () => bx,
+       c: () => dx,
+       f: () => Sx,
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L400` → after: `L120-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L120-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/199.js#L120-L121) · [Before (L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/199.js#L400)

```diff
-       i: () => nr,
+       h: () => Yx,
+       j: () => fx,
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L402-L410` → after: `L123-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L123-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/199.js#L123-L171) · [Before (L402-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/199.js#L402-L410)

```diff
-       n: () => Zr,
-       p: () => dr
-     });
-     var mr = or(40019),
-       xr = or(4129),
-       Vr = or(4122);
- 
-     function Zr(rr) {
-       return rr.achRecent.length > 0 || rr.achSets.some((rr => rr.achUnlocked > 0))
+       o: () => Tx,
+       q: () => px,
+       t: () => Gx,
+       u: () => ux,
+       v: () => ax,
+       z: () => hx
+     });
+     var Kx = Hx(76),
+       rx = Hx(4629),
+       vx = Hx(4149),
+       Bx = Hx(30),
+       ox = Hx(6116);
+     const fx = 8,
+       cx = "InGameHeaderContainer",
+       Tx = "TopRightElements",
+       px = "TopRightAlerts";
+ ... (33 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L414-L450` → after: `L175-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L175-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/199.js#L175-L311) · [Before (L414-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/199.js#L414-L450)

```diff
-       var or;
-       return Wr || (null !== (or = rr.achXp) && void 0 !== or ? or : 0) > 0 || Zr(rr)
-     }
- 
-     function Rr(rr) {
-       let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mr.h;
-       const or = [],
-         Zr = [];
-       let dr = 0;
-       for (const mr of rr) {
-         const rr = Wr.getDefinition(mr);
-         rr && (Wr.isClaimableIn(mr, []) ? (or.push(mr), dr += (0, xr.ib)(rr)) : Zr.push((0, Vr.k)(mr).scope))
-       }
-       if (0 === or.length && 0 === Zr.length) return null;
-       const Rr = new Set(Zr);
-       return {
- ... (21 more removed lines; see GitHub link above)
+       return Rx(xx).some((xx => tx(xx, Ex)))
+     }
+ 
+     function ax(xx, Ex) {
+       return Rx(xx).some((xx => {
+         var Hx;
+         return xx.getBoundingClientRect().bottom > Ex.top && 0 !== (null === (Hx = xx.closest(`.${ox.h}-exit`)) || void 0 === Hx ? void 0 : Hx.getBoundingClientRect().height) && tx(xx, Ex)
+       }))
+     }
+ 
+     function Rx(xx) {
+       return Array.from(xx.querySelectorAll(`:scope > .${ox.h} .NotificationToast`))
+     }
+ 
+     function tx(xx, Ex) {
+       const Hx = xx.getBoundingClientRect(),
+ ... (121 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L455-L462` → after: `L316-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L316-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/199.js#L316-L324) · [Before (L455-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/199.js#L455-L462)

```diff
-     var mr = or(20),
-       xr = or(1587),
-       Vr = or(103);
-     const Zr = {
-       blockMined: {
-         pattern: [18],
-         priority: 1,
-         minGapMs: 120
+     let Kx = null;
+     const rx = function(xx) {
+         const Ex = {
+           cycle: xx,
+           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
+         };
+         return Kx = Ex, () => {
+           Kx === Ex && (Kx = null)
+         }
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L464-L467` → after: `L326-L514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L326-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/199.js#L326-L514) · [Before (L464-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/199.js#L464-L467)

```diff
-       hitLanded: {
-         pattern: [20],
-         priority: 2,
-         minGapMs: 80
+       vx = () => {
+         var xx;
+         return null !== (xx = Kx) && void 0 !== xx && xx.canCycle() ? Kx.cycle : null
+       }
+   },
+   64128: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       b: () => Kx,
+       c: () => vx
+     });
+     const Kx = 1 / .6,
+       rx = {
+         kind: "smokePuff"
+       };
+     class vx {
+       constructor(xx, Ex, Hx) {
+ ... (173 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/199.js` (Changed code · before: `L469-L534` → after: `L516-L586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24dfR516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-0cc86b6458d668e153e722c83f10c00a70965268dd350cfe6ea09c24f1dd24df) · [After (L516-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/199.js#L516-L586) · [Before (L469-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/199.js#L469-L534)

```diff
-       damageTaken: {
-         pattern: [45],
-         priority: 3,
-         minGapMs: 250
-       },
-       fishBite: {
-         pattern: null,
-         priority: 3,
-         minGapMs: 0
-       },
-       death: {
-         pattern: [60, 70, 120],
-         priority: 4,
-         minGapMs: 0
-       },
-       lockReady: {
- ... (50 more removed lines; see GitHub link above)
+       cx = [.9, 1.2],
+       Tx = [.04, .1],
+       px = {
+         box: {
+           half: 16,
+           low: -2,
+           high: 14
+         },
+         desktop: {
+           capacity: 1200,
+           perS: 900
+         },
+         touch: {
+           capacity: 480,
+           perS: 360
+         },
+ ... (55 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/200.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/200.js` (54 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L4-L6` → after: `L4-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/200.js#L4-L12) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/200.js#L4-L6)

```diff
-   11505: (rr, Wr, or) => {
-     or.r(Wr), or.d(Wr, {
-       default: () => cW
+   40687: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => Yx,
+       g: () => dx,
+       h: () => Px,
+       i: () => ux,
+       l: () => hx,
+       n: () => Gx,
+       p: () => Sx
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L8-L49` → after: `L14-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/200.js#L14-L22) · [Before (L8-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/200.js#L8-L49)

```diff
-     var mr = or(1820),
-       xr = or(20),
-       Vr = or(6467),
-       Zr = or(68),
-       dr = or(1725);
-     var Rr = or(2321),
-       gr = or(1806),
-       Xr = or(1604),
-       nr = or(1329),
-       Sr = or(11511),
-       Er = or(11519),
-       Br = or(11522),
-       Nr = or(2713),
-       Ur = or(684),
-       zr = or(1270),
-       Dr = or(1327),
- ... (26 more removed lines; see GitHub link above)
+     var Kx = Hx(37471),
+       rx = Hx(4058),
+       vx = Hx(4066),
+       Bx = Hx(11376),
+       ox = Hx(1766),
+       fx = Hx(40256),
+       cx = Hx(76),
+       Tx = Hx(89),
+       px = Hx(1482);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L52-L54` → after: `L25-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L25-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/200.js#L25-L28) · [Before (L52-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/200.js#L52-L54)

```diff
-       (0, Zr.useEffect)((() => {
-         Hr.f.skipPlayWait()
-       }), [])
+       var xx;
+       return (0, ox.j)(rx.i, (0, rx.C)()), (0, px.jsx)(px.Fragment, {
+         children: null === (xx = (0, rx.C)()) || void 0 === xx ? void 0 : xx.content
+       })
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L59-L60` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/200.js#L34) · [Before (L59-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/200.js#L59-L60)

```diff
-         onApply: Wr,
-         onSkip: or
+         show: Hx
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L62-L85` → after: `L36-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L36-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/200.js#L36-L44) · [Before (L62-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/200.js#L62-L85)

```diff
-       const {
-         t: mr
-       } = (0, nr.v)();
-       return Tr(), (0, ur.jsx)(Jr.j, {
-         icon: "download",
-         title: "customTexturePack:downloadTitle",
-         subtitle: (0, ur.jsxs)("div", {
-           className: "CustomTexturePackDownloaderSubtitleText",
-           children: [mr("customTexturePack:downloadPrompt"), (0, ur.jsx)("div", {
-             className: "CustomTexturePackDownloaderWarningText",
-             children: mr("customTexturePack:authorWarning")
-           }), (0, ur.jsx)("div", {
-             className: "CustomTexturePackDownloaderSecondaryText",
-             children: mr("customTexturePack:existingPackSaved")
-           })]
-         }),
- ... (8 more removed lines; see GitHub link above)
+       (0, ox.j)(rx.i, (0, rx.C)());
+       const fx = null === (Ex = (0, rx.C)()) || void 0 === Ex ? void 0 : Ex.menu;
+       return (0, cx.useEffect)((() => {
+         var xx;
+         Hx || (null === fx || void 0 === fx || null === (xx = fx.onClose) || void 0 === xx || xx.call(fx), (0, vx.s)())
+       }), [Hx, fx]), (0, cx.useEffect)((() => Hx ? (0, Bx.f)(vx.z, vx.f) : void 0), [Hx]), (0, px.jsx)(Kx.b, {
+         showing: Hx,
+         globallyUniqueKey: "clientGameMenu",
+         children: null === fx || void 0 === fx ? void 0 : fx.content
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L91-L92` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/200.js#L56) · [Before (L91-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/200.js#L91-L92)

```diff
-         onRetry: Wr,
-         onSkip: or
+         placement: Ex = "bottom"
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L94-L104` → after: `L58-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L58-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/200.js#L58-L63) · [Before (L94-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/200.js#L94-L104)

```diff
-       return Tr(), (0, ur.jsx)(Jr.j, {
-         icon: "face-worried",
-         title: "customTexturePack:errorTitle",
-         subtitle: "customTexturePack:checkFailed",
-         confirm: {
-           text: "general:tryAgain",
-           onClick: Wr
-         },
-         cancel: {
-           text: "customTexturePack:skip",
-           onClick: or
+       const Hx = (0, cx.useRef)(null);
+       return (0, cx.useLayoutEffect)((() => jx(Ex).claim(Hx.current)), [Ex]), (0, px.jsx)("div", {
+         ref: Hx,
+         id: `clientGameHud-${Ex}`,
+         style: {
+           display: "contents"
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L108-L122` → after: `L67-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L67-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/200.js#L67-L69) · [Before (L108-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/200.js#L108-L122)

```diff
-     async function yr(rr, Wr) {
-       let or = !1;
-       const mr = Xr.NotificationProvider.showCustomPopup({
-           body: Wr => rr((() => {
-             or = !0, Wr()
-           }), Wr),
-           disableExitButton: !0,
-           disablePressBackgroundToClose: !0
-         }),
-         xr = () => {
-           mr.tearDownNotification()
-         };
-       return null === Wr || void 0 === Wr || Wr.addEventListener("abort", xr, {
-         once: !0
-       }), await mr.getResult(), null === Wr || void 0 === Wr || Wr.removeEventListener("abort", xr), or && !(null !== Wr && void 0 !== Wr && Wr.aborted)
+ 
+     function Sx(xx) {
+       return (0, fx.i)(jx(xx))
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L126-L129` → after: `L83-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L83-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/200.js#L83-L92) · [Before (L126-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/200.js#L126-L129)

```diff
-       return yr(((rr, Wr) => (0, ur.jsx)(Yr, {
-         onApply: rr,
-         onSkip: Wr
-       })))
+       const xx = (0, fx.i)(Gx);
+       return (0, px.jsx)("div", {
+         className: "ClientGameTopCentre",
+         style: null === xx ? void 0 : {
+           "--top-hud-floor": `${xx}px`
+         },
+         children: (0, px.jsx)(Yx, {
+           placement: "topCentre"
+         })
+       })
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L131-L141` → after: `L94-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L94-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/200.js#L94-L100) · [Before (L131-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/200.js#L131-L141)

```diff
-     ir.failed = (rr, Wr) => {
-       return (0, Mr.g)(Wr) ? Promise.resolve(!1) : yr(((rr, Wr) => (0, ur.jsx)(sr, {
-         onRetry: rr,
-         onSkip: Wr
-       })), or);
-       var or
-     };
-     let Pr = {
-       wanted: !1
-     };
-     let jr = null;
+   },
+   37471: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       b: () => vx
+     });
+     var Kx = Hx(6418),
+       rx = Hx(6404);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L144-L159` → after: `L103-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L103-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/200.js#L103-L111) · [Before (L144-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/200.js#L144-L159)

```diff
-       rr.setGamePackConfirm(ir), jr = rr
-     }
-     var WW = or(1121),
-       oW = or(6038),
-       mW = or(6009),
-       xW = or(2164),
-       VW = or(11549),
-       ZW = or(2136),
-       dW = or(11555),
-       RW = or(2652),
-       gW = or(11561),
-       XW = or(5815);
-     class nW extends Error {
-       constructor() {
-         super("A later join started before matchmaking ahead could")
-       }
+       let {
+         children: Ex,
+         showing: Hx,
+         globallyUniqueKey: vx,
+         alwaysMountChildren: Bx = !1,
+         doGameplayStartStopOnShow: ox = !0,
+         keepsMovement: fx = !1
+       } = xx;
+       return (0, rx.b)(!0, Hx, vx, fx), (0, Kx.e)(ox, Hx), Hx || Bx ? Ex : null
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L161-L171` → after: `L113-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L113-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/200.js#L113-L138) · [Before (L161-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/200.js#L161-L171)

```diff
-     var SW = or(6544),
-       EW = or(11565),
-       BW = or(1443),
-       NW = or(2078),
-       UW = or(11572),
-       zW = or(1087),
-       DW = or(11574),
-       pW = or(1787),
-       KW = or(1106),
-       LW = or(2986),
-       lW = or(906);
+   },
+   37679: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       B: () => bx,
+       c: () => dx,
+       f: () => Sx,
+       g: () => jx,
+       h: () => Yx,
+       j: () => fx,
+       m: () => cx,
+       o: () => Tx,
+       q: () => px,
+       t: () => Gx,
+       u: () => ux,
+       v: () => ax,
+       z: () => hx
+ ... (10 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L173-L174` → after: `L140-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L140-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/200.js#L140-L159) · [Before (L173-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/200.js#L173-L174)

```diff
-     function QW() {
-       !(0, lW.e)("portrait_fov_v1") && (0, KW.g)() && ((0, lW.l)("portrait_fov_v1"), (0, LW.reportAbTestClick)("portrait_fov_v1", "portrait_fov.start"), (0, pW.flushClientAnalyticsEvents)())
+     function hx(xx) {
+       const [Ex] = (0, rx.d)(), [Hx, vx] = (0, Kx.useState)(!1);
+       return (0, Kx.useLayoutEffect)((() => {
+         if (!xx) return;
+         const Ex = document.querySelector(`.${cx}`),
+           Hx = document.querySelector(`.${Tx}`),
+           Kx = () => {
+             const Kx = xx.getBoundingClientRect(),
+               rx = Ex ? Ex.getBoundingClientRect().right : 0,
+               Bx = Hx ? Hx.getBoundingClientRect().left : window.innerWidth,
+               ox = Kx.left < rx + fx,
+               cx = Kx.right > Bx - fx;
+             vx(ox || cx)
+           };
+         Kx();
+         const rx = new ResizeObserver(Kx);
+ ... (4 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L176` → after: `L161-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L161-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/200.js#L161-L166) · [Before (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/200.js#L176)

```diff
-     var FW = or(1079);
+     const Px = `.InGameUi .${cx}`,
+       Zx = [Px, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
+       jx = `.InGameUi .${Tx}`,
+       Yx = `${jx} .${ox.d}`,
+       Sx = "cornerPushed",
+       dx = 1e3;
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L179-L181` → after: `L169-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L169-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/200.js#L169-L171) · [Before (L179-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/200.js#L179-L181)

```diff
-       let mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, br.h)();
-       const xr = (0, br.f)((0, cr.b)(rr, Wr), mr);
-       return void 0 === or ? xr : (0, cr.l)(xr, or)
+       for (const Kx of Hx) Ex.includes(Kx) || xx.observe(Kx);
+       for (const Kx of Ex) Hx.includes(Kx) || xx.unobserve(Kx);
+       return Hx
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L184-L185` → after: `L174-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L174-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/200.js#L174-L175) · [Before (L184-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/200.js#L184-L185)

```diff
-     function CW() {
-       Rr.gameBridge.send("setLookSensitivity", (0, DW.e)())
+     function ux(xx, Ex) {
+       return Rx(xx).some((xx => tx(xx, Ex)))
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L189-L195` → after: `L178-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L178-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/200.js#L178-L182) · [Before (L189-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/200.js#L189-L195)

```diff
-     function fW(rr) {
-       return Nr.d.setupDiscordLobby(rr, "classic").then((() => ({
-         next: "matchmake",
-         discordContext: rr
-       }))).catch((rr => (console.error("Failed to setup discord lobby", rr), {
-         next: "back"
-       })))
+     function ax(xx, Ex) {
+       return Rx(xx).some((xx => {
+         var Hx;
+         return xx.getBoundingClientRect().bottom > Ex.top && 0 !== (null === (Hx = xx.closest(`.${ox.h}-exit`)) || void 0 === Hx ? void 0 : Hx.getBoundingClientRect().height) && tx(xx, Ex)
+       }))
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L199-L210` → after: `L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/200.js#L186) · [Before (L199-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/200.js#L199-L210)

```diff
-       switch (rr.next) {
-         case "joinWithContext":
-           return fW(rr.discordContext);
-         case "discordLogin":
-           return {
-             next: "discordLogin"
-           };
-         case "joinByName":
-           return {
-             next: "matchmake"
-           }
-       }
+       return Array.from(xx.querySelectorAll(`:scope > .${ox.h} .NotificationToast`))
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L213-L216` → after: `L189-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L189-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/200.js#L189-L192) · [Before (L213-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/200.js#L213-L216)

```diff
-     function OW(rr) {
-       if (null === rr || void 0 === rr || !rr.isError()) return !1;
-       const Wr = rr.asError();
-       return Wr.code === Ur.m.REQUEST_TO_MATCHMAKING && !(0, NW.e)(Wr.debugResult.error)
+     function tx(xx, Ex) {
+       const Hx = xx.getBoundingClientRect(),
+         Kx = new DOMMatrixReadOnly(getComputedStyle(xx).transform).m41;
+       return Hx.width > 0 && Ex.left < Hx.right - Kx + fx && Ex.right > Hx.left - Kx - fx
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L220-L283` → after: `L201-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L201-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/200.js#L201-L207) · [Before (L220-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/200.js#L220-L283)

```diff
-       return !0 === (null === rr || void 0 === rr ? void 0 : rr.isError()) && !0 === rr.asError().debugResult.serverWaitEnded
-     }
-     async function hW(rr, Wr, or, mr) {
-       const Zr = (0, SW.G)(Wr);
-       async function dr(rr, Wr, or, dr) {
-         if (dr.aborted) return null;
-         null === xr.d.get("gameEntrySource") && (0, xr.o)("directPlayUrl"), (0, qr.loadWasmPlay)().catch((() => {})), xr.d.set({
-           gameState: "findingLobby"
-         }), pr.l.Un("loadingScreenState", "loadingPage:findingLobby");
-         const gr = await zr.userContextManager.getCurrentUserContext();
-         gr.playerHasRank("admin") || Rr.gameBridge.send("setRequestedReview", null), Rr.gameBridge.send("setRequestedGame", {
-           gameNameWithVariation: Wr,
-           discordContext: rr instanceof tr.i ? rr.getSerialisableParams() : null
-         });
-         const Xr = Hr.f.playInputAt();
-         (0, xW.i)(null !== Xr && void 0 !== Xr ? Xr : performance.now()), mr.fromTap = null !== Xr, mr.mark("phase_join_started");
- ... (48 more removed lines; see GitHub link above)
+       let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xx,
+         Hx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+         rx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       const [ox, cx] = (0, Kx.useState)(Ax), Tx = (0, Kx.useRef)(null);
+       return (0, Kx.useLayoutEffect)((() => {
+         if (!xx) return;
+         const Kx = new ResizeObserver((() => {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L298-L325` → after: `L222-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L222-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/200.js#L222-L225) · [Before (L298-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/200.js#L298-L325)

```diff
-     function cW() {
-       const {
-         t: rr
-       } = (0, nr.v)(), Wr = (0, gr.useNavigatePreserveSearch)(), or = (0, mr.n)(), Nr = (0, mr.q)(), Dr = (0, Zr.useRef)({
-         t: rr,
-         navigate: Wr
-       });
-       Dr.current = {
-         t: rr,
-         navigate: Wr
-       };
-       const cr = (0, Zr.useRef)("");
-       cr.current = or.pathname + or.search;
-       const {
-         gameState: tr,
-         clientEscMenuOptions: Ir
- ... (12 more removed lines; see GitHub link above)
+         function ax(xx) {
+           var Hx, Kx;
+           const rx = null !== (Hx = null === Ex || void 0 === Ex || null === (Kx = Ex.offsetParent) || void 0 === Kx ? void 0 : Kx.getBoundingClientRect().top) && void 0 !== Hx ? Hx : 0;
+           return Math.ceil(xx + fx / 2) - Math.round(rx)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L327-L542` → after: `L227-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L227-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/200.js#L227-L251) · [Before (L327-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/200.js#L327-L542)

```diff
-       }), []), (0, Zr.useEffect)((() => {
-         var rr, Wr, mr, Zr;
-         const dr = Tr.current;
-         Tr.current = !1;
-         const {
-           t: nr,
-           navigate: Cr
-         } = Dr.current, Ar = (0, WW.n)(Nr, or.search);
-         if (Nr.lobbyName && !new URLSearchParams(or.search).has("lobby")) return void Cr(aW(Ar.gameNameWithVariation, Ar.lobbyName, Ar.review), {
-           replace: !0
-         });
-         let tr = Promise.resolve({
-           next: "matchmake"
-         });
-         const Ir = (0, WW.d)(or.pathname, Ar.lobbyName, xr.d.get("discordContext"));
-         if (or.pathname === WW.c) {
- ... (200 more removed lines; see GitHub link above)
+ 
+         function Rx() {
+           var Ex;
+           const vx = xx.getBoundingClientRect(),
+             Bx = Math.ceil(vx.bottom),
+             cx = function() {
+               var xx, Ex;
+               const Hx = Zx.map((xx => document.querySelector(xx))).filter((xx => null !== xx));
+               hx = rx ? document.querySelector(Yx) : null;
+               const vx = null === (xx = hx) || void 0 === xx ? void 0 : xx.closest(jx),
+                 Bx = null === (Ex = hx) || void 0 === Ex ? void 0 : Ex.closest(`.${px}`);
+               return ox = Gx(Kx, ox, hx && vx && Bx ? [...Hx, hx, vx, Bx] : Hx), Hx
+             }(),
+             Tx = function(xx) {
+               if (!hx) return null;
+               const Ex = hx.getBoundingClientRect();
+ ... (9 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L544-L557` → after: `L253-L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L253-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/200.js#L253-L256) · [Before (L544-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/200.js#L544-L557)

```diff
-       }), [Nr, or.search, or.pathname, Yr]), (0, Zr.useEffect)((() => {
-         const rr = "inGame" === tr && (0, Ar.k)();
-         Ir.disableFullscreen && (0, Cr.h)() ? (0, Cr.n)() : Ir.disableFullscreen || !(0, Cr.k)() || rr || (0, Cr.x)({
-           automatic: !0
-         })
-       }), [tr, Ir]), (0, Zr.useEffect)((() => {
-         "inGame" === tr && CW()
-       }), [tr, Ir]), (0, Zr.useEffect)((() => {
-         if ("inGame" !== tr) return;
-         const rr = (0, zW.v)(CW),
-           Wr = (0, pr.m)("appManagerUpdated|isTouchScreen", CW),
-           or = ((0, zW.r)() && QW(), (0, zW.v)((rr => {
-             rr && QW()
-           })));
+         Tx.current = Rx;
+         const tx = setInterval(Rx, dx);
+         Rx(), window.addEventListener("resize", Rx);
+         const Ax = (0, Bx.p)(vx.h, Rx);
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L559-L579` → after: `L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/200.js#L258) · [Before (L559-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/200.js#L559-L579)

```diff
-           rr(), Wr(), or()
-         }
-       }), [tr]), (0, Zr.useEffect)((() => {
-         "inGame" !== tr && xr.d.set({
-           openInGameMenuName: null
-         })
-       }), [tr]);
-       const yr = function(rr) {
-         const Wr = (0, xr.l)(rr),
-           [or, mr] = (0, Zr.useState)(0),
-           [Vr, Rr] = (0, Zr.useState)(!1);
-         (0, dr.e)("gameJoined", (() => {
-           (0, xr.l)(xr.d.get("gameState")) && (mr((rr => rr + 1)), Rr(!0))
-         })), (0, Zr.useEffect)((() => {
-           Wr || Rr(!1)
-         }), [Wr]);
- ... (5 more removed lines; see GitHub link above)
+           Tx.current = null, Kx.disconnect(), clearInterval(tx), window.removeEventListener("resize", Rx), Ax()
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L581-L586` → after: `L260-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L260-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/200.js#L260-L263) · [Before (L581-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/200.js#L581-L586)

```diff
-       }(tr);
-       return (0, ur.jsx)(ur.Fragment, {
-         children: yr.mounted && (0, ur.jsx)(Vr.InGameUi, {
-           shown: yr.shown
-         }, yr.key)
-       })
+       }), [xx, Ex, Hx, rx]), (0, Kx.useLayoutEffect)((() => {
+         var xx;
+         null === (xx = Tx.current) || void 0 === xx || xx.call(Tx)
+       }), [ox.top, ox.belowToasts]), ox
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L589` → after: `L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/200.js#L266) · [Before (L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/200.js#L589)

```diff
-   11522: (rr, Wr, or) => {
+   11376: (xx, Ex, Hx) => {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L591` → after: `L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/200.js#L268) · [Before (L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/200.js#L591)

```diff
-       c: () => Ur,
+       b: () => vx,
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L594-L663` → after: `L271-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L271-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/200.js#L271-L283) · [Before (L594-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/200.js#L594-L663)

```diff
-     var mr = or(684),
-       xr = or(860),
-       Vr = or(707),
-       Zr = or(1224),
-       dr = or(400),
-       Rr = or(2321),
-       gr = or(2735),
-       Xr = or(1793),
-       nr = or(1604),
-       Sr = or(1270),
-       Er = or(11519),
-       Br = or(1806),
-       Nr = or(1839);
- 
-     function Ur(rr, Wr) {
-       const or = !0 === Wr.debugResult.gameRefused,
- ... (54 more removed lines; see GitHub link above)
+     let Kx = null;
+     const rx = function(xx) {
+         const Ex = {
+           cycle: xx,
+           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
+         };
+         return Kx = Ex, () => {
+           Kx === Ex && (Kx = null)
+         }
+       },
+       vx = () => {
+         var xx;
+         return null !== (xx = Kx) && void 0 !== xx && xx.canCycle() ? Kx.cycle : null
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L677` → after: `L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/200.js#L286) · [Before (L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/200.js#L677)

```diff
-   11529: (rr, Wr, or) => {
+   64141: (xx, Ex, Hx) => {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L679` → after: `L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/200.js#L288) · [Before (L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/200.js#L679)

```diff
-       d: () => Nr,
+       c: () => fx,
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L681-L682` → after: `L290-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L290-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/200.js#L290-L294) · [Before (L681-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/200.js#L681-L682)

```diff
-       h: () => Er,
-       j: () => Sr
+       i: () => ox,
+       l: () => cx,
+       m: () => px,
+       n: () => hx,
+       o: () => Tx
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L684-L694` → after: `L296-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L296-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/200.js#L296-L298) · [Before (L684-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/200.js#L684-L694)

```diff
-     const mr = {
-       reason: "matchNotKept"
-     };
-     const xr = "replays/m/",
-       Vr = "A-Za-z0-9_",
-       Zr = new RegExp(`^${xr.replace(/\//g,"\\/")}\\d{8}\\/[${Vr}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
-     var dr = or(684),
-       Rr = or(1793),
-       gr = or(113),
-       Xr = or(1270),
-       nr = or(11536);
+     const Kx = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
+       rx = [0, 1, 2, 0, 2, 3],
+       vx = [4, 5];
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L696-L700` → after: `L300-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L300-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/200.js#L300-L301) · [Before (L696-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/200.js#L696-L700)

```diff
-     function Sr() {
-       const rr = gr.currentUrl.getSearchParam(gr.MATCH_REPLAY_PARAM);
-       return null === rr ? null : (gr.currentUrl.removeSearchParam(gr.MATCH_REPLAY_PARAM), function(rr) {
-         return "string" === typeof rr && Zr.test(rr)
-       }(rr) ? rr : null)
+     function Bx(xx, Ex, Hx, Kx, rx) {
+       for (let Bx = 0; Bx < 6; Bx++) vx.includes(Bx) === rx && Px(xx, Ex, Hx, Kx, Bx)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L703-L704` → after: `L304-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L304-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/200.js#L304-L305) · [Before (L703-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/200.js#L703-L704)

```diff
-     function Er() {
-       return gr.currentUrl.getSearchParam(gr.MATCH_REPLAY_PARAM)
+     function ox(xx, Ex, Hx, Kx) {
+       for (let rx = 0; rx < 6; rx++) Px(xx, Ex, Hx, Kx, rx)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L707-L719` → after: `L308-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L308-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/200.js#L308-L316) · [Before (L707-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/200.js#L707-L719)

```diff
-     function Br(rr) {
-       let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Er();
-       if (null === Wr) return rr;
-       const or = new URL(rr, window.location.origin);
-       return or.searchParams.set(gr.MATCH_REPLAY_PARAM, Wr), or.pathname + or.search + or.hash
-     }
-     async function Nr(rr) {
-       (0, nr.g)(nr.c.matchDownloading);
-       try {
-         return {
-           bytes: await Rr.e.getMatchReplay(await Xr.userContextManager.getCurrentUserContext(), rr),
-           source: {
-             fileName: rr.slice(rr.lastIndexOf("/") + 1)
+     function fx(xx, Ex, Hx, Kx, rx) {
+       for (let vx = 0; vx < 3; vx++) {
+         const [Bx, fx] = [(vx + 1) % 3, (vx + 2) % 3];
+         for (const cx of [-1, 1])
+           for (const Tx of [-1, 1]) {
+             const px = [Hx[0], Hx[1], Hx[2]];
+             px[Bx] += cx * Kx[Bx] / 2, px[fx] += Tx * Kx[fx] / 2;
+             const hx = [rx, rx, rx];
+             hx[vx] = Kx[vx] + rx, ox(xx, Ex, px, hx)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L854-L855` → after: `L321-L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L321-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/200.js#L321-L337) · [Before (L854-L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/200.js#L854-L855)

```diff
-     function Rr(rr) {
-       return rr instanceof Error && dr.has(rr.message) ? rr.message : void 0
+     function cx(xx, Ex, Hx, vx, Bx) {
+       for (let ox = 0; ox < 6; ox++)
+         for (const fx of [0, 1]) {
+           const [cx, Tx, px] = [fx + 2, fx + 1, (fx + 3) % 4], hx = xx.length / 3;
+           for (const [Ex, rx] of [
+               [fx, Tx],
+               [cx, Tx],
+               [cx, px],
+               [fx, px]
+             ])
+             for (let fx = 0; fx < 3; fx++) {
+               const cx = Kx[3 * (4 * ox + Ex) + fx],
+                 Tx = Kx[3 * (4 * ox + rx) + fx];
+               xx.push((cx + (Tx - cx) * Bx) * vx / 2 + Hx[fx])
+             }
+           for (const xx of rx) Ex.push(hx + xx)
+ ... (1 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L858-L859` → after: `L340-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L340-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/200.js#L340-L354) · [Before (L858-L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/200.js#L858-L859)

```diff
-     function gr(rr) {
-       mr.l.Un("hideBottomMessage", rr.text)
+     function Tx(xx, Ex, Hx) {
+       const Kx = [Ex[0] - xx[0], Ex[1] - xx[1], Ex[2] - xx[2]],
+         rx = [(xx[0] + Ex[0]) / 2, (xx[1] + Ex[1]) / 2, (xx[2] + Ex[2]) / 2],
+         vx = [];
+       for (let Bx = 0; Bx < 3; Bx++) {
+         const ox = (Bx + 1) % 3,
+           fx = (Bx + 2) % 3;
+         for (const cx of [xx[ox], Ex[ox]])
+           for (const Tx of [xx[fx], Ex[fx]]) {
+             const xx = [0, 0, 0],
+               Ex = [Hx, Hx, Hx];
+             xx[Bx] = rx[Bx], Ex[Bx] = Kx[Bx] + Hx, xx[ox] = cx, xx[fx] = Tx, vx.push([xx, Ex])
+           }
+       }
+       return vx
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L862-L869` → after: `L357-L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L357-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/200.js#L357-L382) · [Before (L862-L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/200.js#L862-L869)

```diff
-     function Xr(rr) {
-       var Wr;
-       const or = null !== (Wr = rr.timeoutMs) && void 0 !== Wr ? Wr : "Error" === rr.type ? xr : Vr;
-       mr.l.Un("showBottomMessage", {
-         message: rr.text,
-         timeoutLength: or,
-         type: rr.type
-       })
+     function px(xx, Ex, Hx) {
+       const Kx = Ex[0][0],
+         rx = [],
+         vx = [];
+       for (const [Bx, fx] of Ex) ox(rx, vx, [Bx[0] - Kx[0], Bx[1] - Kx[1], Bx[2] - Kx[2]], fx);
+       return xx.createGameMesh({
+         positions: rx,
+         indices: vx
+       }, Hx, Kx)
+     }
+ 
+     function hx(xx, Ex, Hx, Kx) {
+       const rx = [],
+         vx = [];
+       for (const [Bx, fx, cx, Tx, px, hx] of Ex) ox(rx, vx, [Tx + .5, px + .5, hx + .5], [Bx, fx, cx]);
+       return xx.createGameMesh({
+ ... (10 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L872` → after: `L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/200.js#L385) · [Before (L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/200.js#L872)

```diff
-   11572: (rr, Wr, or) => {
+   64291: (xx, Ex, Hx) => {
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L874-L877` → after: `L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/200.js#L387) · [Before (L874-L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/200.js#L874-L877)

```diff
-       e: () => Rr,
-       f: () => Zr,
-       h: () => dr,
-       j: () => Vr
+       c: () => ox
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L879-L885` → after: `L389-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L389-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/200.js#L389-L395) · [Before (L879-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/200.js#L879-L885)

```diff
-     let mr = Promise.resolve(),
-       xr = !1;
- 
-     function Vr(rr) {
-       mr = rr, xr = !1;
-       const Wr = () => {
-         mr === rr && (xr = !1)
+     var Kx = Hx(64284);
+     const rx = 5,
+       vx = [0, 0, 0],
+       Bx = {
+         x: 0,
+         y: 0,
+         distSq: 0
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L890-L899` → after: `L398-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L398-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/200.js#L398-L404) · [Before (L890-L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/200.js#L890-L899)

```diff
-     function Zr() {
-       return mr
-     }
- 
-     function dr() {
-       xr = !0
-     }
- 
-     function Rr() {
-       return xr
+     function ox(xx, Ex, Hx, ox, fx, cx) {
+       let [Tx, px, hx] = ox;
+       const Px = (Tx + .5 - Hx[0]) ** 2 + (px - Hx[1]) ** 2 + (hx + .5 - Hx[2]) ** 2;
+       let Zx = null;
+       Px <= cx ** 2 && (vx[0] = Tx + .5, vx[1] = px + fx, vx[2] = hx + .5, Zx = Ex.projectWorldPosToViewport(vx));
+       const jx = null !== Zx && Zx.x > -rx && Zx.x < 100 + rx && Zx.y > -rx && Zx.y < 100 + rx;
+       return (0, Kx.d)(xx, !jx), jx ? (Bx.x = Zx.x, Bx.y = Zx.y, Bx.distSq = Px, Bx) : null
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L902` → after: `L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/200.js#L407) · [Before (L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/200.js#L902)

```diff
-   11519: (rr, Wr, or) => {
+   40256: (xx, Ex, Hx) => {
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L904-L910` → after: `L409-L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L409-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/200.js#L409-L410) · [Before (L904-L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/200.js#L904-L910)

```diff
-       d: () => Vr,
-       f: () => Rr,
-       j: () => Zr,
-       l: () => Xr,
-       p: () => nr,
-       t: () => Er,
-       v: () => Sr
+       e: () => rx,
+       i: () => vx
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L912-L935` → after: `L412-L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L412-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/200.js#L412-L435) · [Before (L912-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/200.js#L912-L935)

```diff
-     var mr = or(860),
-       xr = or(6364);
- 
-     function Vr(rr) {
-       return Zr(rr) === mr.b.gameOrPluginOnPlayerAuthRejected.code
-     }
- 
-     function Zr(rr) {
-       return "object" === typeof rr && null !== rr ? rr.code : void 0
-     }
-     const dr = new Set([mr.b.failedConnectionArgs.code, mr.b.failedConnectionArgs2.code, mr.b.failedConnectionArgs4.code, mr.b.failedConnectionArgs5.code]);
- 
-     function Rr(rr) {
-       return "refused" === (null === rr || void 0 === rr ? void 0 : rr.at) && dr.has(rr.code)
-     }
-     let gr = 0;
- ... (8 more removed lines; see GitHub link above)
+     var Kx = Hx(76);
+     class rx {
+       constructor() {
+         this.value = null, this.listeners = new Set
+       }
+       set(xx) {
+         if (xx !== this.value) {
+           this.value = xx;
+           for (const xx of this.listeners) xx()
+         }
+       }
+       claim(xx) {
+         return this.set(xx), () => {
+           this.value === xx && this.set(null)
+         }
+       }
+ ... (8 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L939-L945` → after: `L439-L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L439-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/200.js#L439-L442) · [Before (L939-L945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/200.js#L939-L945)

```diff
-       return "notWhitelisted" === rr ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
-     }
-     const Er = {
-       private: "customLobby:cantJoinPrivate",
-       notWhitelisted: "customLobby:cantJoinNotWhitelisted",
-       banned: "customLobby:cantJoinBanned",
-       adminLocked: "customLobby:cantJoinAdminLocked"
+       const [Ex, Hx] = (0, Kx.useState)((() => xx.get()));
+       return (0, Kx.useEffect)((() => (Hx(xx.get()), xx.subscribe((() => {
+         Hx(xx.get())
+       })))), [xx]), Ex
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L948-L961` → after: `L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/200.js#L445) · [Before (L948-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/200.js#L948-L961)

```diff
-   11574: (rr, Wr, or) => {
-     or.d(Wr, {
-       e: () => Zr
-     });
-     var mr = or(20),
-       xr = or(1087),
-       Vr = or(103);
- 
-     function Zr() {
-       const rr = mr.d.get("clientEscMenuOptions");
-       return mr.d.get("isTouchScreen") || (0, Vr.isMobile)() ? (0, xr.s)(rr) : rr.mouseSensitivity
-     }
-   },
-   11511: (rr, Wr, or) => {
+   64284: (xx, Ex, Hx) => {
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L964` → after: `L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/200.js#L448) · [Before (L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/200.js#L964)

```diff
-       c: () => Rr
+       d: () => vx
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L966-L985` → after: `L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/200.js#L450) · [Before (L966-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/200.js#L966-L985)

```diff
-     var mr = or(423);
- 
-     function xr(rr) {
-       if (!rr.startsWith("{")) return rr;
-       let Wr;
-       try {
-         Wr = JSON.parse(rr)
-       } catch {
-         return rr
-       }
-       return function(rr) {
-         if (null === (0, mr.$d)(rr)) return !1;
-         const {
-           params: Wr
-         } = rr;
-         return void 0 === Wr || "object" === typeof Wr && null !== Wr && Object.values(Wr).every((rr => "string" === typeof rr))
- ... (4 more removed lines; see GitHub link above)
+     const Kx = new WeakMap;
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L988` → after: `L453-L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L453-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/200.js#L453-L458) · [Before (L988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/200.js#L988)

```diff
-       return (0, Vr.s)(Zr.h.get().getCurrentLanguageCode(), rr.translationKey, rr.params)
+       let Ex = Kx.get(xx);
+       return Ex || (Ex = {
+         hidden: xx.hidden,
+         x: NaN,
+         y: NaN
+       }, Kx.set(xx, Ex)), Ex
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L991` → after: `L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/200.js#L461) · [Before (L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/200.js#L991)

```diff
-     function Rr(rr) {
+     function vx(xx, Ex) {
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L993` → after: `L463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/200.js#L463) · [Before (L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/200.js#L993)

```diff
-       return "string" === typeof Wr ? Wr : dr(Wr)
+       Hx.hidden !== Ex && (Hx.hidden = Ex, xx.hidden = Ex)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L996` → after: `L466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/200.js#L466) · [Before (L996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/200.js#L996)

```diff
-     function gr(rr) {
+     function Bx(xx, Ex, Hx) {
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/200.js` (Changed code · before: `L998-L1003` → after: `L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43cR468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-78841c12ef2e5c18d19f16a4c227efcf7a7538571a581645e1d254fc3cf5e43c) · [After (L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/200.js#L468) · [Before (L998-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/200.js#L998-L1003)

```diff
-       return "string" === typeof Wr ? Wr : dr({
-         translationKey: "moderation:kicked",
-         params: {
-           reason: dr(Wr)
-         }
-       })
+       Kx.x === Ex && Kx.y === Hx || (Kx.x = Ex, Kx.y = Hx, xx.style.translate = `${Ex}vw ${Hx}vh`)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/201.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/201.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8)

#### 1. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/201.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/201.js#L4-L6)

```diff
-   37536: (rr, Wr, or) => {
-     or.d(Wr, {
-       e: () => cr,
+   40687: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => Yx,
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L8-L112` → after: `L8-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L8-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/201.js#L8-L22) · [Before (L8-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/201.js#L8-L112)

```diff
-       k: () => tr,
-       n: () => Gr
-     });
-     var mr = or(68),
-       xr = or(412),
-       Vr = or(3951),
-       Zr = or(1733),
-       dr = or(1644),
-       Rr = or(1329),
-       gr = or(20),
-       Xr = or(37543),
-       nr = or(37548),
-       Sr = or(37586);
-     const Er = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];
- 
-     function Br(rr, Wr) {
- ... (89 more removed lines; see GitHub link above)
+       h: () => Px,
+       i: () => ux,
+       l: () => hx,
+       n: () => Gx,
+       p: () => Sx
+     });
+     var Kx = Hx(37471),
+       rx = Hx(4058),
+       vx = Hx(4066),
+       Bx = Hx(11376),
+       ox = Hx(1766),
+       fx = Hx(40256),
+       cx = Hx(76),
+       Tx = Hx(89),
+       px = Hx(1482);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L115-L133` → after: `L25-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L25-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/201.js#L25-L80) · [Before (L115-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/201.js#L115-L133)

```diff
-       const rr = Gr(),
-         Wr = function() {
-           const [rr, Wr] = (0, mr.useState)(fr);
-           return (0, mr.useEffect)((() => {
-             const rr = () => {
-               Wr(fr)
-             };
-             return wr.add(rr), rr(), () => {
-               wr.delete(rr)
-             }
-           }), []), rr
-         }(),
-         or = (0, Nr.i)(),
-         xr = (0, Xr.c)(),
-         {
-           isUiHidden: Vr
- ... (3 more removed lines; see GitHub link above)
+       var xx;
+       return (0, ox.j)(rx.i, (0, rx.C)()), (0, px.jsx)(px.Fragment, {
+         children: null === (xx = (0, rx.C)()) || void 0 === xx ? void 0 : xx.content
+       })
+     }
+ 
+     function Px(xx) {
+       var Ex;
+       let {
+         show: Hx
+       } = xx;
+       (0, ox.j)(rx.i, (0, rx.C)());
+       const fx = null === (Ex = (0, rx.C)()) || void 0 === Ex ? void 0 : Ex.menu;
+       return (0, cx.useEffect)((() => {
+         var xx;
+         Hx || (null === fx || void 0 === fx || null === (xx = fx.onClose) || void 0 === xx || xx.call(fx), (0, vx.s)())
+ ... (40 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L136-L149` → after: `L83-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L83-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/201.js#L83-L88) · [Before (L136-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/201.js#L136-L149)

```diff
-       const {
-         isTouchScreen: rr,
-         openEverythingMenuName: Wr
-       } = (0, gr.s)(["isTouchScreen", "openEverythingMenuName"]);
-       return !rr && null !== Wr && Wr !== xr.o.SHOP
-     }
-     const cr = (0, mr.memo)((function() {
-       const rr = kr(),
-         Wr = hr(),
-         or = null !== rr && !Wr,
-         xr = (0, mr.useRef)(null);
-       return Cr(xr, or), or ? (0, Ar.jsx)("div", {
-         ref: xr,
-         className: "MatchReplayCardStandalone",
+       const xx = (0, fx.i)(Gx);
+       return (0, px.jsx)("div", {
+         className: "ClientGameTopCentre",
+         style: null === xx ? void 0 : {
+           "--top-hud-floor": `${xx}px`
+         },
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L151-L155` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/201.js#L90) · [Before (L151-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/201.js#L151-L155)

```diff
-           offer: rr,
-           escHint: !0,
-           close: () => {
-             Or(rr.key)
-           }
+           placement: "topCentre"
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L157-L305` → after: `L92-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L92-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/201.js#L92-L95) · [Before (L157-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/201.js#L157-L305)

```diff
-       }) : null
-     }));
- 
-     function br() {
-       const rr = kr(),
-         Wr = hr(),
-         {
-           crosshairGameView: or
-         } = (0, gr.s)(["crosshairGameView"]);
-       return null === rr || !Wr || or ? null : (0, Ar.jsx)("div", {
-         className: "MatchReplayMenuRow",
-         children: (0, Ar.jsx)(tr, {
-           offer: rr,
-           close: () => {
-             Or(rr.key)
-           }
- ... (133 more removed lines; see GitHub link above)
+       })
+     }
+   },
+   37471: (xx, Ex, Hx) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L309-L700` → after: `L99-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/201.js#L99-L100) · [Before (L309-L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/201.js#L309-L700)

```diff
-     var mr = or(37571);
- 
-     function xr() {
-       return (0, mr.h)("Leave current game and play recording?")
-     }
-   },
-   37586: (rr, Wr, or) => {
-     or.d(Wr, {
-       c: () => Vr,
-       e: () => dr,
-       g: () => Zr
-     });
-     var mr = or(1604),
-       xr = or(11536);
-     const Vr = "Failed to load recording";
- 
- ... (376 more removed lines; see GitHub link above)
+     var Kx = Hx(6418),
+       rx = Hx(6404);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L711-L718` → after: `L111-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L111-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/201.js#L111-L258) · [Before (L711-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/201.js#L711-L718)

```diff
-       return (0, xr.b)(!0, or, Vr, Rr), (0, mr.d)(dr, or), or || Zr ? Wr : null
-     }
-   },
-   37595: (rr, Wr, or) => {
-     or.d(Wr, {
-       A: () => Lr,
-       E: () => Sr,
-       G: () => ar,
+       return (0, rx.b)(!0, Hx, vx, fx), (0, Kx.e)(ox, Hx), Hx || Bx ? Ex : null
+     }
+   },
+   11376: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       b: () => vx,
+       f: () => rx
+     });
+     let Kx = null;
+     const rx = function(xx) {
+         const Ex = {
+           cycle: xx,
+           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
+         };
+         return Kx = Ex, () => {
+           Kx === Ex && (Kx = null)
+ ... (132 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/201.js` (Changed code · before: `L928-L977` → after: `L262-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c3b44b83efe17e1f55a6dd50c2d62f55a57aadb51b6e018c596d2d02f43548a8) · [After (L262-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/201.js#L262-L292) · [Before (L928-L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/201.js#L928-L977)

```diff
-     let mr = "/";
- 
-     function xr(rr) {
-       mr = rr
-     }
- 
-     function Vr() {
-       return mr
-     }
-     let Zr = !1;
-     async function dr(rr, Wr) {
-       if (!Zr) {
-         Zr = !0;
-         try {
-           const [{
-             reloadBloxd: mr
- ... (34 more removed lines; see GitHub link above)
+     var Kx = Hx(76);
+     class rx {
+       constructor() {
+         this.value = null, this.listeners = new Set
+       }
+       set(xx) {
+         if (xx !== this.value) {
+           this.value = xx;
+           for (const xx of this.listeners) xx()
+         }
+       }
+       claim(xx) {
+         return this.set(xx), () => {
+           this.value === xx && this.set(null)
+         }
+       }
+ ... (15 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/202.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/202.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783)

#### 1. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/202.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/202.js#L4)

```diff
-   11549: (rr, Wr, or) => {
+   11451: (xx, Ex, Hx) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/202.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/202.js#L6-L7)

```diff
-       d: () => Vr,
-       f: () => dr
+       e: () => Bx
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L9-L46` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/202.js#L8-L10) · [Before (L9-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/202.js#L9-L46)

```diff
-     var mr = or(852),
-       xr = or(1981);
-     class Vr {
-       constructor() {
-         this.marks = new Map, this.asks = new Map, this.fromTap = !1
-       }
-       mark(rr) {
-         let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
-         this.marks.has(rr) || this.marks.set(rr, Wr)
-       }
-       markAnswer(rr, Wr) {
-         this.mark("ahead" === rr ? "phase_ahead_answered" : "phase_own_answered", Wr.at);
-         const or = "ahead" === rr ? "phase_ahead_arrived" : "phase_own_arrived";
-         void 0 === Wr.askedAt || this.asks.has(or) || this.asks.set(or, {
-           sentAtMs: Wr.askedAt,
-           readAtMs: Wr.at
- ... (22 more removed lines; see GitHub link above)
+     var Kx = Hx(11457),
+       rx = Hx(735),
+       vx = Hx(799);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L49` → after: `L13-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L13-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/202.js#L13-L22) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/202.js#L49)

```diff
-       Zr.mark(rr)
+       var Ex, Hx;
+       if ((0, rx.F)(xx)) return !0;
+       const Bx = null !== (Ex = null === (Hx = vx.siteUsedData[vx.siteUsed]) || void 0 === Hx ? void 0 : Hx.adConfig.showRewardedAds) && void 0 !== Ex && Ex;
+       for (const rx in xx) {
+         const Ex = xx[rx];
+         if (null !== Ex && void 0 !== Ex && Ex.items)
+           for (const xx in Ex.items)
+             if ((0, Kx.m)(Ex.items[xx], Bx)) return !1
+       }
+       return !0
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L52` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/202.js#L25) · [Before (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/202.js#L52)

```diff
-   11543: (rr, Wr, or) => {
+   63994: (xx, Ex, Hx) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L54-L57` → after: `L27-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L27-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/202.js#L27-L29) · [Before (L54-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/202.js#L54-L57)

```diff
-       importClientLoad: () => nr,
-       loadWasmPlay: () => Br,
-       loadWasmPlayAhead: () => Nr,
-       loadWasmPreviews: () => Ur
+       getClientGameLeaderboardKey: () => Kx.w,
+       getClientGameMapKey: () => Kx.x,
+       shopIsEmpty: () => rx.e
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L59-L69` → after: `L31-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L31-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/202.js#L31-L36) · [Before (L59-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/202.js#L59-L69)

```diff
-     var mr = or(5505),
-       xr = or(2902),
-       Vr = or(2654),
-       Zr = or(6430),
-       dr = or(4717),
-       Rr = or(6469),
-       gr = or(11549);
-     let Xr = null;
- 
-     function nr() {
-       return Promise.all([or.e(104), or.e(119), or.e(272), or.e(155), or.e(174), or.e(173), or.e(81)]).then((() => or(42006)))
+     var Kx = Hx(4058),
+       rx = Hx(11451)
+   },
+   11457: (xx, Ex, Hx) => {
+     function Kx(xx, Ex) {
+       return !xx.hidden && (Ex || !xx.isRewardedAd)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L72-L73` → after: `L39-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/202.js#L39-L40) · [Before (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/202.js#L72-L73)

```diff
-     function Sr() {
-       return Promise.all([or.e(100), or.e(104), or.e(119), or.e(272), or.e(155), or.e(174), or.e(251), or.e(173), or.e(103), or.e(275), or.e(282), or.e(123), or.e(310), or.e(88)]).then((() => or(42053)))
+     function rx(xx) {
+       return "object" === typeof xx ? xx.option : xx
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L76-L77` → after: `L43-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L43-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/202.js#L43-L50) · [Before (L76-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/202.js#L76-L77)

```diff
-     function Er() {
-       Promise.all([or.e(97), or.e(101), or.e(98), or.e(100), or.e(102), or.e(99), or.e(119), or.e(308), or.e(309), or.e(118), or.e(290), or.e(278), or.e(123), or.e(61)]).then((() => or(42239))).catch((() => {}))
+     function vx(xx, Ex) {
+       var Hx;
+       if ("dropdown" === (null === (Hx = xx.userInput) || void 0 === Hx ? void 0 : Hx.type) && "object" === typeof xx.userInput.dropdownOptions[0]) {
+         for (const Hx of xx.userInput.dropdownOptions)
+           if (rx(Hx) === Ex) return "object" === typeof Hx ? Hx.cost : xx.cost;
+         console.error("Didn't find matching option for dropdown item. Item:", xx, "input:", Ex)
+       }
+       return xx.cost
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L80-L90` → after: `L53-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L53-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/202.js#L53-L56) · [Before (L80-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/202.js#L80-L90)

```diff
-     function Br() {
-       return Zr.c.cancelDownloadForJoin(), (0, dr.d)(), (0, xr.d)(), (0, Rr.e)(), (0, Vr.f)(), Er(), nr().then((rr => {
-         let {
-           startJoinLoad: Wr
-         } = rr;
-         Wr()
-       }), (() => {})), Xr ??= Sr().then((rr => ((0, gr.f)("phase_chunk"), rr.startWasmPlay(), (0, gr.f)("phase_start"), rr.followPageUiPack((rr => {
-         mr.c.showGamePack(rr)
-       })), rr)), (rr => {
-         throw Xr = null, rr
-       })), Xr
+     function Bx(xx, Ex, Hx) {
+       var Kx;
+       const rx = null !== (Kx = Hx.excludedPlayers) && void 0 !== Kx ? Kx : [Ex];
+       return xx.filter((xx => !rx.includes(xx)))
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/202.js` (Changed code · before: `L92-L103` → after: `L58-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5731d0cd5279a118320f73d9ab46854f51725f86b2881ce2985421aebf523783) · [After (L58-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/202.js#L58-L63) · [Before (L92-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/202.js#L92-L103)

```diff
- 
-     function Nr() {
-       return Er(), or.e(149).then((() => or(42300))).catch((() => {})), Sr().then((() => {
-         (0, gr.f)("phase_chunk")
-       }))
-     }
- 
-     function Ur() {
-       return Sr().then((rr => {
-         rr.startWasmPreviews(), rr.prefetchWasmPreviews()
-       }))
-     }
+     Hx.d(Ex, {
+       c: () => vx,
+       f: () => rx,
+       j: () => Bx,
+       m: () => Kx
+     })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/203.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/203.js` (32 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/203.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/203.js#L2)

```diff
- export const ids = [202, 203];
+ export const ids = [203];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L4-L43` → after: `L4-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L4-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/203.js#L4-L28) · [Before (L4-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/203.js#L4-L43)

```diff
-   11549: (rr, Wr, or) => {
-     or.d(Wr, {
-       d: () => Vr,
-       f: () => dr
-     });
-     var mr = or(852),
-       xr = or(1981);
-     class Vr {
-       constructor() {
-         this.marks = new Map, this.asks = new Map, this.fromTap = !1
-       }
-       mark(rr) {
-         let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
-         this.marks.has(rr) || this.marks.set(rr, Wr)
-       }
-       markAnswer(rr, Wr) {
- ... (24 more removed lines; see GitHub link above)
+   43649: (xx, Ex, Hx) => {
+     var Kx = {
+       "./cape_cow_cream.png": 30732,
+       "./cape_cow_normal.png": 30737,
+       "./cape_creator_level1.png": 30742,
+       "./cape_creator_level2.png": 30750,
+       "./cape_creator_level3.png": 30758,
+       "./cape_gift.png": 30761,
+       "./cape_none.png": 30763,
+       "./cape_pig.png": 30768,
+       "./cape_sheep.png": 30770,
+       "./cape_super.png": 30777,
+       "./cape_super_inverted.png": 30784,
+       "./cape_youtuber.png": 30788
+     };
+ 
+ ... (9 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L49` → after: `L42-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L42-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/203.js#L42-L61) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/203.js#L49)

```diff
-       Zr.mark(rr)
+       const Ex = xx.particles;
+       return {
+         opts: {
+           texture: Ex.texture,
+           capacity: Ex.capacity,
+           minLifeTime: Ex.minLifeTime,
+           maxLifeTime: Ex.maxLifeTime,
+           minSize: Ex.minSize,
+           maxSize: Ex.maxSize,
+           minEmitPower: Ex.minEmitPower,
+           maxEmitPower: Ex.maxEmitPower,
+           emitRate: Ex.emitRate,
+           gravity: Kx(Ex.gravity),
+           dir1: Kx(Ex.dir1),
+           dir2: Kx(Ex.dir2),
+           colorGradients: Ex.colorGradients,
+ ... (4 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L52` → after: `L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/203.js#L228) · [Before (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/203.js#L52)

```diff
-   11561: (rr, Wr, or) => {
+   43621: (xx, Ex, Hx) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L55-L58` → after: `L231-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L231-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/203.js#L231-L233) · [Before (L55-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/203.js#L55-L58)

```diff
-       h: () => Vr,
-       k: () => dr,
-       n: () => Zr,
-       q: () => Rr
+       e: () => Tx,
+       f: () => cx,
+       h: () => hx
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L60-L61` → after: `L235-L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L235-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/203.js#L235-L434) · [Before (L60-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/203.js#L60-L61)

```diff
-     let mr = null,
-       xr = 0;
+     var Kx = Hx(142),
+       rx = Hx(3058),
+       vx = Hx(43624);
+     const Bx = {
+         hat: {
+           hat_0_0: 132,
+           hat_0_1: 132,
+           hat_0_2: 132,
+           hat_0_3: 132,
+           hat_0_4: 132,
+           hat_0_5: 132,
+           hat_0_6: 132,
+           hat_13_0: 147,
+           hat_13_1: 147,
+           hat_13_2: 147,
+           hat_13_3: 147,
+ ... (184 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L64` → after: `L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/203.js#L437) · [Before (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/203.js#L64)

```diff
-       return `${Wr}\n${null!==rr&&void 0!==rr?rr:""}`
+       return xx.bobAmplitude * Math.sin(2 * Math.PI * xx.bobHz * Ex)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L67-L68` → after: `L440-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L440-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/203.js#L440-L448) · [Before (L67-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/203.js#L67-L68)

```diff
-     function Zr(rr) {
-       null === rr && xr++, mr = rr
+     function Tx(xx, Ex) {
+       let Hx = vx.g;
+       for (const vx of ox) {
+         const ox = xx[vx];
+         if (void 0 === ox) continue;
+         const fx = (0, Kx.b)(Bx[vx], ox);
+         void 0 !== fx && fx > Hx && !px((0, Kx.b)(rx.e[vx], ox), Ex) && (Hx = fx)
+       }
+       return (Hx - vx.g) / 64
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L71-L72` → after: `L451-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L451-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/203.js#L451-L457) · [Before (L71-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/203.js#L71-L72)

```diff
-     function dr() {
-       return xr
+     function px(xx, Ex) {
+       var Hx;
+       const Kx = null !== (Hx = null === xx || void 0 === xx ? void 0 : xx.attachments) && void 0 !== Hx ? Hx : [];
+       return Kx.length > 0 && Kx.every((xx => {
+         var Hx, Kx;
+         return null !== (Hx = null === (Kx = xx.hideOnArmourPartsEquip) || void 0 === Kx ? void 0 : Kx.some(Ex)) && void 0 !== Hx && Hx
+       }))
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L75-L77` → after: `L460-L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L460-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/203.js#L460-L462) · [Before (L75-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/203.js#L75-L77)

```diff
-     function Rr(rr) {
-       const Wr = mr;
-       return mr = null, null !== Wr && Wr.key === rr ? Wr.settled : null
+     function hx(xx, Ex, Hx, Kx, rx) {
+       const [vx, Bx, ox] = Hx;
+       xx[0] = Ex[0] + vx * rx + ox * Kx, xx[1] = Ex[1] + Bx, xx[2] = Ex[2] - vx * Kx + ox * rx
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L80-L87` → after: `L474-L475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L474-L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/203.js#L474-L475) · [Before (L80-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/203.js#L80-L87)

```diff
-     function gr(rr, Wr, or, mr) {
-       let xr = !1;
-       const Vr = () => {
-         null !== Wr && !xr && mr() && (xr = !0, Wr())
-       };
-       null !== Wr && setTimeout(Vr, 0), rr.then((rr => {
-         Vr(), or(rr)
-       }))
+     function Bx(xx) {
+       return vx.has(xx)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L90` → after: `L478-L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L478-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/203.js#L478-L496) · [Before (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/203.js#L90)

```diff
-   11543: (rr, Wr, or) => {
+   11554: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => Bx,
+       g: () => fx,
+       i: () => ox
+     });
+     Hx(30);
+     var Kx = Hx(2433),
+       rx = Hx(1729),
+       vx = Hx(1722);
+     const Bx = xx => {
+         var Ex, Hx;
+         return (0, vx.k)() && null !== (Ex = null === (Hx = (0, rx.g)()) || void 0 === Hx ? void 0 : Hx.getGlyphForNoaAction(xx)) && void 0 !== Ex ? Ex : null
+       },
+       ox = "controllerGlyph:",
+       fx = xx => xx.startsWith(ox);
+ ... (3 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L92-L95` → after: `L498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/203.js#L498) · [Before (L92-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/203.js#L92-L95)

```diff
-       importClientLoad: () => nr,
-       loadWasmPlay: () => Br,
-       loadWasmPlayAhead: () => Nr,
-       loadWasmPreviews: () => Ur
+       openCharacterPreview: () => FE
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L97-L104` → after: `L500-L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L500-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/203.js#L500-L521) · [Before (L97-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/203.js#L97-L104)

```diff
-     var mr = or(5505),
-       xr = or(2902),
-       Vr = or(2654),
-       Zr = or(6430),
-       dr = or(4717),
-       Rr = or(6469),
-       gr = or(11549);
-     let Xr = null;
+     var Kx = Hx(42694),
+       rx = Hx(3130),
+       vx = Hx(720),
+       Bx = Hx(40402),
+       ox = Hx(3066),
+       fx = Hx(40411),
+       cx = Hx(41346),
+       Tx = Hx(41626),
+       px = Hx(42637),
+       hx = Hx(41945),
+       Px = Hx(41821),
+       Zx = Hx(41937),
+       jx = Hx(41837),
+       Yx = Hx(43578),
+       Sx = Hx(42656),
+       dx = Hx(43544),
+ ... (6 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L107` → after: `L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/203.js#L524) · [Before (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/203.js#L107)

```diff
-       return Promise.all([or.e(104), or.e(119), or.e(272), or.e(155), or.e(174), or.e(173), or.e(81)]).then((() => or(42006)))
+       return Promise.all([Hx.e(306), Hx.e(367), Hx.e(0)]).then((() => Hx(64045)))
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L109-L111` → after: `L526-L555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L526-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/203.js#L526-L555) · [Before (L109-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/203.js#L109-L111)

```diff
- 
-     function Sr() {
-       return Promise.all([or.e(100), or.e(104), or.e(119), or.e(272), or.e(155), or.e(174), or.e(251), or.e(173), or.e(103), or.e(275), or.e(282), or.e(123), or.e(310), or.e(88)]).then((() => or(42053)))
+     var Rx = Hx(42793),
+       tx = Hx(43621),
+       Ax = Hx(43633),
+       bx = Hx(43091);
+     var Qx = Hx(5607),
+       nx = Hx(42983);
+     const wx = [0, 1, 0];
+     class Dx {
+       constructor(xx) {
+         this.node = xx, this.nodesByName = new Map, this.rests = new Map, this.clips = new Map;
+         for (const Ex of xx.getChildTransformNodes()) this.nodesByName.set(Ex.name, Ex), this.rests.set(Ex.name, (0, nx.h)(Ex))
+       }
+       play(xx, Ex) {
+         const Hx = this.clip(xx);
+         Hx && (Hx.pose.pose(Ex), (0, nx.q)(Hx.pose, Hx.nodes))
+       }
+ ... (14 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L114-L115` → after: `L558-L560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L558-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/203.js#L558-L560) · [Before (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/203.js#L114-L115)

```diff
-     function Er() {
-       Promise.all([or.e(97), or.e(101), or.e(98), or.e(100), or.e(102), or.e(99), or.e(119), or.e(308), or.e(309), or.e(118), or.e(290), or.e(278), or.e(123), or.e(61)]).then((() => or(42239))).catch((() => {}))
+     function Fx(xx) {
+       let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+       return new hx.l(xx[0] * Ex, xx[1] * Ex, xx[2] * Ex)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L117-L121` → after: `L562-L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L562-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/203.js#L562-L645) · [Before (L117-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/203.js#L117-L121)

```diff
- 
-     function Br() {
-       return Zr.c.cancelDownloadForJoin(), (0, dr.d)(), (0, xr.d)(), (0, Rr.e)(), (0, Vr.f)(), Er(), nr().then((rr => {
-         let {
-           startJoinLoad: Wr
+     class Xx {
+       constructor(xx, Ex) {
+         this.xx = xx, this.scale = Ex, this.petNodes = new Map, this.particleTextures = new Map, this.petName = "pet_none", this.shownPet = null, this.petIsolated = !1, this.auraSeq = 0, this.aura = null, this.auraName = "aura_none", this.auraTuning = null, this.auraDrawn = Promi … [truncated]
+       }
+       async setPet(xx) {
+         var Ex;
+         this.petName = xx, null === (Ex = this.shownPet) || void 0 === Ex || Ex.node.JQ(!1), this.shownPet = null;
+         const Hx = (0, Rx.c)(xx);
+         if (!Hx) return;
+         let Kx;
+         try {
+           Kx = await this.petNode(Hx.model)
+         } catch {
+           return
+         }
+         this.petName === xx && (Kx.node.JQ(!0), this.shownPet = Kx)
+ ... (68 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L123-L128` → after: `L647-L673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L647-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/203.js#L647-L673) · [Before (L123-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/203.js#L123-L128)

```diff
-         Wr()
-       }), (() => {})), Xr ??= Sr().then((rr => ((0, gr.f)("phase_chunk"), rr.startWasmPlay(), (0, gr.f)("phase_start"), rr.followPageUiPack((rr => {
-         mr.c.showGamePack(rr)
-       })), rr)), (rr => {
-         throw Xr = null, rr
-       })), Xr
+         vx.position.mC(0), vx.rotation.y = Ex.yawOffset, vx.mp.mC(1);
+         const Bx = null !== (Hx = null === (Kx = Ex.clips) || void 0 === Kx ? void 0 : Kx.perch) && void 0 !== Hx ? Hx : null === (rx = Ex.clips) || void 0 === rx ? void 0 : rx.fly;
+         Bx && xx.play(Bx, 0);
+         const {
+           min: ox,
+           max: fx
+         } = vx.getHierarchyBoundingVectors(!0), cx = 2 * this.scale / (fx.y - ox.y);
+         vx.mp.mC(cx), vx.position.set(-(ox.x + fx.x) / 2 * cx, -(ox.y + fx.y) / 2 * cx, -(ox.z + fx.z) / 2 * cx)
+       }
+       petNode(xx) {
+         let Ex = this.petNodes.get(xx);
+         return Ex || (Ex = (0, dx.g)(this.xx, xx, void 0, {
+           keepTransforms: !0,
+           backFaceCulling: !0
+         }).then((Ex => {
+           const Hx = new Gx.e(`pet|${xx}`, this.xx);
+ ... (11 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L131-L134` → after: `L679-L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L679-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/203.js#L679-L691) · [Before (L131-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/203.js#L131-L134)

```diff
-     function Nr() {
-       return Er(), or.e(149).then((() => or(42300))).catch((() => {})), Sr().then((() => {
-         (0, gr.f)("phase_chunk")
-       }))
+     function Ix(xx) {
+       const Ex = [],
+         Hx = [],
+         Kx = [],
+         rx = [],
+         vx = void 0 !== xx.width ? xx.width : void 0 !== xx.size ? xx.size : 1,
+         Bx = void 0 !== xx.height ? xx.height : void 0 !== xx.size ? xx.size : 1,
+         ox = 0 === xx.sideOrientation ? 0 : xx.sideOrientation || gx.e.DEFAULTSIDE,
+         fx = vx / 2,
+         cx = Bx / 2;
+       Hx.push(-fx, -cx, 0), Kx.push(0, 0, -1), rx.push(0, Vx.d ? 1 : 0), Hx.push(fx, -cx, 0), Kx.push(0, 0, -1), rx.push(1, Vx.d ? 1 : 0), Hx.push(fx, cx, 0), Kx.push(0, 0, -1), rx.push(1, Vx.d ? 0 : 1), Hx.push(-fx, cx, 0), Kx.push(0, 0, -1), rx.push(0, Vx.d ? 0 : 1), Ex.push(0) … [truncated]
+       const Tx = new gx.e;
+       return Tx.indices = Ex, Tx.positions = Hx, Tx.normals = Kx, Tx.uvs = rx, Tx
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L137-L139` → after: `L694-L837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L694-L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/203.js#L694-L837) · [Before (L137-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/203.js#L137-L139)

```diff
-     function Ur() {
-       return Sr().then((rr => {
-         rr.startWasmPreviews(), rr.prefetchWasmPreviews()
+     function lx(xx) {
+       let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+         Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       const Kx = new qx.e(xx, Hx);
+       Ex.sideOrientation = qx.e._GetDefaultSideOrientation(Ex.sideOrientation), Kx._originalBuilderSideOrientation = Ex.sideOrientation;
+       return Ix(Ex).applyToMesh(Kx, Ex.updatable), Ex.sourcePlane && (Kx.translate(Ex.sourcePlane.normal, -Ex.sourcePlane.d), Kx.setDirection(Ex.sourcePlane.normal.scale(-1))), Kx
+     }
+     let yx = !1;
+     yx || (yx = !0, gx.e.CreatePlane = Ix, qx.e.CreatePlane = (xx, Ex, Hx, Kx, rx) => lx(xx, {
+       size: Ex,
+       width: Ex,
+       height: Ex,
+       sideOrientation: rx,
+       updatable: Kx
+     }, Hx));
+     var Ux = Hx(43612),
+ ... (128 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L142-L153` → after: `L840-L841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L840-L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/203.js#L840-L841) · [Before (L142-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/203.js#L142-L153)

```diff
-   },
-   11555: (rr, Wr, or) => {
-     or.d(Wr, {
-       d: () => gr,
-       f: () => Xr
-     });
-     var mr = or(684),
-       xr = or(2136),
-       Vr = or(5593),
-       Zr = or(6013),
-       dr = or(2078);
-     const Rr = new WeakSet;
+     RE.classList.add("CharCustomisationPreviewCanvas");
+     const AE = {};
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L155-L156` → after: `L843-L951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L843-L951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/203.js#L843-L951) · [Before (L155-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/203.js#L155-L156)

```diff
-     function gr(rr) {
-       return !0 !== rr.uW && !(0, dr.e)(rr.error)
+     function bE(xx, Ex) {
+       if (!TE) return;
+       const Bx = (0, rx.e)();
+       if (Bx.xI(!1), Kx.c.Player.meshApi.updatePlayerCosmetic(Bx.gM, PE, xx, Ex, !0), dE.wear(xx, Ex), "cape" === xx)
+         if (Ex === vx.f) pE.JQ(!1);
+         else {
+           pE.JQ(!0);
+           pE.material.diffuseTexture = new Yx.e(Hx(43649)(`./cape_${Ex}.png`), pE.r_(), {
+             invertY: !1,
+             samplingMode: Yx.e.NEAREST_NEAREST_MIPLINEAR
+           })
+         }
+       "walk" !== xx ? "pet" === xx ? AE.pet = YE.setPet(Ex) : "aura" === xx ? AE.aura = YE.setAura(Ex) : AE[xx] = jE.update(xx, Ex) : uE.set((0, HE.e)(Ex))
+     }
+ 
+     function QE(xx, Ex) {
+ ... (93 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L160-L169` → after: `L955-L959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L955-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/203.js#L955-L959) · [Before (L160-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/203.js#L160-L169)

```diff
-       const Wr = rr.asError(),
-         {
-           debugResult: or
-         } = Wr;
-       if (Rr.has(or) || !gr(or)) return;
-       Rr.add(or), console.log("Failed to join lobby:", Wr.message);
-       const dr = "timedOut" === or.gameServerUnreachable;
-       (0, xr.reportClientError)("matchmake_failed", Wr.message, dr ? "CONNECT_TO_GAME_SERVER_TIMEOUT" : mr.m[Wr.code]);
-       const {
-         error: Xr
+       let {
+         yaw: Ex,
+         pitch: Hx,
+         radius: Kx,
+         target: rx
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L171-L174` → after: `L961-L991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L961-L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/203.js#L961-L991) · [Before (L171-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/203.js#L171-L174)

```diff
-       if (Xr instanceof Vr.o && "default" !== Xr.packSource) {
-         const rr = (0, Zr.g)("js", "game" === Xr.packSource ? "game" : "page", (0, Zr.j)(Xr));
-         (0, xr.reportClientError)("texture_pack", Xr, rr)
-       }
+       dE.orbit((() => {
+         fE.alpha = Ex, fE.beta = Hx, Kx && (fE.radius = Kx), rx && fE.target.set(rx[0], rx[1], rx[2])
+       }))
+     }
+ 
+     function FE(xx, Ex) {
+       return xx.appendChild(RE), oE || function() {
+         oE = new cx.d(RE, !0, {
+           preserveDrawingBuffer: !0
+         });
+         const xx = (0, rx.e)();
+         oE.uC = xx.Op.engine.uC, cE = new Tx.c(oE), cE.clearColor = new Zx.h(0, 0, 0, 0), cE.ambientColor = new Zx.e(1, 1, 1), fE = new px.e("sh", 0, 0, 1, hx.l.Zero(), cE), fE.attachControl(RE, !0), fE.panningSensibility = 0, dE = new zx(fE, aE, rE.c.player.pitch), GE = (0, Kx.l … [truncated]
+           TE = Ex.meshApi, pE = Ex.capeMesh, hE = xx.Op.YC, PE = (0, Kx.f)("Player", aE, !0, !0), hE.setPosition(PE, 0, -aE, 0);
+           const Hx = hE.getNamedNode(PE, "BodyMesh");
+           hE.attachTransformNode(pE, PE, Hx), hE.set(PE, "aOpacity", 1), hE.P_(PE, "aOpacity", 1), jE = new dx.d(cE, hE, PE), YE = new Xx(cE, aE), SE = new Lx(cE, aE), ZE = new Sx.b, ZE.Oh = xx, ZE.thinInstMgr = hE, ZE.ZC = PE, ZE.nC = hE.HJ(PE, 0), ZE.modelLifeformType = "Player … [truncated]
+           const rx = pE.v_().boundingBox;
+ ... (15 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L177` → after: `L994-L1003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L994-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/203.js#L994-L1003) · [Before (L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/203.js#L177)

```diff
-   11565: (rr, Wr, or) => {
+   39819: (xx, Ex, Hx) => {
+     function Kx(xx, Ex, Hx) {
+       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(xx, Ex).getContext("2d", Hx);
+       const Kx = document.createElement("canvas");
+       return Kx.width = xx, Kx.height = Ex, Kx.getContext("2d", Hx)
+     }
+ 
+     function rx(xx, Ex) {
+       return xx.getContext("2d", Ex)
+     }
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L181-L183` → after: `L1006-L1035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR1006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L1006-L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/203.js#L1006-L1035) · [Before (L181-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/203.js#L181-L183)

```diff
-       e: () => gr,
-       h: () => nr,
-       j: () => Er
+       h: () => Kx
+     })
+   },
+   43640: (xx, Ex, Hx) => {
+     function Kx(xx, Ex, Hx) {
+       return new Promise((Kx => {
+         const rx = setTimeout((() => {
+             vx(), Kx(null)
+           }), Hx),
+           vx = Ex((() => {
+             clearTimeout(rx);
+             const Ex = xx();
+             Kx(null === Ex ? null : function(xx) {
+               if (0 === xx.width || 0 === xx.height) return null;
+               const Ex = document.createElement("canvas");
+               Ex.width = xx.width, Ex.height = xx.height;
+ ... (14 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L185-L188` → after: `L1037-L1038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR1037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L1037-L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/203.js#L1037-L1038) · [Before (L185-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/203.js#L185-L188)

```diff
-     var mr = or(684),
-       xr = or(1374),
-       Vr = or(2132);
-     const Zr = 5e3;
+     const Kx = 4e5,
+       rx = 2;
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L190-L191` → after: `L1040-L1043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR1040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L1040-L1043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/203.js#L1040-L1043) · [Before (L190-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/203.js#L190-L191)

```diff
-     function dr(rr) {
-       return rr.code !== mr.m.REQUEST_TO_MATCHMAKING || !0 === rr.debugResult.uW ? null : void 0 !== rr.debugResult.error ? (0, Vr.d)(rr.debugResult.error) ? "unreachable" : null : rr.message === mr.n || rr.message === mr.l ? "noServer" : null
+     function vx(xx, Ex, Hx) {
+       let [vx, Bx] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [xx, Ex], ox = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Kx, fx = Math.min(Number.isFinite(Hx) && Hx > 0 ? Hx : 1, rx);
+       const cx = Math.max(0, vx, xx) * Math.max(0, Bx, Ex) * fx * fx;
+       return cx > ox && (fx *= Math.sqrt(ox / cx)), [Math.max(1, Math.floor(Math.max(0, xx) * fx)), Math.max(1, Math.floor(Math.max(0, Ex) * fx))]
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L193-L200` → after: `L1045-L1048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR1045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L1045-L1048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/203.js#L1045-L1048) · [Before (L193-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/203.js#L193-L200)

```diff
- 
-     function Rr(rr, Wr) {
-       return xr.b.errorWithCode(rr, mr.m.REQUEST_TO_MATCHMAKING, {
-         severity: "low",
-         ...void 0 !== Wr && Number.isFinite(Wr) ? {
-           retryAfterMs: Wr
-         } : {}
-       })
+   },
+   39904: (xx, Ex, Hx) => {
+     function Kx() {
+       return Hx(39909)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L203-L207` → after: `L1051-L1052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR1051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L1051-L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/203.js#L1051-L1052) · [Before (L203-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/203.js#L203-L207)

```diff
-     function gr(rr) {
-       return xr.b.errorWithCode(String(rr), mr.m.REQUEST_TO_MATCHMAKING, {
-         error: rr,
-         severity: "medium"
-       })
+     function rx() {
+       return Hx(39915)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/203.js` (Changed code · before: `L212-L275` → after: `L1056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2eR1056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3f8f43959d9421cb44a0c6617f59868ecc628523ac50f1f3c0a5f4ed6db52a2e) · [After (L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/203.js#L1056) · [Before (L212-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/203.js#L212-L275)

```diff
-       Xr.add(rr)
-     }
-     class Sr {
-       constructor(rr, Wr) {
-         this.joinSignal = rr, this.onWaiting = Wr, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, Xr.has(rr) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
-       }
-       async waitToAskAgain(rr) {
-         let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-         if (this.joinSignal.aborted) return "left";
-         const or = function(rr, Wr) {
-             let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
-             const mr = Math.min(Math.max(rr * 2 ** Wr, 2e3), 15e3);
-             return Math.round(mr * (.75 + .5 * or()))
-           }(rr, null === Wr ? this.restartWaits : this.transientWaits),
-           mr = performance.now();
-         let xr;
- ... (48 more removed lines; see GitHub link above)
+       return ["pl", "ru", "tr", "uk", "vi"].includes(xx)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/204.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/204.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca)

#### 1. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L4-L6` → after: `L4-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/204.js#L4-L9) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/204.js#L4-L6)

```diff
-   11577: (rr, Wr, or) => {
-     or.r(Wr), or.d(Wr, {
-       pageBody: () => mr
+   11598: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       b: () => rx,
+       d: () => Bx,
+       e: () => ox,
+       f: () => fx
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/204.js` (Changed code · before: `L9-L41` → after: `L36-L4997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022caR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c2923ddb29ca1acc2f9bd5162cb1b39d71d6a3d9c5adedb4333096e3460022ca) · [After (L36-L4997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/204.js#L36-L4997) · [Before (L9-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/204.js#L9-L41)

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
+       "Maple Door": {
+         positions: [{
+           block: "Maple Door",
+           x: 0,
+           y: 0,
+           z: 0
+         }, {
+           block: "_Maple Door Top",
+           x: 0,
+           y: 1,
+           z: 0
+         }]
+       },
+       "Maple Door|meta|rot1|open": {
+         positions: [{
+           block: "Maple Door|meta|rot1|open",
+ ... (4946 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/205.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/205.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530)

#### 1. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/205.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/205.js#L2)

```diff
- export const ids = [205];
+ export const ids = [205, 267];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L4` → after: `L4-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L4-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/205.js#L4-L131) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/205.js#L4)

```diff
-   11580: (rr, Wr, or) => {
+   40207: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       b: () => Yx,
+       e: () => Px,
+       h: () => jx
+     });
+     var Kx = Hx(1311),
+       rx = Hx.n(Kx),
+       vx = Hx(4199),
+       Bx = Hx(40217),
+       ox = Hx(40228),
+       fx = Hx(1391),
+       cx = Hx(40215),
+       Tx = Hx(40225),
+       px = Hx(1482);
+ 
+ ... (112 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L6` → after: `L133-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/205.js#L133-L134) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/205.js#L6)

```diff
-       pageBody: () => mr
+       PlayerProfileAchievements: () => bx,
+       default: () => Ax
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/205.js` (Changed code · before: `L9-L33` → after: `L459-L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530R459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9e40af44abb7a1798670aa6c569413b43547c401eb5efa3c780e4c31bf073530) · [After (L459-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/205.js#L459-L534) · [Before (L9-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/205.js#L9-L33)

```diff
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
-         question: "What are Clovers in Lucky Bedwars?",
- ... (9 more removed lines; see GitHub link above)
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
+         priority: 3,
+         minGapMs: 250
+       },
+       fishBite: {
+ ... (60 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/206.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/206.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/206.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/206.js#L4)

```diff
-   11582: (rr, Wr, or) => {
+   11679: (xx, Ex, Hx) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L6` → after: `L6-L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L6-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/206.js#L6-L694) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/206.js#L6)

```diff
-       pageBody: () => mr
+       default: () => gE
+     });
+     var Kx = Hx(1857),
+       rx = Hx(25),
+       vx = Hx(6641),
+       Bx = Hx(76),
+       ox = Hx(1766);
+     var fx = Hx(2437),
+       cx = Hx(1845),
+       Tx = Hx(1662),
+       px = Hx(1391),
+       hx = Hx(11684),
+       Px = Hx(11689),
+       Zx = Hx(11695),
+       jx = Hx(2837),
+       Yx = Hx(727),
+ ... (673 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/206.js` (Changed code · before: `L9-L38` → after: `L697-L1015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4R697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c85b7fd591e2b41297116aa9dca6a98326f3056d0c7287fdecceeda859c2cef4) · [After (L697-L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/206.js#L697-L1015) · [Before (L9-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/206.js#L9-L38)

```diff
-       whatIs: ["In Bloxd Skywars, everyone starts on their own island in the sky. Only one player is still there at the end. Loot your chests for weapons, armour and blocks, bridge over to your rivals and knock them into the void. It's free-for-all PvP for up to 12 players, and t … [truncated]
-       howToPlay: ["Each match starts with you in a glass cage on your own island. The cage opens after about 3 seconds, and you can't use items while you're stuck inside. Once you're out, loot your island's chests quickly, because your gear is split between them. Then build a bri … [truncated]
-       features: ["Free-for-All Matches for Up to 12 Players", "Around 30 Kits, from Archer and Builder to Ghost, Sniper, Catapult and Salmon", "Killstreak Perks You Can Buy and Upgrade, like Bridger, Leech and Inferno", "Chests That Refill Every 2.5 Minutes", "A Compass That Trac … [truncated]
-       tips: ["Open every chest on your island before you leave, since your gear is spread across them", "Take your time bridging. One wrong step and you're in the void", "When the chests refill, try to get back to them before your rivals do", "Fight near the edges and use knockba … [truncated]
-       similarGames: ["bedwars", "luckyTowers", "skyIslands"],
-       faq: [{
-         question: "What is Bloxd Skywars?",
-         answer: "It's a PvP mode on Bloxd.io where every player starts on a floating island. You loot chests, bridge across to your rivals and try to be the last one standing."
-       }, {
-         question: "How do you win in Skywars?",
-         answer: "Be the last player alive. Knock everyone else out, or push them off their islands into the void. Winning gets you 20 Gold."
-       }, {
-         question: "Can I play Skywars in my browser?",
-         answer: "Yep. Bloxd.io Skywars runs right in your browser, so you can jump into a match without installing anything."
-       }, {
-         question: "What are the best Skywars kits?",
- ... (14 more removed lines; see GitHub link above)
+       reason: "matchNotKept"
+     };
+     const rx = "replays/m/",
+       vx = "A-Za-z0-9_",
+       Bx = new RegExp(`^${rx.replace(/\//g,"\\/")}\\d{8}\\/[${vx}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
+     var ox = Hx(727),
+       fx = Hx(1834),
+       cx = Hx(127),
+       Tx = Hx(1331),
+       px = Hx(11706);
+ 
+     function hx() {
+       const xx = cx.currentUrl.getSearchParam(cx.MATCH_REPLAY_PARAM);
+       return null === xx ? null : (cx.currentUrl.removeSearchParam(cx.MATCH_REPLAY_PARAM), function(xx) {
+         return "string" === typeof xx && Bx.test(xx)
+       }(xx) ? xx : null)
+ ... (303 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/207.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/207.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L4-L7` → after: `L4-L796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L4-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/207.js#L4-L796) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/207.js#L4-L7)

```diff
-   11589: (rr, Wr, or) => {
-     or.r(Wr), or.d(Wr, {
-       pageBody: () => mr
-     });
+   37620: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => Vx,
+       e: () => Ix,
+       h: () => yx,
+       l: () => lx
+     });
+     var Kx = Hx(76),
+       rx = Hx(452),
+       vx = Hx(4028),
+       Bx = Hx(1475),
+       ox = Hx(1772),
+       fx = Hx(1700),
+       cx = Hx(1391),
+       Tx = Hx(25),
+       px = Hx(37629),
+ ... (777 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/207.js` (Changed code · before: `L9-L35` → after: `L798-L980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3aR798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-34117fc9a6275d49c0b4f9b9198ddc30cadb9267c353f46d1e67614472f12f3a) · [After (L798-L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/207.js#L798-L980) · [Before (L9-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/207.js#L9-L35)

```diff
-       whatIs: ["Your gear is completely random, and only one player makes it out of the madness. Bloxd Lucky Towers is a last-player-standing PvP mode where everyone spawns on their own pillar. Rounds are quick, chaotic and pretty unpredictable. There are no Lucky Blocks to open  … [truncated]
-       howToPlay: ["Up to 15 players spawn on pillars spaced out across the map. You start in a glass cage for 3 seconds. After that, everyone gets a random item every 3 seconds. It could be blocks, food, a weapon, armour, a potion or something that explodes. Build bridges over to … [truncated]
-       features: ["Up to 15 Players per Match", "A Random Item Every 3 Seconds", "Weapons, Armour, Potions, Arrows and Explosives", "Special Items Like Updraft, SnowDash, Steal Ball, Bouncy Bomb and Chaos Potion", "Respawn Totems for an Extra Life", "Five Random Events, From Chest … [truncated]
-       tips: ["Use your first few blocks to wall up your pillar", "Hang on to explosives for breaking your rivals' bridges", "If a chest drops, race for it. There's a guaranteed weapon and two pieces of armour inside", "When the ground starts rising, build upwards", "Get under cov … [truncated]
-       similarGames: ["skywars", "luckyBedwars", "luckyBattlegrounds", "bedwars"],
-       faq: [{
-         question: "What is Lucky Towers?",
-         answer: "A fast PvP mode for up to 15 players. Everyone starts on their own pillar, gets a random item every 3 seconds and fights to be the last one standing."
-       }, {
-         question: "How do you win in Bloxd Lucky Towers?",
-         answer: "Be the last player alive. Use whatever random items you get to knock rivals off their pillars or take them out. If you're eliminated, you can spectate untill the match ends."
-       }, {
-         question: "How often do you get items in Lucky Towers?",
-         answer: "Every 3 seconds. During the Double Speed event they spawn twice as fast for a short while."
-       }, {
-         question: "What items can you get in Lucky Towers?",
- ... (11 more removed lines; see GitHub link above)
+       top: null,
+       bottom: null,
+       belowToasts: null
+     };
+ 
+     function bx(xx) {
+       let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xx,
+         Hx = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+         rx = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       const [ox, cx] = (0, Kx.useState)(Ax), Tx = (0, Kx.useRef)(null);
+       return (0, Kx.useLayoutEffect)((() => {
+         if (!xx) return;
+         const Kx = new ResizeObserver((() => {
+           Rx()
+         }));
+         Kx.observe(xx), Ex && Ex !== xx && Kx.observe(Ex);
+ ... (167 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/208.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/208.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L4` → after: `L4-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L4-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/208.js#L4-L52) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/208.js#L4)

```diff
-   11596: (rr, Wr, or) => {
+   11719: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => vx,
+       f: () => ox
+     });
+     var Kx = Hx(864),
+       rx = Hx(2071);
+     class vx {
+       constructor() {
+         this.marks = new Map, this.asks = new Map, this.fromTap = !1
+       }
+       mark(xx) {
+         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
+         this.marks.has(xx) || this.marks.set(xx, Ex)
+       }
+       markAnswer(xx, Ex) {
+ ... (33 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L6` → after: `L54-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L54-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/208.js#L54-L57) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/208.js#L6)

```diff
-       pageBody: () => mr
+       importClientLoad: () => px,
+       loadWasmPlay: () => Zx,
+       loadWasmPlayAhead: () => jx,
+       loadWasmPreviews: () => Yx
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/208.js` (Changed code · before: `L8-L35` → after: `L59-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a6d10c83f26c4952cf52b3f9d910a4561cb303a6246da05b7298d634c3a458b9) · [After (L59-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/208.js#L59-L102) · [Before (L8-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/208.js#L8-L35)

```diff
-     const mr = {
-       whatIs: ["Smash Lucky Blocks for random loot, funny surprises and some genuinely wild outcomes, then take on everyone else in a chaotic multiplayer PvP arena. In Bloxd Lucky Blocks Battlegrounds, whoever has the most kills when the arena resets wins the round. Lucky Bedwars … [truncated]
-       howToPlay: ["You start in your own safe base, and nobody else can get in. Step out into the arena and a free Lucky Block lands with you every 15 seconds. Crack them open for weapons, armour, pets and surprises, then go and fight.", "Lucky Blocks, Weapon Lucky Blocks and Pet … [truncated]
-       features: ["Multiplayer Lucky Block PvP Arena", "A Free Lucky Block Every 15 Seconds", "Weapon and Pet Lucky Blocks on Pads Around the Map", "Ultra Lucky Block in the Centre Every 90 Seconds", "Your Own Ultra Lucky Block Every 5 Minutes", "Safe Personal Base Nobody Else Can … [truncated]
-       tips: ["Stay out in the arena. You don't get free Lucky Blocks while you're in your base", "The second the Ultra Lucky Block appears, head for the centre", "Open Pet Lucky Blocks for a pet that'll defend you from anyone who attacks you", "Need a breather? Go back to your ba … [truncated]
-       similarGames: ["luckyBedwars", "luckyTowers", "skywars", "bedwars"],
-       faq: [{
-         question: "What is Lucky Blocks Battlegrounds?",
-         answer: "A multiplayer lucky block PvP arena. You open Lucky Blocks for random loot, fight other players and try to end each 15-minute round with the most kills."
-       }, {
-         question: "How do you win Lucky Blocks Battlegrounds?",
-         answer: "Get the most kills before the arena resets. That happens every 15 minutes, and the top player wins the round."
-       }, {
-         question: "How do I get Lucky Blocks?",
-         answer: "You get a free one every 15 seconds while you're out in the arena. More spawn on pads around the map, and there's an Ultra Lucky Block in the centre every 90 seconds."
-       }, {
- ... (12 more removed lines; see GitHub link above)
+     var Kx = Hx(5607),
+       rx = Hx(3005),
+       vx = Hx(2786),
+       Bx = Hx(6606),
+       ox = Hx(4761),
+       fx = Hx(6646),
+       cx = Hx(11719);
+     let Tx = null;
+ 
+     function px() {
+       return Promise.all([Hx.e(104), Hx.e(119), Hx.e(279), Hx.e(157), Hx.e(178), Hx.e(177), Hx.e(81)]).then((() => Hx(42151)))
+     }
+ 
+     function hx() {
+       return Promise.all([Hx.e(100), Hx.e(104), Hx.e(119), Hx.e(279), Hx.e(157), Hx.e(178), Hx.e(258), Hx.e(177), Hx.e(103), Hx.e(282), Hx.e(289), Hx.e(123), Hx.e(315), Hx.e(88)]).then((() => Hx(42209)))
+     }
+ ... (28 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/209.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/209.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0db)

#### 1. `bundles/preprod.bloxd.io/chunks/js/209.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0dbR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0db) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/209.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/209.js#L2)

```diff
- export const ids = [209];
+ export const ids = [208, 209];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/209.js` (Changed code · before: `L4` → after: `L4-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0dbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0db) · [After (L4-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/209.js#L4-L90) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/209.js#L4)

```diff
-   11599: (rr, Wr, or) => {
+   11719: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => vx,
+       f: () => ox
+     });
+     var Kx = Hx(864),
+       rx = Hx(2071);
+     class vx {
+       constructor() {
+         this.marks = new Map, this.asks = new Map, this.fromTap = !1
+       }
+       mark(xx) {
+         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
+         this.marks.has(xx) || this.marks.set(xx, Ex)
+       }
+       markAnswer(xx, Ex) {
+ ... (71 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/209.js` (Changed code · before: `L6-L38` → after: `L92-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0dbR92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-441cfb862b6a40d61cf499daf0352f5e1ee982620f0899e8911e89e5ec3bc0db) · [After (L92-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/209.js#L92-L275) · [Before (L6-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/209.js#L6-L38)

```diff
-       pageBody: () => mr
-     });
-     const mr = {
-       whatIs: ["Mine, craft and survive in a huge block world that keeps running even when you log off. Bloxd Survival is an online multiplayer SMP. You explore, dig for ores, craft tools and armour, and build a base alongside everyone else on the server. It's free and runs strai … [truncated]
-       howToPlay: ["Gather some resources and craft your first tools. Then dig deeper for iron, gold, diamonds and moonstone to make better gear. Keep an eye out for mobs. Draugr Zombies, Skeletons and Knights, Frost Zombies and Skeletons, Cave Golems and Frost Golems all roam the … [truncated]
-       features: ["Persistent SMP Worlds That Save Your Progress", "Mining, Crafting and Base Building", "PvP, Looting and Raiding", "Land Protection with Protectors and Tribe Protectors", "Draugr, Golems, Frost Mobs and Wild Animals to Battle", "Free Private Servers with Owner Co … [truncated]
-       tips: ["Build away from spawn, or your base will get reset", "Get a Protector crafted from diamonds as soon as you can, to keep griefers out", "Don't log out mid-fight. If you're under 80 health and a player hit you in the last 8 seconds, you'll lose your items", "Log in to … [truncated]
-       similarGames: ["classic_smp2", "classic_survivalDayNight", "classic_survivalGuns", "survivalFactory", "skyblock", "classic"],
-       faq: [{
-         question: "What is Bloxd Survival?",
-         answer: "A multiplayer survival game on Bloxd.io. You mine, craft, build and fight to survive in a shared block world that carries on while you're away."
-       }, {
-         question: "How do I protect my base in Bloxd Survival?",
-         answer: "Craft a Protector from diamonds and place it in your base. Other players then can't change blocks or open chests in that chunk. Tribes can use Tribe Protectors instead. Protectors disappear if you're away for more than 30 days."
-       }, {
-         question: "Why did my build disappear?",
- ... (17 more removed lines; see GitHub link above)
+       importClientLoad: () => px,
+       loadWasmPlay: () => Zx,
+       loadWasmPlayAhead: () => jx,
+       loadWasmPreviews: () => Yx
+     });
+     var Kx = Hx(5607),
+       rx = Hx(3005),
+       vx = Hx(2786),
+       Bx = Hx(6606),
+       ox = Hx(4761),
+       fx = Hx(6646),
+       cx = Hx(11719);
+     let Tx = null;
+ 
+     function px() {
+       return Promise.all([Hx.e(104), Hx.e(119), Hx.e(279), Hx.e(157), Hx.e(178), Hx.e(177), Hx.e(81)]).then((() => Hx(42151)))
+ ... (168 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/210.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/210.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe)

#### 1. `bundles/preprod.bloxd.io/chunks/js/210.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/210.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/210.js#L4)

```diff
-   11601: (rr, Wr, or) => {
+   11744: (xx, Ex, Hx) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/210.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbeR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/210.js#L9-L13) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/210.js#L9-L13)

```diff
-       whatIs: ["All the fun of survival with none of the stress. Bloxd Peaceful Survival is a calm sandbox where you explore a shared block world with other players. You mine, gather, craft and build, and there are no hostile mobs, no PvP and no health bar. Basically it's Surviva … [truncated]
-       howToPlay: ["Spawn into the shared world and start collecting resources. Chop some trees, mine for ores, craft better tools and get building on your dream base. Only passive animals spawn, and they've got so little health you can beat them with your fist. Health is switched … [truncated]
-       features: ["No Hostile Mobs, No PvP and No Health Bar", "Shared Multiplayer World to Explore with Friends", "Mining, Crafting and Base Building", "Protect Your Land and Chests with Protectors", "Relaxing and Great for New Players and Builders"],
-       tips: ["Pick a spot to build 200+ blocks out, where blocks don't reset every few hours", "Craft a Protector from diamonds to keep your builds and chests safe", "Don't bother with a sword. Passive animals are weak enough to beat with your fist", "Just starting out? Practise  … [truncated]
-       similarGames: ["classic_survival", "classic_survivalDayNight", "classic_creative", "skyblock", "oneBlock"],
+       whatIs: ["Protect your bed, destroy theirs. That's the whole idea of Bedwars, the team PvP strategy mode that's free to play online. Every team starts on its own floating island with a bed to protect. Collect resources, buy gear and team upgrades, then bridge across to the  … [truncated]
+       howToPlay: ["Play Bedwars Solos, Duos, Trios, 4v4, 4v4v4v4 or 1v1. Generators on your island drop Coal, Iron Bars and Diamond. Spend them at the Item Shop on blocks, weapons, armour and tools, or at the Upgrades shopkeeper on team upgrades like Protection, Damage, Feather F … [truncated]
+       features: ["Solos, Duos, Trios, 4v4v4v4 and 4v4", "Ranked Bedwars Lobby", "Team Upgrades: Protection, Damage, Feather Falling, Health Regeneration and Alarm", "Match Modifiers like Lucky Chaos, Weapon Roulette, Treasure Guardians and Specialists", "Dozens of Maps", "Leaderb … [truncated]
+       tips: ["Rush other teams' beds before they can upgrade their defences", "Split up attack and defence with your team", "Upgrade your gear in the shop before leaving your island", "Bridging backwards is faster than ez bridging", "Fight for the centre generators, because Diamo … [truncated]
+       similarGames: ["luckyBedwars", "skywars", "luckyTowers"],
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/210.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbeR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/210.js#L15-L16) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/210.js#L15-L16)

```diff
-         question: "What is Bloxd Peaceful?",
-         answer: "It's Bloxd's no-danger survival mode. You explore, build and gather in a shared block world, with no hostile mobs and no health bar."
+         question: "What is Bedwars?",
+         answer: "Bedwars is a team PvP strategy game where you protect your bed and destroy everyone else's. Bloxd's version adds team upgrades, match modifiers and a Ranked lobby."
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/210.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbeR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe) · [After (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/210.js#L18-L19) · [Before (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/210.js#L18-L19)

```diff
-         question: "Can you die in Bloxd Peaceful?",
-         answer: "No. There's no health bar, so mobs and other players can't hurt you."
+         question: "How do you win Bedwars?",
+         answer: "Be the last team standing. Destroy the other teams' beds so they can't respawn, then eliminate them before the arena shrinks."
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/210.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbeR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/210.js#L21-L22) · [Before (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/210.js#L21-L22)

```diff
-         question: "Is there PvP in Bloxd Peaceful?",
-         answer: "There isn't. Players can't attack each other in Peaceful."
+         question: "What happens after your bed is destroyed?",
+         answer: "You can't respawn. If you die after your bed is gone, you become a spectator."
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/210.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbeR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/210.js#L24-L25) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/210.js#L24-L25)

```diff
-         question: "Are there mobs in Bloxd Peaceful?",
-         answer: "Only passive animals. None of them can attack you, and you can beat them with your fist."
+         question: "What do the Bedwars generators do?",
+         answer: "Your island's generators drop Coal, Iron Bars and Diamond for items and upgrades. The generators in the centre drop Diamond and Moonstone for the most powerful items."
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/210.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbeR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe) · [After (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/210.js#L27-L28) · [Before (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/210.js#L27-L28)

```diff
-         question: "What's the difference between Peaceful and Survival in Bloxd?",
-         answer: "The world works the same way, with the same mining, crafting and building. Survival has hostile mobs, PvP and a health bar. Peaceful takes all of that away so you can explore and build without worrying."
+         question: "What modes can I play in Bloxd Bedwars?",
+         answer: "Solos, Duos, Trios, 4v4, 4v4v4v4 and 1v1. There's also a Ranked Bedwars lobby if you want to climb the leaderboards."
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/210.js` (Changed code · before: `L30-L31` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbeR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe) · [After (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/210.js#L30-L31) · [Before (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/210.js#L30-L31)

```diff
-         question: "Is Bloxd Peaceful good for beginners?",
-         answer: "Definitely. It's a safe place to learn the basics. If you die early on in Survival, the game will even offer to move you over to Peaceful."
+         question: "What are match modifiers?",
+         answer: "Some matches add a twist. In Supercharged, every generator starts at Level 2. In Boom, explosives are half price. Weapon Roulette gives you a new random weapon every respawn, and in Specialists you pick a role with special perks."
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/210.js` (Changed code · before: `L33-L34` → after: `L33-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbeR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe) · [After (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/210.js#L33-L34) · [Before (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/210.js#L33-L34)

```diff
-         question: "Can I play Bloxd Peaceful with friends?",
-         answer: "Yes. Everyone's in the same shared world, so you can meet up and build together."
+         question: "Can I attack my teammates?",
+         answer: "No, you can't attack players on your own team."
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/210.js` (Changed code · before: `L36-L37` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbeR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/210.js#L36-L37) · [Before (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/210.js#L36-L37)

```diff
-         question: "How do I keep my builds safe in Peaceful?",
-         answer: "Blocks near spawn reset every few hours, so build outside that area (a message shows when you cross its edge). Then put down a Protector and other players won't be able to break your builds or open your chests."
+         question: "How many Bedwars maps are there?",
+         answer: "Dozens, including Scary Hollow, Wood Factory, Ahoy!, Colosseum and Rooftops."
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/210.js` (Changed code · before: `L39-L40` → after: `L39-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbeR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-995634aced7d8423e330b9c246bf4a13ce316ee9f727a558ce63abf971e9dcbe) · [After (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/210.js#L39-L40) · [Before (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/210.js#L39-L40)

```diff
-         question: "How do I save my progress in Bloxd Peaceful?",
-         answer: "Sign in to an account. If you don't, your progress can be lost when your browser's cookies get cleared."
+         question: "What's the difference between Bedwars and Lucky Bedwars?",
+         answer: "In Bedwars you collect Coal, Iron Bars, Diamond and Moonstone from generators and choose what to buy. Lucky Bedwars hands out gear through Lucky Blocks instead, so no two matches play out the same."
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/211.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/211.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327)

#### 1. `bundles/preprod.bloxd.io/chunks/js/211.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-bc873596dd6a10036c992df13591c71502db0b987831b0dcf09062a505fa6327) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/211.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/211.js#L4)

```diff
-   11609: (rr, Wr, or) => {
+   11747: (xx, Ex, Hx) => {
```
