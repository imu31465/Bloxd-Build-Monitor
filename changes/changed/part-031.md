# Changed — Bundle Modifications Report (Part 031 / 106)

- **Updated at**: `2026-12-18T01:11 JST`
- **Part**: `31 / 106` (**295** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 030](part-030.md) · [Part 032 →](part-032.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/216.js` (kqlyxh.90a31328 → kq0h7.48001e13 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/216.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e893271a1bbc254d0b1e65be206575a35ae22945f167c448f95d42af2abfe800)

#### 2. `bundles/preprod.bloxd.io/chunks/js/216.js` (Changed code · before: `L14-L90` → after: `L8-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e893271a1bbc254d0b1e65be206575a35ae22945f167c448f95d42af2abfe800R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e893271a1bbc254d0b1e65be206575a35ae22945f167c448f95d42af2abfe800) · [After (L8-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/216.js#L8-L48) · [Before (L14-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/216.js#L14-L90)

```diff
-     var pI = iI(39038),
-       rI = iI(4411),
-       mI = iI(4420),
-       EI = iI(12267),
-       gI = iI(2002),
-       wI = iI(6727),
-       MI = iI(66),
-       uI = iI(88),
-       xI = iI(1453);
- 
-     function kI() {
-       var II;
-       return (0, gI.h)(rI.d, (0, rI.C)()), (0, xI.jsx)(xI.Fragment, {
-         children: null === (II = (0, rI.C)()) || void 0 === II ? void 0 : II.content
-       })
-     }
- ... (61 more removed lines; see GitHub link above)
+     var TO = MO(1774),
+       SO = MO(1476);
+     class HO extends TO.d {
+       constructor() {
+         super(), this.name = "adsense"
+       }
+       static async setup() {
+         return window.adsbygoogle = window.adsbygoogle || [], window.adBreak = window.adConfig = function(OO) {
+           window.adsbygoogle.push(OO)
+         }, window.adConfig({
+           preloadAdBreaks: "on",
+           sound: "on",
+           onReady: () => {
+             console.log("adsense for games ready")
+           }
+         }), await (0, SO.c)("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
+ ... (25 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/217.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/217.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5)

#### 1. `bundles/preprod.bloxd.io/chunks/js/217.js` (Changed code · before: `L4-L12` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/217.js#L4-L6) · [Before (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/217.js#L4-L12)

```diff
-   42458: (II, JI, iI) => {
-     iI.d(JI, {
-       d: () => LI,
-       f: () => HI,
-       i: () => eI,
-       l: () => hI,
-       p: () => kI,
-       s: () => qI,
-       v: () => XI
+   10244: (OO, DO, MO) => {
+     MO.r(DO), MO.d(DO, {
+       AditudeSdkAdaptor: () => IO
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/217.js` (Changed code · before: `L14-L38` → after: `L8-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5) · [After (L8-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/217.js#L8-L41) · [Before (L14-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/217.js#L14-L38)

```diff
-     var pI = iI(39038),
-       rI = iI(4411),
-       mI = iI(4420),
-       EI = iI(12267),
-       gI = iI(2002),
-       wI = iI(6727),
-       MI = iI(66),
-       uI = iI(88),
-       xI = iI(1453);
- 
-     function kI() {
-       var II;
-       return (0, gI.h)(rI.d, (0, rI.C)()), (0, xI.jsx)(xI.Fragment, {
-         children: null === (II = (0, rI.C)()) || void 0 === II ? void 0 : II.content
-       })
-     }
- ... (9 more removed lines; see GitHub link above)
+     var TO = MO(1774),
+       SO = MO(1476);
+     const HO = {
+       video: "pb-slot-interstitial-video",
+       rewarded: "pb-slot-rewarded-video"
+     };
+     class IO extends TO.d {
+       constructor() {
+         super(), this.name = "aditude"
+       }
+       static async setup() {
+         return window.tude = window.tude || {
+           cmd: []
+         }, await (0, SO.c)("https://edge.aditude.io/site/bloxd-Jf9xJheMSn/bloxd-longform/bloxd.io/prod/load.js"), new IO
+       }
+       playVideoAd(OO, DO) {
+ ... (18 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/217.js` (Changed code · before: `L40-L133` → after: `L43-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5) · [After (L43-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/217.js#L43-L48) · [Before (L40-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/217.js#L40-L133)

```diff
-         iI || (null === wI || void 0 === wI || null === (II = wI.onClose) || void 0 === II || II.call(wI), (0, mI.q)())
-       }), [iI, wI]), (0, MI.useEffect)((() => iI ? (0, EI.g)(mI.y, mI.g) : void 0), [iI]), (0, xI.jsx)(pI.e, {
-         showing: iI,
-         globallyUniqueKey: "clientGameMenu",
-         children: null === wI || void 0 === wI ? void 0 : wI.content
-       })
-     }
-     const PI = new Map;
- 
-     function DI(II) {
-       let JI = PI.get(II);
-       return JI || (JI = new wI.d, PI.set(II, JI)), JI
-     }
- 
-     function LI(II) {
-       let {
- ... (78 more removed lines; see GitHub link above)
+         let SO = !1;
+         const IO = () => {
+             document.getElementById("GenericVideoWrapper").style.display = "none", SO = !0
+           },
+           uO = (OO, DO) => {
+             console.error(`AD: Error while playing Aditude video ad: ${OO}:`, DO), IO(), MO()
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/217.js` (Changed code · before: `L135-L309` → after: `L50-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-37e9db75fcfcd3180a3ac38fab66d59855fbc980041e9a0843a58a09910299b5) · [After (L50-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/217.js#L50-L78) · [Before (L135-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/217.js#L135-L309)

```diff
-         pI();
-         const rI = new ResizeObserver(pI);
-         return rI.observe(II), JI && rI.observe(JI), iI && rI.observe(iI), () => {
-           rI.disconnect()
-         }
-       }), [II, JI]), iI
-     }
-     const eI = `.InGameUi .${MI}`,
-       PI = [eI, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
-       DI = `.InGameUi .${uI}`,
-       LI = `${DI} .${gI.d}`,
-       XI = "cornerPushed",
-       HI = 1e3;
- 
-     function qI(II, JI, iI) {
-       for (const pI of iI) JI.includes(pI) || II.observe(pI);
- ... (159 more removed lines; see GitHub link above)
+         if (console.log(`AD: Requesting Aditude ${OO} ad`), void 0 === (null === (TO = window.tude) || void 0 === TO ? void 0 : TO.requestInstreamPlayer)) return console.log(`AD: Aditude ad lib not loaded, no ${OO} ad playing`), void uO("Aditude ad lib not loaded", null);
+         document.getElementById("GenericVideoWrapper").style.display = "flex", document.getElementById("GenericVideoInner").classList.add("AditudeVideo"), window.tude.cmd.push((function() {
+           console.log("AD: Inside Aditude window.tude.cmd.push");
+           try {
+             window.tude.requestInstreamPlayer({
+               code: HO[OO],
+               divId: "GenericVideoInner",
+               mode: "adOnly"
+             }).then((MO => {
+               console.log("AD: Inside Aditude window.tude.requestInstreamPlayer.then"), MO.on("playerClose", ((MO, TO) => {
+                 console.log("AD: Inside Aditude player.on playerClose"), console.log(`AD: Successfully finished Aditude ${OO} ad`), IO(), DO()
+               })).on("adPrefetchError", ((OO, DO) => {
+                 console.log("AD: Inside Aditude player.on adPrefetchError"), uO("Prefetch error", DO)
+               })).on("adError", ((OO, DO) => {
+                 console.log("AD: Inside Aditude player.on adError"), uO("Generic error", DO)
+               }));
+ ... (13 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/218.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/218.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82)

#### 1. `bundles/preprod.bloxd.io/chunks/js/218.js` (Changed code · before: `L4-L57` → after: `L5-L2997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82) · [After (L5-L2997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/218.js#L5-L2997) · [Before (L4-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/218.js#L4-L57)

```diff
-   12340: (II, JI, iI) => {
-     iI.d(JI, {
-       c: () => EI
-     });
-     var pI = iI(12343),
-       rI = iI(784),
-       mI = iI(870);
- 
-     function EI(II) {
-       var JI, iI;
-       if ((0, rI.G)(II)) return !0;
-       const EI = null !== (JI = null === (iI = mI.siteUsedData[mI.siteUsed]) || void 0 === iI ? void 0 : iI.adConfig.showRewardedAds) && void 0 !== JI && JI;
-       for (const rI in II) {
-         const JI = II[rI];
-         if (null !== JI && void 0 !== JI && JI.items)
-           for (const II in JI.items)
- ... (38 more removed lines; see GitHub link above)
+   10265: (OO, DO, MO) => {
+     var TO = MO(10270);
+     DO.c = {
+       prefix: TO.prefix,
+       iconName: TO.iconName,
+       icon: [TO.width, TO.height, TO.aliases, TO.unicode, TO.svgPathData]
+     }, DO.e = DO.c, TO.prefix, TO.iconName, TO.width, TO.height, TO.aliases, TO.unicode, TO.svgPathData, TO.aliases
+   },
+   10279: (OO, DO) => {
+     var MO = "alarm-clock",
+       TO = [9200],
+       SO = "f34e",
+       HO = "M504.4 132.5c-4.5 10.5-18.4 9.8-24.9 .4-27.8-40-66.1-72.2-111-92.6-10.4-4.7-13.7-18.3-4.1-24.6 15-9.9 33-15.7 52.3-15.7 52.6 0 95.2 42.6 95.2 95.2 0 13.2-2.7 25.8-7.6 37.3zm-471.9 .4c-6.5 9.4-20.5 10.1-24.9-.4-4.9-11.5-7.6-24.1-7.6-37.3 0-52.6 42.6-95.2 95.2-95.2 19.3 … [truncated]
+     DO.b = {
+       prefix: "fas",
+       iconName: MO,
+ ... (2977 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/218.js` (Changed code · before: `L59-L63` → after: `L2999-L3008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82R2999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d178424d59e218d905b05e97347e8375e6eb36d1ae0044f7408c2e90c8578b82) · [After (L2999-L3008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/218.js#L2999-L3008) · [Before (L59-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/218.js#L59-L63)

```diff
-       d: () => mI,
-       f: () => rI,
-       g: () => EI,
-       j: () => pI
-     })
+       b: () => SO,
+       f: () => HO
+     });
+     var TO = {
+         prefix: "fas",
+         iconName: "shirt",
+         icon: [640, 512, [128085, "t-shirt", "tshirt"], "f553", "M320.2 112c44.2 0 80-35.8 80-80l53.5 0c17 0 33.3 6.7 45.3 18.7L617.6 169.4c12.5 12.5 12.5 32.8 0 45.3l-50.7 50.7c-12.5 12.5-32.8 12.5-45.3 0l-41.4-41.4 0 224c0 35.3-28.7 64-64 64l-192 0c-35.3 0-64-28.7-64-64l0-224-4 … [truncated]
+       },
+       SO = TO,
+       HO = TO
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/219.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/219.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L4-L34` → after: `L4-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/219.js#L4-L13) · [Before (L4-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/219.js#L4-L34)

```diff
-   46247: (II, JI, iI) => {
-     var pI = {
-       "./cape_cow_cream.png": 31724,
-       "./cape_cow_normal.png": 31733,
-       "./cape_creator_level1.png": 31742,
-       "./cape_creator_level2.png": 31749,
-       "./cape_creator_level3.png": 31758,
-       "./cape_gift.png": 31763,
-       "./cape_none.png": 31772,
-       "./cape_pig.png": 31780,
-       "./cape_sheep.png": 31782,
-       "./cape_super.png": 31784,
-       "./cape_super_inverted.png": 31791,
-       "./cape_youtuber.png": 31794
-     };
- 
- ... (15 more removed lines; see GitHub link above)
+   11930: (OO, DO) => {
+     var MO = "youtube",
+       TO = [61802],
+       SO = "f167",
+       HO = "M549.7 124.1C543.5 100.4 524.9 81.8 501.4 75.5 458.9 64 288.1 64 288.1 64S117.3 64 74.7 75.5C51.2 81.8 32.7 100.4 26.4 124.1 15 167 15 256.4 15 256.4s0 89.4 11.4 132.3c6.3 23.6 24.8 41.5 48.3 47.8 42.6 11.5 213.4 11.5 213.4 11.5s170.8 0 213.4-11.5c23.5-6.3 42-24.2 48. … [truncated]
+     DO.c = {
+       prefix: "fab",
+       iconName: MO,
+       icon: [576, 512, TO, SO, HO]
+     }, DO.e = DO.c
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L36-L65` → after: `L15-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L15-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/219.js#L15-L24) · [Before (L36-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/219.js#L36-L65)

```diff
-   46243: (II, JI, iI) => {
-     function pI(II) {
-       return void 0 === II ? void 0 : [II[0], II[1], II[2]]
-     }
- 
-     function rI(II) {
-       const JI = II.particles;
-       return {
-         opts: {
-           texture: JI.texture,
-           capacity: JI.capacity,
-           minLifeTime: JI.minLifeTime,
-           maxLifeTime: JI.maxLifeTime,
-           minSize: JI.minSize,
-           maxSize: JI.maxSize,
-           minEmitPower: JI.minEmitPower,
- ... (14 more removed lines; see GitHub link above)
+   41275: (OO, DO) => {
+     var MO = "anchor",
+       TO = [9875],
+       SO = "f13d",
+       HO = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
+     DO.d = {
+       prefix: "fas",
+       iconName: MO,
+       icon: [576, 512, TO, SO, HO]
+     }, DO.e = DO.d
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L67-L72` → after: `L26-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L26-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/219.js#L26-L28) · [Before (L67-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/219.js#L67-L72)

```diff
-   46241: (II, JI, iI) => {
-     iI.d(JI, {
-       c: () => wI,
-       f: () => uI,
-       i: () => MI,
-       m: () => kI
+   10445: (OO, DO) => {
+     Object.defineProperty(DO, "__esModule", {
+       value: !0
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L74-L302` → after: `L30-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L30-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/219.js#L30-L38) · [Before (L74-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/219.js#L74-L302)

```diff
-     var pI = iI(139),
-       rI = iI(3366),
-       mI = iI(5e3);
-     const EI = {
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
- ... (213 more removed lines; see GitHub link above)
+     var MO = "bolt",
+       TO = [9889, "zap"],
+       SO = "f0e7",
+       HO = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
+     DO.definition = {
+       prefix: "fas",
+       iconName: MO,
+       icon: [448, 512, TO, SO, HO]
+     }, DO.faBolt = DO.definition, DO.prefix = "fas", DO.iconName = MO, DO.width = 448, DO.height = 512, DO.ligatures = TO, DO.unicode = SO, DO.svgPathData = HO, DO.aliases = TO
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L304-L315` → after: `L40-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L40-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/219.js#L40-L49) · [Before (L304-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/219.js#L304-L315)

```diff
-   44577: (II, JI, iI) => {
-     iI.d(JI, {
-       e: () => rI,
-       i: () => EI
-     });
-     var pI = iI(7895);
-     const rI = "particle-",
-       mI = new Set(pI.e);
- 
-     function EI(II) {
-       return mI.has(II)
-     }
+   10535: (OO, DO) => {
+     var MO = "circle",
+       TO = [128308, 128309, 128992, 128993, 128994, 128995, 128996, 9679, 9898, 9899, 11044, 61708, 61915],
+       SO = "f111",
+       HO = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z";
+     DO.b = {
+       prefix: "fas",
+       iconName: MO,
+       icon: [512, 512, TO, SO, HO]
+     }, DO.f = DO.b
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L317-L333` → after: `L51-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L51-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/219.js#L51-L137) · [Before (L317-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/219.js#L317-L333)

```diff
-   12428: (II, JI, iI) => {
-     iI.d(JI, {
-       c: () => EI,
-       g: () => wI,
-       i: () => gI
-     });
-     iI(19);
-     var pI = iI(2670),
-       rI = iI(1946),
-       mI = iI(1928);
-     const EI = II => {
-         var JI, iI;
-         return (0, mI.l)() && null !== (JI = null === (iI = (0, rI.g)()) || void 0 === iI ? void 0 : iI.getGlyphForNoaAction(II)) && void 0 !== JI ? JI : null
-       },
-       gI = "controllerGlyph:",
-       wI = II => II.startsWith(gI);
- ... (1 more removed lines; see GitHub link above)
+   41281: (OO, DO) => {
+     var MO = "cloud",
+       TO = [9729],
+       SO = "f0c2",
+       HO = "M0 336c0 79.5 64.5 144 144 144l304 0c70.7 0 128-57.3 128-128 0-51.6-30.5-96.1-74.5-116.3 6.7-13.1 10.5-28 10.5-43.7 0-53-43-96-96-96-17.7 0-34.2 4.8-48.4 13.1-24.1-45.8-72.2-77.1-127.6-77.1-79.5 0-144 64.5-144 144 0 8 .7 15.9 1.9 23.5-56.9 19.2-97.9 73.1-97.9 136.5z";
+     DO.d = {
+       prefix: "fas",
+       iconName: MO,
+       icon: [576, 512, TO, SO, HO]
+     }, DO.f = DO.d
+   },
+   41289: (OO, DO) => {
+     var MO = "club",
+       TO = [9827],
+       SO = "f327",
+       HO = "M380 160.1c2.6-10.2 4-21 4-32.1 0-70.7-57.3-128-128-128S128 57.3 128 128c0 11.1 1.4 21.8 4 32.1-1.3 0-2.7-.1-4-.1-70.7 0-128 57.3-128 128S57.3 416 128 416c38.2 0 72.5-16.8 96-43.3l0 75.3-32 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l128 0c17.7 0 32-14.3 32-32s-14.3-32-32-3 … [truncated]
+ ... (71 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L335-L337` → after: `L139-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L139-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/219.js#L139-L141) · [Before (L335-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/219.js#L335-L337)

```diff
-   46239: (II, JI, iI) => {
-     iI.r(JI), iI.d(JI, {
-       openCharacterPreview: () => NJ
+   10270: (OO, DO) => {
+     Object.defineProperty(DO, "__esModule", {
+       value: !0
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L339-L807` → after: `L143-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L143-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/219.js#L143-L150) · [Before (L339-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/219.js#L339-L807)

```diff
-     var pI = iI(45286),
-       rI = iI(3445),
-       mI = iI(756),
-       EI = iI(42152),
-       gI = iI(3371),
-       wI = iI(42159),
-       MI = iI(43428),
-       uI = iI(43726),
-       xI = iI(45233),
-       kI = iI(44021),
-       eI = iI(43910),
-       PI = iI(44014),
-       DI = iI(43918),
-       LI = iI(46182),
-       XI = iI(45254),
-       HI = iI(46142),
- ... (453 more removed lines; see GitHub link above)
+     var MO = "plus",
+       TO = [10133, 61543, "add"],
+       SO = "M256 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 160-160 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0 0 160c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160 160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-160 0 0-160z";
+     DO.definition = {
+       prefix: "fas",
+       iconName: MO,
+       icon: [448, 512, TO, "2b", SO]
+     }, DO.faPlus = DO.definition, DO.prefix = "fas", DO.iconName = MO, DO.width = 448, DO.height = 512, DO.ligatures = TO, DO.unicode = "2b", DO.svgPathData = SO, DO.aliases = TO
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L809-L822` → after: `L152-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L152-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/219.js#L152-L161) · [Before (L809-L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/219.js#L809-L822)

```diff
-   41645: (II, JI, iI) => {
-     function pI(II, JI, iI) {
-       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(II, JI).getContext("2d", iI);
-       const pI = document.createElement("canvas");
-       return pI.width = II, pI.height = JI, pI.getContext("2d", iI)
-     }
- 
-     function rI(II, JI) {
-       return II.getContext("2d", JI)
-     }
-     iI.d(JI, {
-       d: () => rI,
-       g: () => pI
-     })
+   11524: (OO, DO) => {
+     var MO = "snowflake",
+       TO = [10052, 10054],
+       SO = "f2dc",
+       HO = "M288.2 0c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 62.1-15-15c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l49 49 0 70.6-61.2-35.3-17.9-66.9c-3.4-12.8-16.6-20.4-29.4-17S95.3 98 98.7 110.8l5.5 20.5-53.7-31C35.2 91.5 15.6 96.7 6.8 112s-3.6 34.9 11.7 43.7l53.7 31-20.5 5.5c-12.8  … [truncated]
+     DO.b = {
+       prefix: "fas",
+       iconName: MO,
+       icon: [512, 512, TO, SO, HO]
+     }, DO.c = DO.b
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L824-L845` → after: `L163-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L163-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/219.js#L163-L172) · [Before (L824-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/219.js#L824-L845)

```diff
-   46245: (II, JI, iI) => {
-     function pI(II, JI, iI) {
-       return new Promise((pI => {
-         const rI = setTimeout((() => {
-             mI(), pI(null)
-           }), iI),
-           mI = JI((() => {
-             clearTimeout(rI);
-             const JI = II();
-             pI(null === JI ? null : function(II) {
-               if (0 === II.width || 0 === II.height) return null;
-               const JI = document.createElement("canvas");
-               JI.width = II.width, JI.height = II.height;
-               const iI = JI.getContext("2d");
-               return iI ? (iI.drawImage(II, 0, 0), JI) : null
-             }(JI))
- ... (6 more removed lines; see GitHub link above)
+   41304: (OO, DO) => {
+     var MO = "spade",
+       TO = [9824],
+       SO = "f2f4",
+       HO = "M220.6 14.9C230.1 5.3 243 0 256.5 0s26.4 5.3 35.9 14.9L475 197.5c50 50 50 131 0 181s-131 50-181 0l-5.5-5.5 0 75 32 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-128 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l32 0 0-75-5.5 5.5c-50 50-131 50-181 0s-50-131 0-181L220.6 14.9z";
+     DO.d = {
+       prefix: "fas",
+       iconName: MO,
+       icon: [512, 512, TO, SO, HO]
+     }, DO.h = DO.d
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L847-L850` → after: `L174-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L174-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/219.js#L174-L252) · [Before (L847-L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/219.js#L847-L850)

```diff
-   41606: (II, JI, iI) => {
-     iI.d(JI, {
-       e: () => pI,
-       h: () => mI
+   11536: (OO, DO) => {
+     var MO = "sparkle",
+       TO = [],
+       SO = "e5d6",
+       HO = "M278.5 15.6C275 6.2 266 0 256 0s-19 6.2-22.5 15.6L174.2 174.2 15.6 233.5C6.2 237 0 246 0 256s6.2 19 15.6 22.5l158.6 59.4 59.4 158.6C237 505.8 246 512 256 512s19-6.2 22.5-15.6l59.4-158.6 158.6-59.4C505.8 275 512 266 512 256s-6.2-19-15.6-22.5L337.8 174.2 278.5 15.6z";
+     DO.c = {
+       prefix: "fas",
+       iconName: MO,
+       icon: [512, 512, TO, SO, HO]
+     }, DO.f = DO.c
+   },
+   41306: (OO, DO) => {
+     var MO = "square",
+       TO = [9632, 9723, 9724, 61590],
+       SO = "f0c8",
+       HO = "M64 32l320 0c35.3 0 64 28.7 64 64l0 320c0 35.3-28.7 64-64 64L64 480c-35.3 0-64-28.7-64-64L0 96C0 60.7 28.7 32 64 32z";
+ ... (63 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/219.js` (Changed code · before: `L852-L859` → after: `L254-L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0R254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-31fc917c23da80856baeba86ab5e3709f4dc6b007b50188f9799115e005d27f0) · [After (L254-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/219.js#L254-L281) · [Before (L852-L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/219.js#L852-L859)

```diff
-     const pI = 4e5,
-       rI = 2;
- 
-     function mI(II, JI, iI) {
-       let [mI, EI] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [II, JI], gI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : pI, wI = Math.min(Number.isFinite(iI) && iI > 0 ? iI : 1, rI);
-       const MI = Math.max(0, mI, II) * Math.max(0, EI, JI) * wI * wI;
-       return MI > gI && (wI *= Math.sqrt(gI / MI)), [Math.max(1, Math.floor(Math.max(0, II) * wI)), Math.max(1, Math.floor(Math.max(0, JI) * wI))]
-     }
+     var MO = "wifi",
+       TO = ["wifi-3", "wifi-strong"],
+       SO = "f1eb",
+       HO = "M288 96c-90.9 0-173.2 36-233.7 94.6-12.7 12.3-33 12-45.2-.7s-12-33 .7-45.2C81.7 74.9 179.9 32 288 32S494.3 74.9 566.3 144.7c12.7 12.3 13 32.6 .7 45.2s-32.6 13-45.2 .7C461.2 132 378.9 96 288 96zM240 432a48 48 0 1 1 96 0 48 48 0 1 1 -96 0zM168 326.2c-11.7 13.3-31.9 14.5 … [truncated]
+     DO.definition = {
+       prefix: "fas",
+       iconName: MO,
+       icon: [576, 512, TO, SO, HO]
+     }, DO.faWifi = DO.definition, DO.prefix = "fas", DO.iconName = MO, DO.width = 576, DO.height = 512, DO.ligatures = TO, DO.unicode = SO, DO.svgPathData = HO, DO.aliases = TO
+   },
+   11797: (OO, DO) => {
+     var MO = "wrench",
+       TO = [128295],
+       SO = "f0ad",
+       HO = "M509.4 98.6c7.6-7.6 20.3-5.7 24.1 4.3 6.8 17.7 10.5 37 10.5 57.1 0 88.4-71.6 160-160 160-17.5 0-34.4-2.8-50.2-8L146.9 498.9c-28.1 28.1-73.7 28.1-101.8 0s-28.1-73.7 0-101.8L232 210.2c-5.2-15.8-8-32.6-8-50.2 0-88.4 71.6-160 160-160 20.1 0 39.4 3.7 57.1 10.5 10 3.8 11.8  … [truncated]
+     DO.c = {
+ ... (12 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/220.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/220.js` (52 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557)

#### 1. `bundles/preprod.bloxd.io/chunks/js/220.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/220.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/220.js#L4)

```diff
-   45392: (II, JI, iI) => {
+   12639: (OO, DO, MO) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/220.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/220.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/220.js#L6)

```diff
-       d: () => MI,
+       e: () => XO,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/220.js` (Changed code · before: `L8` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/220.js#L8-L11) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/220.js#L8)

```diff
-       k: () => gI
+       i: () => xO,
+       j: () => EO,
+       k: () => zO,
+       m: () => gO
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/220.js` (Changed code · before: `L10-L14` → after: `L13-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557) · [After (L13-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/220.js#L13-L21) · [Before (L10-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/220.js#L10-L14)

```diff
-     var pI = iI(139);
-     const rI = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2]," … [truncated]
-     let mI = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brow … [truncated]
-       EI = rI;
-     new Map, new Map, new Map;
+     MO(63);
+     var TO = MO(1348),
+       SO = MO.n(TO),
+       HO = MO(706),
+       IO = MO(3271),
+       uO = MO(1489),
+       kO = MO(4925),
+       aO = MO(12642),
+       QO = MO(1386);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/220.js` (Changed code · before: `L17-L18` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/220.js#L24) · [Before (L17-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/220.js#L17-L18)

```diff
-       var JI;
-       return null !== (JI = (0, pI.b)(mI, II)) && void 0 !== JI ? JI : null
+       return (0, aO.x)(OO, HO.j, aO.i, aO.l, aO.o)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/220.js` (Changed code · before: `L22-L23` → after: `L28-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557) · [After (L28-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/220.js#L28-L33) · [Before (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/220.js#L22-L23)

```diff
-       var JI;
-       return null !== (JI = (0, pI.b)(EI, II)) && void 0 !== JI ? JI : null
+       const DO = [];
+       for (let TO = 0; TO < HO.j; TO++) {
+         var MO;
+         DO.push(null !== (MO = OO[TO]) && void 0 !== MO ? MO : null)
+       }
+       return DO
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/220.js` (Changed code · before: `L26-L28` → after: `L36-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557) · [After (L36-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/220.js#L36-L130) · [Before (L26-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/220.js#L26-L28)

```diff
-     function MI(II, JI) {
-       const iI = II[JI];
-       return void 0 === iI || null === ("pet" === JI ? gI(iI) : wI(iI)) ? null : iI
+     function zO(OO) {
+       return OO.findIndex((OO => null !== OO))
+     }
+ 
+     function EO(OO) {
+       let {
+         closed: DO,
+         closedDrawing: MO,
+         closedHighlight: TO,
+         pad: HO = !1
+       } = OO;
+       return SO()("EmoteWheelOverlay EmoteWheelOverlayInPlace", {
+         EmoteWheelOverlayPad: HO,
+         EmoteWheelOverlayClosed: DO,
+         EmoteWheelOverlayClosedDrawing: DO && MO,
+         EmoteWheelOverlayClosedHighlight: DO && TO
+ ... (79 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/220.js` (Changed code · before: `L31` → after: `L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557) · [After (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/220.js#L133) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/220.js#L31)

```diff
-   38920: (II, JI, iI) => {
+   12632: (OO, DO, MO) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/220.js` (Changed code · before: `L33-L34` → after: `L135-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557) · [After (L135-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/220.js#L135-L137) · [Before (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/220.js#L33-L34)

```diff
-       c: () => mI,
-       g: () => rI
+       e: () => yO,
+       g: () => RO,
+       j: () => jO
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/220.js` (Changed code · before: `L36` → after: `L139-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557) · [After (L139-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/220.js#L139-L161) · [Before (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/220.js#L36)

```diff
-     var pI = iI(12);
+     var TO = MO(63),
+       SO = MO(6963),
+       HO = MO(1410),
+       IO = MO(1926),
+       uO = MO(18),
+       kO = MO(6353),
+       aO = MO(3271),
+       QO = MO(706),
+       LO = MO(2601),
+       gO = MO(2654),
+       zO = MO(1489),
+       EO = MO(13),
+       PO = MO(2146),
+       xO = MO(12639),
+       XO = MO(12649),
+       pO = MO(12642),
+ ... (7 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/220.js` (Changed code · before: `L38-L39` → after: `L163-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557) · [After (L163-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/220.js#L163-L164) · [Before (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/220.js#L38-L39)

```diff
-     function rI(II, JI) {
-       return II && !JI
+     function RO() {
+       return null !== AO
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/220.js` (Changed code · before: `L43` → after: `L168-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557) · [After (L168-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/220.js#L168-L343) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/220.js#L43)

```diff
-       return rI(pI.d.get("isTouchScreen"), pI.d.get("clientEscMenuOptions").touchActionButtons)
+       return "pad" === AO
+     }
+ 
+     function eO() {
+       return "inGame" === EO.e.get("gameState") && !(0, PO.v)()
+     }
+     const yO = (0, TO.memo)((function() {
+       const {
+         t: OO
+       } = (0, zO.E)(), {
+         userContext: DO
+       } = (0, HO.d)(), [MO, EO] = (0, TO.useState)(null), [jO, yO] = (0, TO.useState)(null), iO = (0, TO.useRef)(null), YO = (0, TO.useCallback)((OO => {
+         iO.current = OO, yO(OO)
+       }), []), WO = (0, TO.useRef)(0), fO = (0, TO.useRef)(null), NO = (0, TO.useRef)({
+         x: 0,
+         y: 0
+ ... (160 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/220.js` (Changed code · before: `L46` → after: `L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557) · [After (L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/220.js#L346) · [Before (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/220.js#L46)

```diff
-   12516: (II, JI, iI) => {
+   12684: (OO, DO, MO) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/220.js` (Changed code · before: `L51` → after: `L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557R354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557) · [After (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/220.js#L354) · [Before (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/220.js#L51)

```diff
-       m: () => wI
+       k: () => XO
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/220.js` (Changed code · before: `L53-L55` → after: `L356-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557) · [After (L356-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/220.js#L356-L366) · [Before (L53-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/220.js#L53-L55)

```diff
-     var pI = iI(19);
-     const rI = "touchSprintChanged";
-     let mI = !0;
+     var TO = MO(63),
+       SO = MO(4241),
+       HO = MO(18),
+       IO = MO(13),
+       uO = MO(12691),
+       kO = MO(12677),
+       aO = MO(888),
+       QO = MO(4882);
+     const LO = 2e3,
+       gO = 2,
+       zO = 8;
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/220.js` (Changed code · before: `L57-L58` → after: `L368-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557R368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557) · [After (L368-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/220.js#L368-L394) · [Before (L57-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/220.js#L57-L58)

```diff
-     function EI() {
-       return mI
+     function EO(OO, DO) {
+       let {
+         lowPriority: MO = !1
+       } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const TO = OO.map((OO => {
+         const DO = new Image;
+         return MO && (DO.fetchPriority = "low"), DO.src = OO, DO.decode().catch((() => {}))
+       }));
+       return new Promise((OO => {
+         const MO = setTimeout((() => {
+           OO("timed out")
+         }), DO);
+         Promise.all(TO).then((() => {
+           clearTimeout(MO), OO("decoded")
+         }))
+       }))
+ ... (11 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/220.js` (Changed code · before: `L62` → after: `L398-L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557R398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557) · [After (L398-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/220.js#L398-L438) · [Before (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/220.js#L62)

```diff
-       II !== mI && (mI = II, pI.p.Mx(rI, II))
+       let DO = () => {};
+       const MO = () => {
+         DO = (0, aO.d)((DO => {
+           DO.timeRemaining() < zO ? MO() : OO()
+         }))
+       };
+       return MO(), () => {
+         DO()
+       }
+     }
+ 
+     function XO(OO, DO) {
+       let MO = () => {},
+         TO = null;
+       const SO = () => {
+         MO = OO((() => {
+ ... (25 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/220.js` (Changed code · before: `L66` → after: `L442-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557R442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557) · [After (L442-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/220.js#L442-L511) · [Before (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/220.js#L66)

```diff
-       return null !== II && null !== JI && II > JI
+       let {
+         drawsOnShow: MO = !1,
+         keepsWatching: aO = !1
+       } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const QO = MO || aO,
+         LO = (0, SO.l)(),
+         [gO, zO] = (0, TO.useState)((() => LO.shown || !QO && IO.e.get("isAppSkipped"))),
+         [EO, xO] = (0, TO.useState)(!1);
+       return (0, TO.useEffect)((() => {
+         if (gO) return;
+         let MO, TO = !1,
+           SO = () => {},
+           EO = performance.now(),
+           XO = () => {},
+           wO = !QO,
+           CO = null,
+ ... (54 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/220.js` (Changed code · before: `L69` → after: `L514-L552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557R514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557) · [After (L514-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/220.js#L514-L552) · [Before (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/220.js#L69)

```diff
-   45809: (II, JI, iI) => {
+   12642: (OO, DO, MO) => {
+     MO.d(DO, {
+       C: () => QO,
+       F: () => gO,
+       G: () => zO,
+       e: () => HO,
+       i: () => uO,
+       l: () => aO,
+       o: () => kO,
+       p: () => IO,
+       s: () => SO,
+       t: () => TO,
+       x: () => EO,
+       z: () => LO
+     });
+     const TO = 14,
+ ... (23 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/220.js` (Changed code · before: `L72` → after: `L555-L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557R555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557) · [After (L555-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/220.js#L555-L556) · [Before (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/220.js#L72)

```diff
-       e: () => gI
+       c: () => zO,
+       d: () => EO
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/220.js` (Changed code · before: `L74-L129` → after: `L558-L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557R558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557) · [After (L558-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/220.js#L558-L693) · [Before (L74-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/220.js#L74-L129)

```diff
-     var pI = iI(13011),
-       rI = iI(12989),
-       mI = iI(468),
-       EI = iI(6254);
-     const gI = {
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
- ... (40 more removed lines; see GitHub link above)
+     var TO = MO(63),
+       SO = MO(13),
+       HO = MO(12677),
+       IO = MO(12684),
+       uO = MO(4882),
+       kO = MO(12639),
+       aO = MO(12691),
+       QO = MO(1687);
+     const LO = 150,
+       gO = 1e3;
+ 
+     function zO() {
+       const OO = (0, QO.i)("wheelClosedDraw");
+       return "zero" === OO || "off" === OO ? OO : "nearZero"
+     }
+ 
+ ... (120 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/220.js` (Changed code · before: `L131-L142` → after: `L695-L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557R695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557) · [After (L695-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/220.js#L695-L735) · [Before (L131-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/220.js#L131-L142)

```diff
-       "Maple Door|meta|rot3|closed": {
-         positions: [{
-           block: "Maple Door|meta|rot3|closed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Maple Door Top|meta|rot3|closed",
-           x: 0,
-           y: 1,
-           z: 0
-         }]
+       HO = OO => OO.length >= 2,
+       IO = OO => "specialAction" !== OO.kind,
+       uO = (OO, DO) => {
+         if (null === OO || null === DO) return OO === DO;
+         if (OO.kind !== DO.kind) return !1;
+         switch (OO.kind) {
+           case "reload":
+             return !0;
+           case "specialAction":
+             return OO.action === DO.action;
+           case "customButton":
+             return OO.id === DO.id && OO.icon === DO.icon;
+           case "touchButton":
+             return OO.label === DO.label
+         }
+       }
+ ... (25 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/220.js` (Changed code · before: `L144-L155` → after: `L737-L880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557R737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557) · [After (L737-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/220.js#L737-L880) · [Before (L144-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/220.js#L144-L155)

```diff
-       "Maple Door|meta|rot3|open": {
-         positions: [{
-           block: "Maple Door|meta|rot3|open",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Maple Door Top|meta|rot3|open",
-           x: 0,
-           y: 1,
-           z: 0
-         }]
+       EO = () => {
+         const [OO, DO] = (0, TO.useState)(gO);
+         return (0, HO.f)(uO.h, DO), OO
+       }
+   },
+   12585: (OO, DO, MO) => {
+     MO.d(DO, {
+       c: () => HO,
+       d: () => TO,
+       h: () => SO,
+       i: () => uO,
+       k: () => kO,
+       n: () => aO,
+       p: () => IO
+     });
+     const TO = "controllerActionHintChanged",
+ ... (128 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/220.js` (Changed code · before: `L157-L168` → after: `L882-L884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557R882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557) · [After (L882-L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/220.js#L882-L884) · [Before (L157-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/220.js#L157-L168)

```diff
-       "Maple Door|meta|rot4|closed": {
-         positions: [{
-           block: "Maple Door|meta|rot4|closed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Maple Door Top|meta|rot4|closed",
-           x: 0,
-           y: 1,
-           z: 0
-         }]
+       SO = OO => {
+         const DO = OO.vendorName;
+         return "string" === typeof DO ? DO : void 0
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/220.js` (Changed code · before: `L170-L181` → after: `L886-L899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557R886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557) · [After (L886-L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/220.js#L886-L899) · [Before (L170-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/220.js#L170-L181)

```diff
-       "Maple Door|meta|rot4|open": {
-         positions: [{
-           block: "Maple Door|meta|rot4|open",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Maple Door Top|meta|rot4|open",
-           x: 0,
-           y: 1,
-           z: 0
-         }]
+       HO = OO => {
+         const DO = OO;
+         return {
+           index: DO.index,
+           id: DO.id,
+           connected: DO.connected,
+           mapping: DO.mapping,
+           buttons: Array.from(DO.buttons, (OO => ({
+             pressed: OO.pressed,
+             value: OO.value
+           }))),
+           axes: Array.from(DO.axes),
+           vendorName: SO(OO)
+         }
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/220.js` (Changed code · before: `L183-L194` → after: `L901-L942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557R901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557) · [After (L901-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/220.js#L901-L942) · [Before (L183-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/220.js#L183-L194)

```diff
-       "Pine Door": {
-         positions: [{
-           block: "Pine Door",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Pine Door Top",
-           x: 0,
-           y: 1,
-           z: 0
-         }]
+       IO = ((OO, DO) => {
+         const MO = TO(OO, "index"),
+           HO = TO(OO, "id"),
+           IO = TO(OO, "connected"),
+           uO = TO(OO, "mapping"),
+           kO = TO(OO, "buttons"),
+           aO = TO(OO, "axes"),
+           QO = TO(DO, "pressed"),
+           LO = TO(DO, "value");
+         return MO && HO && IO && uO && kO && aO && QO && LO ? OO => {
+           const DO = kO.call(OO),
+             TO = aO.call(OO),
+             gO = {
+               index: Number(MO.call(OO)),
+               id: String(HO.call(OO)),
+               connected: !0 === IO.call(OO),
+ ... (26 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/220.js` (Changed code · before: `L196-L203` → after: `L944-L969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557R944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557) · [After (L944-L969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/220.js#L944-L969) · [Before (L196-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/220.js#L196-L203)

```diff
-       "Pine Door|meta|rot1|open": {
-         positions: [{
-           block: "Pine Door|meta|rot1|open",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Pine Door Top|meta|rot1|open",
+       SO = 1e3,
+       HO = 100;
+     class IO {
+       constructor() {
+         this.deadzone = 0, this.anchor = null, this.steadyMs = 0, this.lastMs = null, this.returning = !0, this.anchorLearned = !1
+       }
+       observe(OO, DO) {
+         const MO = null === this.lastMs ? 0 : Math.min(Math.max(0, DO - this.lastMs), HO);
+         this.lastMs = DO;
+         const IO = Math.hypot(OO.x, OO.y);
+         if (IO >= TO.max) return this.anchor = null, void(this.returning = !0);
+         IO >= TO.min || (this.returning = !1);
+         const uO = this.anchor;
+         if (!uO || Math.hypot(OO.x - uO.x, OO.y - uO.y) > .03) return this.anchorLearned && (this.returning = !1), this.anchor = {
+           x: OO.x,
+           y: OO.y
+ ... (10 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/220.js` (Changed code · before: `L205-L207` → after: `L971-L1029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557R971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557) · [After (L971-L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/220.js#L971-L1029) · [Before (L205-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/220.js#L205-L207)

```diff
-           y: 1,
-           z: 0
-         }]
+           y: 0
+         } : OO
+       }
+     }
+   },
+   11974: (OO, DO, MO) => {
+     MO.d(DO, {
+       d: () => SO
+     });
+     const TO = OO => ({
+         pressed: OO,
+         value: OO ? 1 : 0
+       }),
+       SO = OO => {
+         const DO = DO => {
+             var MO;
+ ... (43 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/220.js` (Changed code · before: `L209-L4104` → after: `L1031-L1033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557R1031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557) · [After (L1031-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/220.js#L1031-L1033) · [Before (L209-L4104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/220.js#L209-L4104)

```diff
-       "Pine Door|meta|rot2|closed": {
-         positions: [{
-           block: "Pine Door|meta|rot2|closed",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Pine Door Top|meta|rot2|closed",
-           x: 0,
-           y: 1,
-           z: 0
-         }]
-       },
-       "Pine Door|meta|rot2|open": {
-         positions: [{
-           block: "Pine Door|meta|rot2|open",
- ... (3880 more removed lines; see GitHub link above)
+       HO = () => {
+         var OO;
+         return null !== (OO = TO) && void 0 !== OO && OO.canCycle() ? TO.cycle : null
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/220.js` (Changed code · before: `L4152` → after: `L1036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557R1036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557) · [After (L1036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/220.js#L1036) · [Before (L4152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/220.js#L4152)

```diff
-   45939: (II, JI, iI) => {
+   12667: (OO, DO, MO) => {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/220.js` (Changed code · before: `L4154-L4155` → after: `L1038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557R1038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557) · [After (L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/220.js#L1038) · [Before (L4154-L4155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/220.js#L4154-L4155)

```diff
-       b: () => dI,
-       c: () => tI,
+       d: () => SO,
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/220.js` (Changed code · before: `L4157-L4290` → after: `L1040-L1054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557R1040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557) · [After (L1040-L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/220.js#L1040-L1054) · [Before (L4157-L4290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/220.js#L4157-L4290)

```diff
-       k: () => UI,
-       o: () => sI
-     });
-     var pI = iI(9606),
-       rI = iI(12989),
-       mI = iI(45941),
-       EI = iI(468);
-     const gI = {
-         wx: .25,
-         fluidDrag: 2,
-         fluidDragHorizontal: 0,
-         fluidDragVertical: 2,
-         gravityMultiplier: 2,
-         width: .5,
-         height: 1.2,
-         canRun: !1,
- ... (118 more removed lines; see GitHub link above)
+       i: () => HO,
+       m: () => TO,
+       n: () => uO,
+       r: () => aO,
+       t: () => QO
+     });
+     const TO = "controllerActionWheelOpen",
+       SO = "controllerActionWheelAim",
+       HO = "controllerActionWheelCommit",
+       IO = "controllerActionWheelClose",
+       uO = "controllerActionWheelPick";
+     let kO = !1;
+     const aO = () => kO,
+       QO = OO => {
+         kO = OO
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/220.js` (Changed code · before: `L4292-L4320` → after: `L1056-L1064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557R1056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557) · [After (L1056-L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/220.js#L1056-L1064) · [Before (L4292-L4320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/220.js#L4292-L4320)

```diff
-     }
-     const PI = {
-       [pI.f.KART]: {},
-       [pI.f.OFF_ROADER]: kI,
-       [pI.f.CAR]: {
-         wx: 2.75,
-         gravityMultiplier: 3.5,
-         jumpMultiplier: 2.625,
-         speedMultiplier: 11,
-         fluidSpeedMultiplier: .0367,
-         riderOffset: [0, 0, -.25],
-         effect: {
-           name: "Driving",
-           icon: "Light Blue Car"
-         },
-         horizontalBounciness: .45,
- ... (13 more removed lines; see GitHub link above)
+   },
+   12658: (OO, DO, MO) => {
+     MO.d(DO, {
+       b: () => HO,
+       c: () => SO
+     });
+     let TO = 0;
+     const SO = () => {
+         TO++
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/220.js` (Changed code · before: `L4322-L4352` → after: `L1066-L1084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557R1066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557) · [After (L1066-L1084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/220.js#L1066-L1084) · [Before (L4322-L4352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/220.js#L4322-L4352)

```diff
-       [pI.f.GOLD_MINING_DRILL]: eI("Gold Mining Drill", 5),
-       [pI.f.IRON_MINING_DRILL]: eI("Iron Mining Drill", 4),
-       [pI.f.DIAMOND_MINING_DRILL]: eI("Diamond Mining Drill", 6),
-       [pI.f.MOONSTONE_MINING_DRILL]: eI("Moonstone Mining Drill", 7),
-       [pI.f.ARMORED_CAR]: {
-         wx: 4.5,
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
+       HO = () => TO
+   },
+   12536: (OO, DO, MO) => {
+     MO.d(DO, {
+       c: () => kO,
+       g: () => SO,
+       k: () => IO,
+       m: () => HO,
+       o: () => TO,
+       p: () => aO
+     });
+     const TO = "controllerQuickChatWheelOpen",
+       SO = "controllerQuickChatWheelAim",
+       HO = "controllerQuickChatWheelCommit",
+       IO = "controllerQuickChatWheelClose";
+     let uO = !1;
+ ... (3 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/220.js` (Changed code · before: `L4354` → after: `L1086-L1111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557R1086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557) · [After (L1086-L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/220.js#L1086-L1111) · [Before (L4354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/220.js#L4354)

```diff
-     };
+   },
+   12691: (OO, DO, MO) => {
+     MO.d(DO, {
+       A: () => wO,
+       E: () => EO,
+       F: () => yO,
+       J: () => zO,
+       b: () => xO,
+       c: () => PO,
+       g: () => CO,
+       k: () => NO,
+       l: () => XO,
+       p: () => YO,
+       r: () => fO,
+       v: () => sO,
+       y: () => pO
+ ... (10 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/220.js` (Changed code · before: `L4356-L4365` → after: `L1113-L1116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557R1113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557) · [After (L1113-L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/220.js#L1113-L1116) · [Before (L4356-L4365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/220.js#L4356-L4365)

```diff
-     function DI(II) {
-       return {
-         model: "cameraDirection",
-         maxSpeed: II,
-         minSpeed: .5,
-         pitchAcceleration: .0125,
-         friction: 0,
-         impulseDecayTicks: 100,
-         biasMagnitude: 1.5,
-         excessVelocityBleedPerTick: .5
+     function gO() {
+       let OO = 0;
+       return DO => {
+         OO >= uO || (OO++, (0, IO.f)("frame", `${DO} at ${(0,HO.d)(performance.now())} ms${OO===uO?" (last of these lines)":""}`))
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/220.js` (Changed code · before: `L4435-L4500` → after: `L1120-L1134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557R1120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557) · [After (L1120-L1134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/220.js#L1120-L1134) · [Before (L4435-L4500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/220.js#L4435-L4500)

```diff
-     function hI(II) {
-       return {
-         effect: {
-           name: "Floating",
-           icon: `${II} Balloon`,
-           duration: 16e3
-         }
-       }
-     }
-     const ZI = {
-       [pI.s.ROTATION_1]: {
-         fixedHeading: 0
-       },
-       [pI.s.ROTATION_2]: {
-         fixedHeading: Math.PI / 2
-       },
- ... (50 more removed lines; see GitHub link above)
+     function zO() {
+       if (LO = 0, kO) return;
+       kO = !0, document.hidden && (aO = performance.now()), document.addEventListener("visibilitychange", (() => {
+         document.hidden ? (aO = performance.now(), QO = null) : QO = performance.now()
+       }));
+       const OO = gO();
+       TO.k.subscribe("cameraZoomSet", (DO => {
+         0 === LO && DO > 0 ? OO(`zoom left first person (to ${DO.toFixed(1)})`) : LO > 0 && 0 === DO && OO("zoom back to first person"), LO = DO
+       }));
+       const DO = gO(),
+         MO = {
+           requestEmoteWheelHoldOpen: "held key",
+           requestToggleEmoteWheel: "toggle",
+           requestEmoteWheelPadOpen: "pad",
+           requestEmoteRepeatLast: "pad tap, or the last emote"
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/220.js` (Changed code · before: `L4502-L4537` → after: `L1136-L1138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557R1136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557) · [After (L1136-L1138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/220.js#L1136-L1138) · [Before (L4502-L4537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/220.js#L4502-L4537)

```diff
-         const wI = {};
-         for (const mI in this.tierSettings) {
-           const II = Number(mI);
-           wI[II] = {
-             speedMultiplier: EI.tiers[II],
-             canAutoStep: gI.tiers[II]
-           }
-         }
-         this.tierBlockLookups = wI
-       }
-       getAllSettingsForTier(II) {
-         return null === II ? this.baseSettings : this.tierSettings[II]
-       }
-       getBlockLookupsForTier(II) {
-         return null === II ? this.baseBlockLookups : this.tierBlockLookups[II]
-       }
- ... (20 more removed lines; see GitHub link above)
+       for (const [SO, HO] of Object.entries(MO)) TO.k.subscribe(SO, (() => {
+         DO(`emote wheel asked for (${HO})`)
+       }))
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/220.js` (Changed code · before: `L4540-L4544` → after: `L1141-L1142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557R1141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557) · [After (L1141-L1142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/220.js#L1141-L1142) · [Before (L4540-L4544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/220.js#L4540-L4544)

```diff
-     function cI(II) {
-       return (0, EI.Hc)(II) ? null : (0, EI.bb)(rI.i, (JI => {
-         var iI;
-         return null !== (iI = II[(0, rI.c)(JI)]) && void 0 !== iI ? iI : 1
-       }), Float64Array)
+     function EO(OO, DO, MO) {
+       (0, IO.k)("frame") && (0, IO.f)("frame", `${OO} prewarm ${DO} after ${Math.round(MO)} ms, at ${(0,HO.d)(performance.now())} ms`)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/220.js` (Changed code · before: `L4547-L4551` → after: `L1145-L1146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557R1145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557) · [After (L1145-L1146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/220.js#L1145-L1146) · [Before (L4547-L4551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/220.js#L4547-L4551)

```diff
-     function nI(II) {
-       return (0, EI.Hc)(II) ? null : (0, EI.bb)(rI.i, (JI => {
-         const iI = II[(0, rI.c)(JI)];
-         return void 0 === iI ? KI.Unset : iI ? KI.On : KI.Off
-       }), Uint8Array)
+     function PO(OO, DO) {
+       (0, IO.k)("frame") && (0, IO.f)("frame", `chat effect prewarm scope ${OO}, worn in the room: [${DO.join(", ")}], at ${(0,HO.d)(performance.now())} ms`)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/220.js` (Changed code · before: `L4635-L4654` → after: `L1150-L1152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557R1150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557) · [After (L1150-L1152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/220.js#L1150-L1152) · [Before (L4635-L4654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/220.js#L4635-L4654)

```diff
-       return {
-         meshItemName: `INTERNAL_MESH_${II}`,
-         physicsState: {
-           type: pI.o.CAR,
-           tier: JI
-         },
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
- ... (4 more removed lines; see GitHub link above)
+       if ((0, IO.k)("frame")) {
+         const TO = "menu" === MO ? "for the menu's tiles" : "for a player present";
+         (0, IO.f)("frame", `chat effect prewarm drew ${OO} ${TO} after ${Math.round(DO)} ms, at ${(0,HO.d)(performance.now())} ms`)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/220.js` (Changed code · before: `L4866-L4872` → after: `L1156-L1157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557R1156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557) · [After (L1156-L1157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/220.js#L1156-L1157) · [Before (L4866-L4872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/220.js#L4866-L4872)

```diff
-     function tI(II, JI) {
-       const iI = II.validBlockIds;
-       if (Array.isArray(iI)) return iI.includes(JI) || JI === VI && iI.includes(FI);
-       if (JI === AI) return !1;
-       if ("solidBlocks" === iI) return !0 !== rI.e[JI].Pk;
-       if ("solidBlocksOrFluid" === iI) return !0;
-       throw new Error(`Unsupported validBlockIds for ${JI}: ${JSON.stringify(iI)}`)
+     function XO(OO, DO, MO) {
+       (0, IO.k)("frame") && (0, IO.f)("frame", `emote wheel drawn closed (opacity ${MO}) ${OO} after ${Math.round(DO)} ms, at ${(0,HO.d)(performance.now())} ms`)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/220.js` (Changed code · before: `L4874-L4880` → after: `L1159-L1172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557R1159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557) · [After (L1159-L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/220.js#L1159-L1172) · [Before (L4874-L4880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/220.js#L4874-L4880)

```diff
-     const SI = {
-         meshAttachment: {
-           size: .12,
-           offset: [0, 1.8, -.24],
-           rotation: [0, 0, 0]
-         }
-       },
+ 
+     function pO(OO, DO, MO) {
+       (0, IO.k)("frame") && (0, IO.f)("frame", `join wait prewarm ${OO} ${DO} after ${Math.round(MO)} ms, at ${(0,HO.d)(performance.now())} ms`)
+     }
+ 
+     function wO(OO) {
+       (0, IO.k)("frame") && (0, IO.f)("frame", `join wait prewarm off (${OO}), at ${(0,HO.d)(performance.now())} ms`)
+     }
+ 
+     function CO() {
+       (0, IO.k)("frame") && (0, IO.f)("frame", `emote wheel closed draw off (wheelClosedDraw=off), at ${(0,HO.d)(performance.now())} ms`)
+     }
+     const ZO = 1e3,
+       KO = 5e3,
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/220.js` (Changed code · before: `L4882-L4993` → after: `L1174-L1176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557R1174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557) · [After (L1174-L1176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/220.js#L1174-L1176) · [Before (L4882-L4993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/220.js#L4882-L4993)

```diff
-         "Yellow Balloon": {
-           ...SI,
-           physicsState: {
-             type: pI.o.BALLOON,
-             tier: pI.b.YELLOW
-           }
-         },
-         "White Balloon": {
-           ...SI,
-           physicsState: {
-             type: pI.o.BALLOON,
-             tier: pI.b.WHITE
-           }
-         },
-         "Red Balloon": {
-           ...SI,
- ... (96 more removed lines; see GitHub link above)
+         watching: !1,
+         longestMs: 0,
+         frames: 0
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/220.js` (Changed code · before: `L4998` → after: `L1181-L1189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557R1181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557) · [After (L1181-L1189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/220.js#L1181-L1189) · [Before (L4998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/220.js#L4998)

```diff
-       return null === II || void 0 === II ? null : null !== (JI = TI[II]) && void 0 !== JI ? JI : null
+       UO.watching && (UO.frames++, UO.longestMs = Math.max(UO.longestMs, OO), null !== (DO = jO) && void 0 !== DO && DO.tailOver && WO())
+     }
+     let AO = "unknown",
+       RO = null,
+       jO = null,
+       eO = 0;
+ 
+     function yO(OO) {
+       AO = OO
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/220.js` (Changed code · before: `L5041-L5043` → after: `L1193-L1235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557R1193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557) · [After (L1193-L1235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/220.js#L1193-L1235) · [Before (L5041-L5043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/220.js#L5041-L5043)

```diff
-       return II === pI.o.DEFAULT || function(II) {
-         return YI.has(II) || RI.has(II)
-       }(II)
+       return OO.join(",")
+     }
+ 
+     function YO(OO, DO) {
+       RO = {
+         atMs: performance.now(),
+         by: OO,
+         slots: iO(DO)
+       }
+     }
+ 
+     function WO() {
+       var OO;
+       const DO = jO;
+       if (null === DO) return;
+       jO = null, null !== DO.timer && clearTimeout(DO.timer);
+ ... (27 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/220.js` (Changed code · before: `L5047` → after: `L1239-L1243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557R1239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557) · [After (L1239-L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/220.js#L1239-L1243) · [Before (L5047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/220.js#L5047)

```diff
-       return !QI(II) && II !== pI.o.SLEEPING
+       YO("open", OO);
+       const DO = jO;
+       null !== DO && null === DO.closedMs && (DO.closedMs = performance.now(), DO.timer = setTimeout((() => {
+         DO.tailOver = !0, DO.timer = setTimeout(WO, KO)
+       }), ZO))
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/220.js` (Changed code · before: `L5050` → after: `L1246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557R1246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557) · [After (L1246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/220.js#L1246) · [Before (L5050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/220.js#L5050)

```diff
-   45955: (II, JI, iI) => {
+   12677: (OO, DO, MO) => {
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/220.js` (Changed code · before: `L5052-L5055` → after: `L1248-L1330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557R1248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557) · [After (L1248-L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/220.js#L1248-L1330) · [Before (L5052-L5055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/220.js#L5052-L5055)

```diff
-       e: () => mI,
-       i: () => EI,
-       m: () => rI,
-       n: () => gI
+       c: () => EO
+     });
+     var TO = MO(1609),
+       SO = MO(2345),
+       HO = MO(11970),
+       IO = MO(1879),
+       uO = MO(11962),
+       kO = MO(1894),
+       aO = MO(11974);
+     const QO = 2e3,
+       LO = 300,
+       gO = .25,
+       zO = ["keydown", "keyup", "pointermove", "pointerdown", "pointerup", "pointercancel", "touchstart", "touchmove", "wheel"];
+ 
+     function EO() {
+       let OO = performance.now();
+ ... (67 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/220.js` (Changed code · before: `L5057-L5059` → after: `L1332-L1334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557R1332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557) · [After (L1332-L1334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/220.js#L1332-L1334) · [Before (L5057-L5059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/220.js#L5057-L5059)

```diff
-     var pI = iI(476);
-     const rI = ["Snowball", "Snowball Launcher", "Pebble", "Reinforced Pebble", "Ball", "Reinforced Ball", "Mango", "Moonstone Orb", ...iI(780).v.map((II => `${II} Spawn Orb`)), "Fireball", "RPG", "Obby RPG", "Super RPG", "Grenade Launcher", "Iceball", "Bouncy Bomb", "Coconut", " … [truncated]
-       mI = ["Obby RPG"];
+     var TO = MO(12615),
+       SO = MO(675),
+       HO = MO(761);
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/220.js` (Changed code · before: `L5062-L5068` → after: `L1337-L1344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557R1337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557) · [After (L1337-L1344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/220.js#L1337-L1344) · [Before (L5062-L5068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/220.js#L5062-L5068)

```diff
-       const JI = II.indexOf("|");
-       return -1 === JI ? {
-         item: II,
-         clientPredictedThrower: null
-       } : {
-         item: II.slice(0, JI),
-         clientPredictedThrower: II.slice(JI + 1)
+       var DO, MO;
+       if ((0, SO.B)(OO)) return !0;
+       const IO = null !== (DO = null === (MO = HO.siteUsedData[HO.siteUsed]) || void 0 === MO ? void 0 : MO.adConfig.showRewardedAds) && void 0 !== DO && DO;
+       for (const SO in OO) {
+         const DO = OO[SO];
+         if (null !== DO && void 0 !== DO && DO.items)
+           for (const OO in DO.items)
+             if ((0, TO.m)(DO.items[OO], IO)) return !1
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/220.js` (Changed code · before: `L5071-L5072` → after: `L1348-L1349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557R1348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-9c02ba0210ac88250571a560713157c6ed661f983e86a1a448ee373ab76ec557) · [After (L1348-L1349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/220.js#L1348-L1349) · [Before (L5071-L5072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/220.js#L5071-L5072)

```diff
-     const gI = [...rI, "Arrow", "Arrow of Speed", "Arrow of Slowness", "Arrow of Poison", "Arrow of Weakness", "Arrow of Knockback", "Arrow of Strength", "Arrow of Defense", "Arrow of Invisibility", "Arrow of Jumping", "Arrow of Milk", "Arrow of Instant Damage", "Arrow of Regener … [truncated]
-   }
+   },
+   12711: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/221.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/221.js` (52 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/221.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/221.js#L2)

```diff
- export const ids = [221, 298];
+ export const ids = [221];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/221.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/221.js#L4)

```diff
-   42069: (II, JI, iI) => {
+   42057: (OO, DO, MO) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L7-L8` → after: `L7-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L7-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/221.js#L7-L12) · [Before (L7-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/221.js#L7-L8)

```diff
-       g: () => eI,
-       j: () => DI
+       h: () => pO,
+       j: () => zO,
+       l: () => CO,
+       m: () => gO,
+       o: () => wO,
+       p: () => XO
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L10-L18` → after: `L14-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/221.js#L14-L22) · [Before (L10-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/221.js#L10-L18)

```diff
-     var pI = iI(1427),
-       rI = iI.n(pI),
-       mI = iI(4566),
-       EI = iI(38357),
-       gI = iI(42073),
-       wI = iI(1566),
-       MI = iI(38350),
-       uI = iI(42071),
-       xI = iI(1453);
+     var TO = MO(38945),
+       SO = MO(4260),
+       HO = MO(4269),
+       IO = MO(12540),
+       uO = MO(1926),
+       kO = MO(6643),
+       aO = MO(63),
+       QO = MO(80),
+       LO = MO(1386);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L20-L38` → after: `L24-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L24-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/221.js#L24-L27) · [Before (L20-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/221.js#L20-L38)

```diff
-     function kI(II) {
-       let {
-         achievementKey: JI,
-         unlockedAt: iI
-       } = II;
-       const {
-         t: pI,
-         selectedLanguage: rI
-       } = (0, wI.D)(), gI = (0, mI.j)(JI), kI = EI.d.getDefinition(JI);
-       if (!gI || !kI) return null;
-       const eI = null === iI ? kI.title : `${kI.title}\n${pI("achievements:unlockedOn",{date:(0,uI.b)(rI.code,iI)})}`;
-       return (0, xI.jsx)("span", {
-         className: "UnlockedAchievementIcon",
-         title: eI,
-         children: (0, xI.jsx)(MI.b, {
-           scope: gI.scope,
- ... (3 more removed lines; see GitHub link above)
+     function gO() {
+       var OO;
+       return (0, uO.g)(SO.d, (0, SO.B)()), (0, LO.jsx)(LO.Fragment, {
+         children: null === (OO = (0, SO.B)()) || void 0 === OO ? void 0 : OO.content
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L45-L46` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/221.js#L34) · [Before (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/221.js#L45-L46)

```diff
-         unlock: iI,
-         onPick: pI
+         show: MO
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L48-L68` → after: `L36-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L36-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/221.js#L36-L51) · [Before (L48-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/221.js#L48-L68)

```diff
-       const {
-         t: rI
-       } = (0, wI.D)(), mI = null === iI.achKey ? null : EI.d.getDefinition(iI.achKey);
-       if (null !== iI.achKey && !mI) return null;
-       const gI = null !== iI.achKey ? (0, xI.jsx)(kI, {
-         achievementKey: iI.achKey,
-         unlockedAt: iI.achUnlockedAt
-       }) : (0, xI.jsx)("span", {
-         className: "UnlockedAchievementIcon",
-         title: rI("achievements:secretTitle"),
-         children: (0, xI.jsx)(PI, {
-           scope: iI.achScope
-         })
-       });
-       return pI ? (0, xI.jsx)("button", {
-         type: "button",
- ... (5 more removed lines; see GitHub link above)
+       (0, uO.g)(SO.d, (0, SO.B)());
+       const kO = null === (DO = (0, SO.B)()) || void 0 === DO ? void 0 : DO.menu;
+       return (0, aO.useEffect)((() => {
+         var OO;
+         MO || (null === kO || void 0 === kO || null === (OO = kO.onClose) || void 0 === OO || OO.call(kO), (0, HO.p)())
+       }), [MO, kO]), (0, aO.useEffect)((() => MO ? (0, IO.f)(HO.v, HO.h) : void 0), [MO]), (0, LO.jsx)(TO.b, {
+         showing: MO,
+         globallyUniqueKey: "clientGameMenu",
+         children: null === kO || void 0 === kO ? void 0 : kO.content
+       })
+     }
+     const EO = new Map;
+ 
+     function PO(OO) {
+       let DO = EO.get(OO);
+       return DO || (DO = new kO.e, EO.set(OO, DO)), DO
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L73` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/221.js#L56) · [Before (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/221.js#L73)

```diff
-         scope: JI
+         placement: DO = "bottom"
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L75-L79` → after: `L58-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L58-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/221.js#L58-L64) · [Before (L75-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/221.js#L75-L79)

```diff
-       return (0, xI.jsx)(MI.b, {
-         scope: JI,
-         id: "",
-         locked: !1,
-         hidden: !0
+       const MO = (0, aO.useRef)(null);
+       return (0, aO.useLayoutEffect)((() => PO(DO).claim(MO.current)), [DO]), (0, LO.jsx)("div", {
+         ref: MO,
+         id: `clientGameHud-${DO}`,
+         style: {
+           display: "contents"
+         }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L84` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/221.js#L69) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/221.js#L84)

```diff
-       return EI.d.getKnownKeys(II)
+       return (0, kO.i)(PO(OO))
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L89-L92` → after: `L74-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L74-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/221.js#L74-L75) · [Before (L89-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/221.js#L89-L92)

```diff
-         showcase: JI,
-         compact: iI = !1,
-         showsEmptySlots: pI = !1,
-         onPick: mI
+         children: DO,
+         placement: MO = "bottom"
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L96-L127` → after: `L85-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L85-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/221.js#L85-L91) · [Before (L96-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/221.js#L96-L127)

```diff
-         className: rI()("AchievementShowcaseBanner", {
-           Compact: iI
-         }),
-         children: Array.from({
-           length: pI ? gI.e : wI.length
-         }, ((II, JI) => {
-           const pI = JI < wI.length ? wI[JI] : null,
-             gI = null === pI ? null : EI.d.getDefinition(pI),
-             MI = (0, xI.jsxs)(xI.Fragment, {
-               children: [null !== pI && (0, xI.jsx)(kI, {
-                 achievementKey: pI,
-                 unlockedAt: null
-               }), !iI && gI && (0, xI.jsx)("span", {
-                 className: "AchievementShowcaseSlotTitle",
-                 children: gI.title
-               })]
- ... (16 more removed lines; see GitHub link above)
+         className: "ClientGameTopCentre",
+         style: null === OO ? void 0 : {
+           "--top-hud-floor": `${OO}px`
+         },
+         children: (0, LO.jsx)(xO, {
+           placement: "topCentre"
+         })
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L131` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/221.js#L95) · [Before (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/221.js#L131)

```diff
-   56073: (II, JI, iI) => {
+   38945: (OO, DO, MO) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L133` → after: `L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/221.js#L97) · [Before (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/221.js#L133)

```diff
-       d: () => wI
+       b: () => HO
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L135-L139` → after: `L99-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/221.js#L99-L100) · [Before (L135-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/221.js#L135-L139)

```diff
-     var pI = iI(1566),
-       rI = iI(2008),
-       mI = iI(45036),
-       EI = iI(42071),
-       gI = iI(1453);
+     var TO = MO(6977),
+       SO = MO(6963);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L143-L144` → after: `L104-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L104-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/221.js#L104-L109) · [Before (L143-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/221.js#L143-L144)

```diff
-         claim: JI,
-         onClaim: iI
+         children: DO,
+         showing: MO,
+         globallyUniqueKey: HO,
+         alwaysMountChildren: IO = !1,
+         doGameplayStartStopOnShow: uO = !0,
+         keepsMovement: kO = !1
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L146-L151` → after: `L111-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L111-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/221.js#L111-L120) · [Before (L146-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/221.js#L146-L151)

```diff
-       const {
-         t: wI,
-         selectedLanguage: MI
-       } = (0, pI.D)(), uI = MI.code, xI = (0, mI.h)(JI.keys.join()), kI = JI.keys.length, eI = kI > 0, PI = (0, EI.M)(wI, uI, JI.xp);
-       let DI = null;
-       if (JI.inGames > 0) {
+       return (0, SO.e)(!0, MO, HO, kO), (0, TO.d)(uO, MO), MO || IO ? DO : null
+     }
+   },
+   12540: (OO, DO, MO) => {
+     MO.d(DO, {
+       c: () => HO,
+       f: () => SO
+     });
+     let TO = null;
+     const SO = function(OO) {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L153` → after: `L122-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L122-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/221.js#L122-L123) · [Before (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/221.js#L153)

```diff
-           count: JI.inGames.toLocaleString(uI)
+           cycle: OO,
+           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L155-L158` → after: `L125-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L125-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/221.js#L125-L131) · [Before (L155-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/221.js#L155-L158)

```diff
-         DI = null === JI.inGameScope ? wI(eI ? "achievements:profileClaimMoreInGames" : "achievements:profileClaimInGames", II) : wI(eI ? "achievements:profileClaimMoreInGame" : "achievements:profileClaimInGame", {
-           ...II,
-           game: (0, EI.A)(wI, JI.inGameScope)
-         })
+         return TO = DO, () => {
+           TO === DO && (TO = null)
+         }
+       },
+       HO = () => {
+         var OO;
+         return null !== (OO = TO) && void 0 !== OO && OO.canCycle() ? TO.cycle : null
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L161-L164` → after: `L149-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L149-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/221.js#L149-L153) · [Before (L161-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/221.js#L161-L164)

```diff
-         className: "PlayerProfileAchievementsClaim",
-         children: [kI > 0 && (0, gI.jsx)(rI.p, {
-           className: "PlayerProfileAchievementsClaimButton",
-           disabled: xI.claiming,
+         className: "ClientGameMapZoomControls",
+         children: [(0, SO.jsx)("button", {
+           type: "button",
+           "aria-label": MO,
+           disabled: DO.view.zoom >= TO.e,
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L166` → after: `L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/221.js#L155) · [Before (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/221.js#L166)

```diff
-             xI.send((() => iI(JI.keys)))
+             DO.zoomBy(HO)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L168-L176` → after: `L157-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L157-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/221.js#L157-L165) · [Before (L168-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/221.js#L168-L176)

```diff
-           children: [1 === kI ? wI("achievements:profileClaimOne") : wI("achievements:profileClaimMany", {
-             count: kI.toLocaleString(uI)
-           }), ...null === PI ? [] : [PI]].join(" \xb7 ")
-         }), xI.failed && (0, gI.jsx)("span", {
-           className: "PlayerProfileAchievementsNote",
-           children: wI("achievements:claimFailed")
-         }), null !== DI && (0, gI.jsx)("span", {
-           className: "PlayerProfileAchievementsNote",
-           children: DI
+           children: "+"
+         }), (0, SO.jsx)("button", {
+           type: "button",
+           "aria-label": IO,
+           disabled: DO.view.zoom <= 1,
+           onClick: () => {
+             DO.zoomBy(1 / HO)
+           },
+           children: "\u2212"
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L181` → after: `L170-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L170-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/221.js#L170-L194) · [Before (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/221.js#L181)

```diff
-   42089: (II, JI, iI) => {
+   66825: (OO, DO, MO) => {
+     function TO(OO, DO, MO) {
+       var TO;
+       const {
+         width: SO,
+         height: HO
+       } = MO, IO = null !== (TO = OO.text) && void 0 !== TO ? TO : OO, uO = (IO.x / 100 - .5) * SO, kO = (IO.y / 100 - .5) * HO, aO = SO / 2 - DO.x;
+       if (null !== OO.text && Math.abs(uO) <= aO && kO >= DO.top - HO / 2 && kO <= HO / 2 - DO.bottom) return {
+         x: IO.x,
+         y: IO.y
+       };
+       const QO = Math.min(0 === uO ? 1 / 0 : aO / Math.abs(uO), kO > 0 ? (HO / 2 - DO.bottom) / kO : kO < 0 ? (DO.top - HO / 2) / kO : 1 / 0);
+       return !Number.isFinite(QO) || QO < 0 ? {
+         x: 50,
+         y: 50
+       } : {
+ ... (9 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L183-L184` → after: `L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/221.js#L196) · [Before (L183-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/221.js#L183-L184)

```diff
-       c: () => kI,
-       f: () => wI,
+       e: () => SO,
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L187` → after: `L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/221.js#L200) · [Before (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/221.js#L187)

```diff
-       l: () => EI,
+       n: () => gO,
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L190-L192` → after: `L203-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L203-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/221.js#L203-L215) · [Before (L190-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/221.js#L190-L192)

```diff
-     var pI = iI(38357),
-       rI = iI(4572),
-       mI = iI(4566);
+     const TO = {
+         zoom: 1,
+         x: 0,
+         y: 0
+       },
+       SO = 12,
+       HO = {
+         x0: 0,
+         y0: 0,
+         x1: 1,
+         y1: 1
+       },
+       IO = .45;
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L194-L195` → after: `L217-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L217-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/221.js#L217-L218) · [Before (L194-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/221.js#L194-L195)

```diff
-     function EI(II) {
-       return II.achRecent.length > 0 || II.achSets.some((II => II.achUnlocked > 0))
+     function uO(OO, DO, MO) {
+       return Math.min(MO, Math.max(DO, OO))
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L198-L200` → after: `L221-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L221-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/221.js#L221-L236) · [Before (L198-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/221.js#L198-L200)

```diff
-     function gI(II, JI) {
-       var iI;
-       return JI || (null !== (iI = II.achXp) && void 0 !== iI ? iI : 0) > 0 || EI(II)
+     function kO(OO, DO, MO) {
+       const TO = Math.min(1, MO * DO / OO),
+         SO = Math.min(1, OO / (MO * DO));
+       return {
+         x0: (1 - TO) / 2,
+         y0: (1 - SO) / 2,
+         x1: (1 + TO) / 2,
+         y1: (1 + SO) / 2
+       }
+     }
+ 
+     function aO(OO, DO, MO, TO) {
+       const SO = DO * (TO - MO);
+       if (SO <= 1) return .5 - DO * (MO + TO) / 2;
+       const HO = IO * Math.min(1, SO - 1);
+       return uO(OO, 1 - DO * TO - HO, HO - DO * MO)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L204-L213` → after: `L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/221.js#L240) · [Before (L204-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/221.js#L204-L213)

```diff
-       let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pI.d;
-       const EI = [],
-         gI = [];
-       let wI = 0;
-       for (const pI of II) {
-         const II = iI.getDefinition(pI);
-         II && iI.givesClaimAt(pI, JI) && (iI.isClaimableIn(pI, []) ? (EI.push(pI), wI += (0, rI.ib)(II)) : gI.push((0, mI.j)(pI).scope))
-       }
-       if (0 === EI.length && 0 === gI.length) return null;
-       const MI = new Set(gI);
+       const MO = uO(OO.zoom, 1, SO);
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L215-L218` → after: `L242-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L242-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/221.js#L242-L244) · [Before (L215-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/221.js#L215-L218)

```diff
-         keys: EI,
-         xp: wI,
-         inGames: gI.length,
-         inGameScope: 1 === MI.size ? [...MI][0] : null
+         zoom: MO,
+         x: aO(OO.x, MO, DO.x0, DO.x1),
+         y: aO(OO.y, MO, DO.y0, DO.y1)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L222-L228` → after: `L248-L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L248-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/221.js#L248-L256) · [Before (L222-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/221.js#L222-L228)

```diff
-     function MI(II) {
-       return II.achSets.filter((II => II.achScope !== rI.mb && II.achUnlocked > 0)).sort(((II, JI) => JI.achUnlocked - II.achUnlocked || JI.achUnlocked / JI.achTotal - II.achUnlocked / II.achTotal))
-     }
-     const uI = 4;
- 
-     function xI(II) {
-       return II > uI + 1 ? uI : II
+     function LO(OO, DO, MO, TO) {
+       let IO = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : HO;
+       const kO = uO(OO.zoom * DO, 1, SO),
+         aO = kO / OO.zoom;
+       return QO({
+         zoom: kO,
+         x: MO - (MO - OO.x) * aO,
+         y: TO - (TO - OO.y) * aO
+       }, IO)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L231-L232` → after: `L259-L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L259-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/221.js#L259-L265) · [Before (L231-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/221.js#L231-L232)

```diff
-     function kI(II) {
-       return II.achRecent.filter((JI => null === JI.achKey || !II.achShowcase.includes(JI.achKey)))
+     function gO(OO, DO, MO) {
+       let TO = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : HO;
+       return QO({
+         zoom: OO.zoom,
+         x: OO.x + DO,
+         y: OO.y + MO
+       }, TO)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L235-L238` → after: `L268-L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L268-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/221.js#L268-L270) · [Before (L235-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/221.js#L235-L238)

```diff
-   56082: (II, JI, iI) => {
-     iI.r(JI), iI.d(JI, {
-       LegacyPlayerProfileAchievements: () => cI,
-       default: () => yI
+   66878: (OO, DO, MO) => {
+     MO.d(DO, {
+       d: () => IO
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L240-L252` → after: `L272-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L272-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/221.js#L272-L274) · [Before (L240-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/221.js#L240-L252)

```diff
-     iI(56063), iI(42060);
-     var pI = iI(66),
-       rI = iI(41661),
-       mI = iI(1566),
-       EI = iI(45104),
-       gI = iI(45119),
-       wI = iI(45111),
-       MI = (iI(56071), iI(1857)),
-       uI = iI(45008),
-       xI = iI(46264),
-       kI = iI(1674),
-       eI = iI(42082),
-       PI = iI(1453);
+     var TO = MO(63),
+       SO = MO(66883),
+       HO = MO(1386);
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L256-L258` → after: `L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/221.js#L278) · [Before (L256-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/221.js#L256-L258)

```diff
-         player: JI,
-         own: iI,
-         openOnKey: pI
+         icon: DO
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L260-L268` → after: `L280-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L280-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/221.js#L280-L285) · [Before (L260-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/221.js#L260-L268)

```diff
-       const rI = (0, eI.g)({
-         ...(0, eI.e)(JI),
-         achAll: !0
-       });
-       return (0, PI.jsx)(LI, {
-         name: JI.name,
-         state: rI,
-         own: iI,
-         openOnKey: pI
+       const MO = (0, TO.useCallback)((OO => {
+         null === OO || void 0 === OO || OO.replaceChildren((0, SO.b)(DO))
+       }), [DO]);
+       return (0, HO.jsx)("span", {
+         className: "SkyblockMapIconSlot",
+         ref: MO
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L272-L310` → after: `L400-L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L400-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/221.js#L400-L402) · [Before (L272-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/221.js#L272-L310)

```diff
-     function LI(II) {
-       let {
-         name: JI,
-         state: iI,
-         own: pI = null,
-         openOnKey: rI = null
-       } = II;
-       const {
-         t: gI
-       } = (0, mI.D)(), MI = (0, uI.b)(), eI = "loaded" === iI.status ? iI.response : null, DI = (0, wI.i)(eI, pI), {
-         snapshot: LI
-       } = DI, XI = {
-         claims: DI.claims,
-         saveShowcase: DI.saveShowcase,
-         rarities: MI,
-         friends: null
- ... (23 more removed lines; see GitHub link above)
+     function ZO(OO, DO) {
+       const MO = document.createElement("img");
+       return MO.className = DO, MO.src = OO, MO.alt = "", MO.draggable = !1, MO
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L320-L342` → after: `L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/221.js#L406) · [Before (L320-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/221.js#L320-L342)

```diff
-       let {
-         player: JI,
-         isOwnProfile: iI
-       } = II;
-       const pI = (0, eI.g)((0, eI.e)(JI));
-       return (0, PI.jsx)(cI, {
-         state: pI,
-         isOwnProfile: iI,
-         onClaim: gI.d,
-         onSeeAll: II => {
-           ! function(II, JI) {
-             let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-             MI.NotificationProvider.showCustomPopup({
-               body: (0, PI.jsx)(DI, {
-                 player: II,
-                 own: JI,
- ... (7 more removed lines; see GitHub link above)
+       return Object.hasOwn(CO, OO) || OO.startsWith("npc_")
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L347-L352` → after: `L411-L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L411-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/221.js#L411-L426) · [Before (L347-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/221.js#L347-L352)

```diff
-       let {
-         state: iI,
-         isOwnProfile: pI,
-         onClaim: rI,
-         onSeeAll: EI
-       } = II;
+       const MO = null !== (DO = CO[OO]) && void 0 !== DO ? DO : OO.startsWith("npc_") ? IO : EO;
+       if ("portal" !== OO) return ZO(MO, "SkyblockMapIcon");
+       const TO = document.createElement("span");
+       TO.className = "SkyblockMapIcon Portal";
+       const SO = document.createElement("span");
+       return SO.className = "SkyblockMapIconTint", SO.style.maskImage = SO.style.webkitMaskImage = `url("${LO}")`, TO.append(ZO(MO, "SkyblockMapIconLayer"), SO, ZO(LO, "SkyblockMapIconLayer SkyblockMapIconShade")), TO
+     }
+   },
+   66923: (OO, DO, MO) => {
+     MO.d(DO, {
+       e: () => HO
+     });
+     var TO = MO(5581),
+       SO = MO(1489);
+ 
+     function HO(OO, DO, MO) {
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L355-L377` → after: `L429-L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L429-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/221.js#L429-L436) · [Before (L355-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/221.js#L355-L377)

```diff
-       } = (0, mI.D)(), wI = (0, hI.b)(), MI = "loaded" === iI.status ? iI.response.achView : void 0;
-       if (null === MI || MI && !(0, ZI.o)(MI, pI)) return null;
-       const uI = "loaded" === iI.status && pI ? iI.response.achOwnClaimable : null;
-       return (0, PI.jsxs)("section", {
-         className: "PlayerProfileAchievements",
-         children: [(0, PI.jsx)("h2", {
-           className: "PlayerProfileAchievementsTitle SmallTextBold",
-           children: gI("achievements:tab")
-         }), "loading" === iI.status && (0, PI.jsx)("div", {
-           className: "PlayerProfileAchievementsLoading"
-         }), "failed" === iI.status && (0, PI.jsx)("div", {
-           className: "PlayerProfileAchievementsNote",
-           children: gI("achievements:loadFailed")
-         }), MI && ((null !== (JI = MI.achXp) && void 0 !== JI ? JI : 0) > 0 || (0, ZI.l)(MI) ? (0, PI.jsx)(nI, {
-           view: MI,
-           isOwnProfile: pI,
- ... (7 more removed lines; see GitHub link above)
+       } = (0, SO.E)();
+       (0, TO.d)(15e3, MO);
+       const IO = Math.ceil((DO - Date.now()) / 6e4);
+       return IO <= 0 ? HO(OO.rotatesSoon) : IO < 60 ? HO(OO.rotatesMinutes, {
+         minutes: String(IO)
+       }) : HO(OO.rotatesHours, {
+         hours: String(Math.floor(IO / 60)),
+         minutes: String(IO % 60)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L381-L430` → after: `L446-L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L446-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/221.js#L446-L472) · [Before (L381-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/221.js#L381-L430)

```diff
-     function nI(II) {
-       var JI;
-       let {
-         view: iI,
-         isOwnProfile: gI,
-         claim: wI,
-         onClaim: MI,
-         onSeeAll: uI
-       } = II;
-       const {
-         t: xI,
-         selectedLanguage: kI
-       } = (0, mI.D)(), [eI, DI] = (0, pI.useState)(!1), LI = (0, HI.j)(iI.achShowcase), hI = (0, ZI.k)(iI), yI = (0, ZI.i)(hI.length), cI = (0, ZI.c)(iI);
-       return (0, PI.jsxs)("div", {
-         className: "PlayerProfileAchievementsBody",
-         children: [rI.b && (0, PI.jsx)(EI.d, {
- ... (34 more removed lines; see GitHub link above)
+     function SO(OO, DO) {
+       OO.playSound(DO, (0, TO.i)("rpgHandleSmallLeather"), 1, 1), OO.playSound(DO, "chestOpen", .6, 1)
+     }
+   },
+   66865: (OO, DO, MO) => {
+     MO.d(DO, {
+       b: () => uO
+     });
+     var TO = MO(63),
+       SO = MO(66859);
+     const HO = 4,
+       IO = .0015;
+ 
+     function uO(OO, DO, MO, uO) {
+       const [kO, aO] = (0, TO.useState)(SO.i);
+       (0, TO.useEffect)((() => {
+ ... (11 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L432-L445` → after: `L474-L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L474-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/221.js#L474-L501) · [Before (L432-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/221.js#L432-L445)

```diff
-           children: eI ? xI("achievements:showLess") : xI("achievements:moreGames", {
-             count: (hI.length - yI).toLocaleString(kI.code)
-           })
-         }), cI.length > 0 && (0, PI.jsxs)("div", {
-           className: "PlayerProfileAchievementsRecent",
-           children: [(0, PI.jsx)("span", {
-             className: "PlayerProfileAchievementsRecentLabel SmallTextLight",
-             children: xI("achievements:latest")
-           }), cI.map(((II, JI) => {
-             var iI;
-             return (0, PI.jsx)(HI.g, {
-               unlock: II,
-               onPick: () => {
-                 uI(II.achKey)
+           QO = new Map;
+         let LO = {
+             x: 0,
+             y: 0
+           },
+           gO = !1,
+           zO = 0;
+         const EO = OO => {
+             OO.preventDefault();
+             const DO = OO.deltaMode === WheelEvent.DOM_DELTA_LINE ? 16 * OO.deltaY : OO.deltaY,
+               MO = kO(OO);
+             aO((OO => (0, SO.o)(OO, Math.exp(-DO * IO), MO.x, MO.y, TO())))
+           },
+           PO = OO => {
+             "mouse" === OO.pointerType && 0 !== OO.button || (QO.set(OO.pointerId, kO(OO)), 1 === QO.size && (LO = {
+               x: OO.clientX,
+ ... (12 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L447-L453` → after: `L503-L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L503-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/221.js#L503-L504) · [Before (L447-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/221.js#L447-L453)

```diff
-             }, null !== (iI = II.achKey) && void 0 !== iI ? iI : `secret${JI}`)
-           }))]
-         }), (0, PI.jsx)("button", {
-           type: "button",
-           className: "PlayerProfileAchievementsSeeAll",
-           onClick: () => {
-             uI(null)
+               return zO = MO, void(gO = !0)
+             }!gO && Math.hypot(OO.clientX - LO.x, OO.clientY - LO.y) < HO || (gO || (gO = !0, MO.setPointerCapture(OO.pointerId)), aO((OO => (0, SO.n)(OO, IO.x - DO.x, IO.y - DO.y, TO()))))
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L455-L457` → after: `L506-L527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L506-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/221.js#L506-L527) · [Before (L455-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/221.js#L455-L457)

```diff
-           children: xI("achievements:seeAll")
-         })]
-       })
+           XO = OO => {
+             QO.delete(OO.pointerId), zO = 0
+           },
+           pO = OO => {
+             gO && (OO.stopPropagation(), OO.preventDefault(), gO = !1)
+           },
+           wO = new ResizeObserver((() => {
+             aO((OO => (0, SO.k)(OO, TO())))
+           }));
+         return wO.observe(MO), MO.addEventListener("wheel", EO, {
+           passive: !1
+         }), MO.addEventListener("pointerdown", PO), MO.addEventListener("pointermove", xO), MO.addEventListener("pointerup", XO), MO.addEventListener("pointercancel", XO), MO.addEventListener("click", pO, !0), () => {
+           wO.disconnect(), MO.removeEventListener("wheel", EO), MO.removeEventListener("pointerdown", PO), MO.removeEventListener("pointermove", xO), MO.removeEventListener("pointerup", XO), MO.removeEventListener("pointercancel", XO), MO.removeEventListener("click", pO, !0)
+         }
+       }), [OO, DO, MO, uO]);
+       return {
+ ... (6 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L460` → after: `L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/221.js#L530) · [Before (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/221.js#L460)

```diff
-   12527: (II, JI, iI) => {
+   39017: (OO, DO, MO) => {
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L463` → after: `L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/221.js#L533) · [Before (L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/221.js#L463)

```diff
-       e: () => wI
+       f: () => IO
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L465-L514` → after: `L535-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L535-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/221.js#L535-L715) · [Before (L465-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/221.js#L465-L514)

```diff
-     var pI = iI(12),
-       rI = iI(1829),
-       mI = iI(114);
-     const EI = {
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
-       damageTaken: {
-         pattern: [45],
- ... (34 more removed lines; see GitHub link above)
+     const TO = [{
+       threshold: 10n ** 180n,
+       suffix: "NoQig"
+     }, {
+       threshold: 10n ** 177n,
+       suffix: "OcQig"
+     }, {
+       threshold: 10n ** 174n,
+       suffix: "SpQig"
+     }, {
+       threshold: 10n ** 171n,
+       suffix: "SQig"
+     }, {
+       threshold: 10n ** 168n,
+       suffix: "QiQig"
+     }, {
+ ... (165 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L516-L521` → after: `L717-L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L717-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/221.js#L717-L737) · [Before (L516-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/221.js#L516-L521)

```diff
-     function gI() {
-       return (0, mI.isMobile)() && "function" === typeof navigator.vibrate
-     }
-     const wI = new class {
-       constructor(II) {
-         this.deps = II, this.lastAt = new Map, this.lastAnyAt = -1 / 0, this.playingUntil = -1 / 0, this.playingPriority = 0
+     function SO(OO) {
+       let DO, MO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
+       if ("number" === typeof OO) {
+         if (!Number.isFinite(OO)) return "0";
+         if (Math.abs(OO) < 100) {
+           const DO = OO < 0 ? "-" : "",
+             MO = Math.abs(OO);
+           return MO >= 10 ? `${DO}${MO.toFixed(1).replace(/\.0$/,"")}` : `${DO}${MO.toFixed(2).replace(/\.?0+$/,"")}`
+         }
+         DO = BigInt(Math.floor(OO))
+       } else DO = OO;
+       const SO = DO < 0n ? -DO : DO,
+         HO = DO < 0n ? "-" : "",
+         IO = SO.toString();
+       if (IO.length <= MO) return `${HO}${IO}`;
+       const uO = 3 * Math.floor((IO.length - 1) / 3);
+ ... (5 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L523-L530` → after: `L739-L753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L739-L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/221.js#L739-L753) · [Before (L523-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/221.js#L523-L530)

```diff
-       play(II, JI) {
-         var iI;
-         if (!this.deps.enabled()) return;
-         const pI = EI[II],
-           rI = null !== JI && void 0 !== JI ? JI : pI.pattern;
-         if (null === rI) return void console.warn("No vibration pattern for", II);
-         const mI = this.deps.now();
-         mI - this.lastAnyAt < 40 && pI.priority < this.playingPriority || mI - (null !== (iI = this.lastAt.get(II)) && void 0 !== iI ? iI : -1 / 0) < pI.minGapMs || mI < this.playingUntil && pI.priority < this.playingPriority || (this.lastAt.set(II, mI), this.lastAnyAt = mI, this … [truncated]
+       const {
+         threshold: kO,
+         suffix: aO
+       } = TO[TO.length - uO / 3], QO = SO / kO, LO = Number(1000n * (SO % kO) / kO), gO = Number(QO) + LO / 1e3;
+       let zO;
+       return zO = gO >= 100 ? Math.floor(gO).toString() : gO >= 10 ? gO.toFixed(1).replace(/\.0$/, "") : gO.toFixed(2).replace(/\.?0+$/, ""), `${HO}${zO}${aO}`
+     }
+     const HO = TO.map((OO => {
+       let {
+         threshold: DO,
+         suffix: MO
+       } = OO;
+       return {
+         threshold: Number(DO),
+         suffix: MO
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L532-L538` → after: `L755-L776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L755-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/221.js#L755-L776) · [Before (L532-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/221.js#L532-L538)

```diff
-     }({
-       vibrate: II => {
-         navigator.vibrate([...II])
-       },
-       now: () => performance.now(),
-       enabled: () => gI() && pI.d.get("isTouchScreen") && pI.d.get("clientEscMenuOptions").vibration && !(0, rI.f)()
-     })
+     })).filter((OO => {
+       let {
+         threshold: DO
+       } = OO;
+       return Number.isFinite(DO)
+     }));
+ 
+     function IO(OO) {
+       const DO = Math.abs(OO),
+         MO = OO < 0 ? "-" : "";
+       for (const {
+           threshold: TO,
+           suffix: SO
+         }
+         of HO)
+         if (DO >= TO) {
+ ... (6 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L540-L544` → after: `L778-L803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L778-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/221.js#L778-L803) · [Before (L540-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/221.js#L540-L544)

```diff
-   39331: (II, JI, iI) => {
-     iI.d(JI, {
-       d: () => pI
-     });
-     const pI = 10
+   22286: OO => {
+     OO.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAFT2lUWHRYTUw6Y29tLmFkb2JlLnhtcAAAAAAAPD94cGFja2V0IGJlZ2luPSLvu78iIGlkPSJXNU0wTXBDZWhpSHpyZVN6TlRjemtjOWQiPz4KPHg6eG1wbWV0YSB4bWxuczp4PSJhZG9iZTpuczptZXRhLyIgeDp4bXB0az0iWE1QIENvcmUgNS41LjAiPgog … [truncated]
+   },
+   24406: OO => {
+     OO.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAABgWlDQ1BzUkdCIElFQzYxOTY2LTIuMQAAKJF1kc8rRFEUxz9miMYIsbCweGlYDflREymLmRgKizHKYPPmmTejZsbrvZFkq2wVJTZ+LfgL2CprpYiUbFkTG/ScZ6Zmkjm3c8/nfu89p3vPBVc0rWWsym7IZHNmJBxUZmKzSvUzNbTSyCAeVbOMiamRKGXt444K … [truncated]
+   },
+   26799: OO => {
+     OO.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAGtJREFUGJVjYKAC+A/FDAwMDAxMuBR9fr6D4esduAasCv9/fr6D4cX7yyiC6Ar/f36+g4GBgYFBQlAXp0K4InTTGBgYGBjRrYOZxPTVg4FbBUUNROHXO6iYgYHhv3eYEHafImMXfz6siggCADC+M1RlDaxOAAAAAElFTkSuQmCC"
+   },
+   28369: OO => {
+     OO.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAE9JREFUGJVjYCASMKLx/+OSR1b4/z9PMqqqL3OxGcbwHxl3MXj9/8+T/B+LLQgNNVHm/6E24FT4f2qRG9xUXAqRFTHgUoiuCNnNWD1COQAAFWcvZJ927BwAAAAASUVORK5CYII="
+   },
+   29992: OO => {
+     OO.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAAAXNSR0IArs4c6QAAAH1JREFUGJVjYKAC+A/FDAwMDAxMuBSdyDdkWLzBGKYBq8L/J+wNGR4se4IiiK7w/wl7QwYGBgYGBS0ZnArhih5cQzUNWeH/E/mGcAUKWjIMtwuZGGIDzjIwMDAwwgkGBob/UIfDQWzAWQbvMCHGraveYXoCGbv482HxJxEAAJssJtLE … [truncated]
+   },
+   30006: OO => {
+ ... (10 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/221.js` (Changed code · before: `L546-L547` → after: `L805-L807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0R805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-92b8edaa1547ea76def83a23ade0f2077d8c14a8961cdc3ce1c911cd952eefb0) · [After (L805-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/221.js#L805-L807) · [Before (L546-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/221.js#L546-L547)

```diff
-   56071: () => {},
-   56063: () => {}
+   66906: OO => {
+     OO.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAT0lEQVR4nGNgIAP8h2JcfDD4X2lg/D9RRhQmCWbnq6piKAYrRMf52BSCTHAU54QrArGRbEA18ev3X3CFIDZOq2GmwkzDqxAdY/U5DkwaAACgalVtqFSm5wAAAABJRU5ErkJggg=="
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/222.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/222.js` (51 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5)

#### 1. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L4-L6` → after: `L4-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/222.js#L4-L12) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/222.js#L4-L6)

```diff
-   12623: (II, JI, iI) => {
-     iI.r(JI), iI.d(JI, {
-       default: () => GJ
+   42057: (OO, DO, MO) => {
+     MO.d(DO, {
+       e: () => xO,
+       h: () => pO,
+       j: () => zO,
+       l: () => CO,
+       m: () => gO,
+       o: () => wO,
+       p: () => XO
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L8-L49` → after: `L14-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/222.js#L14-L22) · [Before (L8-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/222.js#L8-L49)

```diff
-     var pI = iI(2089),
-       rI = iI(12),
-       mI = iI(7313),
-       EI = iI(66),
-       gI = iI(2002);
-     var wI = iI(2679),
-       MI = iI(2083),
-       uI = iI(1857),
-       xI = iI(1566),
-       kI = iI(12625),
-       eI = iI(12627),
-       PI = iI(12630),
-       DI = iI(3132),
-       LI = iI(765),
-       XI = iI(1488),
-       HI = iI(1562),
- ... (26 more removed lines; see GitHub link above)
+     var TO = MO(38945),
+       SO = MO(4260),
+       HO = MO(4269),
+       IO = MO(12540),
+       uO = MO(1926),
+       kO = MO(6643),
+       aO = MO(63),
+       QO = MO(80),
+       LO = MO(1386);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L52-L54` → after: `L25-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L25-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/222.js#L25-L28) · [Before (L52-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/222.js#L52-L54)

```diff
-       (0, EI.useEffect)((() => {
-         OI.f.skipPlayWait()
-       }), [])
+       var OO;
+       return (0, uO.g)(SO.d, (0, SO.B)()), (0, LO.jsx)(LO.Fragment, {
+         children: null === (OO = (0, SO.B)()) || void 0 === OO ? void 0 : OO.content
+       })
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L59-L60` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/222.js#L34) · [Before (L59-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/222.js#L59-L60)

```diff
-         onApply: JI,
-         onSkip: iI
+         show: MO
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L62-L85` → after: `L36-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L36-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/222.js#L36-L44) · [Before (L62-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/222.js#L62-L85)

```diff
-       const {
-         t: pI
-       } = (0, xI.D)();
-       return RI(), (0, YI.jsx)(dI.f, {
-         icon: "download",
-         title: "customTexturePack:downloadTitle",
-         subtitle: (0, YI.jsxs)("div", {
-           className: "CustomTexturePackDownloaderSubtitleText",
-           children: [pI("customTexturePack:downloadPrompt"), (0, YI.jsx)("div", {
-             className: "CustomTexturePackDownloaderWarningText",
-             children: pI("customTexturePack:authorWarning")
-           }), (0, YI.jsx)("div", {
-             className: "CustomTexturePackDownloaderSecondaryText",
-             children: pI("customTexturePack:existingPackSaved")
-           })]
-         }),
- ... (8 more removed lines; see GitHub link above)
+       (0, uO.g)(SO.d, (0, SO.B)());
+       const kO = null === (DO = (0, SO.B)()) || void 0 === DO ? void 0 : DO.menu;
+       return (0, aO.useEffect)((() => {
+         var OO;
+         MO || (null === kO || void 0 === kO || null === (OO = kO.onClose) || void 0 === OO || OO.call(kO), (0, HO.p)())
+       }), [MO, kO]), (0, aO.useEffect)((() => MO ? (0, IO.f)(HO.v, HO.h) : void 0), [MO]), (0, LO.jsx)(TO.b, {
+         showing: MO,
+         globallyUniqueKey: "clientGameMenu",
+         children: null === kO || void 0 === kO ? void 0 : kO.content
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L91-L92` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/222.js#L56) · [Before (L91-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/222.js#L91-L92)

```diff
-         onRetry: JI,
-         onSkip: iI
+         placement: DO = "bottom"
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L94-L104` → after: `L58-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L58-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/222.js#L58-L63) · [Before (L94-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/222.js#L94-L104)

```diff
-       return RI(), (0, YI.jsx)(dI.f, {
-         icon: "face-worried",
-         title: "customTexturePack:errorTitle",
-         subtitle: "customTexturePack:checkFailed",
-         confirm: {
-           text: "general:tryAgain",
-           onClick: JI
-         },
-         cancel: {
-           text: "customTexturePack:skip",
-           onClick: iI
+       const MO = (0, aO.useRef)(null);
+       return (0, aO.useLayoutEffect)((() => PO(DO).claim(MO.current)), [DO]), (0, LO.jsx)("div", {
+         ref: MO,
+         id: `clientGameHud-${DO}`,
+         style: {
+           display: "contents"
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L144-L159` → after: `L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/222.js#L69) · [Before (L144-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/222.js#L144-L159)

```diff
-       II.setGamePackConfirm(vI), BI = II
-     }
-     var JJ = iI(1239),
-       iJ = iI(6777),
-       pJ = iI(6752),
-       rJ = iI(2485),
-       mJ = iI(12656),
-       EJ = iI(2462),
-       gJ = iI(12658),
-       wJ = iI(3044),
-       MJ = iI(12666),
-       uJ = iI(6534);
-     class xJ extends Error {
-       constructor() {
-         super("A later join started before matchmaking ahead could")
-       }
+       return (0, kO.i)(PO(OO))
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L173-L181` → after: `L72-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L72-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/222.js#L72-L78) · [Before (L173-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/222.js#L173-L181)

```diff
-     function yJ() {
-       !(0, KJ.f)("portrait_fov_v1") && (0, hJ.g)() && ((0, KJ.k)("portrait_fov_v1"), (0, ZJ.reportAbTestClick)("portrait_fov_v1", "portrait_fov.start"), (0, qJ.flushClientAnalyticsEvents)())
-     }
-     var cJ = iI(1169);
- 
-     function nJ(II, JI, iI) {
-       let pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, jI.j)();
-       const rI = (0, jI.g)((0, GI.d)(II, JI), pI);
-       return void 0 === iI ? rI : (0, GI.m)(rI, iI)
+     function pO(OO) {
+       let {
+         children: DO,
+         placement: MO = "bottom"
+       } = OO;
+       const TO = XO(MO);
+       return TO ? (0, QO.createPortal)(DO, TO) : null
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L185` → after: `L83-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L83-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/222.js#L83-L92) · [Before (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/222.js#L185)

```diff
-       wI.gameBridge.send("setLookSensitivity", (0, HJ.e)())
+       const OO = (0, kO.i)(wO);
+       return (0, LO.jsx)("div", {
+         className: "ClientGameTopCentre",
+         style: null === OO ? void 0 : {
+           "--top-hud-floor": `${OO}px`
+         },
+         children: (0, LO.jsx)(xO, {
+           placement: "topCentre"
+         })
+       })
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L187` → after: `L94-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L94-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/222.js#L94-L100) · [Before (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/222.js#L187)

```diff
-     const FJ = 45e3;
+   },
+   38945: (OO, DO, MO) => {
+     MO.d(DO, {
+       b: () => HO
+     });
+     var TO = MO(6977),
+       SO = MO(6963);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L190-L195` → after: `L103-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L103-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/222.js#L103-L111) · [Before (L190-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/222.js#L190-L195)

```diff
-       return DI.d.setupDiscordLobby(II, "classic").then((() => ({
-         next: "matchmake",
-         discordContext: II
-       }))).catch((II => (console.error("Failed to setup discord lobby", II), {
-         next: "back"
-       })))
+       let {
+         children: DO,
+         showing: MO,
+         globallyUniqueKey: HO,
+         alwaysMountChildren: IO = !1,
+         doGameplayStartStopOnShow: uO = !0,
+         keepsMovement: kO = !1
+       } = OO;
+       return (0, SO.e)(!0, MO, HO, kO), (0, TO.d)(uO, MO), MO || IO ? DO : null
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L199-L204` → after: `L141-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L141-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/222.js#L141-L152) · [Before (L199-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/222.js#L199-L204)

```diff
-       switch (II.next) {
-         case "joinWithContext":
-           return NJ(II.discordContext);
-         case "discordLogin":
-           return {
-             next: "discordLogin"
+       const [DO] = (0, SO.b)(), [MO, HO] = (0, TO.useState)(!1);
+       return (0, TO.useLayoutEffect)((() => {
+         if (!OO) return;
+         const DO = document.querySelector(`.${aO}`),
+           MO = document.querySelector(`.${QO}`),
+           TO = () => {
+             const TO = OO.getBoundingClientRect(),
+               SO = DO ? DO.getBoundingClientRect().right : 0,
+               IO = MO ? MO.getBoundingClientRect().left : window.innerWidth,
+               uO = TO.left < SO + kO,
+               aO = TO.right > IO - kO;
+             HO(uO || aO)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L206-L284` → after: `L154-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L154-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/222.js#L154-L157) · [Before (L206-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/222.js#L206-L284)

```diff
-         case "joinByName":
-           return {
-             next: "matchmake"
-           }
-       }
-     }
- 
-     function VJ(II) {
-       if (null === II || void 0 === II || !II.isError()) return !1;
-       const JI = II.asError();
-       return JI.code === LI.n.REQUEST_TO_MATCHMAKING && !(0, DJ.c)(JI.debugResult.error)
-     }
- 
-     function bJ(II) {
-       return !0 === (null === II || void 0 === II ? void 0 : II.isError()) && !0 === II.asError().debugResult.serverWaitEnded
-     }
- ... (63 more removed lines; see GitHub link above)
+         TO();
+         const SO = new ResizeObserver(TO);
+         return SO.observe(OO), DO && SO.observe(DO), MO && SO.observe(MO), () => {
+           SO.disconnect()
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L286-L295` → after: `L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/222.js#L159) · [Before (L286-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/222.js#L286-L295)

```diff
-       }), (async II => {
-         var iI;
-         if (EI) return;
-         const pI = (0, nI.G)();
-         null !== pI && (await pI, II.aborted) || (null !== (iI = oI.d[JI]) && void 0 !== iI && iI.playAdBeforeMatchmaking ? (OI.f.skipPlayWait(), await new Promise((II => {
-           (0, nI.db)((() => {
-             II(!0)
-           }), "video_start")
-         }))) : (0, nI.db)((() => {}), "video_start"))
-       }))
+       }), [OO, DO]), MO
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L298-L594` → after: `L168-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L168-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/222.js#L168-L171) · [Before (L298-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/222.js#L298-L594)

```diff
-     function GJ() {
-       const {
-         t: II
-       } = (0, xI.D)(), JI = (0, MI.useNavigatePreserveSearch)(), iI = (0, pI.r)(), DI = (0, pI.A)(), HI = (0, EI.useRef)({
-         t: II,
-         navigate: JI
-       });
-       HI.current = {
-         t: II,
-         navigate: JI
-       };
-       const GI = (0, EI.useRef)("");
-       GI.current = iI.pathname + iI.search;
-       const {
-         gameState: fI,
-         clientEscMenuOptions: tI
- ... (281 more removed lines; see GitHub link above)
+     function wO(OO, DO, MO) {
+       for (const TO of MO) DO.includes(TO) || OO.observe(TO);
+       for (const TO of DO) MO.includes(TO) || OO.unobserve(TO);
+       return MO
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L617-L647` → after: `L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/222.js#L175) · [Before (L617-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/222.js#L617-L647)

```diff
-       const iI = !0 === JI.debugResult.gameRefused,
-         mI = iI || JI.code === pI.n.REQUEST_TO_MATCHMAKING ? (0, eI.k)(JI.message) : null;
-       if (null !== mI) return ZI(II, II((0, eI.o)(mI)), II(eI.n[mI])), !0;
-       if (iI) return async function(II) {
-         const {
-           gameNameWithVariation: JI,
-           lobbyName: iI,
-           shownLobbyName: pI
-         } = wI.gameBridge.latest("connectedGame"), rI = "classic" === JI && (0, gI.s)(iI) ? pI : await (0, MI.i)(II, JI, iI);
-         return "" !== rI ? II("general:cantJoinGame", {
-           game: rI
-         }) : II("general:cantJoinThisGame")
-       }(II).then((iI => {
-         ZI(II, iI, JI.message)
-       })), !0;
-       const {
- ... (15 more removed lines; see GitHub link above)
+       return KO(OO).some((OO => UO(OO, DO)))
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L651-L653` → after: `L179-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L179-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/222.js#L179-L182) · [Before (L651-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/222.js#L651-L653)

```diff
-       !0 !== (null === JI || void 0 === JI ? void 0 : JI.takenDown) ? ZI(II, II("general:cantJoinThisGame"), rI.e.customGameTakenDown.text) : qI(II, "lock", II("studio:gameTakenDownTitle", {
-         game: JI.name
-       }), II("studio:viewInStudio"), JI.schematicId)
+       return KO(OO).some((OO => {
+         var MO;
+         return OO.getBoundingClientRect().bottom > DO.top && 0 !== (null === (MO = OO.closest(`.${uO.j}-exit`)) || void 0 === MO ? void 0 : MO.getBoundingClientRect().height) && UO(OO, DO)
+       }))
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L656-L672` → after: `L185-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L185-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/222.js#L185-L186) · [Before (L656-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/222.js#L656-L672)

```diff
-     function HI() {
-       return (0, mI.y)(wI.gameBridge.latest("connectedGame").gameNameWithVariation)
-     }
-     async function qI(II, JI, iI, pI, rI) {
-       !0 === await xI.NotificationProvider.showPromptPopup({
-         icon: JI,
-         title: iI,
-         confirmText: pI,
-         cancelText: II("general:cancel")
-       }).getResult() && (0, PI.navigatePreserveSearch)((0, DI.t)((0, EI.d)(rI), "manage"))
-     }
-     async function hI(II) {
-       try {
-         return await uI.e.getGame(await kI.userContextManager.getCurrentUserContext(), II, !0)
-       } catch (JI) {
-         return (0, uI.i)(JI) || console.error(`Failed to get game ${II}`, JI), null
- ... (1 more removed lines; see GitHub link above)
+     function KO(OO) {
+       return Array.from(OO.querySelectorAll(`:scope > .${uO.j} .NotificationToast`))
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L675-L682` → after: `L189-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L189-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/222.js#L189-L192) · [Before (L675-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/222.js#L675-L682)

```diff
-     function ZI(II, JI, iI) {
-       xI.NotificationProvider.showPromptPopup({
-         icon: "lock",
-         title: JI,
-         subtitle: iI,
-         confirmText: II("general:ok"),
-         cancelText: ""
-       })
+     function UO(OO, DO) {
+       const MO = OO.getBoundingClientRect(),
+         TO = new DOMMatrixReadOnly(getComputedStyle(OO).transform).m41;
+       return MO.width > 0 && DO.left < MO.right - TO + kO && DO.right > MO.left - TO - kO
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L693` → after: `L195-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L195-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/222.js#L195-L197) · [Before (L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/222.js#L693)

```diff
-       reason: "matchNotKept"
+       top: null,
+       bottom: null,
+       belowToasts: null
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L704-L709` → after: `L200-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L200-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/222.js#L200-L220) · [Before (L704-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/222.js#L704-L709)

```diff
-     function kI() {
-       const II = MI.currentUrl.getSearchParam(MI.MATCH_REPLAY_PARAM);
-       return null === II ? null : (MI.currentUrl.removeSearchParam(MI.MATCH_REPLAY_PARAM), function(II) {
-         return "string" === typeof II && EI.test(II)
-       }(II) ? II : null)
-     }
+     function AO(OO) {
+       let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : OO,
+         MO = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+         SO = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       const [uO, aO] = (0, TO.useState)(sO), QO = (0, TO.useRef)(null);
+       return (0, TO.useLayoutEffect)((() => {
+         if (!OO) return;
+         const TO = new ResizeObserver((() => {
+           KO()
+         }));
+         TO.observe(OO), DO && DO !== OO && TO.observe(DO);
+         let uO = [],
+           gO = null;
+ 
+         function XO(OO, DO, MO) {
+           aO((TO => TO.top === OO && TO.bottom === DO && TO.belowToasts === MO ? TO : {
+ ... (5 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L711-L713` → after: `L222-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L222-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/222.js#L222-L226) · [Before (L711-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/222.js#L711-L713)

```diff
-     function eI() {
-       return MI.currentUrl.getSearchParam(MI.MATCH_REPLAY_PARAM)
-     }
+         function ZO(OO) {
+           var MO, TO;
+           const SO = null !== (MO = null === DO || void 0 === DO || null === (TO = DO.offsetParent) || void 0 === TO ? void 0 : TO.getBoundingClientRect().top) && void 0 !== MO ? MO : 0;
+           return Math.ceil(OO + kO / 2) - Math.round(SO)
+         }
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L715-L728` → after: `L228-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L228-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/222.js#L228-L251) · [Before (L715-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/222.js#L715-L728)

```diff
-     function PI(II) {
-       let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : eI();
-       if (null === JI) return II;
-       const iI = new URL(II, window.location.origin);
-       return iI.searchParams.set(MI.MATCH_REPLAY_PARAM, JI), iI.pathname + iI.search + iI.hash
-     }
-     async function DI(II) {
-       (0, xI.i)(xI.b.matchDownloading);
-       try {
-         return {
-           bytes: await wI.e.getMatchReplay(await uI.userContextManager.getCurrentUserContext(), II),
-           source: {
-             fileName: II.slice(II.lastIndexOf("/") + 1)
-           }
+         function KO() {
+           var DO;
+           const HO = OO.getBoundingClientRect(),
+             IO = Math.ceil(HO.bottom),
+             aO = function() {
+               var OO, DO;
+               const MO = EO.map((OO => document.querySelector(OO))).filter((OO => null !== OO));
+               gO = SO ? document.querySelector(xO) : null;
+               const HO = null === (OO = gO) || void 0 === OO ? void 0 : OO.closest(PO),
+                 IO = null === (DO = gO) || void 0 === DO ? void 0 : DO.closest(`.${LO}`);
+               return uO = wO(TO, uO, gO && HO && IO ? [...MO, gO, HO, IO] : MO), MO
+             }(),
+             QO = function(OO) {
+               if (!gO) return null;
+               const DO = gO.getBoundingClientRect();
+               return DO.height <= 0 ? null : CO(gO, OO) ? ZO(DO.bottom) : null
+ ... (8 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L730-L738` → after: `L253-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L253-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/222.js#L253-L263) · [Before (L730-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/222.js#L730-L738)

```diff
-       } catch (iI) {
-         const II = iI instanceof gI.b && 435 === iI.httpCode && ("object" === typeof(JI = iI.responseBody) && null !== JI && JI.reason === pI.reason) ? xI.b.matchNotKept : xI.b.matchDownloadFailed;
-         throw new Error(II.text, {
-           cause: iI
-         })
-       } finally {
-         (0, xI.f)(xI.b.matchDownloading)
-       }
-       var JI
+         QO.current = KO;
+         const UO = setInterval(KO, pO);
+         KO(), window.addEventListener("resize", KO);
+         const sO = (0, IO.o)(HO.f, KO);
+         return () => {
+           QO.current = null, TO.disconnect(), clearInterval(UO), window.removeEventListener("resize", KO), sO()
+         }
+       }), [OO, DO, MO, SO]), (0, TO.useLayoutEffect)((() => {
+         var OO;
+         null === (OO = QO.current) || void 0 === OO || OO.call(QO)
+       }), [uO.top, uO.belowToasts]), uO
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L741` → after: `L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/222.js#L266) · [Before (L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/222.js#L741)

```diff
-   12644: (II, JI, iI) => {
+   12540: (OO, DO, MO) => {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L743-L746` → after: `L268-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L268-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/222.js#L268-L269) · [Before (L743-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/222.js#L743-L746)

```diff
-       b: () => EI,
-       f: () => MI,
-       i: () => uI,
-       m: () => wI
+       c: () => HO,
+       f: () => SO
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L748-L857` → after: `L271-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L271-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/222.js#L271-L278) · [Before (L748-L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/222.js#L748-L857)

```diff
-     var pI = iI(19);
-     const rI = 1500,
-       mI = 1e3,
-       EI = {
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
- ... (94 more removed lines; see GitHub link above)
+     let TO = null;
+     const SO = function(OO) {
+         const DO = {
+           cycle: OO,
+           canCycle: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !0
+         };
+         return TO = DO, () => {
+           TO === DO && (TO = null)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L860-L908` → after: `L281-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L281-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/222.js#L281-L284) · [Before (L860-L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/222.js#L860-L908)

```diff
-       gI = new Set(Object.values(EI).filter((II => "Error" === II.type)).map((II => II.text)));
- 
-     function wI(II) {
-       return II instanceof Error && gI.has(II.message) ? II.message : void 0
-     }
- 
-     function MI(II) {
-       pI.p.Mx("hideBottomMessage", II.text)
-     }
- 
-     function uI(II) {
-       var JI;
-       const iI = null !== (JI = II.timeoutMs) && void 0 !== JI ? JI : "Error" === II.type ? rI : mI;
-       pI.p.Mx("showBottomMessage", {
-         message: II.text,
-         timeoutLength: iI,
- ... (33 more removed lines; see GitHub link above)
+       HO = () => {
+         var OO;
+         return null !== (OO = TO) && void 0 !== OO && OO.canCycle() ? TO.cycle : null
+       }
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L910` → after: `L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/222.js#L286) · [Before (L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/222.js#L910)

```diff
-   12627: (II, JI, iI) => {
+   66441: (OO, DO, MO) => {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L912-L914` → after: `L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/222.js#L288) · [Before (L912-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/222.js#L912-L914)

```diff
-       b: () => mI,
-       d: () => wI,
-       f: () => EI,
+       c: () => kO,
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L918` → after: `L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/222.js#L294) · [Before (L918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/222.js#L918)

```diff
-       o: () => kI
+       p: () => QO
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L920-L921` → after: `L296-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L296-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/222.js#L296-L298) · [Before (L920-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/222.js#L920-L921)

```diff
-     var pI = iI(955),
-       rI = iI(7172);
+     const TO = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
+       SO = [0, 1, 2, 0, 2, 3],
+       HO = [4, 5];
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L923-L924` → after: `L300-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L300-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/222.js#L300-L301) · [Before (L923-L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/222.js#L923-L924)

```diff
-     function mI(II) {
-       return EI(II) === pI.e.gameOrPluginOnPlayerAuthRejected.code
+     function IO(OO, DO, MO, TO, SO) {
+       for (let IO = 0; IO < 6; IO++) HO.includes(IO) === SO && zO(OO, DO, MO, TO, IO)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L927-L928` → after: `L304-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L304-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/222.js#L304-L305) · [Before (L927-L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/222.js#L927-L928)

```diff
-     function EI(II) {
-       return "object" === typeof II && null !== II ? II.code : void 0
+     function uO(OO, DO, MO, TO) {
+       for (let SO = 0; SO < 6; SO++) zO(OO, DO, MO, TO, SO)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L932-L933` → after: `L308-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L308-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/222.js#L308-L318) · [Before (L932-L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/222.js#L932-L933)

```diff
-     function wI(II) {
-       return "refused" === (null === II || void 0 === II ? void 0 : II.at) && gI.has(II.code)
+     function kO(OO, DO, MO, TO, SO) {
+       for (let HO = 0; HO < 3; HO++) {
+         const [IO, kO] = [(HO + 1) % 3, (HO + 2) % 3];
+         for (const aO of [-1, 1])
+           for (const QO of [-1, 1]) {
+             const LO = [MO[0], MO[1], MO[2]];
+             LO[IO] += aO * TO[IO] / 2, LO[kO] += QO * TO[kO] / 2;
+             const gO = [SO, SO, SO];
+             gO[HO] = TO[HO] + SO, uO(OO, DO, LO, gO)
+           }
+       }
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L937-L938` → after: `L321-L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L321-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/222.js#L321-L337) · [Before (L937-L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/222.js#L937-L938)

```diff
-     function uI() {
-       return MI++, 1 === MI ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
+     function aO(OO, DO, MO, HO, IO) {
+       for (let uO = 0; uO < 6; uO++)
+         for (const kO of [0, 1]) {
+           const [aO, QO, LO] = [kO + 2, kO + 1, (kO + 3) % 4], gO = OO.length / 3;
+           for (const [DO, SO] of [
+               [kO, QO],
+               [aO, QO],
+               [aO, LO],
+               [kO, LO]
+             ])
+             for (let kO = 0; kO < 3; kO++) {
+               const aO = TO[3 * (4 * uO + DO) + kO],
+                 QO = TO[3 * (4 * uO + SO) + kO];
+               OO.push((aO + (QO - aO) * IO) * HO / 2 + MO[kO])
+             }
+           for (const OO of SO) DO.push(gO + OO)
+ ... (1 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L941-L943` → after: `L340-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L340-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/222.js#L340-L354) · [Before (L941-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/222.js#L941-L943)

```diff
-     function xI(II) {
-       var JI;
-       return null !== (JI = Object.keys(rI.b).find((JI => rI.b[JI] === II))) && void 0 !== JI ? JI : null
+     function QO(OO, DO, MO) {
+       const TO = [DO[0] - OO[0], DO[1] - OO[1], DO[2] - OO[2]],
+         SO = [(OO[0] + DO[0]) / 2, (OO[1] + DO[1]) / 2, (OO[2] + DO[2]) / 2],
+         HO = [];
+       for (let IO = 0; IO < 3; IO++) {
+         const uO = (IO + 1) % 3,
+           kO = (IO + 2) % 3;
+         for (const aO of [OO[uO], DO[uO]])
+           for (const QO of [OO[kO], DO[kO]]) {
+             const OO = [0, 0, 0],
+               DO = [MO, MO, MO];
+             OO[IO] = SO[IO], DO[IO] = TO[IO] + MO, OO[uO] = aO, OO[kO] = QO, HO.push([OO, DO])
+           }
+       }
+       return HO
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L946-L953` → after: `L357-L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L357-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/222.js#L357-L382) · [Before (L946-L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/222.js#L946-L953)

```diff
-     function kI(II) {
-       return "notWhitelisted" === II ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
-     }
-     const eI = {
-       private: "customLobby:cantJoinPrivate",
-       notWhitelisted: "customLobby:cantJoinNotWhitelisted",
-       banned: "customLobby:cantJoinBanned",
-       adminLocked: "customLobby:cantJoinAdminLocked"
+     function LO(OO, DO, MO) {
+       const TO = DO[0][0],
+         SO = [],
+         HO = [];
+       for (const [IO, kO] of DO) uO(SO, HO, [IO[0] - TO[0], IO[1] - TO[1], IO[2] - TO[2]], kO);
+       return OO.createGameMesh({
+         positions: SO,
+         indices: HO
+       }, MO, TO)
+     }
+ 
+     function gO(OO, DO, MO, TO) {
+       const SO = [],
+         HO = [];
+       for (const [IO, kO, aO, QO, LO, gO] of DO) uO(SO, HO, [QO + .5, LO + .5, gO + .5], [IO, kO, aO]);
+       return OO.createGameMesh({
+ ... (10 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L956` → after: `L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/222.js#L385) · [Before (L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/222.js#L956)

```diff
-   12679: (II, JI, iI) => {
+   66613: (OO, DO, MO) => {
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L958` → after: `L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/222.js#L387) · [Before (L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/222.js#L958)

```diff
-       e: () => EI
+       c: () => uO
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L960-L962` → after: `L389-L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L389-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/222.js#L389-L396) · [Before (L960-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/222.js#L960-L962)

```diff
-     var pI = iI(12),
-       rI = iI(1177),
-       mI = iI(114);
+     var TO = MO(66611);
+     const SO = 5,
+       HO = [0, 0, 0],
+       IO = {
+         x: 0,
+         y: 0,
+         distSq: 0
+       };
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L964-L966` → after: `L398-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L398-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/222.js#L398-L404) · [Before (L964-L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/222.js#L964-L966)

```diff
-     function EI() {
-       const II = pI.d.get("clientEscMenuOptions");
-       return pI.d.get("isTouchScreen") || (0, mI.isMobile)() ? (0, rI.u)(II) : II.mouseSensitivity
+     function uO(OO, DO, MO, uO, kO, aO) {
+       let [QO, LO, gO] = uO;
+       const zO = (QO + .5 - MO[0]) ** 2 + (LO - MO[1]) ** 2 + (gO + .5 - MO[2]) ** 2;
+       let EO = null;
+       zO <= aO ** 2 && (HO[0] = QO + .5, HO[1] = LO + kO, HO[2] = gO + .5, EO = DO.projectWorldPosToViewport(HO));
+       const PO = null !== EO && EO.x > -SO && EO.x < 100 + SO && EO.y > -SO && EO.y < 100 + SO;
+       return (0, TO.g)(OO, !PO), PO ? (IO.x = EO.x, IO.y = EO.y, IO.distSq = zO, IO) : null
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L969` → after: `L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/222.js#L407) · [Before (L969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/222.js#L969)

```diff
-   12625: (II, JI, iI) => {
+   66611: (OO, DO, MO) => {
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L971-L972` → after: `L409-L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L409-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/222.js#L409-L410) · [Before (L971-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/222.js#L971-L972)

```diff
-       b: () => MI,
-       f: () => wI
+       d: () => IO,
+       g: () => HO
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L974-L993` → after: `L412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/222.js#L412) · [Before (L974-L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/222.js#L974-L993)

```diff
-     var pI = iI(468);
- 
-     function rI(II) {
-       if (!II.startsWith("{")) return II;
-       let JI;
-       try {
-         JI = JSON.parse(II)
-       } catch {
-         return II
-       }
-       return function(II) {
-         if (null === (0, pI.Ud)(II)) return !1;
-         const {
-           params: JI
-         } = II;
-         return void 0 === JI || "object" === typeof JI && null !== JI && Object.values(JI).every((II => "string" === typeof II))
- ... (4 more removed lines; see GitHub link above)
+     const TO = new WeakMap;
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L996` → after: `L415-L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L415-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/222.js#L415-L420) · [Before (L996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/222.js#L996)

```diff
-       return (0, mI.x)(EI.i.get().getCurrentLanguageCode(), II.translationKey, II.params)
+       let DO = TO.get(OO);
+       return DO || (DO = {
+         hidden: OO.hidden,
+         x: NaN,
+         y: NaN
+       }, TO.set(OO, DO)), DO
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L999` → after: `L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/222.js#L423) · [Before (L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/222.js#L999)

```diff
-     function wI(II) {
+     function HO(OO, DO) {
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L1001` → after: `L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/222.js#L425) · [Before (L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/222.js#L1001)

```diff
-       return "string" === typeof JI ? JI : gI(JI)
+       MO.hidden !== DO && (MO.hidden = DO, OO.hidden = DO)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L1004` → after: `L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/222.js#L428) · [Before (L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/222.js#L1004)

```diff
-     function MI(II) {
+     function IO(OO, DO, MO) {
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/222.js` (Changed code · before: `L1006-L1011` → after: `L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5R430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-748c3a47606f574815fe78e44162a104072047dbe7d3240b740e757b1aecf0a5) · [After (L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/222.js#L430) · [Before (L1006-L1011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/222.js#L1006-L1011)

```diff
-       return "string" === typeof JI ? JI : gI({
-         translationKey: "moderation:kicked",
-         params: {
-           reason: gI(JI)
-         }
-       })
+       TO.x === DO && TO.y === MO || (TO.x = DO, TO.y = MO, OO.style.translate = `${DO}vw ${MO}vh`)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/223.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/223.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/223.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/223.js#L4)

```diff
-   12656: (II, JI, iI) => {
+   42057: (OO, DO, MO) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L6-L13` → after: `L6-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L6-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/223.js#L6-L131) · [Before (L6-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/223.js#L6-L13)

```diff
-       d: () => mI,
-       h: () => gI
-     });
-     var pI = iI(946),
-       rI = iI(2315);
-     class mI {
-       constructor() {
-         this.marks = new Map, this.asks = new Map, this.fromTap = !1
+       e: () => xO,
+       h: () => pO,
+       j: () => zO,
+       l: () => CO,
+       m: () => gO,
+       o: () => wO,
+       p: () => XO
+     });
+     var TO = MO(38945),
+       SO = MO(4260),
+       HO = MO(4269),
+       IO = MO(12540),
+       uO = MO(1926),
+       kO = MO(6643),
+       aO = MO(63),
+       QO = MO(80),
+ ... (110 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L52` → after: `L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/223.js#L134) · [Before (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/223.js#L52)

```diff
-   12653: (II, JI, iI) => {
+   68962: (OO, DO, MO) => {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L54-L125` → after: `L136-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L136-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/223.js#L136-L251) · [Before (L54-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/223.js#L54-L125)

```diff
-       importClientLoad: () => eI,
-       loadWasmPlay: () => qI,
-       loadWasmPlayAhead: () => hI,
-       loadWasmPreviews: () => ZI
-     });
-     var pI = iI(6171),
-       rI = iI(3302),
-       mI = iI(3053),
-       EI = iI(7273),
-       gI = iI(5288),
-       wI = iI(7319),
-       MI = iI(12656),
-       uI = iI(6030),
-       xI = iI(19);
-     let kI = null;
- 
- ... (56 more removed lines; see GitHub link above)
+       Smp2OnboardingUi: () => xO
+     });
+     var TO = MO(63),
+       SO = MO(1348),
+       HO = MO.n(SO),
+       IO = MO(66659),
+       uO = MO(18),
+       kO = MO(42057),
+       aO = MO(3966),
+       QO = MO(2743),
+       LO = MO(1564),
+       gO = MO(5266),
+       zO = MO(1357),
+       EO = MO(66655),
+       PO = MO(1386);
+ 
+ ... (100 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/224.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/224.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/224.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfdR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfd) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/224.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/224.js#L2)

```diff
- export const ids = [223, 224];
+ export const ids = [224];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/224.js` (Changed code · before: `L4` → after: `L4-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfd) · [After (L4-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/224.js#L4-L247) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/224.js#L4)

```diff
-   12656: (II, JI, iI) => {
+   42057: (OO, DO, MO) => {
+     MO.d(DO, {
+       e: () => xO,
+       h: () => pO,
+       j: () => zO,
+       l: () => CO,
+       m: () => gO,
+       o: () => wO,
+       p: () => XO
+     });
+     var TO = MO(38945),
+       SO = MO(4260),
+       HO = MO(4269),
+       IO = MO(12540),
+       uO = MO(1926),
+       kO = MO(6643),
+ ... (228 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/224.js` (Changed code · before: `L7-L13` → after: `L250-L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfdR250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfd) · [After (L250-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/224.js#L250-L309) · [Before (L7-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/224.js#L7-L13)

```diff
-       h: () => gI
-     });
-     var pI = iI(946),
-       rI = iI(2315);
-     class mI {
-       constructor() {
-         this.marks = new Map, this.asks = new Map, this.fromTap = !1
+       f: () => SO,
+       i: () => HO
+     });
+     var TO = MO(63);
+ 
+     function SO(OO) {
+       return uO(OO, kO)
+     }
+ 
+     function HO(OO) {
+       return uO(OO, aO)
+     }
+ 
+     function IO(OO) {
+       return `${Math.floor(OO/60)}:${String(OO%60).padStart(2,"0")}`
+     }
+ ... (44 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/224.js` (Changed code · before: `L15-L24` → after: `L311-L403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfdR311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfd) · [After (L311-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/224.js#L311-L403) · [Before (L15-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/224.js#L15-L24)

```diff
-       mark(II) {
-         let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
-         this.marks.has(II) || this.marks.set(II, JI)
-       }
-       markAnswer(II, JI) {
-         this.mark("ahead" === II ? "phase_ahead_answered" : "phase_own_answered", JI.at);
-         const iI = "ahead" === II ? "phase_ahead_arrived" : "phase_own_arrived";
-         void 0 === JI.askedAt || this.asks.has(iI) || this.asks.set(iI, {
-           sentAtMs: JI.askedAt,
-           readAtMs: JI.at
+   },
+   66515: (OO, DO, MO) => {
+     MO.d(DO, {
+       e: () => SO
+     });
+     const TO = 1e3;
+ 
+     function SO(OO, DO) {
+       const MO = performance.now() + OO;
+       return 0 !== DO && Math.abs(MO - DO) < TO ? DO : MO
+     }
+   },
+   66522: (OO, DO, MO) => {
+     MO.d(DO, {
+       e: () => IO
+     });
+ ... (77 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/224.js` (Changed code · before: `L26-L52` → after: `L405-L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfdR405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfd) · [After (L405-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/224.js#L405-L569) · [Before (L26-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/224.js#L26-L52)

```diff
-       }
-       arrivals() {
-         return pI.Y.flatMap((II => {
-           const JI = this.asks.get(II),
-             iI = void 0 === JI ? void 0 : (0, rI.e)(JI.sentAtMs, JI.readAtMs);
-           return void 0 === iI ? [] : [
-             [II, iI]
-           ]
-         }))
-       }
-       marked() {
-         return pI.Y.flatMap((II => {
-           var JI;
-           const iI = null !== (JI = this.marks.get(II)) && void 0 !== JI ? JI : EI.marks.get(II);
-           return void 0 === iI ? [] : [
-             [II, iI]
- ... (11 more removed lines; see GitHub link above)
+       })
+     }
+ 
+     function CO(OO) {
+       let {
+         waiting: DO,
+         waitingFor: MO,
+         startsAt: TO,
+         lead: SO
+       } = OO;
+       const {
+         t: IO
+       } = (0, zO.E)(), kO = (0, QO.i)(DO ? 0 : TO);
+       return (0, XO.jsxs)(uO.b, {
+         level: 3,
+         surface: "hud",
+ ... (149 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/224.js` (Changed code · before: `L58-L69` → after: `L574-L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfdR574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfd) · [After (L574-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/224.js#L574-L585) · [Before (L58-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/224.js#L58-L69)

```diff
-       j: () => wI
-     });
-     let pI = null,
-       rI = 0;
- 
-     function mI(II, JI) {
-       return `${JI}\n${null!==II&&void 0!==II?II:""}`
-     }
- 
-     function EI(II) {
-       null === II && rI++, pI = II
-     }
+       i: () => zO,
+       l: () => EO,
+       n: () => LO
+     });
+     var TO = MO(63),
+       SO = MO(1348),
+       HO = MO.n(SO),
+       IO = MO(2654),
+       uO = MO(4189),
+       kO = MO(1564),
+       aO = MO(1548),
+       QO = MO(1386);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/224.js` (Changed code · before: `L72-L78` → after: `L588-L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfdR588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfd) · [After (L588-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/224.js#L588-L652) · [Before (L72-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/224.js#L72-L78)

```diff
-       return rI
-     }
- 
-     function wI(II) {
-       const JI = pI;
-       return pI = null, null !== JI && JI.key === II ? JI.settled : null
-     }
+       const OO = (0, IO.i)("hiddenPlayerNames");
+       return (0, TO.useCallback)((DO => "" === DO ? "" : (0, aO.h)(DO, OO)), [OO])
+     }
+ 
+     function gO(OO) {
+       var DO;
+       let {
+         playerId: MO
+       } = OO;
+       const TO = null === (DO = (0, IO.i)("players").byId[MO]) || void 0 === DO ? void 0 : DO.cosmetics;
+       return (0, QO.jsx)(uO.e, {
+         cosmetics: null !== TO && void 0 !== TO ? TO : {}
+       })
+     }
+ 
+     function zO() {
+ ... (49 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/224.js` (Changed code · before: `L81-L86` → after: `L655-L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfdR655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfd) · [After (L655-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/224.js#L655-L714) · [Before (L81-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/224.js#L81-L86)

```diff
-       let rI = !1;
-       const mI = () => {
-         null !== JI && !rI && pI() && (rI = !0, JI())
-       };
-       null !== JI && setTimeout(mI, 0), II.then((II => {
-         mI(), iI(II)
+       const kO = (0, TO.useRef)(uO);
+       kO.current = uO, (0, TO.useLayoutEffect)((() => {
+         if (!OO) return;
+         const {
+           offsetVar: DO,
+           gapRem: TO,
+           find: uO,
+           watch: aO
+         } = MO, QO = OO => {
+           const MO = null === OO ? "" : `${OO}px`;
+           document.body.style.getPropertyValue(DO) !== MO && (document.body.style.setProperty(DO, MO), HO.k.kL(SO.i))
+         }, LO = new ResizeObserver((() => {
+           zO()
+         }));
+         LO.observe(OO);
+         let gO = [];
+ ... (44 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/225.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/225.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee)

#### 1. `bundles/preprod.bloxd.io/chunks/js/225.js` (Changed code · before: `L4` → after: `L4-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926ceeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee) · [After (L4-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/225.js#L4-L25) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/225.js#L4)

```diff
-   12688: (II, JI, iI) => {
+   12608: (OO, DO, MO) => {
+     MO.d(DO, {
+       e: () => IO
+     });
+     var TO = MO(12615),
+       SO = MO(675),
+       HO = MO(761);
+ 
+     function IO(OO) {
+       var DO, MO;
+       if ((0, SO.B)(OO)) return !0;
+       const IO = null !== (DO = null === (MO = HO.siteUsedData[HO.siteUsed]) || void 0 === MO ? void 0 : MO.adConfig.showRewardedAds) && void 0 !== DO && DO;
+       for (const SO in OO) {
+         const DO = OO[SO];
+         if (null !== DO && void 0 !== DO && DO.items)
+           for (const OO in DO.items)
+ ... (6 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/225.js` (Changed code · before: `L6` → after: `L27-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926ceeR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee) · [After (L27-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/225.js#L27-L29) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/225.js#L6)

```diff
-       pageBody: () => pI
+       getClientGameLeaderboardKey: () => TO.s,
+       getClientGameMapKey: () => TO.v,
+       shopIsEmpty: () => SO.e
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/225.js` (Changed code · before: `L8-L41` → after: `L31-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926ceeR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee) · [After (L31-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/225.js#L31-L36) · [Before (L8-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/225.js#L8-L41)

```diff
-     const pI = {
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
- ... (18 more removed lines; see GitHub link above)
+     var TO = MO(4260),
+       SO = MO(12608)
+   },
+   12615: (OO, DO, MO) => {
+     function TO(OO, DO) {
+       return !OO.hidden && (DO || !OO.isRewardedAd)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/226.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/226.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e05bec4dad8fa9998c31fc56f37779837fe6410aa68d22f38ec031c4c9aa0843)

#### 1. `bundles/preprod.bloxd.io/chunks/js/226.js` (Changed code · before: `L4` → after: `L4-L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e05bec4dad8fa9998c31fc56f37779837fe6410aa68d22f38ec031c4c9aa0843R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e05bec4dad8fa9998c31fc56f37779837fe6410aa68d22f38ec031c4c9aa0843) · [After (L4-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/226.js#L4-L335) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/226.js#L4)

```diff
-   12691: (II, JI, iI) => {
+   45744: (OO, DO, MO) => {
+     var TO = {
+       "./cape_cow_cream.png": 31837,
+       "./cape_cow_normal.png": 31841,
+       "./cape_creator_level1.png": 31845,
+       "./cape_creator_level2.png": 31854,
+       "./cape_creator_level3.png": 31861,
+       "./cape_gift.png": 31863,
+       "./cape_none.png": 31865,
+       "./cape_pig.png": 31874,
+       "./cape_sheep.png": 31881,
+       "./cape_super.png": 31885,
+       "./cape_super_inverted.png": 31890,
+       "./cape_youtuber.png": 31898
+     };
+ 
+ ... (316 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/226.js` (Changed code · before: `L6` → after: `L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e05bec4dad8fa9998c31fc56f37779837fe6410aa68d22f38ec031c4c9aa0843R337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e05bec4dad8fa9998c31fc56f37779837fe6410aa68d22f38ec031c4c9aa0843) · [After (L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/226.js#L337) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/226.js#L6)

```diff
-       pageBody: () => pI
+       openCharacterPreview: () => eD
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/226.js` (Changed code · before: `L8-L32` → after: `L339-L858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e05bec4dad8fa9998c31fc56f37779837fe6410aa68d22f38ec031c4c9aa0843R339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e05bec4dad8fa9998c31fc56f37779837fe6410aa68d22f38ec031c4c9aa0843) · [After (L339-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/226.js#L339-L858) · [Before (L8-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/226.js#L8-L32)

```diff
-     const pI = {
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
+     var TO = MO(44777),
+       SO = MO(3320),
+       HO = MO(654),
+       IO = MO(41754),
+       uO = MO(3271),
+       kO = MO(41766),
+       aO = MO(43017),
+       QO = MO(43310),
+       LO = MO(44728),
+       gO = MO(43627),
+       zO = MO(43497),
+       EO = MO(43621),
+       PO = MO(43514),
+       xO = MO(45680),
+       XO = MO(44742),
+       pO = MO(45646),
+ ... (504 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/227.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/227.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2)

#### 1. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L4-L6` → after: `L4-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L4-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/227.js#L4-L457) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/227.js#L4-L6)

```diff
-   12699: (II, JI, iI) => {
-     iI.r(JI), iI.d(JI, {
-       pageBody: () => pI
+   38906: (OO, DO, MO) => {
+     MO.d(DO, {
+       e: () => XO
+     });
+     MO(38915);
+     var TO = MO(1348),
+       SO = MO.n(TO),
+       HO = MO(63),
+       IO = MO(38900);
+ 
+     function uO(OO, DO) {
+       return Math.max(1, Math.round(OO * DO))
+     }
+ 
+     function kO(OO, DO) {
+       const MO = DO * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
+ ... (438 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L9-L40` → after: `L460-L670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L460-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/227.js#L460-L670) · [Before (L9-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/227.js#L9-L40)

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
- ... (16 more removed lines; see GitHub link above)
+         opacity: {
+           min: 5,
+           max: 100,
+           step: 1
+         },
+         outline: {
+           min: 0,
+           max: 4,
+           step: .1
+         },
+         size: {
+           min: 25,
+           max: 400,
+           step: 5
+         },
+         lineLength: {
+ ... (195 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/228.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/228.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/228.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/228.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/228.js#L4)

```diff
-   12708: (II, JI, iI) => {
+   12868: (OO, DO, MO) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/228.js` (Changed code · before: `L6` → after: `L6-L712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3) · [After (L6-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/228.js#L6-L712) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/228.js#L6)

```diff
-       pageBody: () => pI
+       default: () => lD
+     });
+     var TO = MO(2014),
+       SO = MO(13),
+       HO = MO(7228),
+       IO = MO(63),
+       uO = MO(1926);
+     var kO = MO(2601),
+       aO = MO(2005),
+       QO = MO(1804),
+       LO = MO(1489),
+       gO = MO(12872),
+       zO = MO(12880),
+       EO = MO(12886),
+       PO = MO(3053),
+       xO = MO(662),
+ ... (691 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/228.js` (Changed code · before: `L9-L35` → after: `L715-L1033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3R715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3) · [After (L715-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/228.js#L715-L1033) · [Before (L9-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/228.js#L9-L35)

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
+       reason: "matchNotKept"
+     };
+     const SO = "replays/m/",
+       HO = "A-Za-z0-9_",
+       IO = new RegExp(`^${SO.replace(/\//g,"\\/")}\\d{8}\\/[${HO}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
+     var uO = MO(662),
+       kO = MO(1989),
+       aO = MO(102),
+       QO = MO(1415),
+       LO = MO(12899);
+ 
+     function gO() {
+       const OO = aO.currentUrl.getSearchParam(aO.MATCH_REPLAY_PARAM);
+       return null === OO ? null : (aO.currentUrl.removeSearchParam(aO.MATCH_REPLAY_PARAM), function(OO) {
+         return "string" === typeof OO && IO.test(OO)
+       }(OO) ? OO : null)
+ ... (303 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/229.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/229.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L4` → after: `L4-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L4-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/229.js#L4-L52) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/229.js#L4)

```diff
-   12716: (II, JI, iI) => {
+   12909: (OO, DO, MO) => {
+     MO.d(DO, {
+       c: () => HO,
+       f: () => uO
+     });
+     var TO = MO(854),
+       SO = MO(2207);
+     class HO {
+       constructor() {
+         this.marks = new Map, this.asks = new Map, this.fromTap = !1
+       }
+       mark(OO) {
+         let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
+         this.marks.has(OO) || this.marks.set(OO, DO)
+       }
+       markAnswer(OO, DO) {
+ ... (33 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L6` → after: `L54-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L54-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/229.js#L54-L57) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/229.js#L6)

```diff
-       pageBody: () => pI
+       importClientLoad: () => zO,
+       loadWasmPlay: () => wO,
+       loadWasmPlayAhead: () => CO,
+       loadWasmPreviews: () => ZO
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L8-L35` → after: `L59-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L59-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/229.js#L59-L125) · [Before (L8-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/229.js#L8-L35)

```diff
-     const pI = {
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
+     var TO = MO(6065),
+       SO = MO(3223),
+       HO = MO(2978),
+       IO = MO(7201),
+       uO = MO(5102),
+       kO = MO(7233),
+       aO = MO(12909),
+       QO = MO(5879),
+       LO = MO(18);
+     let gO = null;
+ 
+     function zO() {
+       return Promise.all([MO.e(110), MO.e(125), MO.e(315), MO.e(200), MO.e(172), MO.e(295), MO.e(322), MO.e(199), MO.e(321), MO.e(86)]).then((() => MO(43859)))
+     }
+ 
+     function EO() {
+ ... (51 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/230.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/230.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341)

#### 1. `bundles/preprod.bloxd.io/chunks/js/230.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/230.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/230.js#L2)

```diff
- export const ids = [230];
+ export const ids = [229, 230];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/230.js` (Changed code · before: `L4` → after: `L4-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341) · [After (L4-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/230.js#L4-L90) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/230.js#L4)

```diff
-   12723: (II, JI, iI) => {
+   12909: (OO, DO, MO) => {
+     MO.d(DO, {
+       c: () => HO,
+       f: () => uO
+     });
+     var TO = MO(854),
+       SO = MO(2207);
+     class HO {
+       constructor() {
+         this.marks = new Map, this.asks = new Map, this.fromTap = !1
+       }
+       mark(OO) {
+         let DO = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : performance.now();
+         this.marks.has(OO) || this.marks.set(OO, DO)
+       }
+       markAnswer(OO, DO) {
+ ... (71 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/230.js` (Changed code · before: `L6-L38` → after: `L92-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341) · [After (L92-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/230.js#L92-L298) · [Before (L6-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/230.js#L6-L38)

```diff
-       pageBody: () => pI
-     });
-     const pI = {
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
+       importClientLoad: () => zO,
+       loadWasmPlay: () => wO,
+       loadWasmPlayAhead: () => CO,
+       loadWasmPreviews: () => ZO
+     });
+     var TO = MO(6065),
+       SO = MO(3223),
+       HO = MO(2978),
+       IO = MO(7201),
+       uO = MO(5102),
+       kO = MO(7233),
+       aO = MO(12909),
+       QO = MO(5879),
+       LO = MO(18);
+     let gO = null;
+ 
+ ... (191 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/231.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/231.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5)

#### 1. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/231.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/231.js#L4)

```diff
-   12725: (II, JI, iI) => {
+   12947: (OO, DO, MO) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/231.js#L9-L13) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/231.js#L9-L13)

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

#### 3. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/231.js#L15-L16) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/231.js#L15-L16)

```diff
-         question: "What is Bloxd Peaceful?",
-         answer: "It's Bloxd's no-danger survival mode. You explore, build and gather in a shared block world, with no hostile mobs and no health bar."
+         question: "What is Bedwars?",
+         answer: "Bedwars is a team PvP strategy game where you protect your bed and destroy everyone else's. Bloxd's version adds team upgrades, match modifiers and a Ranked lobby."
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/231.js#L18-L19) · [Before (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/231.js#L18-L19)

```diff
-         question: "Can you die in Bloxd Peaceful?",
-         answer: "No. There's no health bar, so mobs and other players can't hurt you."
+         question: "How do you win Bedwars?",
+         answer: "Be the last team standing. Destroy the other teams' beds so they can't respawn, then eliminate them before the arena shrinks."
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/231.js#L21-L22) · [Before (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/231.js#L21-L22)

```diff
-         question: "Is there PvP in Bloxd Peaceful?",
-         answer: "There isn't. Players can't attack each other in Peaceful."
+         question: "What happens after your bed is destroyed?",
+         answer: "You can't respawn. If you die after your bed is gone, you become a spectator."
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/231.js#L24-L25) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/231.js#L24-L25)

```diff
-         question: "Are there mobs in Bloxd Peaceful?",
-         answer: "Only passive animals. None of them can attack you, and you can beat them with your fist."
+         question: "What do the Bedwars generators do?",
+         answer: "Your island's generators drop Coal, Iron Bars and Diamond for items and upgrades. The generators in the centre drop Diamond and Moonstone for the most powerful items."
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/231.js#L27-L28) · [Before (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/231.js#L27-L28)

```diff
-         question: "What's the difference between Peaceful and Survival in Bloxd?",
-         answer: "The world works the same way, with the same mining, crafting and building. Survival has hostile mobs, PvP and a health bar. Peaceful takes all of that away so you can explore and build without worrying."
+         question: "What modes can I play in Bloxd Bedwars?",
+         answer: "Solos, Duos, Trios, 4v4, 4v4v4v4 and 1v1. There's also a Ranked Bedwars lobby if you want to climb the leaderboards."
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L30-L31` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/231.js#L30-L31) · [Before (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/231.js#L30-L31)

```diff
-         question: "Is Bloxd Peaceful good for beginners?",
-         answer: "Definitely. It's a safe place to learn the basics. If you die early on in Survival, the game will even offer to move you over to Peaceful."
+         question: "What are match modifiers?",
+         answer: "Some matches add a twist. In Supercharged, every generator starts at Level 2. In Boom, explosives are half price. Weapon Roulette gives you a new random weapon every respawn, and in Specialists you pick a role with special perks."
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L33-L34` → after: `L33-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/231.js#L33-L34) · [Before (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/231.js#L33-L34)

```diff
-         question: "Can I play Bloxd Peaceful with friends?",
-         answer: "Yes. Everyone's in the same shared world, so you can meet up and build together."
+         question: "Can I attack my teammates?",
+         answer: "No, you can't attack players on your own team."
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L36-L37` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/231.js#L36-L37) · [Before (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/231.js#L36-L37)

```diff
-         question: "How do I keep my builds safe in Peaceful?",
-         answer: "Blocks near spawn reset every few hours, so build outside that area (a message shows when you cross its edge). Then put down a Protector and other players won't be able to break your builds or open your chests."
+         question: "How many Bedwars maps are there?",
+         answer: "Dozens, including Scary Hollow, Wood Factory, Ahoy!, Colosseum and Rooftops."
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L39-L40` → after: `L39-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/231.js#L39-L40) · [Before (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/231.js#L39-L40)

```diff
-         question: "How do I save my progress in Bloxd Peaceful?",
-         answer: "Sign in to an account. If you don't, your progress can be lost when your browser's cookies get cleared."
+         question: "What's the difference between Bedwars and Lucky Bedwars?",
+         answer: "In Bedwars you collect Coal, Iron Bars, Diamond and Moonstone from generators and choose what to buy. Lucky Bedwars hands out gear through Lucky Blocks instead, so no two matches play out the same."
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/232.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/232.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deff)

#### 1. `bundles/preprod.bloxd.io/chunks/js/232.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deffR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deff) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/232.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/232.js#L4)

```diff
-   12734: (II, JI, iI) => {
+   12956: (OO, DO, MO) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/232.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deffR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deff) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/232.js#L9-L13) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/232.js#L9-L13)

```diff
-       whatIs: ["When the sun goes down, the monsters come out. Bloxd Day & Night Survival is a survival mode built around the clock. You mine, craft and build while it's light, then protect your base once it gets dark. Light up your world with torches and see if you can make it t … [truncated]
-       howToPlay: ["Use the daylight to gather resources, craft tools and build somewhere safe. Time goes from dawn to day, then dusk to night. The game announces the time, and there's a progress bar showing how far through the cycle you are. Once dusk hits, get ready. At night it … [truncated]
-       features: ["Dawn, Day, Dusk and Night Cycle with Time Announcements", "Hostile Mobs That Spawn on the Surface at Night", "Torches to Keep Monsters Away from Your Base", "Free Torches When You First Join", "Sleep in a Bed to Skip the Night", "Days Survived and Days Played Le … [truncated]
-       tips: ["Get torches up around your base before dusk", "Use the free torches you start with straight away", "Keep an eye on the progress bar so the night doesn't sneak up on you", "Not ready to fight? Stay inside at night", "Wait for sunrise, because monsters left out in the … [truncated]
-       similarGames: ["classic_survival", "classic", "classic_survivalGuns", "skyblock"],
+       whatIs: ["What if every sword, block and piece of armour came from a Lucky Block? Lucky Bedwars is the Bedwars mode where they do. Four teams of up to four players each get their own base and a bed to protect. Open Lucky Blocks for random weapons, armour, blocks and wild su … [truncated]
+       howToPlay: ["Before the match, your lobby votes on a map. You start with four Lucky Blocks. The first Basic Building and Basic Weapon blocks you open give you team wool and a weapon, so you're ready to go. Generators at your base and in the centre of the map keep the loot c … [truncated]
+       features: ["4 Teams of up to 4 Players", "Building, Weapon, Armour and Food Lucky Blocks in Basic, Rare and Super Rarities", "Evil Lucky Blocks with Nasty Surprises", "Wild Items: Lucky Bombs, Swap Orbs, Fireballs, Iceballs, Toxin Balls and Void Nets", "Random Events: Blood … [truncated]
+       tips: ["Open your four starting Lucky Blocks straight away to get wool and a weapon", "Chip in for the Bed Trap early. Evil Lucky Blocks around your bed can seal raiders in obsidian, poison them or send them home", "Save any Obsidian from Super Building blocks for your bed, … [truncated]
+       similarGames: ["bedwars", "luckyTowers", "skywars"],
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/232.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deffR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deff) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/232.js#L15-L16) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/232.js#L15-L16)

```diff
-         question: "What is Bloxd Day and Night Survival?",
-         answer: "A survival mode on Bloxd.io with a day-night cycle. You build and explore during the day, then use torches to protect your base from the monsters that come out at night."
+         question: "What is Bloxd Lucky Bedwars?",
+         answer: "It's Bedwars with a twist: all your gear comes from Lucky Blocks. Four teams of up to four players defend their beds and try to be the last team standing."
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/232.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deffR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deff) · [After (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/232.js#L18-L19) · [Before (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/232.js#L18-L19)

```diff
-         question: "How do I stop monsters spawning near my base in Bloxd?",
-         answer: "Torches. Hostile mobs won't spawn near light, so light up your base and the area around it before night falls."
+         question: "How do you play Lucky Bedwars?",
+         answer: "Open Lucky Blocks for weapons, armour and blocks, protect your bed and break the other teams' beds. You respawn while your bed stands. Without it, one death makes you a spectator."
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/232.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deffR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deff) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/232.js#L21-L22) · [Before (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/232.js#L21-L22)

```diff
-         question: "How do I skip the night in Day & Night Survival?",
-         answer: "Sleep in a bed. By default the night gets skipped once more than half the players are asleep. Private-server owners can change that or turn sleeping off."
+         question: "How is Lucky Bedwars different from normal Bedwars?",
+         answer: "Your loot comes from Lucky Blocks, so every match is random. You earn Clovers to buy more Lucky Blocks and team upgrades, and random events change up each game."
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/232.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deffR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deff) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/232.js#L24-L25) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/232.js#L24-L25)

```diff
-         question: "What happens to monsters when the sun comes up?",
-         answer: "Hostile mobs standing in direct sunlight start to burn. Mobs in caves or under cover are safe, so stay alert if you're underground."
+         question: "What are Clovers in Lucky Bedwars?",
+         answer: "Clovers are the in-game currency. Earn them by opening Lucky Blocks, getting kills, breaking beds, recycling loot and surviving events. Spend them at the Lucky Trader or on team upgrades."
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/232.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deffR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deff) · [After (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/232.js#L27-L28) · [Before (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/232.js#L27-L28)

```diff
-         question: "How are Days Survived counted?",
-         answer: "One day is a full cycle of day, dusk, night and dawn. Days Survived is how many days in a row you've stayed alive, and it resets when you die. Days Played keeps going no matter what. You'll see both on the lobby leaderboard."
+         question: "What's inside Evil Lucky Blocks?",
+         answer: "Bad luck! The Bed Trap upgrade puts Evil Lucky Blocks around your bed. Anyone who opens one could get trapped in obsidian, dropped in lava, webbed, poisoned, blinded, chased by guard dogs or sent home."
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/232.js` (Changed code · before: `L30-L31` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deffR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deff) · [After (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/232.js#L30-L31) · [Before (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/232.js#L30-L31)

```diff
-         question: "Can I change the day and night settings on my own server?",
-         answer: "Yes. On your free private server you can pause the cycle, set the time, pick how many players need to sleep and turn the leaderboard on or off, plus a few other options."
+         question: "What are the Lucky Bedwars events?",
+         answer: "Twice a match a random event starts: Blood Moon, Lucky Crown, Masquerade, Simon Says, Lucky Storm or Tiny Titans. You get a 30-second warning, and beds can't be broken while an event runs."
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/233.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/233.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925)

#### 1. `bundles/preprod.bloxd.io/chunks/js/233.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/233.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/233.js#L4)

```diff
-   12739: (II, JI, iI) => {
+   12962: (OO, DO, MO) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/233.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/233.js#L9-L13) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/233.js#L9-L13)

```diff
-       whatIs: ["What if the mobs had guns, and so did you? Bloxd Survival with Guns takes the classic Bloxd Survival world and adds craftable guns and armed mobs. You still mine, craft and build in a shared multiplayer world. The difference is you can also craft guns and vehicles … [truncated]
-       howToPlay: ["Start off by gathering wood. Your first gun, the M1911, only takes 10 Maple Wood Planks. Mine Messy Stone, iron, gold, diamonds and moonstone to craft stronger Bloxd guns, like the AK-47, the Striker-12, the AWP and even the Minigun.", "Be careful, because the  … [truncated]
-       features: ["17 Craftable Guns, from the M1911 to the Minigun", "Armed Mobs That Fight Back", "Tame Pets That Fight with Guns", "Craftable Vehicles: Cars, Karts, Speedboats and Hovercraft", "Salvage Guns Back into Materials", "Gunfights on Top of Mining, Crafting and Base Bu … [truncated]
-       tips: ["Make an M1911 from 10 Maple Wood Planks as soon as you spawn", "Mine iron and gold early on to unlock better guns", "Feed a Sheep an Apple to tame it and get your first armed pet", "Save up Diamonds and Gold Bars for a Deagle", "Got guns you don't use anymore? Salva … [truncated]
-       similarGames: ["classic_survival", "shooting", "classic_survivalDayNight", "classic"],
+       whatIs: ["In Bloxd Skywars, everyone starts on their own island in the sky. Only one player is still there at the end. Loot your chests for weapons, armour and blocks, bridge over to your rivals and knock them into the void. It's free-for-all PvP for up to 12 players, and t … [truncated]
+       howToPlay: ["Each match starts with you in a glass cage on your own island. The cage opens after about 3 seconds, and you can't use items while you're stuck inside. Once you're out, loot your island's chests quickly, because your gear is split between them. Then build a bri … [truncated]
+       features: ["Free-for-All Matches for Up to 12 Players", "Around 30 Kits, from Archer and Builder to Ghost, Sniper, Catapult and Salmon", "Killstreak Perks You Can Buy and Upgrade, like Bridger, Leech and Inferno", "Chests That Refill Every 2.5 Minutes", "A Compass That Trac … [truncated]
+       tips: ["Open every chest on your island before you leave, since your gear is spread across them", "Take your time bridging. One wrong step and you're in the void", "When the chests refill, try to get back to them before your rivals do", "Fight near the edges and use knockba … [truncated]
+       similarGames: ["bedwars", "luckyTowers", "skyIslands"],
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/233.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/233.js#L15-L16) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/233.js#L15-L16)

```diff
-         question: "What is Bloxd Survival with Guns?",
-         answer: "It's Bloxd Survival, but with craftable guns and armed mobs. You mine, craft, build and team up or battle in a shared multiplayer world."
+         question: "What is Bloxd Skywars?",
+         answer: "It's a PvP mode on Bloxd.io where every player starts on a floating island. You loot chests, bridge across to your rivals and try to be the last one standing."
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/233.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925) · [After (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/233.js#L18-L19) · [Before (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/233.js#L18-L19)

```diff
-         question: "How do you make a gun in Bloxd Survival with Guns?",
-         answer: "Craft an M1911 from 10 Maple Wood Planks. Stronger guns need materials like Iron Bars, Gold Bars, Diamonds and Moonstone."
+         question: "How do you win in Skywars?",
+         answer: "Be the last player alive. Knock everyone else out, or push them off their islands into the void. Winning gets you 20 Gold."
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/233.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/233.js#L21-L22) · [Before (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/233.js#L21-L22)

```diff
-         question: "How many guns are there in Survival with Guns?",
-         answer: "17 craftable guns, ranging from the M1911 and MP40 up to the AWP and the Minigun."
+         question: "Can I play Skywars in my browser?",
+         answer: "Yep. Bloxd.io Skywars runs right in your browser, so you can jump into a match without installing anything."
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/233.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/233.js#L24-L25) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/233.js#L24-L25)

```diff
-         question: "Do mobs carry guns in Bloxd?",
-         answer: "They do. Each type of hostile mob carries its own guns. Draugr Skeletons have AK-47s and MP40s, for example, and Magma Golems carry a Minigun."
+         question: "What are the best Skywars kits?",
+         answer: "Honestly, it depends how you like to play. Sniper has a one-shot crossbow and Catapult can knock enemies off the map. Ghost can turn invisible, and Builder starts with extra blocks for bridging. You unlock more kits with Gold and Gems."
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/233.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925) · [After (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/233.js#L27-L28) · [Before (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/233.js#L27-L28)

```diff
-         question: "Can my pets use guns?",
-         answer: "Yes. Tamed pets get guns and fight by your side. They won't hurt you or your other pets."
+         question: "What do perks do in Bloxd Skywars?",
+         answer: "Perks give you bonuses while you play. Maniac gives you more damage after kills, Bridger gives you a chance to get placed blocks back and Leech heals you after kills. You can upgrade them to make them stronger."
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/233.js` (Changed code · before: `L30-L31` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925) · [After (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/233.js#L30-L31) · [Before (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/233.js#L30-L31)

```diff
-         question: "Can I turn guns on in a private server?",
-         answer: "Yes. Private servers have a setting that turns on gun crafting and using. When it's on, mobs and pets get guns too."
+         question: "How do I get Gold in Skywars?",
+         answer: "Every kill earns Gold, and you get an extra 20 Gold for winning a match."
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/233.js` (Changed code · before: `L33-L34` → after: `L33-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925) · [After (L33-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/233.js#L33-L37) · [Before (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/233.js#L33-L34)

```diff
-         question: "How is Survival with Guns different from regular Survival?",
-         answer: "The world, mining and building all work the same. On top of that you can craft 17 guns and vehicles, mobs carry guns, and tamed pets fight alongside you with guns of their own."
+         question: "How many players fit in one Skywars match?",
+         answer: "Up to 12 players fight it out in each free-for-all match."
+       }, {
+         question: "What does the compass do in Skywars?",
+         answer: "After 7 minutes, or once only two players are left, everyone still alive gets a compass that points to the nearest player."
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/234.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/234.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89)

#### 1. `bundles/preprod.bloxd.io/chunks/js/234.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/234.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/234.js#L4)

```diff
-   12741: (II, JI, iI) => {
+   12967: (OO, DO, MO) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/234.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/234.js#L9-L13) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/234.js#L9-L13)

```diff
-       whatIs: ["Infinite blocks, custom tools and no limits on what you build. Bloxd Creative is the free building mode where you can get creating straight away. Build in a shared world with players from all over, or set up your own free build server and create with your friends  … [truncated]
-       howToPlay: ["Open the creative menu and grab any block or item you want. It's all sorted into categories like Building Blocks, Coloured Blocks, Nature, Decoration, Utility, Tools and Vehicles, and World Tools. Place as many as you like, fly around your build and make anythi … [truncated]
-       features: ["Infinite Blocks and Items from the Creative Menu", "Fly Freely Around Your Builds", "Superflat Worlds for Big Builds", "Teleport To Fresh Land for Uninterrupted Building", "Free Private Build Servers to Create with Friends", "Extra Tools for Server Owners, Inclu … [truncated]
-       tips: ["Teleport To Fresh Land is the quickest way to find some empty space", "In public lobbies, build away from spawn, because blocks near spawn reset every few hours", "Put down a Protector so other players can't change your build or open your chests", "Use /tp to get ar … [truncated]
-       similarGames: ["classic", "classic_survival", "plots", "skyblock", "oneBlock"],
+       whatIs: ["Your gear is completely random, and only one player makes it out of the madness. Bloxd Lucky Towers is a last-player-standing PvP mode where everyone spawns on their own pillar. Rounds are quick, chaotic and pretty unpredictable. There are no Lucky Blocks to open  … [truncated]
+       howToPlay: ["Up to 15 players spawn on pillars spaced out across the map. You start in a glass cage for 3 seconds. After that, everyone gets a random item every 3 seconds. It could be blocks, food, a weapon, armour, a potion or something that explodes. Build bridges over to … [truncated]
+       features: ["Up to 15 Players per Match", "A Random Item Every 3 Seconds", "Weapons, Armour, Potions, Arrows and Explosives", "Special Items Like Updraft, SnowDash, Steal Ball, Bouncy Bomb and Chaos Potion", "Respawn Totems for an Extra Life", "Five Random Events, From Chest … [truncated]
+       tips: ["Use your first few blocks to wall up your pillar", "Hang on to explosives for breaking your rivals' bridges", "If a chest drops, race for it. There's a guaranteed weapon and two pieces of armour inside", "When the ground starts rising, build upwards", "Get under cov … [truncated]
+       similarGames: ["skywars", "luckyBedwars", "luckyBattlegrounds", "bedwars"],
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/234.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/234.js#L15-L16) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/234.js#L15-L16)

```diff
-         question: "What is Bloxd Creative?",
-         answer: "Bloxd Creative is the creative building mode in Bloxd.io. You get infinite blocks and custom tools to build whatever you like, on your own or with friends."
+         question: "What is Lucky Towers?",
+         answer: "A fast PvP mode for up to 15 players. Everyone starts on their own pillar, gets a random item every 3 seconds and fights to be the last one standing."
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/234.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89) · [After (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/234.js#L18-L19) · [Before (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/234.js#L18-L19)

```diff
-         question: "Can you fly in Bloxd Creative?",
-         answer: "Yes, you can fly in Creative, so you can reach every bit of your build."
+         question: "How do you win in Bloxd Lucky Towers?",
+         answer: "Be the last player alive. Use whatever random items you get to knock rivals off their pillars or take them out. If you're eliminated, you can spectate untill the match ends."
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/234.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/234.js#L21-L22) · [Before (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/234.js#L21-L22)

```diff
-         question: "What is Superflat in Bloxd?",
-         answer: "A Creative world made of endless flat grass. It gives you a clean canvas for your biggest projects."
+         question: "How often do you get items in Lucky Towers?",
+         answer: "Every 3 seconds. During the Double Speed event they spawn twice as fast for a short while."
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/234.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/234.js#L24-L25) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/234.js#L24-L25)

```diff
-         question: "How do I make a free build server in Bloxd?",
-         answer: "Start your own private lobby for free and invite your friends. As the owner you also get extra tools like WorldBuilder."
+         question: "What items can you get in Lucky Towers?",
+         answer: "Blocks, seedlings, beds, food, potions, weapons, arrows, armour and explosives. There are special items too, like the Bouncy Bomb, Respawn Totem, Floor Creator, SnowDash, Updraft, Steal Ball, Chaos Potion and Moonstone Remote Explosive."
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/234.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89) · [After (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/234.js#L27-L28) · [Before (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/234.js#L27-L28)

```diff
-         question: "Can you use TNT in Bloxd Creative?",
-         answer: "Not in public Creative worlds. You can't take explosives from the menu or craft them, so nobody can blow up other people's builds."
+         question: "Which random events can happen in Lucky Towers?",
+         answer: "Chest Drop, Jump Boost, Double Speed, Lava Rise and Bombardment. You'll get an announcement when each one starts."
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/234.js` (Changed code · before: `L30-L31` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89) · [After (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/234.js#L30-L31) · [Before (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/234.js#L30-L31)

```diff
-         question: "Why did my build disappear in Bloxd Creative?",
-         answer: "In public lobbies, blocks near spawn reset every few hours; a message shows when you cross the edge of that area. Build further away, use Teleport To Fresh Land, or start a private build server, where nothing resets unless its owner turns on Enable Spawn Reset."
+         question: "Which maps are in Lucky Towers?",
+         answer: "The OG, Desert, Icy, Space and Forest. There's also a Spooky map in October and a Holiday map in December and January."
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/234.js` (Changed code · before: `L33-L34` → after: `L33-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89) · [After (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/234.js#L33-L34) · [Before (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/234.js#L33-L34)

```diff
-         question: "What's the difference between Creative and Plots?",
-         answer: "Creative is an open shared world. You build wherever you want and guard areas with Protectors. In Plots you claim your own 91\xd791 plot that only you and the players you add can change, and it's saved for good once you've changed 500 blocks."
+         question: "How is Lucky Towers different from Lucky Blocks Battlegrounds?",
+         answer: "Lucky Towers is last player standing. Items arrive on their own, and once you're knocked out you spectate. Lucky Blocks Battlegrounds is a kills race in a shared arena where you open Lucky Blocks, and the top player wins when it resets."
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/235.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/235.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248)

#### 1. `bundles/preprod.bloxd.io/chunks/js/235.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/235.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/235.js#L4)

```diff
-   12743: (II, JI, iI) => {
+   12970: (OO, DO, MO) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/235.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/235.js#L9-L13) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/235.js#L9-L13)

```diff
-       whatIs: ["Your own little slice of the world to shape, share and show off. Bloxd Plots gives every player their own plot in a shared creative world. Each plot starts out completely blank, so you can build whatever you like with whoever you like. It's different from the open … [truncated]
-       howToPlay: ["Join Plots and claim a plot. Each one is a 91\xd791 block build area, with 5-block-wide roads between the plots. There's no height limit, so build as tall as you dare. You're in creative mode, which means no health to worry about and nothing stopping you from b … [truncated]
-       features: ["Your Own 91\xd791 Plot to Build On", "Own Up to 5 Plots", "No Height Limit", "Add Friends to Build Together", "Teleport to Any Plot with Coordinates", "Plots Saved Forever Once You've Built Enough", "Spawn Mobs on Your Own Plot"],
-       tips: ["Get to 500 changed blocks quickly, because unsaved plots can be reset", "Add Player to Plot lets a friend build with you", "If you don't want someone editing anymore, use Remove Player from Plot", "Starting something new? Get New Plot gives you a fresh one without l … [truncated]
-       similarGames: ["classic_creative", "greenville", "classic", "parkourPlace"],
+       whatIs: ["Smash Lucky Blocks for random loot, funny surprises and some genuinely wild outcomes, then take on everyone else in a chaotic multiplayer PvP arena. In Bloxd Lucky Blocks Battlegrounds, whoever has the most kills when the arena resets wins the round. Lucky Bedwars … [truncated]
+       howToPlay: ["You start in your own safe base, and nobody else can get in. Step out into the arena and a free Lucky Block lands with you every 15 seconds. Crack them open for weapons, armour, pets and surprises, then go and fight.", "Lucky Blocks, Weapon Lucky Blocks and Pet … [truncated]
+       features: ["Multiplayer Lucky Block PvP Arena", "A Free Lucky Block Every 15 Seconds", "Weapon and Pet Lucky Blocks on Pads Around the Map", "Ultra Lucky Block in the Centre Every 90 Seconds", "Your Own Ultra Lucky Block Every 5 Minutes", "Safe Personal Base Nobody Else Can … [truncated]
+       tips: ["Stay out in the arena. You don't get free Lucky Blocks while you're in your base", "The second the Ultra Lucky Block appears, head for the centre", "Open Pet Lucky Blocks for a pet that'll defend you from anyone who attacks you", "Need a breather? Go back to your ba … [truncated]
+       similarGames: ["luckyBedwars", "luckyTowers", "skywars", "bedwars"],
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/235.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/235.js#L15-L16) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/235.js#L15-L16)

```diff
-         question: "What is Bloxd Plots?",
-         answer: "A building mode where you get your own 91\xd791 plot and can build anything you like in creative mode."
+         question: "What is Lucky Blocks Battlegrounds?",
+         answer: "A multiplayer lucky block PvP arena. You open Lucky Blocks for random loot, fight other players and try to end each 15-minute round with the most kills."
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/235.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248) · [After (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/235.js#L18-L19) · [Before (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/235.js#L18-L19)

```diff
-         question: "How do I save my plot in Bloxd Plots?",
-         answer: "Change at least 500 blocks on it. From then on your plot is saved permanently. Plots that haven't been saved yet can be reset."
+         question: "How do you win Lucky Blocks Battlegrounds?",
+         answer: "Get the most kills before the arena resets. That happens every 15 minutes, and the top player wins the round."
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/235.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/235.js#L21-L22) · [Before (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/235.js#L21-L22)

```diff
-         question: "How do I build with friends in Bloxd Plots?",
-         answer: "Use Add Player to Plot to give a friend access. They can find it with Go To Shared Plot, and you can remove them whenever you want."
+         question: "How do I get Lucky Blocks?",
+         answer: "You get a free one every 15 seconds while you're out in the arena. More spawn on pads around the map, and there's an Ultra Lucky Block in the centre every 90 seconds."
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/235.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/235.js#L24-L25) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/235.js#L24-L25)

```diff
-         question: "Can other players break my build?",
-         answer: "No. Only you and the players you've added can change blocks on your plot. Changed your mind about someone? Use Remove Player from Plot."
+         question: "What is the Ultra Lucky Block?",
+         answer: "An extra-special Lucky Block. One shows up in the middle of the arena every 90 seconds for everyone to race for, and you get your own in your base every 5 minutes as well."
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/235.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248) · [After (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/235.js#L27-L28) · [Before (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/235.js#L27-L28)

```diff
-         question: "How big is a plot in Bloxd Plots?",
-         answer: "Each plot is a 91\xd791 block build area with no height limit. Roads 5 blocks wide run between them."
+         question: "What's inside Bloxd lucky blocks?",
+         answer: "Pretty much anything, from weapons and armour to pets and funny surprises. Weapon Lucky Blocks and Pet Lucky Blocks give you a better chance of a weapon or a pet."
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/235.js` (Changed code · before: `L30-L31` → after: `L30-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248) · [After (L30-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/235.js#L30-L34) · [Before (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/235.js#L30-L31)

```diff
-         question: "How many plots can one player own?",
-         answer: "Up to 5 each."
+         question: "Can other players attack me in my base?",
+         answer: "Nope. Other players can't get into your base, break its blocks or open its chests."
+       }, {
+         question: "Do I lose my items when the Lucky Block Battlegrounds arena resets?",
+         answer: "No, your inventory stays with you. Everyone's kills go back to zero for the new round, though."
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/236.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/236.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb)

#### 1. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/236.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/236.js#L4)

```diff
-   12750: (II, JI, iI) => {
+   12975: (OO, DO, MO) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/236.js#L9-L13) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/236.js#L9-L13)

```diff
-       whatIs: ["It all starts on one tiny island floating high in the sky. In Bloxd Skyblock, that little island becomes a full RPG. You'll level up skills, take on quests, beat dungeon bosses and trade at the auction house, and bit by bit your island turns into something special … [truncated]
-       howToPlay: ["Your first quest is an easy one. Gather logs on your island, craft a bridge and cross to the portal to get to the Hub. That's where everyone hangs out. Up Dog the auctioneer runs the Open Market, so you can buy and sell items with other players there. The Banke … [truncated]
-       features: ["Your Own Private Sky Island to Grow and Decorate", "5 Skills to Level Up: Foraging, Combat, Mining, Farming and Fishing", "Quests That Give You an Axe, Sword, Pickaxe, Hoe and Fishing Rod", "Explore the Hub, Manor Farm, Cragrock Mines and the Dungeons", "Timed D … [truncated]
-       tips: ["Do the skill starter quests early. The tools they give you make everything faster", "Level up Combat before you go into the Dungeons, since every level adds extra damage", "Start each dungeon on Easy and work your way up to Insane", "You can only trade in the Hub, s … [truncated]
-       similarGames: ["classic_survival", "oneBlock", "skyIslands", "survivalFactory"],
+       whatIs: ["Mine, craft and survive in a huge block world that keeps running even when you log off. Bloxd Survival is an online multiplayer SMP. You explore, dig for ores, craft tools and armour, and build a base alongside everyone else on the server. It's free and runs strai … [truncated]
+       howToPlay: ["Gather some resources and craft your first tools. Then dig deeper for iron, gold, diamonds and moonstone to make better gear. Keep an eye out for mobs. Draugr Zombies, Skeletons and Knights, Frost Zombies and Skeletons, Cave Golems and Frost Golems all roam the … [truncated]
+       features: ["Persistent SMP Worlds That Save Your Progress", "Mining, Crafting and Base Building", "PvP, Looting and Raiding", "Land Protection with Protectors and Tribe Protectors", "Draugr, Golems, Frost Mobs and Wild Animals to Battle", "Free Private Servers with Owner Co … [truncated]
+       tips: ["Build away from spawn, or your base will get reset", "Get a Protector crafted from diamonds as soon as you can, to keep griefers out", "Don't log out mid-fight. If you're under 80 health and a player hit you in the last 8 seconds, you'll lose your items", "Log in to … [truncated]
+       similarGames: ["classic_smp2", "classic_survivalDayNight", "classic_survivalGuns", "survivalFactory", "skyblock", "classic"],
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/236.js#L15-L16) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/236.js#L15-L16)

```diff
-         question: "What is Bloxd Skyblock?",
-         answer: "It's a Skyblock RPG. You grow your own private sky island, level up skills, do quests, trade at the auction house and fight dungeon bosses."
+         question: "What is Bloxd Survival?",
+         answer: "A multiplayer survival game on Bloxd.io. You mine, craft, build and fight to survive in a shared block world that carries on while you're away."
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/236.js#L18-L19) · [Before (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/236.js#L18-L19)

```diff
-         question: "How do you play Bloxd Skyblock?",
-         answer: "Gather some logs, craft a bridge and cross to the portal to reach the Hub. After that, follow the quests, level your skills and go exploring in Manor Farm, Cragrock Mines and the Dungeons."
+         question: "How do I protect my base in Bloxd Survival?",
+         answer: "Craft a Protector from diamonds and place it in your base. Other players then can't change blocks or open chests in that chunk. Tribes can use Tribe Protectors instead. Protectors disappear if you're away for more than 30 days."
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/236.js#L21-L22) · [Before (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/236.js#L21-L22)

```diff
-         question: "What skills are in Bloxd Skyblock?",
-         answer: "Five of them: Foraging, Combat, Mining, Farming and Fishing. You level each one just by doing it, so breaking ores levels Mining and catching fish levels Fishing."
+         question: "Why did my build disappear?",
+         answer: "Blocks near spawn reset every few hours, so build outside that area. Private lobbies reset only if their owner turns on Enable Spawn Reset."
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/236.js#L24-L25) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/236.js#L24-L25)

```diff
-         question: "What are the Dungeons in Bloxd Skyblock?",
-         answer: "Timed challenges like the Crumbling Crypt and the Frozen Hollow. You fight through the rooms and then face a boss, such as the Gravewarden or the Frostbound Knight. You can play each dungeon on Easy, Medium, Hard or Insane, and your best times are saved."
+         question: "Is stealing and griefing allowed in Bloxd Survival?",
+         answer: "It is. Raiding, stealing and griefing are all part of the game, so protect your chests and only share your base with people you trust."
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/236.js#L27-L28) · [Before (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/236.js#L27-L28)

```diff
-         question: "How do I trade in Bloxd Skyblock?",
-         answer: "Find Up Dog the auctioneer in the Hub and open the Open Market. That's where you buy and sell items with other players, and it only works in the Hub."
+         question: "Can I make a private server in Bloxd Survival?",
+         answer: "Yes. You can make a private server for free, invite your friends and use owner commands to run it however you like."
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L30-L31` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/236.js#L30-L31) · [Before (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/236.js#L30-L31)

```diff
-         question: "Can I visit other players' islands?",
-         answer: "You can. Type /visit and a player's name, as long as they're in the same game and their island is open. Owners pick who's allowed in, and /home brings you back to your own island."
+         question: "What happens if I log out during a fight?",
+         answer: "Log out with less than 80 health within 8 seconds of being hit by a player and you'll lose your items. Get somewhere safe and heal up before you leave."
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L33-L34` → after: `L33-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/236.js#L33-L34) · [Before (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/236.js#L33-L34)

```diff
-         question: "What happened at Cragrock Mines?",
-         answer: "A huge meteor crashed into it, and the dwarves who live there need your help. Take the portal from the Hub, explore the mines and dig for ores."
+         question: "Will my world still be there tomorrow?",
+         answer: "Yes. Survival worlds are persistent and keep running while you're gone. Signing in to an account keeps your progress safe even if your browser data gets cleared."
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L36-L37` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/236.js#L36-L37) · [Before (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/236.js#L36-L37)

```diff
-         question: "Does my island save between sessions?",
-         answer: "Yep. Your island, skills, Gold Coins, quests and dungeon progress all save. Log in to an account so nothing gets lost if your browser data is cleared."
+         question: "Which Bloxd survival mode should I play?",
+         answer: "Survival is the classic one, with mobs, PvP and raiding. Peaceful is much calmer: no hostile mobs, no PvP and no health bar. Day & Night Survival is all about the day-night cycle and a Days Survived leaderboard. Survival with Guns adds craftable guns and armed mo … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/237.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/237.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474ab)

#### 1. `bundles/preprod.bloxd.io/chunks/js/237.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474abR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474ab) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/237.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/237.js#L4)

```diff
-   12752: (II, JI, iI) => {
+   12978: (OO, DO, MO) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/237.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474abR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474ab) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/237.js#L9-L13) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/237.js#L9-L13)

```diff
-       whatIs: ["One block, floating in the sky, with a nametag that says \"I'm your One Block, break me!\" That's how every Bloxd One Block island starts. Break it and it comes straight back as something new, so you keep getting blocks, items and chests. Survive up there, unlock  … [truncated]
-       howToPlay: ["Break your One Block. Then break it again. And again. The more blocks you mine, the more phases you unlock, from the Forest and Plains right up to the Moon and beyond. Each phase changes what your block turns into, so there's always something new popping up. On … [truncated]
-       features: ["19 Phases to Unlock, from Forest to the Abyss", "Super Mining, Super Digging and Mega Chop Skills", "One Village Hub with Shops, a Bank and Treasure Chests", "Daily and Weekly Quests", "Painter's, Monster Hunter's and Farmer's Guilds", "Chat Events like Trivia,  … [truncated]
-       tips: ["Open every chest you find. That's where your Gold Coins come from.", "Put your coins in the bank, where your balance stays safe forever.", "Save 1,000, 50,000 or 1,000,000 coins in the bank to unlock gold portal skins.", "Level up your skills, then right click to us … [truncated]
-       similarGames: ["skyblock", "skyIslands", "classic_survival"],
+       whatIs: ["All the fun of survival with none of the stress. Bloxd Peaceful Survival is a calm sandbox where you explore a shared block world with other players. You mine, gather, craft and build, and there are no hostile mobs, no PvP and no health bar. Basically it's Surviva … [truncated]
+       howToPlay: ["Spawn into the shared world and start collecting resources. Chop some trees, mine for ores, craft better tools and get building on your dream base. Only passive animals spawn, and they've got so little health you can beat them with your fist. Health is switched … [truncated]
+       features: ["No Hostile Mobs, No PvP and No Health Bar", "Shared Multiplayer World to Explore with Friends", "Mining, Crafting and Base Building", "Protect Your Land and Chests with Protectors", "Relaxing and Great for New Players and Builders"],
+       tips: ["Pick a spot to build 200+ blocks out, where blocks don't reset every few hours", "Craft a Protector from diamonds to keep your builds and chests safe", "Don't bother with a sword. Passive animals are weak enough to beat with your fist", "Just starting out? Practise  … [truncated]
+       similarGames: ["classic_survival", "classic_survivalDayNight", "classic_creative", "skyblock", "oneBlock"],
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/237.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474abR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474ab) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/237.js#L15-L16) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/237.js#L15-L16)

```diff
-         question: "What is Bloxd One Block?",
-         answer: "A sky challenge where you start on a single floating block. Break it to get new blocks, items and chests, unlock phases and grow your island into an empire."
+         question: "What is Bloxd Peaceful?",
+         answer: "It's Bloxd's no-danger survival mode. You explore, build and gather in a shared block world, with no hostile mobs and no health bar."
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/237.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474abR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474ab) · [After (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/237.js#L18-L19) · [Before (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/237.js#L18-L19)

```diff
-         question: "Is Bloxd One Block a skyblock game?",
-         answer: "Sort of. You start with one block in the sky and build everything from there. Bloxd Skyblock is a different mode, though: that one's an RPG with skills, quests and dungeons, while One Block is all about breaking your block to unlock 19 phases."
+         question: "Can you die in Bloxd Peaceful?",
+         answer: "No. There's no health bar, so mobs and other players can't hurt you."
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/237.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474abR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474ab) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/237.js#L21-L22) · [Before (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/237.js#L21-L22)

```diff
-         question: "How many phases are in Bloxd One Block?",
-         answer: "19, from Forest and Plains through Ocean, Desert and Dungeon to the Moon, the Canyon and the Abyss. Mine enough blocks to unlock each one. When you've got them all, you can change phase."
+         question: "Is there PvP in Bloxd Peaceful?",
+         answer: "There isn't. Players can't attack each other in Peaceful."
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/237.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474abR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474ab) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/237.js#L24-L25) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/237.js#L24-L25)

```diff
-         question: "How do I get to the Hub in One Block?",
-         answer: "Grab 3 Gold Coins from chests, bridge over to the portal island nearby and walk into your portal. Type /home to come back."
+         question: "Are there mobs in Bloxd Peaceful?",
+         answer: "Only passive animals. None of them can attack you, and you can beat them with your fist."
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/237.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474abR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474ab) · [After (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/237.js#L27-L28) · [Before (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/237.js#L27-L28)

```diff
-         question: "Where do One Block coins come from?",
-         answer: "Chests from your One Block and the Hub treasure chests, daily and weekly quests, or watching an ad for coins."
+         question: "What's the difference between Peaceful and Survival in Bloxd?",
+         answer: "The world works the same way, with the same mining, crafting and building. Survival has hostile mobs, PvP and a health bar. Peaceful takes all of that away so you can explore and build without worrying."
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/237.js` (Changed code · before: `L30-L31` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474abR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474ab) · [After (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/237.js#L30-L31) · [Before (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/237.js#L30-L31)

```diff
-         question: "How do I open my portal in One Block?",
-         answer: "Type /open in chat. You can also add visitors in your island access settings, even if your portal is closed."
+         question: "Is Bloxd Peaceful good for beginners?",
+         answer: "Definitely. It's a safe place to learn the basics. If you die early on in Survival, the game will even offer to move you over to Peaceful."
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/237.js` (Changed code · before: `L33-L34` → after: `L33-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474abR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474ab) · [After (L33-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/237.js#L33-L40) · [Before (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/237.js#L33-L34)

```diff
-         question: "Can I have more than one island?",
-         answer: "Yes. The Island Manager lets you create new islands, rename them, load another save or delete one, up to a maximum number of islands."
+         question: "Can I play Bloxd Peaceful with friends?",
+         answer: "Yes. Everyone's in the same shared world, so you can meet up and build together."
+       }, {
+         question: "How do I keep my builds safe in Peaceful?",
+         answer: "Blocks near spawn reset every few hours, so build outside that area (a message shows when you cross its edge). Then put down a Protector and other players won't be able to break your builds or open your chests."
+       }, {
+         question: "How do I save my progress in Bloxd Peaceful?",
+         answer: "Sign in to an account. If you don't, your progress can be lost when your browser's cookies get cleared."
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/238.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/238.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94)

#### 1. `bundles/preprod.bloxd.io/chunks/js/238.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/238.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/238.js#L4)

```diff
-   12758: (II, JI, iI) => {
+   12980: (OO, DO, MO) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/238.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/238.js#L9-L13) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/238.js#L9-L13)

```diff
-       whatIs: ["Claim an island, grab the loot and fight for every diamond you can get. Bloxd Sky Islands is a scored PvP match across floating islands, where you explore, mine resources and battle for diamonds and glory. Each phase brings better loot, and whoever has the highest … [truncated]
-       howToPlay: ["Place your Protector on an island to claim it. Other players can't change blocks or open chests there, and you'll always respawn on it. You only get one island at a time, but you can release it and claim another later. Then off you go to explore, mine and grab  … [truncated]
-       features: ["Solo, Teams, Blitz and PvE Modes", "Claim Your Own Island with a Protector", "4 Phases: Gather, Arms Race, Escalation and Chaos", "Bows, Explosives, Guns, Rockets and Diamond Gear", "Loot Drops, Diamond Surges and Diamond Bounties", "Quests, Perks and Buried Tre … [truncated]
-       tips: ["Claim an island early so you've got a safe base to respawn on", "Grab tools and resources during Gather, before the big fights kick off", "Hang on to your diamonds. They count towards your score", "Watch the loot timer and get to new drops first", "Don't camp on the … [truncated]
-       similarGames: ["skywars", "bedwars", "skyblock", "oneBlock"],
+       whatIs: ["When the sun goes down, the monsters come out. Bloxd Day & Night Survival is a survival mode built around the clock. You mine, craft and build while it's light, then protect your base once it gets dark. Light up your world with torches and see if you can make it t … [truncated]
+       howToPlay: ["Use the daylight to gather resources, craft tools and build somewhere safe. Time goes from dawn to day, then dusk to night. The game announces the time, and there's a progress bar showing how far through the cycle you are. Once dusk hits, get ready. At night it … [truncated]
+       features: ["Dawn, Day, Dusk and Night Cycle with Time Announcements", "Hostile Mobs That Spawn on the Surface at Night", "Torches to Keep Monsters Away from Your Base", "Free Torches When You First Join", "Sleep in a Bed to Skip the Night", "Days Survived and Days Played Le … [truncated]
+       tips: ["Get torches up around your base before dusk", "Use the free torches you start with straight away", "Keep an eye on the progress bar so the night doesn't sneak up on you", "Not ready to fight? Stay inside at night", "Wait for sunrise, because monsters left out in the … [truncated]
+       similarGames: ["classic_survival", "classic", "classic_survivalGuns", "skyblock"],
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/238.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/238.js#L15-L16) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/238.js#L15-L16)

```diff
-         question: "What is Bloxd Sky Islands?",
-         answer: "A round-based PvP mode. You claim a floating island, gear up through four phases and battle other players for the top score."
+         question: "What is Bloxd Day and Night Survival?",
+         answer: "A survival mode on Bloxd.io with a day-night cycle. You build and explore during the day, then use torches to protect your base from the monsters that come out at night."
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/238.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94) · [After (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/238.js#L18-L19) · [Before (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/238.js#L18-L19)

```diff
-         question: "How is the winner decided in Bloxd Sky Islands?",
-         answer: "Whoever has the highest score when time runs out. Score is your kills plus the diamonds you're holding, and in Teams the highest-scoring team takes it."
+         question: "How do I stop monsters spawning near my base in Bloxd?",
+         answer: "Torches. Hostile mobs won't spawn near light, so light up your base and the area around it before night falls."
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/238.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/238.js#L21-L22) · [Before (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/238.js#L21-L22)

```diff
-         question: "How do I claim an island in Sky Islands?",
-         answer: "Put your Protector down on an island. Nobody else can change its blocks or open its chests, and you'll always respawn there."
+         question: "How do I skip the night in Day & Night Survival?",
+         answer: "Sleep in a bed. By default the night gets skipped once more than half the players are asleep. Private-server owners can change that or turn sleeping off."
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/238.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/238.js#L24-L25) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/238.js#L24-L25)

```diff
-         question: "Which modes does Sky Islands have?",
-         answer: "Solo, Teams, Blitz (a faster match) and PvE. In PvE your score comes from mob kills instead of player kills, so you claim an island and go after mobs."
+         question: "What happens to monsters when the sun comes up?",
+         answer: "Hostile mobs standing in direct sunlight start to burn. Mobs in caves or under cover are safe, so stay alert if you're underground."
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/238.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94) · [After (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/238.js#L27-L28) · [Before (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/238.js#L27-L28)

```diff
-         question: "Where do you find diamonds in Sky Islands?",
-         answer: "Mine them, grab them from loot drops and Diamond Surges, or win fights for them. Players drop some of their diamonds when they're knocked out."
+         question: "How are Days Survived counted?",
+         answer: "One day is a full cycle of day, dusk, night and dawn. Days Survived is how many days in a row you've stayed alive, and it resets when you die. Days Played keeps going no matter what. You'll see both on the lobby leaderboard."
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/238.js` (Changed code · before: `L30-L31` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94) · [After (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/238.js#L30-L31) · [Before (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/238.js#L30-L31)

```diff
-         question: "What is a diamond bounty?",
-         answer: "If you're one of the top three scorers and you stay on the diamond island too long, you get a bounty and hunters can see you. Move to another island to get rid of it."
+         question: "Can I change the day and night settings on my own server?",
+         answer: "Yes. On your free private server you can pause the cycle, set the time, pick how many players need to sleep and turn the leaderboard on or off, plus a few other options."
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/239.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/239.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034)

#### 1. `bundles/preprod.bloxd.io/chunks/js/239.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/239.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/239.js#L4)

```diff
-   12761: (II, JI, iI) => {
+   12985: (OO, DO, MO) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/239.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/239.js#L9-L13) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/239.js#L9-L13)

```diff
-       whatIs: ["The world is ending, and the only way out is up. Bloxd Build a Factory is the original factory mode on Bloxd. You automate a factory, build a rocket and launch it to escape before time runs out. It's a race against everyone else in your world, the fastest launches … [truncated]
-       howToPlay: ["Place your first Chest (or bed) and you'll get an Auto Miner and, in public lobbies, a Protector. Craft some Pipes and hook the Auto Miner up to the Chest. Open the Auto Miner, put some Coal in to fuel it, and now it mines for you.", "Next up, craft an Extracto … [truncated]
-       features: ["Factory Automation with a Rocket Race at the End", "Auto Miners, Auto Crafters and Auto Harvesters", "Pipes, Extractor, Splitter, Filter and Merger Pipes", "Solar Panels and Wire for Power", "Leaderboard for Best Launch Time and Rocket Stage", "Fresh World Every … [truncated]
-       tips: ["Follow the tutorial and you'll have your first Auto Miner running in no time", "Keep your Auto Miners topped up with Coal so they never stop", "Use Extractor Pipes to feed Chests into your Auto Crafters", "Filter and Splitter Pipes sort items into the right machines … [truncated]
-       similarGames: ["buildAFactory2", "skyblock", "oneBlock", "classic_survival"],
+       whatIs: ["What if the mobs had guns, and so did you? Bloxd Survival with Guns takes the classic Bloxd Survival world and adds craftable guns and armed mobs. You still mine, craft and build in a shared multiplayer world. The difference is you can also craft guns and vehicles … [truncated]
+       howToPlay: ["Start off by gathering wood. Your first gun, the M1911, only takes 10 Maple Wood Planks. Mine Messy Stone, iron, gold, diamonds and moonstone to craft stronger Bloxd guns, like the AK-47, the Striker-12, the AWP and even the Minigun.", "Be careful, because the  … [truncated]
+       features: ["17 Craftable Guns, from the M1911 to the Minigun", "Armed Mobs That Fight Back", "Tame Pets That Fight with Guns", "Craftable Vehicles: Cars, Karts, Speedboats and Hovercraft", "Salvage Guns Back into Materials", "Gunfights on Top of Mining, Crafting and Base Bu … [truncated]
+       tips: ["Make an M1911 from 10 Maple Wood Planks as soon as you spawn", "Mine iron and gold early on to unlock better guns", "Feed a Sheep an Apple to tame it and get your first armed pet", "Save up Diamonds and Gold Bars for a Deagle", "Got guns you don't use anymore? Salva … [truncated]
+       similarGames: ["classic_survival", "shooting", "classic_survivalDayNight", "classic"],
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/239.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/239.js#L15-L16) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/239.js#L15-L16)

```diff
-         question: "What is Bloxd Build a Factory?",
-         answer: "A factory automation race. You automate your factory, build a rocket and try to escape the dying world as fast as you can."
+         question: "What is Bloxd Survival with Guns?",
+         answer: "It's Bloxd Survival, but with craftable guns and armed mobs. You mine, craft, build and team up or battle in a shared multiplayer world."
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/239.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034) · [After (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/239.js#L18-L19) · [Before (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/239.js#L18-L19)

```diff
-         question: "How do you build a rocket in Bloxd Build a Factory?",
-         answer: "Place your Rocket Ship from your inventory, then feed it resources from your factory to upgrade it stage by stage. Once it's finished, launch it to beat the game."
+         question: "How do you make a gun in Bloxd Survival with Guns?",
+         answer: "Craft an M1911 from 10 Maple Wood Planks. Stronger guns need materials like Iron Bars, Gold Bars, Diamonds and Moonstone."
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/239.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/239.js#L21-L22) · [Before (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/239.js#L21-L22)

```diff
-         question: "What's the goal in Build a Factory?",
-         answer: "Launch a rocket and escape the dying world. Your final time gets saved, and the quickest launches end up on the leaderboard."
+         question: "How many guns are there in Survival with Guns?",
+         answer: "17 craftable guns, ranging from the M1911 and MP40 up to the AWP and the Minigun."
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/239.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/239.js#L24-L25) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/239.js#L24-L25)

```diff
-         question: "How often does the Build a Factory world reset?",
-         answer: "Every 6 hours. After you launch, you can jump into another lobby and play again, or hang around until your world resets."
+         question: "Do mobs carry guns in Bloxd?",
+         answer: "They do. Each type of hostile mob carries its own guns. Draugr Skeletons have AK-47s and MP40s, for example, and Magma Golems carry a Minigun."
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/239.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034) · [After (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/239.js#L27-L28) · [Before (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/239.js#L27-L28)

```diff
-         question: "What is the Persistent world in Build a Factory?",
-         answer: "It's a Build a Factory world that never resets. You can build up to 5 Auto Miners, 5 Auto Crafters and 5 Auto Harvesters per chunk, and you launch rockets to climb the leaderboard and reach the Moon."
+         question: "Can my pets use guns?",
+         answer: "Yes. Tamed pets get guns and fight by your side. They won't hurt you or your other pets."
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/239.js` (Changed code · before: `L30-L31` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034) · [After (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/239.js#L30-L31) · [Before (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/239.js#L30-L31)

```diff
-         question: "How do you get to the Moon in Build a Factory?",
-         answer: "In the Persistent world, launch a rocket. You'll land on the Moon, where you can mine Lunite. No rocket to get back? Open the shop to return home."
+         question: "Can I turn guns on in a private server?",
+         answer: "Yes. Private servers have a setting that turns on gun crafting and using. When it's on, mobs and pets get guns too."
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/239.js` (Changed code · before: `L33-L37` → after: `L33-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034) · [After (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/239.js#L33-L34) · [Before (L33-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/239.js#L33-L37)

```diff
-         question: "What does Lunite do?",
-         answer: "You use it to craft Lunite Auto Miners, Auto Crafters and Auto Harvesters. They run 1.5\xd7 faster, and the Lunite Auto Crafter and Auto Harvester can sometimes give you extra items."
-       }, {
-         question: "What's the difference between Build a Factory and Build a Factory 2?",
-         answer: "Build a Factory is a race to launch a rocket in a shared world that resets. In Build a Factory 2 you get your own floating factory island that you grow at your own pace."
+         question: "How is Survival with Guns different from regular Survival?",
+         answer: "The world, mining and building all work the same. On top of that you can craft 17 guns and vehicles, mobs carry guns, and tamed pets fight alongside you with guns of their own."
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/240.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/240.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/240.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/240.js#L4)

```diff
-   12766: (II, JI, iI) => {
+   12992: (OO, DO, MO) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/240.js#L9-L13) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/240.js#L9-L13)

```diff
-       whatIs: ["Build machines on your own floating island and watch them work! That's Bloxd Build a Factory 2 in one line. You mine ore, link your machines up with conveyor belts and turn a couple of drills into a massive, fully automated factory. Never played a factory game bef … [truncated]
-       howToPlay: ["Use your Workbench to make a Machine Bench. Build a Burner Drill, stick it on an ore Deposit and give it fuel, and it starts mining by itself. Belt the ore into a Crusher to turn it into Grit (that's crushed ore), then into a Smelter to make bars. From there yo … [truncated]
-       features: ["Your Own Floating Factory Island", "Conveyor Belts, Fast Belts, Splitters, Sorting Gates, Belt Lifts and Tunnels", "Drills, Crushers, Smelters, Presses, Wire Mills, Assemblers and More", "Tier Up Your Core to Unlock New Machines, Then Build the Star Spire", "Pow … [truncated]
-       tips: ["Use Deposit Seeds to grow Deposits that never run out", "Crush ore into Grit before you smelt it and you'll get twice the bars", "Teach a Sorting Gate an item and it'll send that item down its own belt", "A Power Coupler makes Crushers, Smelters and Alloy Kilns twic … [truncated]
-       similarGames: ["survivalFactory", "skyblock", "oneBlock", "classic_survival"],
+       whatIs: ["Infinite blocks, custom tools and no limits on what you build. Bloxd Creative is the free building mode where you can get creating straight away. Build in a shared world with players from all over, or set up your own free build server and create with your friends  … [truncated]
+       howToPlay: ["Open the creative menu and grab any block or item you want. It's all sorted into categories like Building Blocks, Coloured Blocks, Nature, Decoration, Utility, Tools and Vehicles, and World Tools. Place as many as you like, fly around your build and make anythi … [truncated]
+       features: ["Infinite Blocks and Items from the Creative Menu", "Fly Freely Around Your Builds", "Superflat Worlds for Big Builds", "Teleport To Fresh Land for Uninterrupted Building", "Free Private Build Servers to Create with Friends", "Extra Tools for Server Owners, Inclu … [truncated]
+       tips: ["Teleport To Fresh Land is the quickest way to find some empty space", "In public lobbies, build away from spawn, because blocks near spawn reset every few hours", "Put down a Protector so other players can't change your build or open your chests", "Use /tp to get ar … [truncated]
+       similarGames: ["classic", "classic_survival", "plots", "skyblock", "oneBlock"],
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/240.js#L15-L16) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/240.js#L15-L16)

```diff
-         question: "What is Build a Factory 2 on Bloxd?",
-         answer: "An idle factory builder. You build machines on your own floating island, connect them with conveyor belts and let them make everything for you."
+         question: "What is Bloxd Creative?",
+         answer: "Bloxd Creative is the creative building mode in Bloxd.io. You get infinite blocks and custom tools to build whatever you like, on your own or with friends."
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L18-L19` → after: `L18-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/240.js#L18-L19) · [Before (L18-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/240.js#L18-L19)

```diff
-         question: "Is Build a Factory 2 an idle factory game?",
-         answer: "Partly. Once it's set up, your factory runs by itself while you explore the Wilds or plan your next build. It pauses while you're offline and carries on where it stopped when you come back."
+         question: "Can you fly in Bloxd Creative?",
+         answer: "Yes, you can fly in Creative, so you can reach every bit of your build."
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L21-L22` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/240.js#L21-L22) · [Before (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/240.js#L21-L22)

```diff
-         question: "How do I unlock new machines in Build a Factory 2?",
-         answer: "Tier up your Core by giving it the parts it asks for, like Motors and, later on, Logic Boards. Every new tier unlocks more machines and items."
+         question: "What is Superflat in Bloxd?",
+         answer: "A Creative world made of endless flat grass. It gives you a clean canvas for your biggest projects."
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L24-L25` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/240.js#L24-L25) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/240.js#L24-L25)

```diff
-         question: "What's the best way to power my factory?",
-         answer: "You've got a few options. Burn Coal or Charcoal in a Generator, build Solar Panels (they keep running at night at half power), or run Volt Engines on Voltite Cells for loads of power. Add Charge Vaults to store more."
+         question: "How do I make a free build server in Bloxd?",
+         answer: "Start your own private lobby for free and invite your friends. As the owner you also get extra tools like WorldBuilder."
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L27-L28` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/240.js#L27-L28) · [Before (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/240.js#L27-L28)

```diff
-         question: "What are the Wilds?",
-         answer: "The land below your island. Drop down to mine rare ore, loot ruin chests for Salvage, explore the Old Works and break fallen comets for Comet Cores."
+         question: "Can you use TNT in Bloxd Creative?",
+         answer: "Not in public Creative worlds. You can't take explosives from the menu or craft them, so nobody can blow up other people's builds."
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L30-L31` → after: `L30-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L30-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/240.js#L30-L34) · [Before (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/240.js#L30-L31)

```diff
-         question: "Can friends help build my factory?",
-         answer: "Definitely. Invite friends to a shared co-op island, or use /visit to have a look around other players' islands."
+         question: "Why did my build disappear in Bloxd Creative?",
+         answer: "In public lobbies, blocks near spawn reset every few hours; a message shows when you cross the edge of that area. Build further away, use Teleport To Fresh Land, or start a private build server, where nothing resets unless its owner turns on Enable Spawn Reset."
+       }, {
+         question: "What's the difference between Creative and Plots?",
+         answer: "Creative is an open shared world. You build wherever you want and guard areas with Protectors. In Plots you claim your own 91\xd791 plot that only you and the players you add can change, and it's saved for good once you've changed 500 blocks."
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/241.js` (kqlyxh.90a31328 → kq0h7.48001e13)

- **File**: `bundles/preprod.bloxd.io/chunks/js/241.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774)

#### 1. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/241.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/241.js#L4)

```diff
-   12773: (II, JI, iI) => {
+   12995: (OO, DO, MO) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L9-L13` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/241.js#L9-L13) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/241.js#L9-L13)

```diff
-       whatIs: ["Build a home, earn some gold and take life at your own pace. Bloxd Greenville is a chill social sandbox and life sim set in a busy little town. You work jobs around town, buy a car, do up your house and hang out with other players, and there's no rush to do any of … [truncated]
-       howToPlay: ["You start with a free house on your own plot in town. Then pick a job: drill for ore at the Quarry and sell it to Nugget, blast buildings at the Demolition Yard, harvest crops for Tillie at Greenville Farm or chop trees for Timbertooth at the Lumber Mill. At Gr … [truncated]
-       features: ["Unlock and Switch Between Houses on Your Own Plot", "Build Your Own House on an Empty Plot", "5 Jobs to Level Up: Market, Demolition, Mining, Woodcutting and Farming", "Buy Cars at the Dealership and Call Them to You", "Fast Travel to Every Job You've Visited",  … [truncated]
-       tips: ["Rest in your bed when your energy drops. Low energy means lower earnings.", "A better bed means bigger earnings, so upgrade it when you can", "At the Quarry, press F when your backpack's full to go straight back to Nugget", "Golden crops are worth far more than plai … [truncated]
-       similarGames: ["plots", "classic_creative", "fishing", "classic"],
+       whatIs: ["Your own little slice of the world to shape, share and show off. Bloxd Plots gives every player their own plot in a shared creative world. Each plot starts out completely blank, so you can build whatever you like with whoever you like. It's different from the open … [truncated]
+       howToPlay: ["Join Plots and claim a plot. Each one is a 91\xd791 block build area, with 5-block-wide roads between the plots. There's no height limit, so build as tall as you dare. You're in creative mode, which means no health to worry about and nothing stopping you from b … [truncated]
+       features: ["Your Own 91\xd791 Plot to Build On", "Own Up to 5 Plots", "No Height Limit", "Add Friends to Build Together", "Teleport to Any Plot with Coordinates", "Plots Saved Forever Once You've Built Enough", "Spawn Mobs on Your Own Plot"],
+       tips: ["Get to 500 changed blocks quickly, because unsaved plots can be reset", "Add Player to Plot lets a friend build with you", "If you don't want someone editing anymore, use Remove Player from Plot", "Starting something new? Get New Plot gives you a fresh one without l … [truncated]
+       similarGames: ["classic_creative", "greenville", "classic", "parkourPlace"],
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/339dea7657dba41ba925b1c1d3f417f792a93fe5...build/preprod.bloxd.io/kq0h7.48001e13#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kq0h7.48001e13/bundles/preprod.bloxd.io/chunks/js/241.js#L15-L16) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/339dea7657dba41ba925b1c1d3f417f792a93fe5/bundles/preprod.bloxd.io/chunks/js/241.js#L15-L16)

```diff
-         question: "What is Bloxd Greenville?",
-         answer: "A town life sim where you build a home, earn gold from jobs around town and hang out with other players."
+         question: "What is Bloxd Plots?",
+         answer: "A building mode where you get your own 91\xd791 plot and can build anything you like in creative mode."
```
