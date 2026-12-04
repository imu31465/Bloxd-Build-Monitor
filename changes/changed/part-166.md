# Changed — Bundle Modifications Report (Part 166 / 167)

- **Updated at**: `2026-12-05T00:18 JST`
- **Part**: `166 / 167` (**276** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 165](part-165.md) · [Part 167 →](part-167.md)

## `bloxd.io` · `bundles/bloxd.io/main.js` (gn1nl.b9ab5dee → d74n7s.47e0d8cb · continued)

- **File**: `bundles/bloxd.io/main.js` (1376 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6)

#### 850. `bundles/bloxd.io/main.js` (Changed code · before: `L22430-L22432` → after: `L20556-L20575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20556-L20575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L20556-L20575) · [Before (L22430-L22432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L22430-L22432)

```diff
-               clutch_3v3: {
-                 ...fU.b,
-                 variationTitle: "3v3"
+               containment_breach_tutorial_v1: {
+                 name: "Containment Breach tutorial",
+                 summary: "For players new to Containment Breach: the tutorial first, or straight into a Normal run.",
+                 bucketWeights: {
+                   control: 50,
+                   direct: 50
+                 },
+                 arms: {
+                   control: {
+                     label: "Tutorial (current)",
+                     description: "A first visit starts with the solo tutorial."
+                   },
+                   direct: {
+                     label: "Straight to Normal",
+                     description: "A first visit skips the tutorial and joins a Normal run, with the same starting rewards."
+                   }
+ ... (4 more added lines; see GitHub link above)
```

#### 851. `bundles/bloxd.io/main.js` (Changed code · before: `L22434-L22446` → after: `L20577-L20601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20577-L20601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L20577-L20601) · [Before (L22434-L22446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L22434-L22446)

```diff
-               customGames: {
-                 type: "Other",
-                 title: "Custom Games",
-                 description: "Check out games published by players!",
-                 smallPicture: "bloxd_custom_thumbnail_small",
-                 largePicture: "bloxd_custom_thumbnail_large",
-                 badges: [{
-                   type: "playerCrafted"
-                 }],
-                 thumbnailUseLongRatio: !0,
-                 useRejoinLastLobbyButton: !1,
-                 additionalMetaTags: [],
-                 disableActiveUserAnalytics: !0
+               ios26_app_webgpu_hold_v1: {
+                 name: "WebGL2 in the iOS app on iOS 26",
+                 summary: "In the iOS app on iOS 26, whether holding it off WebGPU, or pausing shader packs alone, cuts freezes.",
+                 arms: {
+                   webgl_hold: {
+                     label: "WebGL2, packs paused",
+                     description: "The game draws with WebGL2; shader packs and the WebGPU setting are paused on the device."
+                   },
+                   webgpu_packs_paused: {
+                     label: "Packs paused",
+                     description: "Shader packs are paused on the device; the WebGPU setting works as before."
+                   },
+                   control: {
+                     label: "As before (current)",
+                     description: "Shader packs and the WebGPU setting work as before."
+                   }
+ ... (9 more added lines; see GitHub link above)
```

#### 852. `bundles/bloxd.io/main.js` (Changed code · before: `L22448-L22458` → after: `L20603-L21632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R20603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L20603-L21632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L20603-L21632) · [Before (L22448-L22458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L22448-L22458)

```diff
-               parkourPlace: {
-                 type: "Other",
-                 title: "Parkour Place",
-                 description: "Check out a curated list of parkour games!",
-                 smallPicture: "bloxd_parkour_place_thumbnail_small",
-                 largePicture: "bloxd_parkour_place_background",
-                 badges: [],
-                 thumbnailUseLongRatio: !1,
-                 useRejoinLastLobbyButton: !1,
-                 additionalMetaTags: [],
-                 disableActiveUserAnalytics: !0
+               quality_probe_v1: {
+                 name: "Sharper picture on weak phones",
+                 summary: "On phones with weak graphics chips, whether the new client tries a sharper picture again only where it costs almost no frame rate.",
+                 arms: {
+                   step_up: {
+                     label: "Try sharper when cheap",
+                     description: "After a slowdown lowers the picture's sharpness, it goes back up only where that keeps 98% of the frame rate."
+                   },
+                   control: {
+                     label: "As before (current)",
+                     description: "The picture's sharpness steps down and back up as before."
+                   }
+                 },
+                 bucketWeights: {
+                   step_up: 0,
+                   control: 1
+ ... (1014 more added lines; see GitHub link above)
```

#### 853. `bundles/bloxd.io/main.js` (Changed code · before: `L22460-L22472` → after: `L21634-L21769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21634-L21769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L21634-L21769) · [Before (L22460-L22472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L22460-L22472)

```diff
-               holidayPlace: {
-                 type: "Other",
-                 title: "Holiday Place",
-                 description: "Play Bloxd's holiday games and the community's festive creations!",
-                 smallPicture: "bloxd_holiday_place_thumbnail_small",
-                 largePicture: "bloxd_holiday_place_background",
-                 badges: [{
-                   type: "limitedTimeGame"
-                 }],
-                 thumbnailUseLongRatio: !0,
-                 useRejoinLastLobbyButton: !1,
-                 additionalMetaTags: [],
-                 disableActiveUserAnalytics: !0
+               inputs: null,
+               killsArm: null
+             };
+             const ds = (0, Bs.j)(),
+               xs = es(navigator.platform, navigator.maxTouchPoints, Gs.siteUsed, "gpu" in navigator),
+               Xs = function(ss, ds) {
+                 return is(ss, ps(ss, function(ss, ds) {
+                   return ds && ("iosWeb" === ss || "iosWebBefore26" === ss)
+                 }(ds, (0, Ls.b)())))
+               }(ds, xs),
+               rs = function(ss, ds, xs) {
+                 return null === xs && (0, qs.d)(ss, ds)
+               }(navigator.userAgent, navigator.platform, xs) ? function(ss) {
+                 return ss % 2 === 1 ? "stay" : "decline"
+               }(Xs) : null,
+               Ns = (0, fs.N)("wasm").filter((ss => !0 !== ss.unconfirmed)).length,
+ ... (120 more added lines; see GitHub link above)
```

#### 854. `bundles/bloxd.io/main.js` (Changed code · before: `L22501` → after: `L21772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L21772) · [Before (L22501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L22501)

```diff
-           };
+           }
```

#### 855. `bundles/bloxd.io/main.js` (Changed code · before: `L22504-L22505` → after: `L21775-L21821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21775-L21821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L21775-L21821) · [Before (L22504-L22505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L22504-L22505)

```diff
-             var uU;
-             return null !== (uU = (0, tU.b)(au, UU)) && void 0 !== uU ? uU : null
+             Ss || (es = () => ({
+               ...ss(),
+               afterJoin: Rs
+             }), null === gs && As("home", es))
+           }
+ 
+           function Cs() {
+             Ss = !0, es = null, os()
+           }
+ 
+           function As(ss, ds) {
+             ! function() {
+               if (Ws) return;
+               Ws = !0, document.addEventListener("visibilitychange", rj), window.addEventListener("pagehide", (() => {
+                 bs = !0, Xj()
+               })), window.addEventListener("pageshow", (ss => {
+ ... (31 more added lines; see GitHub link above)
```

#### 856. `bundles/bloxd.io/main.js` (Changed code · before: `L22509-L22510` → after: `L21825-L21835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21825-L21835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L21825-L21835) · [Before (L22509-L22510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L22509-L22510)

```diff
-             var uU, FU;
-             return null !== (uU = null === (FU = pu(UU)) || void 0 === FU ? void 0 : FU.shaderPackPolicy) && void 0 !== uU ? uU : "strict"
+             return function(ss) {
+               let {
+                 client: ds,
+                 visibleOnly: xs = !1
+               } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+               const fs = Date.now() - ss;
+               return Is().filter((ss => ss.at >= fs && (void 0 === ds || ss.client === ds) && (!xs || ss.visible)))
+             }(Vs, {
+               client: ss,
+               visibleOnly: !0
+             })
```

#### 857. `bundles/bloxd.io/main.js` (Changed code · before: `L22512-L22535` → after: `L21837-L21850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21837-L21850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L21837-L21850) · [Before (L22512-L22535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L22512-L22535)

```diff
-         }, , , , , , , , (UU, uU, FU) => {
-           FU.d(uU, {
-             d: () => tU
-           });
-           const tU = {
-             type: "Parkour",
-             title: "game:bloxdHop",
-             description: "game:bloxdHopDescription",
-             smallPicture: "bloxd_bloxdhop_thumbnail_small",
-             largePicture: "bloxd_bloxdhop_thumbnail_large",
-             thumbnailUseLongRatio: !0,
-             badges: [],
-             useRejoinLastLobbyButton: !1,
-             additionalMetaTags: [],
-             firebaseConfig: {
-               apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
- ... (8 more removed lines; see GitHub link above)
+ 
+           function Is() {
+             if (null === Hs) {
+               const ss = fj();
+               if (null !== ss && !Ps()) {
+                 const ds = ks(ss, Date.now());
+                 vs = "reload" === ns() ? ds : {
+                   ...ds,
+                   unconfirmed: !0
+                 }
+               }
+               Hs = [...Bj(), ...null === vs ? [] : [vs]]
+             }
+             return Hs
```

#### 858. `bundles/bloxd.io/main.js` (Changed code · before: `L22537-L22552` → after: `L21852-L21857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21852-L21857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L21852-L21857) · [Before (L22537-L22552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L22537-L22552)

```diff
-         }, , , , (UU, uU, FU) => {
-           FU.d(uU, {
-             d: () => tU
-           });
-           const tU = {
-             type: "Simulator",
-             title: "Fishing",
-             description: "A relaxing fishing game, set on a string of unique islands. Explore, catch fish, and discover the secrets of this mysterious land.",
-             smallPicture: "bloxd_fishing_thumbnail_small_v2",
-             largePicture: "bloxd_fishing_thumbnail_large_v2",
-             thumbnailUseLongRatio: !0,
-             badges: [],
-             useRejoinLastLobbyButton: !1,
-             additionalMetaTags: [],
-             gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19",
-             shaderPackPolicy: "allow"
+ 
+           function Qs() {
+             if (null !== Hs && null !== vs) {
+               const ss = vs;
+               Hs = Hs.filter((ds => ds !== ss)), vs = null
+             }
```

#### 859. `bundles/bloxd.io/main.js` (Changed code · before: `L22554-L22571` → after: `L21859-L21869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21859-L21869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L21859-L21869) · [Before (L22554-L22571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L22554-L22571)

```diff
-         }, , , , , , , , , (UU, uU, FU) => {
-           FU.d(uU, {
-             d: () => tU
-           });
-           const tU = {
-             type: "Minigames",
-             title: "Minigames",
-             description: "Never-ending rapid-fire minigames! Who can get the highest win streak?",
-             smallPicture: "bloxd_arcadeMode_thumbnail_small_2",
-             largePicture: "bloxd_arcadeMode_thumbnail_large_2",
-             thumbnailUseLongRatio: !0,
-             badges: [{
-               type: "updated",
-               dateAdded: new Date("2026-02-03T13:00:00Z")
-             }],
-             useRejoinLastLobbyButton: !1,
- ... (2 more removed lines; see GitHub link above)
+ 
+           function ks(ss, ds) {
+             const xs = qj(ss.snapshot);
+             return {
+               at: ss.visible ? ss.beatAt : ds,
+               client: ss.client,
+               visible: ss.visible,
+               ...null === xs ? {} : {
+                 distance: xs
+               }
+             }
```

#### 860. `bundles/bloxd.io/main.js` (Changed code · before: `L22573-L22595` → after: `L21871-L21873`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21871-L21873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L21871-L21873) · [Before (L22573-L22595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L22573-L22595)

```diff
-         }, , , , , , , (UU, uU, FU) => {
-           FU.d(uU, {
-             d: () => tU
-           });
-           const tU = {
-             type: "Other",
-             title: "Bloxd",
-             description: "An example game",
-             smallPicture: "bloxd_testGame_thumbnail_small",
-             largePicture: "bloxd_testGame_thumbnail_large",
-             thumbnailUseLongRatio: !1,
-             badges: [],
-             useRejoinLastLobbyButton: !1,
-             additionalMetaTags: [],
-             firebaseConfig: {
-               apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
- ... (7 more removed lines; see GitHub link above)
+ 
+           function Ps() {
+             return null !== window.opener && "navigate" === ns() && 1 === history.length
```

#### 861. `bundles/bloxd.io/main.js` (Changed code · before: `L22597-L22621` → after: `L21875-L21908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21875-L21908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L21875-L21908) · [Before (L22597-L22621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L22597-L22621)

```diff
-         }, , , , , , , , (UU, uU, FU) => {
-           FU.d(uU, {
-             e: () => tU
-           });
-           const tU = {
-             type: "Other",
-             title: "Test Gym",
-             description: "Test Gyms, for all your arbitrary testing needs!",
-             smallPicture: "bloxd_testGame_thumbnail_small_2",
-             largePicture: "bloxd_testGame_thumbnail_large_2",
-             thumbnailUseLongRatio: !1,
-             badges: [],
-             useRejoinLastLobbyButton: !1,
-             additionalMetaTags: [],
-             listedVariations: ["testGym_empty", "testGym_mobs", "testGym_mobs_and_worldgen", "testGym_imported_mobs", "testGym_schematic", "testGym_enchant_fragment_shader", "testGym_enchant_item_drops", "testGym_enchant_bot_armour", "testGym_void", "testGym_nametag_occlusion", " … [truncated]
-             firebaseConfig: {
- ... (9 more removed lines; see GitHub link above)
+ 
+           function ns() {
+             var ss;
+             return null === (ss = performance.getEntriesByType("navigation")[0]) || void 0 === ss ? void 0 : ss.type
+           }
+ 
+           function Ms() {
+             if (void 0 === us) {
+               var ss;
+               const ds = fj(),
+                 xs = null === ds ? jj() : Ps() ? null : ds,
+                 {
+                   texturePack: fs
+                 } = null !== (ss = null === xs || void 0 === xs ? void 0 : xs.snapshot) && void 0 !== ss ? ss : {};
+               us = !0 === (null === xs || void 0 === xs ? void 0 : xs.visible) && "home" !== xs.client && Date.now() - xs.beatAt <= Vs ? {
+                 client: xs.client,
+ ... (18 more added lines; see GitHub link above)
```

#### 862. `bundles/bloxd.io/main.js` (Changed code · before: `L22623-L22651` → after: `L21910-L21914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21910-L21914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L21910-L21914) · [Before (L22623-L22651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L22623-L22651)

```diff
-         }, , , , , , , (UU, uU, FU) => {
-           FU.d(uU, {
-             e: () => tU
-           });
-           const tU = {
-             type: "Shooting",
-             title: "game:cubeWarfare",
-             description: "game:cubeWarfareDescription",
-             smallPicture: "bloxd_warfare_thumbnail_small_gun",
-             largePicture: "bloxd_warfare_thumbnail_large_gun",
-             thumbnailUseLongRatio: !1,
-             badges: [{
-               type: "updated",
-               dateAdded: new Date("2026-05-06T12:00:00Z")
-             }],
-             useRejoinLastLobbyButton: !1,
- ... (13 more removed lines; see GitHub link above)
+ 
+           function sj() {
+             Ms();
+             const ss = jj();
+             return Xs.i.removeItem(Ks), ss
```

#### 863. `bundles/bloxd.io/main.js` (Changed code · before: `L22653-L22675` → after: `L21916-L21927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21916-L21927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L21916-L21927) · [Before (L22653-L22675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L22653-L22675)

```diff
-         }, , , , , , (UU, uU, FU) => {
-           FU.d(uU, {
-             c: () => tU
-           });
-           const tU = {
-             type: "Tower",
-             title: "game:evilTower",
-             description: "game:evilTowerDescription",
-             smallPicture: "bloxd_eviltower_thumbnail_small",
-             largePicture: "bloxd_eviltower_thumbnail_large",
-             thumbnailUseLongRatio: !1,
-             badges: [],
-             useRejoinLastLobbyButton: !1,
-             additionalMetaTags: [],
-             firebaseConfig: {
-               apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
- ... (7 more removed lines; see GitHub link above)
+ 
+           function jj() {
+             if (!dj()) return null;
+             const ss = Xs.i.getItem(Ks);
+             return function(ss) {
+               if (!Jj(ss)) return !1;
+               const {
+                 visit: ds,
+                 hiddenAt: xs
+               } = ss;
+               return xj(ds) && (null === xs || "number" === typeof xs)
+             }(ss) ? ss : null
```

#### 864. `bundles/bloxd.io/main.js` (Changed code · before: `L22677-L22703` → after: `L21929-L21931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21929-L21931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L21929-L21931) · [Before (L22677-L22703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L22677-L22703)

```diff
-         }, , , (UU, uU, FU) => {
-           FU.d(uU, {
-             d: () => tU
-           });
-           const tU = {
-             type: "Survival",
-             title: "game:oneBlock",
-             description: "game:oneBlockDescription",
-             smallPicture: "bloxd_oneblock_thumbnail_small_1",
-             largePicture: "bloxd_oneblock_thumbnail_large_1",
-             thumbnailUseLongRatio: !0,
-             badges: [{
-               type: "updated",
-               dateAdded: new Date("2026-06-23T11:00:00Z")
-             }, {
-               type: "popular"
- ... (11 more removed lines; see GitHub link above)
+ 
+           function dj() {
+             return "mobileAndroid" === Ys.siteUsed || "mobileIos" === Ys.siteUsed
```

#### 865. `bundles/bloxd.io/main.js` (Changed code · before: `L22705-L22722` → after: `L21933-L21935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21933-L21935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L21933-L21935) · [Before (L22705-L22722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L22705-L22722)

```diff
-         }, , , , , , , , , (UU, uU, FU) => {
-           FU.d(uU, {
-             e: () => tU
-           });
-           const tU = {
-             type: "Adventure",
-             title: "Skyblock",
-             description: "game:skyblockDescription",
-             smallPicture: "skyblock_thumbnail_small",
-             largePicture: "skyblock_thumbnail_large",
-             canCreateCustomLobbies: !1,
-             thumbnailUseLongRatio: !0,
-             useRejoinLastLobbyButton: !1,
-             badges: [{
-               type: "updated",
-               dateAdded: FU(1057).d
- ... (2 more removed lines; see GitHub link above)
+ 
+           function xj(ss) {
+             return null === ss || "string" === typeof ss && (0, fs.kd)(ss)
```

#### 866. `bundles/bloxd.io/main.js` (Changed code · before: `L22724-L22762` → after: `L21937-L21940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21937-L21940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L21937-L21940) · [Before (L22724-L22762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L22724-L22762)

```diff
-         }, , , , , , (UU, uU, FU) => {
-           FU.d(uU, {
-             c: () => tU,
-             d: () => aU
-           });
-           const tU = new Date("2026-10-16T14:00:00Z"),
-             aU = new Date("2026-11-02T14:00:00Z");
-           new Date("2026-11-06T15:00:00Z")
-         }, , , , (UU, uU, FU) => {
-           FU.d(uU, {
-             e: () => tU
-           });
-           const tU = {
-             type: "Arena",
-             title: "game:skyWars",
-             description: "game:skyWarsDescription",
- ... (23 more removed lines; see GitHub link above)
+ 
+           function fj() {
+             const ss = Xs.m.getItem(qs);
+             return Jj(ss) ? ss : null
```

#### 867. `bundles/bloxd.io/main.js` (Changed code · before: `L22764-L22779` → after: `L21942-L21945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21942-L21945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L21942-L21945) · [Before (L22764-L22779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L22764-L22779)

```diff
-         }, , , , , , , , , (UU, uU, FU) => {
-           FU.d(uU, {
-             e: () => tU
-           });
-           const tU = {
-             type: "Building",
-             title: "game:plots",
-             description: "game:plotsDescription",
-             smallPicture: "bloxd_plots_thumbnail_small_1",
-             largePicture: "bloxd_plots_thumbnail_large_1",
-             thumbnailUseLongRatio: !1,
-             badges: [],
-             useRejoinLastLobbyButton: !0,
-             additionalMetaTags: [],
-             gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19",
-             shaderPackPolicy: "allow"
+ 
+           function Jj(ss) {
+             const ds = ss;
+             return "object" === typeof ds && null !== ds && 1 === ds.v && "string" === typeof ds.page && ("wasm" === ds.client || "js" === ds.client || "home" === ds.client) && "number" === typeof ds.startedAt && "number" === typeof ds.beatAt && "boolean" === typeof ds.visible && … [truncated]
```

#### 868. `bundles/bloxd.io/main.js` (Changed code · before: `L22781-L22798` → after: `L21947-L21950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21947-L21950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L21947-L21950) · [Before (L22781-L22798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L22781-L22798)

```diff
-         }, , , , , (UU, uU, FU) => {
-           FU.d(uU, {
-             e: () => tU
-           });
-           const tU = {
-             type: "Arena",
-             title: "game:pirates",
-             description: "game:piratesDescription",
-             smallPicture: "bloxd_pirates_thumbnail_small_2",
-             largePicture: "bloxd_pirates_thumbnail_large_2",
-             thumbnailUseLongRatio: !1,
-             badges: [{
-               type: "newMap",
-               dateAdded: new Date("2026-07-01T09:00:00Z")
-             }],
-             useRejoinLastLobbyButton: !1,
- ... (2 more removed lines; see GitHub link above)
+ 
+           function Bj() {
+             const ss = Xs.m.getItem(Ns);
+             return Array.isArray(ss) ? ss : []
```

#### 869. `bundles/bloxd.io/main.js` (Changed code · before: `L22800-L22823` → after: `L21952-L21954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21952-L21954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L21952-L21954) · [Before (L22800-L22823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L22800-L22823)

```diff
-         }, , (UU, uU, FU) => {
-           FU.d(uU, {
-             d: () => tU
-           });
-           const tU = {
-             type: "Arena",
-             title: "game:rocketSpleef",
-             description: "Fire rockets and be the last one standing",
-             smallPicture: "bloxd_rocketspleef_thumbnail_small_1",
-             largePicture: "bloxd_rocketspleef_thumbnail_large_1",
-             thumbnailUseLongRatio: !0,
-             badges: [],
-             useRejoinLastLobbyButton: !1,
-             additionalMetaTags: [],
-             customLobbyCustomSchematicLimit: 10,
-             firebaseConfig: {
- ... (8 more removed lines; see GitHub link above)
+ 
+           function Gj(ss) {
+             Xs.m.setItem(Ns, [...Bj(), ss].slice(-Ls))
```

#### 870. `bundles/bloxd.io/main.js` (Changed code · before: `L22825-L22840` → after: `L21956-L21974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21956-L21974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L21956-L21974) · [Before (L22825-L22840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L22825-L22840)

```diff
-         }, , , , , , (UU, uU, FU) => {
-           FU.d(uU, {
-             c: () => tU
-           });
-           const tU = {
-             type: "Minigames",
-             title: "game:luckyTowers",
-             description: "Put the odds in your favour to be the last player standing!",
-             smallPicture: "bloxd_luckytowers_thumbnail_small_1",
-             largePicture: "bloxd_luckytowers_thumbnail_large_1",
-             videoPreview: "bloxd_luckytowers_preview_video",
-             thumbnailUseLongRatio: !1,
-             badges: [],
-             useRejoinLastLobbyButton: !1,
-             additionalMetaTags: [],
-             gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
+ 
+           function Yj(ss) {
+             return "undefined" === typeof BroadcastChannel ? Promise.resolve(!1) : new Promise((ds => {
+               const xs = new BroadcastChannel(is),
+                 fs = setTimeout((() => {
+                   xs.close(), ds(!1)
+                 }), Fs);
+               xs.onmessage = Bs => {
+                 var Gs;
+                 (null === (Gs = Bs.data) || void 0 === Gs ? void 0 : Gs.alive) === ss && (clearTimeout(fs), xs.close(), ds(!0))
+               }, xs.postMessage({
+                 ask: ss
+               })
+             }))
+           }
+ 
+ ... (3 more added lines; see GitHub link above)
```

#### 871. `bundles/bloxd.io/main.js` (Changed code · before: `L22842-L22858` → after: `L21976-L22007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R21976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L21976-L22007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L21976-L22007) · [Before (L22842-L22858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L22842-L22858)

```diff
-         }, , , , , , , (UU, uU, FU) => {
-           FU.d(uU, {
-             b: () => tU
-           });
-           const tU = {
-             type: "Lucky Block",
-             title: "game:luckyBattlegrounds",
-             description: "game:luckyBattlegroundsDescription",
-             smallPicture: "bloxd_luckybattlegrounds_thumbnail_small_2",
-             largePicture: "bloxd_luckybattlegrounds_thumbnail_large_2",
-             videoPreview: "bloxd_luckybattlegrounds_preview_video",
-             thumbnailUseLongRatio: !1,
-             badges: [],
-             useRejoinLastLobbyButton: !1,
-             urlGameNameWithoutVariation: "luckyblockbattle",
-             additionalMetaTags: [],
- ... (1 more removed lines; see GitHub link above)
+ 
+           function rj() {
+             const ss = gs;
+             if (null === ss || bs) return;
+             const ds = (0, rs.peekVisitSessionId)(),
+               xs = {
+                 v: 1,
+                 page: ps,
+                 client: ss.client,
+                 startedAt: ss.startedAt,
+                 beatAt: Date.now(),
+                 visible: "visible" === document.visibilityState,
+                 snapshot: {
+                   ...Lj(),
+                   ...Kj(ss)
+                 },
+ ... (16 more added lines; see GitHub link above)
```

#### 872. `bundles/bloxd.io/main.js` (Changed code · before: `L22860-L22886` → after: `L22009-L22011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22009-L22011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L22009-L22011) · [Before (L22860-L22886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L22860-L22886)

```diff
-         }, , , , , (UU, uU, FU) => {
-           FU.d(uU, {
-             c: () => tU
-           });
-           const tU = {
-             type: "Minigames",
-             title: "game:doodleCube",
-             description: "game:doodleCubeDescription",
-             smallPicture: "bloxd_doodle_thumbnail_small",
-             largePicture: "bloxd_doodle_thumbnail_large",
-             thumbnailUseLongRatio: !1,
-             badges: [],
-             useRejoinLastLobbyButton: !1,
-             additionalMetaTags: [],
-             listedVariations: ["doodle_solo", "doodle_duo"],
-             variationThumbnailUseBigRatio: !0,
- ... (11 more removed lines; see GitHub link above)
+ 
+           function Ej() {
+             return null === gs || "home" === gs.client ? null : qj(Kj(gs))
```

#### 873. `bundles/bloxd.io/main.js` (Changed code · before: `L22888-L22913` → after: `L22013-L22019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22013-L22019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L22013-L22019) · [Before (L22888-L22913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L22888-L22913)

```diff
-         }, , , , , , , (UU, uU, FU) => {
-           FU.d(uU, {
-             d: () => tU
-           });
-           const tU = {
-             type: "Roleplay",
-             title: "game:greenville",
-             description: "game:greenvilleDescription",
-             smallPicture: "bloxd_greenville_thumbnail_small_1",
-             largePicture: "bloxd_greenville_thumbnail_large_1",
-             thumbnailUseLongRatio: !1,
-             badges: [{
-               type: "updated",
-               dateAdded: new Date("2026-11-27T16:00:00Z")
-             }],
-             useRejoinLastLobbyButton: !1,
- ... (10 more removed lines; see GitHub link above)
+ 
+           function qj(ss) {
+             let {
+               renderDistance: ds,
+               renderDistanceVertical: xs
+             } = ss;
+             return "number" === typeof ds && "number" === typeof xs ? [ds, xs] : null
```

#### 874. `bundles/bloxd.io/main.js` (Changed code · before: `L22915-L22940` → after: `L22021-L22035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22021-L22035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L22021-L22035) · [Before (L22915-L22940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L22915-L22940)

```diff
-         }, , , , , , , , , (UU, uU, FU) => {
-           FU.d(uU, {
-             c: () => tU
-           });
-           const tU = {
-             type: "Arena",
-             title: "game:bedwars",
-             description: "",
-             smallPicture: "bloxd_bedwars_thumbnail_small_2",
-             largePicture: "bloxd_bedwars_thumbnail_large_2",
-             videoPreview: "bloxd_bedwars_preview_video_2",
-             thumbnailUseLongRatio: !0,
-             useRejoinLastLobbyButton: !1,
-             additionalMetaTags: [],
-             listedVariations: ["bedwars_4v4v4v4", "bedwars_trio", "bedwars_duo", "bedwars_solo", "bedwars_4v4", "bedwars_1v1"],
-             variationThumbnailUseBigRatio: !0,
- ... (10 more removed lines; see GitHub link above)
+ 
+           function Nj() {
+             const ss = gs;
+             return null === ss ? {
+               client: null,
+               playedS: null,
+               snapshot: Lj()
+             } : {
+               client: ss.client,
+               playedS: Math.round((Date.now() - ss.startedAt) / 1e3),
+               snapshot: {
+                 ...Lj(),
+                 ...Kj(ss)
+               }
+             }
```

#### 875. `bundles/bloxd.io/main.js` (Changed code · before: `L22942-L22962` → after: `L22037-L22042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22037-L22042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L22037-L22042) · [Before (L22942-L22962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L22942-L22962)

```diff
-         }, , , , , , , (UU, uU, FU) => {
-           FU.d(uU, {
-             d: () => tU
-           });
-           const tU = {
-             type: "Minigames",
-             title: "game:murderMystery",
-             description: "game:murderMysteryDescription",
-             smallPicture: "bloxd_mudermystery_thumbnail_small",
-             largePicture: "bloxd_mudermystery_thumbnail_large",
-             thumbnailUseLongRatio: !1,
-             badges: [],
-             useRejoinLastLobbyButton: !1,
-             additionalMetaTags: [],
-             firebaseConfig: {
-               apiKey: "AIzaSyCJ-G6m_NyA3P021v-ugDmMmkcKysUebSE",
- ... (5 more removed lines; see GitHub link above)
+ 
+           function Kj(ss) {
+             try {
+               return ss.snapshot()
+             } catch (ds) {
+               return console.warn("Couldn't read the page kill snapshot", ds), {}
```

#### 876. `bundles/bloxd.io/main.js` (Changed code · before: `L22965-L22979` → after: `L22045-L22047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22045-L22047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L22045-L22047) · [Before (L22965-L22979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L22965-L22979)

```diff
-         }, , (UU, uU, FU) => {
-           FU.d(uU, {
-             d: () => tU
-           });
-           const tU = {
-             type: "Parkour",
-             title: "game:hideAndSeek",
-             description: "game:hideAndSeekDescription",
-             smallPicture: "bloxd_hideandseek_thumbnail_small",
-             largePicture: "bloxd_hideandseek_thumbnail_large",
-             thumbnailUseLongRatio: !1,
-             badges: [],
-             useRejoinLastLobbyButton: !1,
-             additionalMetaTags: [],
-             gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
+ 
+           function wj() {
+             return Date.now() - performance.timeOrigin
```

#### 877. `bundles/bloxd.io/main.js` (Changed code · before: `L22981-L23002` → after: `L22049-L22058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22049-L22058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L22049-L22058) · [Before (L22981-L23002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L22981-L23002)

```diff
-         }, , , , , , , , , (UU, uU, FU) => {
-           FU.d(uU, {
-             c: () => tU
-           });
-           const tU = {
-             type: "Survival",
-             title: "game:sandbox",
-             description: "",
-             smallPicture: "bloxd_peaceful_thumbnail_small",
-             thumbnailUseLongRatio: !1,
-             badges: [],
-             useRejoinLastLobbyButton: !0,
-             additionalMetaTags: [],
-             variationThumbnailUseBigRatio: !0,
-             customLobbyCustomSchematicLimit: 1,
-             firebaseConfig: {
- ... (6 more removed lines; see GitHub link above)
+ 
+           function Lj() {
+             var ss, ds;
+             const xs = performance.memory;
+             return {
+               pageAgeS: Math.round(wj() / 1e3),
+               deviceMemory: null !== (ss = navigator.deviceMemory) && void 0 !== ss ? ss : null,
+               cores: null !== (ds = navigator.hardwareConcurrency) && void 0 !== ds ? ds : null,
+               jsHeapMiB: xs ? Vj(xs.Rp) : null,
+               jsHeapLimitMiB: xs ? Vj(xs.Ip) : null
```

#### 878. `bundles/bloxd.io/main.js` (Changed code · before: `L23005-L23020` → after: `L22061-L22063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22061-L22063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L22061-L22063) · [Before (L23005-L23020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L23005-L23020)

```diff
-         }, , , , , , , , (UU, uU, FU) => {
-           FU.d(uU, {
-             b: () => tU
-           });
-           const tU = {
-             type: "Minigames",
-             title: "game:infection",
-             description: "game:infectionDescription",
-             smallPicture: "bloxd_infection_thumbnail_small",
-             largePicture: "bloxd_infection_thumbnail_large",
-             videoPreview: "bloxd_infection_preview_video",
-             thumbnailUseLongRatio: !1,
-             badges: [],
-             useRejoinLastLobbyButton: !1,
-             additionalMetaTags: [],
-             gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
+ 
+           function Vj(ss) {
+             return Math.round(ss / Os * 10) / 10
```

#### 879. `bundles/bloxd.io/main.js` (Changed code · before: `L23022-L23036` → after: `L22065-L22077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22065-L22077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L22065-L22077) · [Before (L23022-L23036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L23022-L23036)

```diff
-         }, , , , , (UU, uU, FU) => {
-           FU.d(uU, {
-             e: () => tU
-           });
-           const tU = {
-             type: "Shooting",
-             title: "game:paintball",
-             description: "Paint the town red... or whatever colour you'd like!",
-             smallPicture: "bloxd_painball_thumbnail_small_1",
-             largePicture: "bloxd_painball_thumbnail_large_1",
-             thumbnailUseLongRatio: !0,
-             badges: [],
-             useRejoinLastLobbyButton: !1,
-             additionalMetaTags: [],
-             gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
+ 
+           function Fj() {
+             if (null === cs && "undefined" !== typeof BroadcastChannel) try {
+               const ss = new BroadcastChannel(is);
+               ss.onmessage = ds => {
+                 var xs;
+                 (null === (xs = ds.data) || void 0 === xs ? void 0 : xs.ask) === ps && ss.postMessage({
+                   alive: ps
+                 })
+               }, cs = ss
+             } catch (ss) {
+               console.warn("Couldn't open the page kill channel", ss)
+             }
```

#### 880. `bundles/bloxd.io/main.js` (Changed code · before: `L23040-L23068` → after: `L22081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L22081) · [Before (L23040-L23068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L23040-L23068)

```diff
-             b: () => tU
-           });
-           const tU = {
-             type: "Minigames",
-             title: "Natural Disaster",
-             description: "Be the last player standing in the apocalypse!",
-             largePicture: "bloxd_naturaldisasters_thumbnail_large",
-             smallPicture: "bloxd_naturaldisasters_thumbnail_small",
-             thumbnailUseLongRatio: !0,
-             badges: [{
-               type: "updated",
-               dateAdded: new Date("2025-09-12T09:00:00Z")
-             }, {
-               type: "newMap",
-               dateAdded: new Date("2025-09-12T09:00:00Z")
-             }],
- ... (13 more removed lines; see GitHub link above)
+             f: () => fs
```

#### 881. `bundles/bloxd.io/main.js` (Changed code · before: `L23070-L23082` → after: `L22083-L22085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22083-L22085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L22083-L22085) · [Before (L23070-L23082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L23070-L23082)

```diff
-           const tU = {
-             type: "Horror",
-             title: "game:ninetyNineNightsEscapeTheForest",
-             description: "game:ninetyNineNightsDescription",
-             smallPicture: "bloxd_99_nights_thumbnail_small_v4",
-             largePicture: "bloxd_99_nights_thumbnail_large_v4",
-             videoPreview: "bloxd_99_nights_preview_video_2",
-             thumbnailUseLongRatio: !0,
-             badges: [],
-             useRejoinLastLobbyButton: !1,
-             urlGameNameWithoutVariation: "escape-the-forest",
-             additionalMetaTags: [],
-             gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
+           let fs = function() {
+             let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 21;
+             return crypto.getRandomValues(new Uint8Array(ss)).reduce(((ss, ds) => ss += (ds &= 63) < 36 ? ds.toString(36) : ds < 62 ? (ds - 26).toString(36).toUpperCase() : ds > 62 ? "-" : "_"), "")
```

#### 882. `bundles/bloxd.io/main.js` (Changed code · before: `L23085-L23086` → after: `L22088-L22097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22088-L22097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L22088-L22097) · [Before (L23085-L23086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L23085-L23086)

```diff
-           FU.d(uU, {
-             c: () => tU
+           xs.r(ds), xs.d(ds, {
+             CONNECTED_ACTIVITY_REFRESH_MS: () => Xs,
+             VISIT_SESSION_EXPIRY_MS: () => Ys,
+             getLastInputAtMs: () => us,
+             getVisitSessionId: () => Vs,
+             isVisitKeptByGameServer: () => Os,
+             onVisitSessionGameServerConnected: () => is,
+             onVisitStarted: () => Ls,
+             peekVisitSessionId: () => Fs,
+             setupVisitSessionTracking: () => gs
```

#### 883. `bundles/bloxd.io/main.js` (Changed code · before: `L23088-L23101` → after: `L22099-L22118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22099-L22118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L22099-L22118) · [Before (L23088-L23101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L23088-L23101)

```diff
-           const tU = {
-             type: "PvE",
-             title: "Last Stand",
-             description: "Hold out for as long as possible against endless waves!",
-             smallPicture: "LastStandThumbnail1",
-             largePicture: "LastStandThumbnailLarge1",
-             thumbnailUseLongRatio: !1,
-             badges: [{
-               type: "updated",
-               dateAdded: new Date("2025-07-29T11:00:00Z")
-             }],
-             useRejoinLastLobbyButton: !1,
-             additionalMetaTags: [],
-             gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
+           var fs = xs(1026),
+             Bs = xs(1037),
+             Gs = xs(31);
+           const Ys = 3e5,
+             Xs = 3e4,
+             rs = 3e4,
+             Es = {
+               idStorageKey: "visitSessionId",
+               lastActivityStorageKey: "visitSessionLastActivityMs",
+               expiryMs: Ys
+             };
+           let qs = null,
+             Ns = null,
+             Ks = !1;
+           const ws = [];
+ 
+ ... (4 more added lines; see GitHub link above)
```

#### 884. `bundles/bloxd.io/main.js` (Changed code · before: `L23103-L23121` → after: `L22120-L22134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22120-L22134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L22120-L22134) · [Before (L23103-L23121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L23103-L23121)

```diff
-         }, , (UU, uU, FU) => {
-           FU.d(uU, {
-             c: () => tU
-           });
-           const tU = {
-             type: "Parkour",
-             title: "game:rocketObby",
-             description: "Use rocket jumps to beat challenging maps!",
-             smallPicture: "bloxd_rocketobby_thumbnail_small_1",
-             largePicture: "bloxd_rocketobby_thumbnail_large_1",
-             thumbnailUseLongRatio: !1,
-             badges: [],
-             useRejoinLastLobbyButton: !1,
-             additionalMetaTags: [],
-             customLobbyCustomSchematicLimit: 1,
-             listedVariations: ["rocketParkour_sheep", "rocketParkour_january"],
- ... (3 more removed lines; see GitHub link above)
+ 
+           function Vs() {
+             let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Gs.m;
+             const ds = (0, Bs.d)(ss, Es),
+               xs = null !== ds && (0, Bs.h)(ss, Es),
+               Ys = xs ? ds : (0, fs.f)();
+             (0, Bs.m)(ss, Es, Ys);
+             const Xs = Ks ? "return" : "load";
+             if (Ks = !0, !xs)
+               for (const fs of ws) try {
+                 fs(Ys, Xs)
+               } catch (rs) {
+                 console.error("Visit started listener failed", rs)
+               }
+             return Ys
```

#### 885. `bundles/bloxd.io/main.js` (Changed code · before: `L23123-L23139` → after: `L22136-L22140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22136-L22140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L22136-L22140) · [Before (L23123-L23139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L23123-L23139)

```diff
-         }, , , , , (UU, uU, FU) => {
-           FU.d(uU, {
-             d: () => tU
-           });
-           const tU = {
-             type: "Arena",
-             title: "Bridge Battle",
-             description: "Build your team's bridge the fastest! Sabotage the other team with RPGs",
-             smallPicture: "bloxd_bridgeBattle_thumbnail_small_2",
-             largePicture: "bloxd_bridgeBattle_thumbnail_large_2",
-             thumbnailUseLongRatio: !0,
-             badges: [{
-               type: "updated",
-               dateAdded: new Date("2026-01-29T10:00:00Z")
-             }],
-             useRejoinLastLobbyButton: !1,
- ... (1 more removed lines; see GitHub link above)
+ 
+           function Fs() {
+             let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Gs.m;
+             const ds = (0, Bs.d)(ss, Es);
+             return null !== ds && (0, Bs.h)(ss, Es) ? ds : null
```

#### 886. `bundles/bloxd.io/main.js` (Changed code · before: `L23141-L23161` → after: `L22142-L22151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22142-L22151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L22142-L22151) · [Before (L23141-L23161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L23141-L23161)

```diff
-         }, , (UU, uU, FU) => {
-           FU.d(uU, {
-             c: () => tU
-           });
-           const tU = {
-             type: "Duels",
-             title: "game:1v1Fights",
-             description: "",
-             smallPicture: "bloxd_ranked_pvp_thumbnail_small",
-             largePicture: "bloxd_ranked_pvp_thumbnail_large",
-             thumbnailUseLongRatio: !0,
-             badges: [{
-               type: "ranked"
-             }],
-             useRejoinLastLobbyButton: !1,
-             additionalMetaTags: [],
- ... (5 more removed lines; see GitHub link above)
+ 
+           function is(ss) {
+             let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Gs.m;
+             ps(), (0, Bs.k)(ds, Es);
+             const xs = setInterval((() => {
+               ss() ? (0, Bs.h)(ds, Es) ? (0, Bs.k)(ds, Es) : Vs(ds) : qs === xs && ps()
+             }), Xs);
+             return qs = xs, () => {
+               qs === xs && ps()
+             }
```

#### 887. `bundles/bloxd.io/main.js` (Changed code · before: `L23163-L23180` → after: `L22153-L22155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22153-L22155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L22153-L22155) · [Before (L23163-L23180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L23163-L23180)

```diff
-         }, , (UU, uU, FU) => {
-           FU.d(uU, {
-             c: () => tU
-           });
-           const tU = {
-             type: "Tycoon",
-             title: "Tsunami Steal Brainrots",
-             description: "Get the best brainrots while avoiding the waves!",
-             smallPicture: "bloxd_tsunami_sixseven_thumbnail_small",
-             largePicture: "bloxd_tsunami_sixseven_thumbnail_large",
-             thumbnailUseLongRatio: !1,
-             badges: [{
-               type: "updated",
-               dateAdded: new Date("2026-03-24T12:00:00Z")
-             }],
-             useRejoinLastLobbyButton: !1,
- ... (2 more removed lines; see GitHub link above)
+ 
+           function Os() {
+             return null !== qs
```

#### 888. `bundles/bloxd.io/main.js` (Changed code · before: `L23182-L23196` → after: `L22157-L22159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22157-L22159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L22157-L22159) · [Before (L23182-L23196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L23182-L23196)

```diff
-         }, , , , (UU, uU, FU) => {
-           FU.d(uU, {
-             e: () => tU
-           });
-           const tU = {
-             type: "Simulator",
-             title: "Work at a Restaurant",
-             description: "Work at a restaurant, serving customers and cooking food!",
-             smallPicture: "bloxd_cooking_thumbnail_small",
-             largePicture: "bloxd_cooking_thumbnail_large",
-             thumbnailUseLongRatio: !0,
-             badges: [],
-             useRejoinLastLobbyButton: !1,
-             additionalMetaTags: [],
-             shaderPackPolicy: "allow"
+ 
+           function ps() {
+             null !== qs && (clearInterval(qs), qs = null)
```

#### 889. `bundles/bloxd.io/main.js` (Changed code · before: `L23198-L23216` → after: `L22161-L22187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22161-L22187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L22161-L22187) · [Before (L23198-L23216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L23198-L23216)

```diff
-         }, , , , , , , , (UU, uU, FU) => {
-           FU.d(uU, {
-             d: () => tU
-           });
-           const tU = {
-             type: "PvE",
-             title: "DimensionZ",
-             description: " Deploy into intense PvPvE matches and loot valuable gear \u2014 but if you die, you lose it all. Extract safely to grow your base, stock up at the shop, and gear up for the next run.",
-             smallPicture: "extraction_thumbnail_small",
-             largePicture: "extraction_thumbnail_large",
-             canCreateCustomLobbies: !1,
-             thumbnailUseLongRatio: !0,
-             badges: [{
-               type: "updated",
-               dateAdded: new Date("2026-04-10T11:00:00Z")
-             }],
- ... (3 more removed lines; see GitHub link above)
+ 
+           function us() {
+             return Ns
+           }
+ 
+           function gs() {
+             Vs();
+             const ss = () => {
+               Ns = performance.now()
+             };
+             let ds = Date.now();
+             const xs = () => {
+               ss(), Date.now() - ds >= rs && (ds = Date.now(), Vs())
+             };
+             for (const fs of ["pointerdown", "keydown", "wheel"]) window.addEventListener(fs, xs, {
+               capture: !0,
+ ... (11 more added lines; see GitHub link above)
```

#### 890. `bundles/bloxd.io/main.js` (Changed code · before: `L23218` → after: `L22189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L22189) · [Before (L23218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L23218)

```diff
-         }, , , , (UU, uU, FU) => {
+         }, , , (ss, ds, xs) => {
```

#### 891. `bundles/bloxd.io/main.js` (Changed code · before: `L23220` → after: `L22191-L22194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22191-L22194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L22191-L22194) · [Before (L23220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L23220)

```diff
-             d: () => tU
+             d: () => Bs,
+             h: () => Gs,
+             k: () => Ys,
+             m: () => Xs
```

#### 892. `bundles/bloxd.io/main.js` (Changed code · before: `L23222-L23237` → after: `L22196-L22200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22196-L22200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L22196-L22200) · [Before (L23222-L23237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L23222-L23237)

```diff
-           const tU = {
-             type: "Minigames",
-             title: "Snowball Forts",
-             description: "Team Ice vs Team Snow! Freeze the other team with snowballs to push the line, build snow walls and thaw your friends.",
-             smallPicture: "snowball_forts_thumbnail_small",
-             largePicture: "snowball_forts_thumbnail_large",
-             thumbnailUseLongRatio: !0,
-             badges: [{
-               type: "limitedTimeGame"
-             }],
-             visibleBetweenDates: {
-               startDate: new Date("2026-12-17T12:00:00Z"),
-               endDate: new Date("2027-01-06T12:00:00Z")
-             },
-             useRejoinLastLobbyButton: !1,
-             additionalMetaTags: []
+           var fs = xs(456);
+ 
+           function Bs(ss, ds) {
+             const xs = ss.getItem(ds.idStorageKey);
+             return "string" === typeof xs && (0, fs.kd)(xs) ? xs : null
```

#### 893. `bundles/bloxd.io/main.js` (Changed code · before: `L23239-L23253` → after: `L22202-L22205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22202-L22205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L22202-L22205) · [Before (L23239-L23253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L23239-L23253)

```diff
-         }, , , , , , (UU, uU, FU) => {
-           FU.d(uU, {
-             c: () => tU
-           });
-           const tU = {
-             type: "Minigames",
-             title: "Car Dash",
-             description: "Weave through traffic, grab coins and power-ups, and see how far you can drive! Unlock new cars and beat the campaign.",
-             smallPicture: "bloxd_carDash_thumbnail_small",
-             largePicture: "bloxd_carDash_thumbnail_large",
-             urlGameNameWithoutVariation: "car-dash",
-             thumbnailUseLongRatio: !0,
-             badges: [],
-             useRejoinLastLobbyButton: !1,
-             additionalMetaTags: []
+ 
+           function Gs(ss, ds) {
+             const xs = ss.getItem(ds.lastActivityStorageKey);
+             return !("number" !== typeof xs || !Number.isFinite(xs)) && Date.now() - xs <= ds.expiryMs
```

#### 894. `bundles/bloxd.io/main.js` (Changed code · before: `L23255-L23268` → after: `L22207-L22209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22207-L22209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L22207-L22209) · [Before (L23255-L23268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L23255-L23268)

```diff
-         }, , , , , , , , (UU, uU, FU) => {
-           FU.d(uU, {
-             b: () => tU
-           });
-           const tU = {
-             type: "Minigames",
-             title: "Simon Says",
-             description: "A simple Simon Says game.",
-             smallPicture: "bloxd_simon_says_thumbnail_small",
-             largePicture: "bloxd_simon_says_thumbnail_large",
-             thumbnailUseLongRatio: !0,
-             badges: [],
-             useRejoinLastLobbyButton: !1,
-             additionalMetaTags: []
+ 
+           function Ys(ss, ds) {
+             ss.setItem(ds.lastActivityStorageKey, Date.now())
```

#### 895. `bundles/bloxd.io/main.js` (Changed code · before: `L23270-L23284` → after: `L22211-L22213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22211-L22213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L22211-L22213) · [Before (L23270-L23284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L23270-L23284)

```diff
-         }, , , , , , (UU, uU, FU) => {
-           FU.d(uU, {
-             b: () => tU
-           });
-           const tU = {
-             type: "Minigames",
-             title: "game:knockout",
-             description: "game:knockoutDescription",
-             smallPicture: "bloxd_knockout_thumbnail_small",
-             largePicture: "bloxd_knockout_thumbnail_large",
-             thumbnailUseLongRatio: !0,
-             badges: [],
-             useRejoinLastLobbyButton: !1,
-             additionalMetaTags: [],
-             gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
+ 
+           function Xs(ss, ds, xs) {
+             ss.setItem(ds.idStorageKey, xs), Ys(ss, ds)
```

#### 896. `bundles/bloxd.io/main.js` (Changed code · before: `L23286-L23306` → after: `L22215-L22218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22215-L22218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L22215-L22218) · [Before (L23286-L23306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L23286-L23306)

```diff
-         }, , , , , , (UU, uU, FU) => {
-           FU.d(uU, {
-             b: () => tU
-           });
-           const tU = {
-             type: "Shooting",
-             title: "game:clutch",
-             description: "game:clutchDescription",
-             smallPicture: "bloxd_clutch_thumbnail_small",
-             largePicture: "bloxd_clutch_thumbnail_large",
-             thumbnailUseLongRatio: !1,
-             badges: [{
-               type: "newMap",
-               dateAdded: new Date("2026-04-22T12:00:00Z")
-             }, {
-               type: "updated",
- ... (5 more removed lines; see GitHub link above)
+         }, , , (ss, ds, xs) => {
+           function fs() {
+             var ss;
+             return null !== (ss = "d74n7s") ? ss : ""
```

#### 897. `bundles/bloxd.io/main.js` (Changed code · before: `L23308-L23322` → after: `L22220-L22225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22220-L22225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L22220-L22225) · [Before (L23308-L23322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L23308-L23322)

```diff
-         }, , (UU, uU, FU) => {
-           FU.d(uU, {
-             e: () => tU
-           });
-           const tU = {
-             type: "Roleplay",
-             title: "Dress Up",
-             description: "Express yourself! Dress up your character to match the theme, then strut the catwalk and get voted on by other players.",
-             smallPicture: "bloxd_dress_up_thumbnail_small",
-             largePicture: "bloxd_dress_up_thumbnail_large",
-             thumbnailUseLongRatio: !0,
-             useRejoinLastLobbyButton: !1,
-             additionalMetaTags: [],
-             gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19",
-             shaderPackPolicy: "allow"
+ 
+           function Bs() {
+             const ss = fs();
+             return "" === ss ? {} : {
+               clientBuild: ss
+             }
```

#### 898. `bundles/bloxd.io/main.js` (Changed code · before: `L23326-L23344` → after: `L22228-L22231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22228-L22231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L22228-L22231) · [Before (L23326-L23344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L23326-L23344)

```diff
-             b: () => tU
-           });
-           const tU = {
-             type: "Arena",
-             title: "Sky Islands",
-             urlGameNameWithoutVariation: "sky-islands",
-             description: "Explore floating islands, mine resources, and battle for diamonds and glory!",
-             smallPicture: "bloxd_sky_islands_thumbnail_small",
-             largePicture: "bloxd_sky_islands_thumbnail_large",
-             badges: [{
-               type: "updated",
-               dateAdded: new Date("2026-05-08T12:00:00Z")
-             }],
-             thumbnailUseLongRatio: !1,
-             useRejoinLastLobbyButton: !1,
-             additionalMetaTags: [],
- ... (3 more removed lines; see GitHub link above)
+             c: () => Bs,
+             f: () => fs
+           })
+         }, , , , , (ss, ds, xs) => {
```

#### 899. `bundles/bloxd.io/main.js` (Changed code · before: `L23346` → after: `L22233-L22240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22233-L22240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L22233-L22240) · [Before (L23346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L23346)

```diff
-             e: () => tU
+             c: () => rs,
+             g: () => Gs,
+             j: () => Xs,
+             n: () => Bs,
+             p: () => Ys,
+             s: () => Ns,
+             w: () => qs,
+             y: () => Es
```

#### 900. `bundles/bloxd.io/main.js` (Changed code · before: `L23348-L23360` → after: `L22242-L22248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22242-L22248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L22242-L22248) · [Before (L23348-L23360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L23348-L23360)

```diff
-           const tU = {
-             type: "Simulator",
-             title: "Football",
-             description: "Two teams battle it out on the pitch!",
-             smallPicture: "bloxd_goalRush_thumbnail_small",
-             largePicture: "bloxd_goalRush_thumbnail_large",
-             thumbnailUseLongRatio: !0,
-             useRejoinLastLobbyButton: !1,
-             badges: [{
-               type: "updated",
-               dateAdded: new Date("2026-04-27T13:00:00Z")
-             }],
-             additionalMetaTags: []
+           var fs = xs(750);
+ 
+           function Bs(ss) {
+             var ds, xs;
+             let Bs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Xs();
+             const [Gs, rs] = null !== (ds = null === (xs = Ys(Bs, ss)) || void 0 === xs ? void 0 : xs.split(":")) && void 0 !== ds ? ds : [];
+             return Gs === String(fs.b) && void 0 !== rs ? rs : null
```

#### 901. `bundles/bloxd.io/main.js` (Changed code · before: `L23362-L23376` → after: `L22250-L22255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22250-L22255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L22250-L22255) · [Before (L23362-L23376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L23362-L23376)

```diff
-         }, , (UU, uU, FU) => {
-           FU.d(uU, {
-             e: () => tU
-           });
-           const tU = {
-             type: "Simulator",
-             title: "Heroes vs Brainrots",
-             description: "Fight as heroes or brainrots in this free-for-all PvP arena.",
-             smallPicture: "bloxd_heroesvbrainrots_thumbnail_small",
-             largePicture: "bloxd_heroesvbrainrots_thumbnail_large",
-             thumbnailUseLongRatio: !0,
-             badges: [],
-             useRejoinLastLobbyButton: !1,
-             additionalMetaTags: [],
-             gameMonId: "wzap3u9jp9ki78o4dohtfdfnklxyci19"
+ 
+           function Gs(ss, ds) {
+             let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Xs();
+             try {
+               null === xs || void 0 === xs || xs.setItem(ss, `${String(fs.b)}:${ds}`)
+             } catch {}
```

#### 902. `bundles/bloxd.io/main.js` (Changed code · before: `L23378-L23395` → after: `L22257-L22297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22257-L22297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L22257-L22297) · [Before (L23378-L23395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L23378-L23395)

```diff
-         }, , , , , , , (UU, uU, FU) => {
-           FU.d(uU, {
-             c: () => tU
-           });
-           const tU = {
-             type: "PvE",
-             title: "Core Defenders",
-             description: "Mine for resources, build turrets, and jump into the heat of battle to defend the core from waves of enemies!",
-             smallPicture: "bloxd_core_defenders_thumbnail_small",
-             largePicture: "bloxd_core_defenders_thumbnail_large",
-             thumbnailUseLongRatio: !0,
-             badges: [{
-               type: "newMap",
-               dateAdded: new Date("2026-05-20T14:00:00Z")
-             }],
-             useRejoinLastLobbyButton: !1,
- ... (2 more removed lines; see GitHub link above)
+ 
+           function Ys(ss, ds) {
+             try {
+               var xs;
+               return null !== (xs = null === ss || void 0 === ss ? void 0 : ss.getItem(ds)) && void 0 !== xs ? xs : null
+             } catch {
+               return null
+             }
+           }
+ 
+           function Xs() {
+             try {
+               return window.localStorage
+             } catch {
+               return null
+             }
+ ... (25 more added lines; see GitHub link above)
```

#### 903. `bundles/bloxd.io/main.js` (Changed code · before: `L23397` → after: `L22299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L22299) · [Before (L23397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L23397)

```diff
-         }, , , , (UU, uU, FU) => {
+         }, , , , , , , (ss, ds, xs) => {
```

#### 904. `bundles/bloxd.io/main.js` (Changed code · before: `L23399` → after: `L22301-L22310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22301-L22310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L22301-L22310) · [Before (L23399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L23399)

```diff
-             e: () => tU
+             C: () => ws,
+             e: () => us,
+             i: () => Os,
+             k: () => Fs,
+             l: () => is,
+             n: () => ps,
+             r: () => Ns,
+             v: () => qs,
+             w: () => Vs,
+             z: () => Ls
```

#### 905. `bundles/bloxd.io/main.js` (Changed code · before: `L23401-L23412` → after: `L22312-L22336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22312-L22336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L22312-L22336) · [Before (L23401-L23412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L23401-L23412)

```diff
-           const tU = {
-             type: "Horror",
-             title: "game:containmentBreach",
-             description: "game:containmentBreachDescription",
-             smallPicture: "bloxd_containment_breach_thumbnail_small_red_eyes",
-             largePicture: "bloxd_containment_breach_thumbnail_large_red_eyes",
-             videoPreview: "bloxd_containment_breach_preview_video",
-             thumbnailUseLongRatio: !1,
-             badges: [],
-             useRejoinLastLobbyButton: !1,
-             urlGameNameWithoutVariation: "scpContainmentBreach",
-             additionalMetaTags: []
+           var fs, Bs = xs(1058),
+             Gs = xs(1064),
+             Ys = xs(849),
+             Xs = xs(1045);
+           const rs = "bloxdDiagClaim";
+ 
+           function Es(ss, ds) {
+             if (null === ss) return null;
+             let xs;
+             try {
+               xs = JSON.parse(ss)
+             } catch {
+               return null
+             }
+             if ("object" !== typeof xs || null === xs) return null;
+             const {
+ ... (9 more added lines; see GitHub link above)
```

#### 906. `bundles/bloxd.io/main.js` (Changed code · before: `L23414-L23429` → after: `L22338-L22348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22338-L22348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L22338-L22348) · [Before (L23414-L23429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L23414-L23429)

```diff
-         }, , , (UU, uU, FU) => {
-           FU.d(uU, {
-             b: () => tU
-           });
-           const tU = {
-             type: "Arena",
-             title: "PvP Civilisation",
-             description: "Climb the tier ladder by killing other players, become a PVP Pro and challenge the PVP God!",
-             smallPicture: "bloxd_pvp_civ_thumbnail_small",
-             largePicture: "bloxd_pvp_civ_thumbnail_large",
-             thumbnailUseLongRatio: !1,
-             badges: [],
-             useRejoinLastLobbyButton: !1,
-             urlGameNameWithoutVariation: "pvp-civilization",
-             additionalMetaTags: [],
-             canCreateCustomLobbies: !1
+           const qs = Es((0, Xs.p)((0, Xs.j)(), rs), Date.now()),
+             Ns = null !== (fs = null === qs || void 0 === qs ? void 0 : qs.claim) && void 0 !== fs ? fs : null,
+             Ks = null === (null === qs || void 0 === qs ? void 0 : qs.badOutcome) ? qs.claim : null;
+ 
+           function ws(ss) {
+             const ds = (0, Xs.j)();
+             try {
+               null === ss ? null === ds || void 0 === ds || ds.removeItem(rs) : null === ds || void 0 === ds || ds.setItem(rs, JSON.stringify(ss))
+             } catch (xs) {
+               console.warn("Couldn't keep the diag claim", xs)
+             }
```

#### 907. `bundles/bloxd.io/main.js` (Changed code · before: `L23431-L23444` → after: `L22350-L22352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22350-L22352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L22350-L22352) · [Before (L23431-L23444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L23431-L23444)

```diff
-         }, , , , , , , , , (UU, uU, FU) => {
-           FU.d(uU, {
-             c: () => tU
-           });
-           const tU = {
-             type: "Simulator",
-             title: "Eat To Grow",
-             description: "Eat blocks and players to become the biggest in the lobby!",
-             smallPicture: "eat_to_grow_thumbnail_small",
-             largePicture: "eat_to_grow_thumbnail_large",
-             thumbnailUseLongRatio: !0,
-             badges: [],
-             useRejoinLastLobbyButton: !1,
-             additionalMetaTags: []
+ 
+           function Ls() {
+             return Es((0, Xs.p)((0, Xs.j)(), rs), Date.now())
```

#### 908. `bundles/bloxd.io/main.js` (Changed code · before: `L23446-L23460` → after: `L22354-L22360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22354-L22360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L22354-L22360) · [Before (L23446-L23460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L23446-L23460)

```diff
-         }, , , , , (UU, uU, FU) => {
-           FU.d(uU, {
-             b: () => tU
-           });
-           const tU = {
-             type: "Horror",
-             title: "Backrooms",
-             description: "Delve into the endless yellow halls together and see how far you can get! You are not alone.",
-             smallPicture: "bloxd_backrooms_thumbnail_small",
-             largePicture: "bloxd_backrooms_thumbnail_large",
-             thumbnailUseLongRatio: !1,
-             badges: [],
-             useRejoinLastLobbyButton: !1,
-             urlGameNameWithoutVariation: "backrooms",
-             additionalMetaTags: []
+ 
+           function Vs(ss) {
+             const ds = Ls();
+             null !== ds && null === ds.badOutcome && ds.claim.claimId === (null === Ns || void 0 === Ns ? void 0 : Ns.claimId) && ws({
+               ...ds,
+               badOutcome: ss
+             })
```

#### 909. `bundles/bloxd.io/main.js` (Changed code · before: `L23462` → after: `L22362-L22400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22362-L22400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L22362-L22400) · [Before (L23462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L23462)

```diff
-         }, , , , , , , , , (UU, uU, FU) => {
+ 
+           function Fs() {
+             let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ks;
+             return null === ss || null === ss.arm.client ? null : {
+               client: ss.arm.client,
+               iosCapOverride: ss.iosCapOverride
+             }
+           }
+ 
+           function is() {
+             var ss;
+             let ds = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ks;
+             return null !== (ss = null === ds || void 0 === ds ? void 0 : ds.arm.renderer) && void 0 !== ss ? ss : null
+           }
+ 
+           function Os(ss) {
+ ... (23 more added lines; see GitHub link above)
```

#### 910. `bundles/bloxd.io/main.js` (Changed code · before: `L23466-L23479` → after: `L22404-L22461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22404-L22461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L22404-L22461) · [Before (L23466-L23479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L23466-L23479)

```diff
-           const tU = {
-             title: "Escape the Forest",
-             availableGameNamesWithVariation: {
-               topGameGroup: [
-                 [
-                   ["ninetyNineNights"]
-                 ]
-               ]
-             },
-             homeRowSize: 1.5,
-             y8AppId: "634d5cecb4439c4ae71e9d1f",
-             gameConfigOverrides: {
-               ninetyNineNights: {
-                 smallPicture: "bloxd_99_nights_thumbnail_large_v3"
+           var fs = xs(842),
+             Bs = xs(846);
+ 
+           function Gs(ss) {
+             return "object" === typeof ss && null !== ss && !Array.isArray(ss)
+           }
+ 
+           function Ys(ss, ds) {
+             return ss.includes(ds)
+           }
+           class Xs {
+             constructor(ss, ds, xs) {
+               this.fields = ss, this.where = ds, this.errors = xs
+             }
+             fail(ss) {
+               this.errors.push(`${this.where}${ss}`)
+ ... (42 more added lines; see GitHub link above)
```

#### 911. `bundles/bloxd.io/main.js` (Changed code · before: `L23483` → after: `L22536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L22536) · [Before (L23483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L23483)

```diff
-         }, , , , , , , , (UU, uU, FU) => {
+         }, , (ss, ds, xs) => {
```

#### 912. `bundles/bloxd.io/main.js` (Changed code · before: `L23485` → after: `L22538-L22542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22538-L22542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L22538-L22542) · [Before (L23485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L23485)

```diff
-             d: () => tU
+             d: () => Xs,
+             e: () => Gs,
+             i: () => Ys,
+             m: () => fs,
+             p: () => Bs
```

#### 913. `bundles/bloxd.io/main.js` (Changed code · before: `L23487-L23503` → after: `L22544-L22549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22544-L22549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L22544-L22549) · [Before (L23487-L23503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L23487-L23503)

```diff
-           const tU = {
-             title: "bloxd.io",
-             availableGameNamesWithVariation: {
-               topGameGroup: [
-                 [
-                   ["classic", "classic_creative", "plots", "greenville", "oneBlock", "eviltower", "doodle", "parkour", "hideseek"]
-                 ]
-               ]
-             },
-             homeRowSize: 6,
-             y8AppId: "634d5cecb4439c4ae71e9d1f",
-             gameConfigOverrides: {
-               classic: {
-                 thumbnailUseLongRatio: !0,
-                 badges: [{
-                   type: "popular"
- ... (1 more removed lines; see GitHub link above)
+           const fs = ["renderlite", "renderprobe", "frame", "webgpuloss", "scroll", "look", "memory", "leavecover", "boards", "menu"],
+             Bs = ["lite", "webgl2"],
+             Gs = {
+               terrainFetch: {
+                 renderer: "lite",
+                 values: ["texture", "storage"]
```

#### 914. `bundles/bloxd.io/main.js` (Changed code · before: `L23505-L23509` → after: `L22551-L22553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22551-L22553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L22551-L22553) · [Before (L23505-L23509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L23505-L23509)

```diff
-               classic_creative: {
-                 thumbnailUseLongRatio: !0,
-                 badges: [{
-                   type: "popular"
-                 }]
+               indirectDraws: {
+                 renderer: "lite",
+                 values: ["off", "on"]
```

#### 915. `bundles/bloxd.io/main.js` (Changed code · before: `L23511-L23512` → after: `L22555-L22577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22555-L22577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L22555-L22577) · [Before (L23511-L23512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L23511-L23512)

```diff
-               greenville: {
-                 thumbnailUseLongRatio: !0
+               sceneDepth: {
+                 renderer: "lite",
+                 values: ["off", "on"]
+               },
+               skyOrder: {
+                 renderer: "lite",
+                 values: ["early", "last"]
+               },
+               uploadCopies: {
+                 renderer: "lite",
+                 values: ["off", "on"]
+               },
+               instancedTerrain: {
+                 renderer: "webgl2",
+                 values: ["0", "1"]
+               },
+ ... (7 more added lines; see GitHub link above)
```

#### 916. `bundles/bloxd.io/main.js` (Changed code · before: `L23530-L23532` → after: `L22580-L22582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22580-L22582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L22580-L22582) · [Before (L23530-L23532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L23530-L23532)

```diff
-             homeRowSize: 11
-           }
-         }, , , , , , , , , (UU, uU, FU) => {
+             Ys = 5e3,
+             Xs = /^[0-9a-f]{16}$/
+         }, , , , (ss, ds, xs) => {
```

#### 917. `bundles/bloxd.io/main.js` (Changed code · before: `L23536-L23569` → after: `L22587-L22589`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22587-L22589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L22587-L22589) · [Before (L23536-L23569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L23536-L23569)

```diff
-           const tU = {
-             title: "staging.bloxd.io",
-             availableGameNamesWithVariation: {
-               topGameGroup: [
-                 [
-                   ["classic_survival", "classic_smp2", "secretSanta", "luckyBedwars", "oneBlock", "bedwars"],
-                   ["classic", "classic_creative", "classic_survivalDayNight", "buildAFactory2", "skyblock", "skywars", "shooting", "pirates", "luckyBattlegrounds"],
-                   ["ninetyNineNights", "skyIslands", "plots", "classic_survivalGuns", "infection", "greenville", "frontline", "containmentBreach", "customGames"]
-                 ]
-               ],
-               categoryGroup: ["snowballForts", "carDash", "cooking", "goalRush", "knockout", "heroesvbrainrots", "hideseek", "clutch", "arcadeMode", "coreDefenders", "simonSays", "bridgeBattle", "eatToGrow", "doodle", "luckyTowers", "fishing", "bingo", "rocketParkour", "dressUp", … [truncated]
-             },
-             homeRowSize: 10
-           }
-         }, , (UU, uU, FU) => {
-           FU.d(uU, {
- ... (18 more removed lines; see GitHub link above)
+           const fs = "/index/diag/match",
+             Bs = ["webgpuLoss", "decline", "pageKill", "reloadOntoJs", "noTerrain"]
+         }, , , , , , , (ss, ds, xs) => {
```

#### 918. `bundles/bloxd.io/main.js` (Changed code · before: `L23571-L23573` → after: `L22591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22591) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L22591) · [Before (L23571-L23573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L23571-L23573)

```diff
-             c: () => dU,
-             d: () => AU,
-             f: () => oU
+             c: () => ws
```

#### 919. `bundles/bloxd.io/main.js` (Changed code · before: `L23575-L23596` → after: `L22593-L22594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22593-L22594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L22593-L22594) · [Before (L23575-L23596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L23575-L23596)

```diff
-           var tU = FU(1299),
-             aU = FU(1314),
-             gU = FU(1318),
-             pU = FU(1307),
-             nU = FU(990);
-           const NU = new Set([...gU.d, pU.l]);
-           const dU = function() {
-             const UU = [],
-               uU = new Set;
-             for (const FU of Object.keys(nU.c)) {
-               const gU = FU;
-               if (!NU.has(FU) || (0, tU.g)(gU)) continue;
-               const pU = (0, aU.f)(gU, !0);
-               uU.add(pU), pU === FU && UU.push(gU)
-             }
-             if (uU.size !== UU.length) {
- ... (6 more removed lines; see GitHub link above)
+           var fs = xs(1060),
+             Bs = xs(1052);
```

#### 920. `bundles/bloxd.io/main.js` (Changed code · before: `L23599-L23600` → after: `L22597-L22609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22597-L22609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L22597-L22609) · [Before (L23599-L23600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L23599-L23600)

```diff
-             var uU;
-             return null !== (uU = dU.find((uU => uU === UU))) && void 0 !== uU ? uU : null
+             return [...null === ss.client ? [] : [{
+               setting: "client",
+               value: ss.client
+             }], ...null === ss.renderer ? [] : [{
+               setting: "renderer",
+               value: ss.renderer
+             }], ...Object.entries(ss.clientOptions).map((ss => {
+               let [ds, xs] = ss;
+               return {
+                 setting: ds,
+                 value: xs
+               }
+             }))]
```

#### 921. `bundles/bloxd.io/main.js` (Changed code · before: `L23604-L23609` → after: `L22613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L22613) · [Before (L23604-L23609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L23604-L23609)

```diff
-             const uU = new Set;
-             for (const FU of UU) {
-               const UU = AU(FU);
-               UU && uU.add(UU)
-             }
-             return [...uU].sort()
+             return "lite" === ss ? "webgpu" : "webgl"
```

#### 922. `bundles/bloxd.io/main.js` (Changed code · before: `L23611-L23625` → after: `L22615-L22620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22615-L22620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L22615-L22620) · [Before (L23611-L23625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L23611-L23625)

```diff
-         }, , , , (UU, uU, FU) => {
-           FU.d(uU, {
-             b: () => WU,
-             c: () => gU,
-             f: () => eU,
-             g: () => nU,
-             k: () => LU,
-             o: () => AU,
-             r: () => xU,
-             t: () => KU
-           });
-           var tU = FU(1307),
-             aU = FU(384);
-           const gU = "default",
-             pU = /^[A-Za-z0-9_-]{1,32}$/;
+           const Xs = {
+               override: "renderer override",
+               setting: "saved WebGPU setting",
+               pack: "shader pack"
+             },
+             rs = ["none", "not_requested", "compatibility_mode"];
```

#### 923. `bundles/bloxd.io/main.js` (Changed code · before: `L23628` → after: `L22623-L22647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22623-L22647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L22623-L22647) · [Before (L23628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L23628)

```diff
-             return NU((0, aU.Ub)(UU))
+             return "missing" in ss ? "no renderer runs" : `drew ${ss.backend}${rs.includes(ss.reason)?"":`: ${ss.reason}`}`
+           }
+ 
+           function qs(ss, ds, xs, Bs) {
+             return Gs(ss).map((ss => {
+               let Gs, {
+                 setting: rs,
+                 value: qs
+               } = ss;
+               return Gs = "client" === rs ? ds.client === qs ? null : `played ${ds.client}: ${ds.reason}` : "js" === ds.client ? "played js" : "renderer" === rs ? function(ss, ds) {
+                 if (null === ds) return "no renderer build";
+                 if (!("missing" in ds) && ds.backend === Ys(ss)) return null;
+                 const xs = "missing" in ds ? void 0 : Xs[ds.source];
+                 return void 0 === xs ? Es(ds) : `${xs}, ${Es(ds)}`
+               }(qs, xs) : function(ss, ds, xs, Bs) {
+                 if (null === xs) return "no renderer build";
+ ... (9 more added lines; see GitHub link above)
```

#### 924. `bundles/bloxd.io/main.js` (Changed code · before: `L23632-L23633` → after: `L22651-L22660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22651-L22660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L22651-L22660) · [Before (L23632-L23633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L23632-L23633)

```diff
-             var uU;
-             return null !== (uU = null === UU || void 0 === UU ? void 0 : UU.startsWith(tU.f)) && void 0 !== uU && uU
+             if (0 === ss.length) return null;
+             const ds = [],
+               xs = [];
+             for (const {
+                 setting: fs,
+                 value: Bs,
+                 lost: Gs
+               }
+               of ss) null === Gs ? ds.push(`${fs} ${Bs}`) : xs.push(`${fs} ${Bs} (${Gs})`);
+             return 0 === xs.length ? `diag arm applied: ${ds.join(", ")}` : `diag arm not applied: ${xs.join(", ")}${0===ds.length?"":`; applied: ${ds.join(", ")}`}`
```

#### 925. `bundles/bloxd.io/main.js` (Changed code · before: `L23637` → after: `L22712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L22712) · [Before (L23637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L23637)

```diff
-             return UU && NU(UU) ? UU.split("|")[1] : null
+             return ss.includes("Android") && ss.includes("; wv)") && ss.includes("Chrome/")
```

#### 926. `bundles/bloxd.io/main.js` (Changed code · before: `L23640-L23641` → after: `L22715-L22716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22715-L22716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L22715-L22716) · [Before (L23640-L23641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L23640-L23641)

```diff
-           function AU(UU) {
-             return dU((0, aU.Ub)(UU))
+           function Bs(ss, ds) {
+             return /Android/.test(ss) || "Linux armv81" === ds
```

#### 927. `bundles/bloxd.io/main.js` (Changed code · before: `L23644-L23645` → after: `L22737-L22738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22737-L22738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L22737-L22738) · [Before (L23644-L23645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L23644-L23645)

```diff
-           function oU(UU, uU) {
-             return uU && uU !== gU ? `${tU.f}|${UU}|${uU}` : `${tU.f}|${UU}`
+           function rs() {
+             return Xs
```

#### 928. `bundles/bloxd.io/main.js` (Changed code · before: `L23648-L23649` → after: `L22741-L22742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22741-L22742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L22741-L22742) · [Before (L23648-L23649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L23648-L23649)

```diff
-           function WU(UU, uU) {
-             return `classic_${oU(UU,uU)}`
+           function Es(ss) {
+             Xs = ss
```

#### 929. `bundles/bloxd.io/main.js` (Changed code · before: `L23653` → after: `L22746-L22760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22746-L22760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L22746-L22760) · [Before (L23653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L23653)

```diff
-             return WU(UU)
+             if ("undefined" === typeof document) return null;
+             try {
+               for (const ds of document.cookie.split("; ")) {
+                 const xs = ds.indexOf("=");
+                 if (xs > 0 && ds.slice(0, xs) === ss) {
+                   const ss = ds.slice(xs + 1);
+                   try {
+                     return decodeURIComponent(ss)
+                   } catch {
+                     return ss
+                   }
+                 }
+               }
+             } catch {}
+             return null
```

#### 930. `bundles/bloxd.io/main.js` (Changed code · before: `L23657` → after: `L22764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L22764) · [Before (L23657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L23657)

```diff
-             return "string" === typeof UU && pU.test(UU)
+             return "string" === typeof ss && "" !== ss && "undefined" !== ss ? ss : null
```

#### 931. `bundles/bloxd.io/main.js` (Changed code · before: `L23661-L23665` → after: `L22768-L22781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22768-L22781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L22768-L22781) · [Before (L23661-L23665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L23661-L23665)

```diff
-             let uU = UU;
-             if (UU.startsWith("classic_")) {
-               const FU = (0, aU.Ub)(UU);
-               if (!FU) return null;
-               uU = FU
+             var ds;
+             const xs = null !== (ds = Ns(qs(fs))) && void 0 !== ds ? ds : Ns(qs(Bs));
+             if (null !== xs) return xs;
+             try {
+               var Gs;
+               const ds = null !== (Gs = null === ss || void 0 === ss ? void 0 : ss.getItem(Ys)) && void 0 !== Gs ? Gs : null;
+               if (null === ds) return null;
+               try {
+                 return Ns(JSON.parse(ds))
+               } catch {
+                 return Ns(ds)
+               }
+             } catch {
+               return null
```

#### 932. `bundles/bloxd.io/main.js` (Changed code · before: `L23673-L23675` → after: `L22784-L22788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22784-L22788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L22784-L22788) · [Before (L23673-L23675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L23673-L23675)

```diff
- 
-           function eU(UU, uU, FU) {
-             return `${UU}|${uU&&uU!==gU?uU:gU}|${FU}`
+         }, , , (ss, ds, xs) => {
+           function fs(ss) {
+             let ds = 2166136261;
+             for (let xs = 0; xs < ss.length; xs++) ds = Math.imul(ds ^ ss.charCodeAt(xs), 16777619);
+             return ds = Math.imul(ds ^ ds >>> 16, 2246822507), ds = Math.imul(ds ^ ds >>> 13, 3266489909), (ds ^ ds >>> 16) >>> 0
```

#### 933. `bundles/bloxd.io/main.js` (Changed code · before: `L23679-L23690` → after: `L22791-L22793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22791-L22793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L22791-L22793) · [Before (L23679-L23690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L23679-L23690)

```diff
-             b: () => pU,
-             f: () => tU,
-             j: () => gU,
-             l: () => aU
-           });
-           const tU = "playerSchematic",
-             aU = "classic_worlds",
-             gU = "classic";
-           let pU = function(UU) {
-             return UU[UU.STANDARD = 0] = "STANDARD", UU[UU.DISCORD_GUILD = 1] = "DISCORD_GUILD", UU[UU.DISCORD_DM = 2] = "DISCORD_DM", UU
-           }({})
-         }, , , , , , , (UU, uU, FU) => {
+             e: () => fs
+           })
+         }, , , , , (ss, ds, xs) => {
```

#### 934. `bundles/bloxd.io/main.js` (Changed code · before: `L23692-L23693` → after: `L22795-L22796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22795-L22796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L22795-L22796) · [Before (L23692-L23693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L23692-L23693)

```diff
-             b: () => NU,
-             f: () => nU,
+             c: () => Xs,
+             e: () => Bs,
```

#### 935. `bundles/bloxd.io/main.js` (Changed code · before: `L23696-L23699` → after: `L22799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L22799) · [Before (L23696-L23699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L23696-L23699)

```diff
-           var tU = FU(1299),
-             aU = FU(384),
-             gU = FU(1307);
-           const pU = ["classic_survivalFactory", "classic_survivalFactoryPersistent"];
+           const fs = "wqMm7LRJ1jI9sp9B6bWKtsw3fJ7j";
```

#### 936. `bundles/bloxd.io/main.js` (Changed code · before: `L23701-L23702` → after: `L22801-L22803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22801-L22803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L22801-L22803) · [Before (L23701-L23702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L23701-L23702)

```diff
-           function nU(UU, uU) {
-             return (0, tU.g)(UU) ? NU((0, tU.o)(UU)) : UU !== gU.j || uU ? pU.includes(UU) ? "classic_survivalFactory" : "classic" === (0, aU.Yb)(UU) ? UU : (0, aU.Yb)(UU) : "classic_worlds"
+           function Bs(ss) {
+             let ds = "";
+             return ds += ss[26], ds += fs[9], ds += ss[10], ds += fs[24], ds += ss[15], ds += fs[23], ds += fs[19], ds += fs[16], ds += fs[7], ds += ss[4], ds += ss[12], ds += fs[11], ds += fs[3], ds += ss[31], ds += ss[27], ds += ss[9], ds += ss[29], ds += ss[7], ds += ss[16], d … [truncated]
```

#### 937. `bundles/bloxd.io/main.js` (Changed code · before: `L23705-L23706` → after: `L22807-L22809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22807-L22809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L22807-L22809) · [Before (L23705-L23706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L23705-L23706)

```diff
-           function NU(UU) {
-             return (0, tU.t)(UU)
+           function Ys(ss, ds, xs) {
+             let fs = "";
+             return fs += Gs[30], fs += ds[17], fs += Gs[12], fs += Gs[129], fs += Gs[11], fs += Gs[132], fs += Gs[6], fs += Gs[176], fs += xs[19], fs += ds[16], fs += Gs[65], fs += Gs[45], fs += Gs[67], fs += ds[4], fs += Gs[86], fs += ds[0], fs += ss[1], fs += Gs[146], fs += Gs[ … [truncated]
```

#### 938. `bundles/bloxd.io/main.js` (Changed code · before: `L23710-L23711` → after: `L22813-L22828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22813-L22828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L22813-L22828) · [Before (L23710-L23711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L23710-L23711)

```diff
-             const uU = (0, tU.o)(UU);
-             return uU && (0, aU.Nc)(uU) ? uU : null
+             if (!ss || 250 !== ss.length) return null;
+             let ds = "";
+             if (ds += ss[221], ds += ss[18], ds += ss[226], ds += ss[209], ds += ss[139], ds += ss[150], ds += ss[6], ds += ss[53], ds += ss[181], ds += ss[86], ds += ss[83], ds += ss[4], ds += ss[2], ds += ss[178], ds += ss[202], ds += ss[228], ds += ss[38], ds += ss[174], ds += … [truncated]
+             let xs = "",
+               fs = "",
+               Bs = "";
+             return xs += ss[95], xs += ss[16], xs += ss[46], xs += ss[198], xs += ss[195], xs += ss[196], xs += ss[132], xs += ss[72], xs += ss[201], xs += ss[215], xs += ss[26], xs += ss[113], xs += ss[110], xs += ss[77], xs += ss[25], xs += ss[73], xs += ss[210], xs += ss[241], … [truncated]
+               x: xs,
+               y: fs,
+               z: Bs
+             }
+           }
+         }, , , , , , , , , (ss, ds, xs) => {
+           function fs(ss) {
+             const ds = /\b(?:iOS |iPadOS |FBSV\/)(\d+(?:[_.]\d+)*)/.exec(ss);
+             return null === ds ? null : ds[1].replaceAll("_", ".")
```

#### 939. `bundles/bloxd.io/main.js` (Changed code · before: `L23715-L23716` → after: `L22831-L22833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22831-L22833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L22831-L22833) · [Before (L23715-L23716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L23715-L23716)

```diff
-             c: () => aU,
-             d: () => tU
+             d: () => Bs,
+             h: () => fs,
+             j: () => Gs
```

#### 940. `bundles/bloxd.io/main.js` (Changed code · before: `L23718-L23720` → after: `L22835-L22836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22835-L22836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L22835-L22836) · [Before (L23718-L23720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L23718-L23720)

```diff
-           const tU = ["arcadeMode", "backrooms", "bedwars", "bedwars_1v1", "bedwars_4v4", "bedwars_4v4v4v4", "bedwars_duo", "bedwars_solo", "bedwars_trio", "bingo", "bridge", "bridgeBattle", "buildAFactory2", "carDash", "classic", "classic_2d", "classic_anarchy", "classic_creativ … [truncated]
-             aU = ["ranked", "customGames", "survivalFactory", "parkourPlace", "holidayPlace"]
-         }, , , (UU, uU, FU) => {
+           const Bs = 26;
+ 
```

#### 941. `bundles/bloxd.io/main.js` (Changed code · before: `L23722-L23729` → after: `L22838-L22841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22838-L22841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L22838-L22841) · [Before (L23722-L23729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L23722-L23729)

```diff
-             const uU = [],
-               FU = UU => {
-                 if (Array.isArray(UU))
-                   for (const uU of UU) FU(uU);
-                 else uU.push(UU)
-               };
-             for (const tU of Object.values(UU.availableGameNamesWithVariation)) tU && FU(tU);
-             return uU
+             var ds, xs, Gs;
+             const Ys = null !== (ds = null !== (xs = fs(ss)) && void 0 !== xs ? xs : null === (Gs = /\bVersion\/(\d+)/.exec(ss)) || void 0 === Gs ? void 0 : Gs[1]) && void 0 !== ds ? ds : null,
+               Xs = null === Ys ? NaN : parseInt(Ys, 10);
+             return Number.isNaN(Xs) || Xs < Bs ? null : Xs
```

#### 942. `bundles/bloxd.io/main.js` (Changed code · before: `L23732-L23737` → after: `L22845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L22845) · [Before (L23732-L23737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L23732-L23737)

```diff
-             e: () => tU
-           })
-         }, , , , , , (UU, uU, FU) => {
-           FU.d(uU, {
-             b: () => nU,
-             c: () => tU,
+             e: () => qs,
```

#### 943. `bundles/bloxd.io/main.js` (Changed code · before: `L23739` → after: `L22847-L22849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22847-L22849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L22847-L22849) · [Before (L23739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L23739)

```diff
-             i: () => dU,
+             g: () => Fs,
+             k: () => Vs,
+             l: () => Ks,
```

#### 944. `bundles/bloxd.io/main.js` (Changed code · before: `L23742` → after: `L22852-L22857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22852-L22857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L22852-L22857) · [Before (L23742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L23742)

```diff
-           const tU = ["parkourPlace", "holidayPlace"];
+           var fs = xs(910),
+             Bs = xs(117),
+             Gs = xs(1103),
+             Ys = xs(1110);
+           const Xs = 27,
+             rs = 26;
```

#### 945. `bundles/bloxd.io/main.js` (Changed code · before: `L23745` → after: `L22860-L22861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22860-L22861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L22860-L22861) · [Before (L23745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L23745)

```diff
-             return tU.includes(UU)
+             const ds = null === ss ? NaN : parseInt(ss, 10);
+             return Number.isNaN(ds) ? null : ds
```

#### 946. `bundles/bloxd.io/main.js` (Changed code · before: `L23813-L23814` → after: `L22864-L22900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22864-L22900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L22864-L22900) · [Before (L23813-L23814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L23813-L23814)

```diff
-           function NU(UU) {
-             return UU.flatMap((UU => nU[UU].flatMap((UU => UU.selectedGames))))
+           function qs(ss, ds, xs, fs) {
+             if ("ios" !== ss) return !1;
+             if (xs) return function(ss) {
+               const ds = Es(ss);
+               return null === ds || ds >= Xs
+             }(fs);
+             const Bs = (0, Gs.j)(ds);
+             return null === Bs || Bs >= Xs
+           }
+ 
+           function Ns(ss, ds, xs) {
+             return "ios" === ss && ds && Es(xs) === rs
+           }
+ 
+           function Ks() {
+             return (0, Bs.isMobileApp)() || void 0 !== window.ReactNativeWebView
+ ... (21 more added lines; see GitHub link above)
```

#### 947. `bundles/bloxd.io/main.js` (Changed code · before: `L23817-L23818` → after: `L22903-L22904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22903-L22904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L22903-L22904) · [Before (L23817-L23818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L23817-L23818)

```diff
-           function dU(UU, uU) {
-             return UU.filter((UU => gU[UU] === uU))
+           function Fs() {
+             return "webgpu_packs_paused" === fs.d.ios26_app_webgpu_hold_v1 && Vs()
```

#### 948. `bundles/bloxd.io/main.js` (Changed code · before: `L23825-L24155` → after: `L22907-L22909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22907-L22909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L22907-L22909) · [Before (L23825-L24155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L23825-L24155)

```diff
-             function aU() {
-               for (var UU = [], uU = 0; uU < arguments.length; uU++) {
-                 var FU = arguments[uU];
-                 if (FU) {
-                   var gU = typeof FU;
-                   if ("string" === gU || "number" === gU) UU.push(FU);
-                   else if (Array.isArray(FU)) {
-                     if (FU.length) {
-                       var pU = aU.apply(null, FU);
-                       pU && UU.push(pU)
-                     }
-                   } else if ("object" === gU)
-                     if (FU.toString === Object.prototype.toString)
-                       for (var nU in FU) tU.call(FU, nU) && FU[nU] && UU.push(nU);
-                     else UU.push(FU.toString())
-                 }
- ... (315 more removed lines; see GitHub link above)
+           function is(ss) {
+             return ss && !Ls()
+           }
```

#### 949. `bundles/bloxd.io/main.js` (Changed code · before: `L24162` → after: `L22973-L22980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22973-L22980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L22973-L22980) · [Before (L24162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L24162)

```diff
-           var tU = FU(904);
+           var fs = xs(447),
+             Bs = xs(1124),
+             Gs = xs(31),
+             Ys = xs(1128);
+           const Xs = "ios27WebGpuPause",
+             rs = "ios26AppPackPause",
+             Es = "shaderPackPauseNoticed",
+             qs = ["packNoticeDue", "webGpuNoticeDue", "bothNoticeDue", "paused"];
```

#### 950. `bundles/bloxd.io/main.js` (Changed code · before: `L24164-L24165` → after: `L22982-L22984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22982-L22984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L22982-L22984) · [Before (L24164-L24165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L24164-L24165)

```diff
-           function aU(UU, uU) {
-             return uU >= UU
+           function Ns(ss, ds, xs, fs) {
+             return ss ? (Bs = ds, qs.includes(Bs) ? ds : xs ? fs ? "bothNoticeDue" : "packNoticeDue" : fs ? "webGpuNoticeDue" : null) : null;
+             var Bs
```

#### 951. `bundles/bloxd.io/main.js` (Changed code · before: `L24168-L24169` → after: `L22989-L23003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R22989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L22989-L23003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L22989-L23003) · [Before (L24168-L24169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L24168-L24169)

```diff
-           function gU(UU, uU) {
-             return uU >= UU && UU <= 600
+           function Ls(ss) {
+             return "packsOnly" === ss ? rs : Xs
+           }
+ 
+           function Vs(ss) {
+             ws = ss;
+             try {
+               const ds = Ls(ss),
+                 xs = Gs.i.getItem(ds),
+                 Xs = "guard" === ss && (!0 === Gs.i.getItem(fs.Kc) || !0 === Gs.i.getItem(Ys.b)),
+                 rs = !(!0 === Gs.i.getItem(Es)) && !0 === Gs.i.getItem(Bs.b);
+               Ks = Ns(null !== ss, xs, rs, Xs), null !== Ks && Ks !== xs && ("guard" === ss && (Gs.i.removeItem(fs.Kc), Gs.i.removeItem(Ys.b)), Gs.i.setItem(ds, Ks))
+             } catch (ds) {
+               console.error("Failed to read the iOS 27 WebGPU pause", ds)
+             }
```

#### 952. `bundles/bloxd.io/main.js` (Changed code · before: `L24173` → after: `L23007-L23016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23007-L23016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L23007-L23016) · [Before (L24173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L24173)

```diff
-             return (0, tU.m)(tU.h)
+             return null !== ws
+           }
+ 
+           function is() {
+             return "packNoticeDue" === Ks ? "pack" : "webGpuNoticeDue" === Ks ? "webGpu" : "bothNoticeDue" === Ks ? "both" : null
+           }
+ 
+           function Os() {
+             const ss = is();
+             null !== ss && ("webGpu" !== ss && Gs.i.setItem(Es, !0), Ks = "paused", Gs.i.setItem(Ls(ws), Ks))
```

#### 953. `bundles/bloxd.io/main.js` (Changed code · before: `L24179-L24190` → after: `L23027-L23244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23027-L23244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L23027-L23244) · [Before (L24179-L24190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L24179-L24190)

```diff
-           var tU = FU(55),
-             aU = FU(76),
-             gU = FU(25),
-             pU = FU(1345);
-           let nU = {
-             userContext: pU.NULL_USER_CONTEXT,
-             isUserContextUpdating: !0
-           };
-           const NU = new Set;
-           let dU = !1,
-             AU = 0,
-             oU = null;
+           const fs = "useWebGpu"
+         }, , , , , , , , (ss, ds, xs) => {
+           xs.d(ds, {
+             d: () => Bs
+           });
+           var fs = xs(1143);
+           const Bs = "undefined" !== typeof navigator && (Gs = navigator.userAgent, (0, fs.c)(Gs));
+           var Gs
+         }, , , , , , , (ss, ds, xs) => {
+           function fs(ss) {
+             return ss.includes("Firefox/")
+           }
+           xs.d(ds, {
+             c: () => fs
+           })
+         }, , , , (ss, ds, xs) => {
+ ... (202 more added lines; see GitHub link above)
```

#### 954. `bundles/bloxd.io/main.js` (Changed code · before: `L24193-L24195` → after: `L23247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L23247) · [Before (L24193-L24195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L24193-L24195)

```diff
-             nU = UU, (0, aU.unstable_batchedUpdates)((() => {
-               for (const uU of NU) uU(UU)
-             }))
+             Xs.i.setItem(Ks.c, ss.token), null !== ss.recoveredGuestId ? Xs.i.setItem(ws, ss.recoveredGuestId) : Xs.i.removeItem(ws)
```

#### 955. `bundles/bloxd.io/main.js` (Changed code · before: `L24198-L24224` → after: `L23250-L23260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23250-L23260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L23250-L23260) · [Before (L24198-L24224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L24198-L24224)

```diff
-           function KU() {
-             const [UU, uU] = (0, tU.useState)(nU);
-             return (0, tU.useEffect)((() => (dU || (dU = !0, gU.h.subscribe("userContextUpdated", (UU => {
-               AU++, WU({
-                 userContext: UU,
-                 isUserContextUpdating: UU === pU.NULL_USER_CONTEXT
-               })
-             })), gU.h.subscribe("userContextIsUpdating", (() => {
-               AU++, nU.isUserContextUpdating || WU({
-                 ...nU,
-                 isUserContextUpdating: !0
-               })
-             }))), NU.add(uU), uU(nU), (nU.isUserContextUpdating || nU.userContext.hasExpired()) && function() {
-               const UU = AU;
-               oU !== UU && (oU = UU, pU.userContextManager.getCurrentUserContext().then((uU => {
-                 AU !== UU || uU === nU.userContext && !nU.isUserContextUpdating || WU({
- ... (11 more removed lines; see GitHub link above)
+           function Ws(ss, ds) {
+             const xs = ps(),
+               fs = {
+                 token: ss,
+                 recoveredGuestId: ds ? es(ss) : ss === (null === xs || void 0 === xs ? void 0 : xs.token) ? xs.recoveredGuestId : null
+               };
+             Ss(Ks.e, ws, fs), (0, Ns.f)() ? Fs(Ks.e) === ss ? function() {
+               null !== Fs(Ks.i) && Xs.c.removeItem(Ks.i, Vs);
+               null !== Fs(Ls) && Xs.c.removeItem(Ls, Vs);
+               null !== is() && (Xs.i.removeItem(Ks.c), Xs.i.removeItem(ws))
+             }() : (Ss(Ks.i, Ls, fs, Vs), bs(fs)) : (0, qs.isMobileApp)() && bs(fs)
```

#### 956. `bundles/bloxd.io/main.js` (Changed code · before: `L24260` → after: `L23264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L23264) · [Before (L24260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L24260)

```diff
-             return "bloxd" === UU.type && "bloxd" === uU.type ? UU.gameNameWithVariation === uU.gameNameWithVariation : "custom" === UU.type && "custom" === uU.type && UU.schematicId === uU.schematicId
+             (0, Ks.q)(null), Ws(ss, ds.fromRecovery), Zs.keep(Hs(ss))
```

#### 957. `bundles/bloxd.io/main.js` (Changed code · before: `L24266` → after: `L23267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L23267) · [Before (L24266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L24266)

```diff
-           function bU(UU, uU, FU) {
+           function Hs(ss) {
```

#### 958. `bundles/bloxd.io/main.js` (Changed code · before: `L24268-L24313` → after: `L23269-L23272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23269-L23272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L23269-L23272) · [Before (L24268-L24313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L24268-L24313)

```diff
-             const aU = null === (tU = xU.c[uU]) || void 0 === tU ? void 0 : tU.recentlyPlayedAs;
-             let gU;
-             gU = (0, LU.g)(uU) ? {
-               type: "custom",
-               name: "",
-               schematicId: (0, LU.o)(uU),
-               recentLobbies: []
-             } : "classic" === uU && FU && !(0, eU.I)(FU) ? {
-               type: "bloxd",
-               gameNameWithVariation: "classic_worlds",
-               recentLobbies: []
-             } : {
-               type: "bloxd",
-               gameNameWithVariation: null !== aU && void 0 !== aU ? aU : uU,
-               recentLobbies: []
-             };
- ... (30 more removed lines; see GitHub link above)
+             return {
+               token: ss,
+               fromRecovery: null !== vs(ss),
+               accountId: null !== (ds = es(ss)) && void 0 !== ds ? ds : void 0
```

#### 959. `bundles/bloxd.io/main.js` (Changed code · before: `L24316-L24319` → after: `L23275-L23279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23275-L23279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L23275-L23279) · [Before (L24316-L24319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L24316-L24319)

```diff
-           class iU extends Error {
-             constructor(UU) {
-               super(), this.name = "AbortError", this.message = UU
-             }
+ 
+           function vs(ss) {
+             var ds, xs;
+             const fs = null !== (ds = null === (xs = ps()) || void 0 === xs ? void 0 : xs.recoveredGuestId) && void 0 !== ds ? ds : null;
+             return null !== fs && es(ss) === fs ? fs : null
```

#### 960. `bundles/bloxd.io/main.js` (Changed code · before: `L24321-L24358` → after: `L23281-L23283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23281-L23283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L23281-L23283) · [Before (L24321-L24358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L24321-L24358)

```diff
-           const sU = UU => void 0 === globalThis.DOMException ? new iU(UU) : new DOMException(UU),
-             GU = UU => {
-               const uU = void 0 === UU.reason ? sU("This operation was aborted.") : UU.reason;
-               return uU instanceof Error ? uU : sU(uU)
-             };
-           class PU {
-             #UU = [];
-             enqueue(UU, uU) {
-               const FU = {
-                 priority: (uU = {
-                   priority: 0,
-                   ...uU
-                 }).priority,
-                 run: UU
-               };
-               if (this.size && this.#UU[this.size - 1].priority >= uU.priority) return void this.#UU.push(FU);
- ... (22 more removed lines; see GitHub link above)
+ 
+           function Us() {
+             return (0, Ks.q)(null), Xs.c.removeItem(Ks.e), Xs.c.removeItem(ws), Xs.c.removeItem(Ks.i, Vs), Xs.c.removeItem(Ls, Vs), Xs.i.removeItem(Ks.c), Xs.i.removeItem(ws), Zs.keep(null)
```

#### 961. `bundles/bloxd.io/main.js` (Changed code · before: `L24360-L24383` → after: `L23285-L23318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23285-L23318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L23285-L23318) · [Before (L24360-L24383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L24360-L24383)

```diff
-           class hU extends CU {
-             #uU;
-             #FU;
-             #tU = 0;
-             #aU;
-             #gU;
-             #pU = 0;
-             #nU;
-             #NU;
-             #UU;
-             #dU;
-             #AU = 0;
-             #oU;
-             #WU;
-             #KU;
-             timeout;
- ... (8 more removed lines; see GitHub link above)
+           const Ts = "undefined" !== typeof window,
+             ys = Ts ? (0, Gs.c)() : null,
+             Zs = new class {
+               constructor(ss, ds, xs, fs, Bs) {
+                 this.loadBridge = ss, this.page = ds, this.appHello = xs, this.repliesWithHello = fs, this.read = !1, this.conflicting = null, this.er = void 0, this.wanted = void 0, this.lastStore = Promise.resolve(), this.listeners = new Set, this.markReplied = () => {}, this.r … [truncated]
+                   this.markReplied = ss
+                 })), this.replyWait = null, this.switchedOff = !1, void 0 !== Bs && this.take(Bs)
+               }
+               state() {
+                 return null !== this.conflicting ? "conflict" : this.read ? "known" : this.mayHoldUnseenGuest() ? "unread" : "none"
+               }
+               keepsGuestLogin() {
+                 return !this.switchedOff && this.listsGuestBackup()
+               }
+               policyApplied(ss) {
+                 this.switchedOff = ss, this.changed()
+ ... (18 more added lines; see GitHub link above)
```

#### 962. `bundles/bloxd.io/main.js` (Changed code · before: `L24385-L24408` → after: `L23320-L23345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23320-L23345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L23320-L23345) · [Before (L24385-L24408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L24385-L24408)

```diff
-                 }).intervalCap && UU.intervalCap >= 1)) throw new TypeError(`Expected \`intervalCap\` to be a number from 1 and up, got \`${UU.intervalCap?.toString()??""}\` (${typeof UU.intervalCap})`);
-               if (void 0 === UU.interval || !(Number.isFinite(UU.interval) && UU.interval >= 0)) throw new TypeError(`Expected \`interval\` to be a finite number >= 0, got \`${UU.interval?.toString()??""}\` (${typeof UU.interval})`);
-               this.#uU = UU.carryoverConcurrencyCount, this.#FU = UU.intervalCap === Number.POSITIVE_INFINITY || 0 === UU.interval, this.#aU = UU.intervalCap, this.#gU = UU.interval, this.#UU = new UU.queueClass, this.#dU = UU.queueClass, this.concurrency = UU.concurrency, this.t … [truncated]
-             }
-             get #xU() {
-               return this.#FU || this.#tU < this.#aU
-             }
-             get #LU() {
-               return this.#AU < this.#oU
-             }
-             #eU() {
-               this.#AU--, this.#bU(), this.emit("next")
-             }
-             #qU() {
-               this.#CU(), this.#vU(), this.#NU = void 0
-             }
- ... (8 more removed lines; see GitHub link above)
+                 } = ss;
+                 this.appHello = fs, this.markReplied(!this.read && void 0 !== xs && this.take(xs)), this.changed(), this.sync()
+               }
+               waitForReply() {
+                 return this.replyWait ??= new Promise((ss => {
+                   let ds = null,
+                     xs = !1;
+                   const fs = fs => {
+                       var Gs;
+                       xs || (xs = !0, clearTimeout(Bs), null === (Gs = ds) || void 0 === Gs || Gs.stop(), ss(fs))
+                     },
+                     Bs = setTimeout((() => {
+                       fs(!1)
+                     }), 3e4);
+                   setTimeout((() => {
+                     xs || (ds = new rs.c(3500, (() => {
+ ... (10 more added lines; see GitHub link above)
```

#### 963. `bundles/bloxd.io/main.js` (Changed code · before: `L24410-L24418` → after: `L23347-L23354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23347-L23354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L23347-L23354) · [Before (L24410-L24418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L24410-L24418)

```diff
-               return !1
-             }
-             #bU() {
-               if (0 === this.#UU.size) return this.#nU && clearInterval(this.#nU), this.#nU = void 0, this.emit("empty"), 0 === this.#AU && this.emit("idle"), !1;
-               if (!this.#WU) {
-                 const UU = !this.#iU;
-                 if (this.#xU && this.#LU) {
-                   const uU = this.#UU.dequeue();
-                   return !!uU && (this.emit("active"), uU(), UU && this.#vU(), !0)
+               heldConflict() {
+                 var ss;
+                 const ds = null === (ss = this.page.stored()) || void 0 === ss ? void 0 : ss.accountId,
+                   xs = this.switchedOff ? null : this.conflicting;
+                 return null === xs || void 0 === ds ? null : {
+                   pageAccountId: ds,
+                   backup: xs,
+                   unread: Xs.i.getItem(Es) === ds
```

#### 964. `bundles/bloxd.io/main.js` (Changed code · before: `L24421-L24458` → after: `L23357-L23371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23357-L23371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L23357-L23371) · [Before (L24421-L24458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L24421-L24458)

```diff
-               return !1
-             }
-             #vU() {
-               this.#FU || void 0 !== this.#nU || (this.#nU = setInterval((() => {
-                 this.#CU()
-               }), this.#gU), this.#pU = Date.now() + this.#gU)
-             }
-             #CU() {
-               0 === this.#tU && 0 === this.#AU && this.#nU && (clearInterval(this.#nU), this.#nU = void 0), this.#tU = this.#uU ? this.#AU : 0, this.#sU()
-             }
-             #sU() {
-               for (; this.#bU(););
-             }
-             get concurrency() {
-               return this.#oU
-             }
- ... (22 more removed lines; see GitHub link above)
+               settle() {
+                 this.conflicting = null;
+                 const ss = this.page.stored();
+                 return null === ss ? Promise.resolve() : this.keep(ss)
+               }
+               keep(ss) {
+                 var ds, xs;
+                 return null !== ss && ss.accountId === (null === (ds = this.conflicting) || void 0 === ds ? void 0 : ds.accountId) && (null === (xs = this.page.stored()) || void 0 === xs ? void 0 : xs.accountId) === ss.accountId && (this.conflicting = null), this.wanted = ss, thi … [truncated]
+               }
+               sync() {
+                 return this.lastStore = this.lastStore.then((() => this.store())), this.lastStore
+               }
+               async store() {
+                 const ss = this.wanted;
+                 if (!(void 0 === ss || "known" !== this.state() || this.switchedOff && null !== ss)) {
```

#### 965. `bundles/bloxd.io/main.js` (Changed code · before: `L24460-L24510` → after: `L23373-L23378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23373-L23378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L23373-L23378) · [Before (L24460-L24510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L24460-L24510)

```diff
-                     uU.signal?.throwIfAborted();
-                     let tU = UU({
-                       signal: uU.signal
-                     });
-                     uU.timeout && (tU = function(UU, uU) {
-                       const {
-                         milliseconds: FU,
-                         fallback: tU,
-                         message: aU,
-                         customTimers: gU = {
-                           setTimeout: setTimeout,
-                           clearTimeout: clearTimeout
-                         }
-                       } = uU;
-                       let pU;
-                       const nU = new Promise(((nU, NU) => {
- ... (35 more removed lines; see GitHub link above)
+                     const ds = await this.loadBridge();
+                     if (await ds.ready, !this.listsGuestBackup() || this.holds(ss)) return;
+                     await ds.request("guestBackup.store", null !== ss && void 0 !== ss ? ss : {
+                       token: null,
+                       fromRecovery: !1
+                     }), this.er = ss, null !== ss && ss.accountId === Xs.i.getItem(Es) && Xs.i.removeItem(Es)
```

#### 966. `bundles/bloxd.io/main.js` (Changed code · before: `L24512-L24515` → after: `L23380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L23380) · [Before (L24512-L24515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L24512-L24515)

```diff
-                     if (aU instanceof vU && !uU.throwOnTimeout) return void FU();
-                     tU(aU), this.emit("error", aU)
-                   } finally {
-                     this.#eU()
+                     this.er = void 0, console.error("The app's guest token backup may keep an outdated token, as storing the current one failed:", ds)
```

#### 967. `bundles/bloxd.io/main.js` (Changed code · before: `L24517-L24524` → after: `L23382-L23458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23382-L23458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L23382-L23458) · [Before (L24517-L24524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L24517-L24524)

```diff
-                 }), uU), this.emit("add"), this.#bU()
-               }))
-             }
-             async addAll(UU, uU) {
-               return Promise.all(UU.map((async UU => this.add(UU, uU))))
-             }
-             start() {
-               return this.#WU ? (this.#WU = !1, this.#sU(), this) : this
+                   this.changed()
+                 }
+               }
+               holds(ss) {
+                 const ds = this.er;
+                 return void 0 === ds || null === ss || null === ds ? ds === ss : ds.token === ss.token && ds.fromRecovery === ss.fromRecovery && ds.accountId === ss.accountId
+               }
+               take(ss) {
+                 this.read = !0, this.er = ss;
+                 const ds = null === ss ? null : this.page.idOf(ss.token);
+                 null !== ss && null === ds && console.warn("The app's guest token backup holds a token that doesn't decode, so the page starts a new guest");
+                 const xs = null === ss || null === ds ? null : {
+                     ...ss,
+                     accountId: ds
+                   },
+                   fs = this.page.stored();
+ ... (61 more added lines; see GitHub link above)
```

#### 968. `bundles/bloxd.io/main.js` (Changed code · before: `L24526-L24527` → after: `L23460-L23463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23460-L23463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L23460-L23463) · [Before (L24526-L24527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L24526-L24527)

```diff
-             pause() {
-               this.#WU = !0
+             restart() {
+               this.stop(), this.left = this.ms, this.last = performance.now(), this.visible = !this.hidden(), this.timer = setInterval((() => {
+                 this.zE()
+               }), 250)
```

#### 969. `bundles/bloxd.io/main.js` (Changed code · before: `L24529-L24530` → after: `L23465-L23467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23465-L23467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L23465-L23467) · [Before (L24529-L24530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L24529-L24530)

```diff
-             clear() {
-               this.#UU = new this.#dU
+             elapsedMs() {
+               const ss = null !== this.timer && this.visible && !this.hidden() ? Math.min(performance.now() - this.last, 1e3) : 0;
+               return this.ms - this.left + ss
```

#### 970. `bundles/bloxd.io/main.js` (Changed code · before: `L24532-L24533` → after: `L23469-L23470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23469-L23470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L23469-L23470) · [Before (L24532-L24533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L24532-L24533)

```diff
-             async onEmpty() {
-               0 !== this.#UU.size && await this.#PU("empty")
+             stop() {
+               null !== this.timer && (clearInterval(this.timer), this.timer = null)
```

#### 971. `bundles/bloxd.io/main.js` (Changed code · before: `L24535-L24536` → after: `L23472-L23475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23472-L23475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L23472-L23475) · [Before (L24535-L24536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L24535-L24536)

```diff
-             async onSizeLessThan(UU) {
-               this.#UU.size < UU || await this.#PU("next", (() => this.#UU.size < UU))
+             zE() {
+               const ss = performance.now(),
+                 ds = this.visible;
+               this.visible = !this.hidden(), ds && this.visible && (this.left -= Math.min(ss - this.last, 1e3)), this.last = ss, this.left <= 0 && (this.stop(), this.onExpired())
```

#### 972. `bundles/bloxd.io/main.js` (Changed code · before: `L24538-L24539` → after: `L23477-L23562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23477-L23562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L23477-L23562) · [Before (L24538-L24539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L24538-L24539)

```diff
-             async onIdle() {
-               0 === this.#AU && 0 === this.#UU.size || await this.#PU("idle")
+           }
+ 
+           function Ys(ss, ds, xs) {
+             let Ys = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => {},
+               Xs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : fs;
+             return new Promise(((fs, rs) => {
+               let Es = !1;
+               const qs = new Gs(ds, (() => {
+                 Es = !0, rs(new Bs(xs))
+               }), Xs);
+               ss.then((ss => {
+                 qs.stop(), Es ? Ys(ss) : (Es = !0, fs(ss))
+               }), (ss => {
+                 qs.stop(), Es || (Es = !0, rs(ss))
+               }))
+             }))
+ ... (70 more added lines; see GitHub link above)
```

#### 973. `bundles/bloxd.io/main.js` (Changed code · before: `L24541-L24547` → after: `L23564-L23574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23564-L23574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L23564-L23574) · [Before (L24541-L24547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L24541-L24547)

```diff
-             async #PU(UU, uU) {
-               return new Promise((FU => {
-                 const tU = () => {
-                   uU && !uU() || (this.off(UU, tU), FU())
-                 };
-                 this.on(UU, tU)
-               }))
+             return Es
+           }
+ 
+           function es(ss) {
+             var ds;
+             return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gs()) && null !== (ds = ss.cameraFOVPortrait) && void 0 !== ds ? ds : ss.cameraFOV
+           }
+ 
+           function Rs(ss) {
+             return gs(), is.add(ss), () => {
+               is.delete(ss)
```

#### 974. `bundles/bloxd.io/main.js` (Changed code · before: `L24549-L24550` → after: `L23576-L23675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23576-L23675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L23576-L23675) · [Before (L24549-L24550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L24549-L24550)

```diff
-             get size() {
-               return this.#UU.size
+           }
+           const Ss = 1 / 64,
+             bs = 1,
+             Ws = .2,
+             cs = 64;
+ 
+           function Hs(ss, ds, xs, fs, Bs) {
+             const Gs = ds + fs,
+               Ys = Gs + bs;
+             if (!Number.isFinite(ss) || !Number.isFinite(xs) || !Number.isFinite(ds) || !Number.isFinite(Ys)) return 1 / 0;
+             const Xs = Math.floor(ss),
+               rs = Math.floor(xs),
+               Es = Math.floor(ss - Ws),
+               qs = Math.floor(ss + Ws),
+               Ns = Math.floor(xs - Ws),
+               Ks = Math.floor(xs + Ws),
+ ... (84 more added lines; see GitHub link above)
```

#### 975. `bundles/bloxd.io/main.js` (Changed code · before: `L24552-L24553` → after: `L23677-L23712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23677-L23712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L23677-L23712) · [Before (L24552-L24553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L24552-L24553)

```diff
-             sizeBy(UU) {
-               return this.#UU.filter(UU).length
+           }
+ 
+           function gs(ss) {
+             const [ds, xs] = (0, fs.useState)((() => ps(ss))), Bs = (0, fs.useRef)(ss);
+             Bs.current = ss;
+             const Gs = (0, fs.useRef)(ds);
+             return Gs.current = ds, (0, fs.useEffect)((() => {
+               const ss = () => {
+                 const ss = ps(Bs.current);
+                 ss !== Gs.current && (Gs.current = ss, xs(ss))
+               };
+               return 0 === Xs.size && (Es = ps(Ls), qs = 0, ws = us(is)), Xs.add(ss), ss(), () => {
+                 var ds;
+                 (Xs.delete(ss), 0 === Xs.size) && (null === (ds = ws) || void 0 === ds || ds(), ws = null)
+               }
+             }), []), ds
+ ... (20 more added lines; see GitHub link above)
```

#### 976. `bundles/bloxd.io/main.js` (Changed code · before: `L24555-L24556` → after: `L23714-L23833`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23714-L23833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L23714-L23833) · [Before (L24555-L24556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L24555-L24556)

```diff
-             get pending() {
-               return this.#AU
+           }
+ 
+           function Ys(ss) {
+             const [ds, xs] = (0, fs.useState)((() => Bs(ss)));
+             return (0, fs.useEffect)((() => (xs(Bs(ss)), Gs(ss, xs))), [ss]), ds
+           }
+         }, , , , (ss, ds, xs) => {
+           xs.d(ds, {
+             c: () => qs,
+             f: () => Ns,
+             j: () => Ls,
+             m: () => Vs,
+             p: () => Es,
+             q: () => ws,
+             s: () => Fs
+           });
+ ... (104 more added lines; see GitHub link above)
```

#### 977. `bundles/bloxd.io/main.js` (Changed code · before: `L24558-L24559` → after: `L23835-L23945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23835-L23945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L23835-L23945) · [Before (L24558-L24559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L24558-L24559)

```diff
-             get isPaused() {
-               return this.#WU
+           }
+         }, , , , (ss, ds, xs) => {
+           xs.d(ds, {
+             d: () => ps,
+             f: () => As,
+             j: () => as,
+             l: () => zs,
+             o: () => Cs,
+             r: () => Us,
+             s: () => Ts,
+             t: () => ys,
+             u: () => ls
+           });
+           var fs = xs(1304),
+             Bs = xs(136),
+             Gs = xs(1269),
+ ... (95 more added lines; see GitHub link above)
```

#### 978. `bundles/bloxd.io/main.js` (Changed code · before: `L24562-L24585` → after: `L23954-L23966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23954-L23966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L23954-L23966) · [Before (L24562-L24585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L24562-L24585)

```diff
-           var EU = FU(1363),
-             yU = FU.n(EU),
-             cU = FU(34),
-             zU = (FU(1384), FU(1393)),
-             JU = FU(1406),
-             SU = FU(1415),
-             ZU = FU(1623),
-             jU = FU(1640);
-           var QU = FU(2358),
-             rU = FU(1667),
-             IU = FU(1437),
-             kU = FU(1518),
-             BU = FU(721),
-             MU = FU(1498),
-             XU = FU(2150),
-             RU = FU(1424),
- ... (8 more removed lines; see GitHub link above)
+ 
+           function Ts() {
+             return Hs ? 2 : 1
+           }
+ 
+           function ys() {
+             return cs
+           }
+           const Zs = null === vs || void 0 === vs ? void 0 : vs.gameConfigOverrides;
+           if (Zs)
+             for (const os in Zs) {
+               const ss = Bs.d[os];
+               ss && Object.assign(ss, Zs[os])
```

#### 979. `bundles/bloxd.io/main.js` (Changed code · before: `L24587-L24595` → after: `L23968-L24020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R23968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L23968-L24020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L23968-L24020) · [Before (L24587-L24595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L24587-L24595)

```diff
-             async post(UU, uU) {
-               let FU, tU = null;
-               try {
-                 FU = await uU(UU, (uU => {
-                   if (tU = this.refusedReplacement(uU, UU), null !== tU) throw uU
-                 }))
-               } catch (aU) {
-                 if (null === tU) throw aU;
-                 return await uU(tU, (() => {}))
+ 
+           function Cs() {
+             return vs
+           }
+ 
+           function As() {
+             var ss;
+             const ds = null !== (ss = Cs().availableGameNamesWithVariation.categoryGroup) && void 0 !== ss ? ss : [];
+             return (0, qs.f)(ds)
+           }
+ 
+           function zs() {
+             const ss = As();
+             return Hs ? function(ss) {
+               return ss.filter((ss => !Ws.has(ss)))
+             }(ss) : ss
+ ... (37 more added lines; see GitHub link above)
```

#### 980. `bundles/bloxd.io/main.js` (Changed code · before: `L24597-L24622` → after: `L24022-L24061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24022-L24061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L24022-L24061) · [Before (L24597-L24622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L24597-L24622)

```diff
-               return tU = !0 === FU.deleted ? this.deletedReplacement(UU) : null, null === tU ? FU : await uU(tU, (() => {}))
-             }
-             refusedReplacement(UU, uU) {
-               if (!(UU instanceof pU.c && 401 === UU.httpCode)) return null;
-               const FU = (0, TU.f)();
-               if (FU !== uU) return FU;
-               const tU = (0, TU.p)(uU),
-                 aU = null === tU ? null : this.freshGuest("refusedRecovery");
-               return null !== aU && (console.error(`guest_token_fallback: the index refused recovered guest ${tU}'s token, so the page plays as a fresh guest`), (0, HU.f)((0, TU.g)(aU))), aU
-             }
-             deletedReplacement(UU) {
-               const uU = (0, TU.f)();
-               if (uU !== UU) return uU;
-               const FU = "none" === TU.c.state() ? null : this.freshGuest("deleted");
-               return null !== FU && console.warn(`guest_token_fallback: the page's guest ${(0,TU.g)(UU)} was deleted, which the app's backup keeps, so the page plays as a fresh guest`), FU
-             }
- ... (10 more removed lines; see GitHub link above)
+             },
+             Es = 3,
+             qs = (0, fs.d)("cg_first_screen_v1", (() => (0, fs.h)("cg_first_screen_v1"))),
+             Ns = qs.joinedThisLoad,
+             Ks = qs.inCohort ? Bs.d.cg_first_screen_v1 : null,
+             ws = "eight_tiles" === Ks;
+ 
+           function Ls() {
+             return null !== Ks && Ks in rs ? Ks : null
+           }
+ 
+           function Vs() {
+             const ss = Ys.i.getItem(Xs);
+             return "number" === typeof ss && Number.isFinite(ss) ? ss : 0
+           }
+ 
+ ... (24 more added lines; see GitHub link above)
```

#### 981. `bundles/bloxd.io/main.js` (Changed code · before: `L24626` → after: `L24084-L24094`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24084-L24094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L24084-L24094) · [Before (L24626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L24626)

```diff
-             return UU instanceof pU.c && 435 === UU.httpCode ? UU.responseBody : null
+             var ds;
+             if ("crazygames" !== Gs.siteUsed || "true" !== Ys.currentUrl.getSearchParam("isFirstSession") || !Xs.m || (0, fs.j)()) return !1;
+             if ((0, Gs.is99NightsCrazyGamesBundle)()) return "cg_first_screen_v1" === ss && "in" !== rs.i.getItem(Es.classic_home_v1);
+             const xs = null !== (ds = Ns) && void 0 !== ds ? ds : rs.i.getItem(qs);
+             if ("string" === typeof(Ks = xs) && Ks in Es) return xs === ss;
+             var Ks;
+             const ws = "classic_home_v1" === ss ? "cg_first_screen_v1" : "classic_home_v1";
+             return ! function(ss) {
+               const ds = rs.i.getItem(Es[ss]);
+               return "in" === ds || "out" === ds
+             }(ws) && (!(0, Bs.i)(ws) || (Ns = Math.random() < .5 ? ss : ws, rs.i.setItem(qs, Ns), Ns === ss))
```

#### 982. `bundles/bloxd.io/main.js` (Changed code · before: `L24628-L24639` → after: `L24096-L24242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24096-L24242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L24096-L24242) · [Before (L24628-L24639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L24628-L24639)

```diff
-           async function au(UU) {
-             let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {},
-               FU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
-             for (let aU = 1;; aU++) try {
-               return await UU()
-             } catch (tU) {
-               const UU = tu(tU);
-               if (3 === aU || null === UU) throw tU;
-               if (!0 === UU.guestAccountDeleted) uU();
-               else {
-                 if (void 0 === UU.pendingAccountDeletion || !FU) throw tU;
-                 await gu(UU.pendingAccountDeletion) && uU()
+         }, , , , , (ss, ds, xs) => {
+           xs.d(ds, {
+             c: () => Ks,
+             f: () => Ns,
+             j: () => Xs,
+             n: () => qs
+           });
+           var fs = xs(19),
+             Bs = xs(803),
+             Gs = xs(131),
+             Ys = xs(1240);
+ 
+           function Xs() {
+             return (0, Ys.s)() || Gs.currentUrl.hasSearchParam("g") || (0, Bs.is99NightsCrazyGamesBundle)()
+           }
+           const rs = ["findingLobby", "loadingScreen"],
+ ... (131 more added lines; see GitHub link above)
```

#### 983. `bundles/bloxd.io/main.js` (Changed code · before: `L24643-L24678` → after: `L24246-L24275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24246-L24275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L24246-L24275) · [Before (L24643-L24678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L24643-L24678)

```diff
-           async function gu(UU) {
-             Fu ??= {
-               asked: UU,
-               purged: pu(UU).finally((() => {
-                 Fu = null
-               }))
-             };
-             const {
-               asked: uU,
-               purged: FU
-             } = Fu;
-             return await FU && uU.name === UU.name && uU.purgeAt === UU.purgeAt
-           }
-           async function pu(UU) {
-             const uU = (0, kU.b)(UU.name, !OU.featureFlags.canSeeRealPlayerNames),
-               FU = new Date(UU.purgeAt).toLocaleDateString();
- ... (20 more removed lines; see GitHub link above)
+         }, , (ss, ds, xs) => {
+           xs.d(ds, {
+             d: () => fs
+           });
+           const fs = {
+             title: "bloxd.io",
+             availableGameNamesWithVariation: {
+               topGameGroup: [
+                 [
+                   ["classic", "classic_creative", "plots", "greenville", "oneBlock", "eviltower", "doodle", "parkour", "hideseek"]
+                 ]
+               ]
+             },
+             homeRowSize: 6,
+             y8AppId: "634d5cecb4439c4ae71e9d1f",
+             gameConfigOverrides: {
+ ... (14 more added lines; see GitHub link above)
```

#### 984. `bundles/bloxd.io/main.js` (Changed code · before: `L24699-L24712` → after: `L24279-L24370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24279-L24370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L24279-L24370) · [Before (L24699-L24712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L24699-L24712)

```diff
-           async function nu(UU, uU) {
-             let FU;
-             try {
-               const tU = await (0, Uu.retryTransientHttpFailures)(UU, (async () => {
-                 const FU = await (0, DU.e)(`${IU.clientSideServerUrls.indexUrl}${UU}`, {
-                   restoreToken: uU
-                 });
-                 if (FU.status >= 500) throw new pU.c(FU.status, `${FU.status} ${UU}`, null, null, null, (0, uu.f)(FU));
-                 return FU
-               }));
-               if (tU.ok) return await tU.json();
-               FU = 435 === tU.status ? (await tU.json()).errorMessageForUser : "accountDeletion:promptExpired"
-             } catch (tU) {
-               console.error(`Failed to post ${UU}:`, tU), FU = "accountDeletion:failed"
+         }, , (ss, ds, xs) => {
+           xs.d(ds, {
+             b: () => Bs
+           });
+           const fs = new Set(["schematicTester", "testGym"]);
+           const Bs = {
+             title: "bloxd.io",
+             availableGameNamesWithVariation: {
+               topGameGroup: [
+                 [
+                   [...fs]
+                 ]
+               ]
+             },
+             homeRowSize: 11
+           }
+ ... (76 more added lines; see GitHub link above)
```

#### 985. `bundles/bloxd.io/main.js` (Changed code · before: `L24714-L24717` → after: `L24372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L24372) · [Before (L24714-L24717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L24714-L24717)

```diff
-             return await rU.NotificationProvider.showAlertPopup({
-               title: FU,
-               confirmText: "general:ok"
-             }).getResult(), null
+             return [...ds].sort()
```

#### 986. `bundles/bloxd.io/main.js` (Changed code · before: `L24719-L24728` → after: `L24374-L24383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24374-L24383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L24374-L24383) · [Before (L24719-L24728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L24719-L24728)

```diff
-           var Nu = FU(2085),
-             du = FU(22),
-             Au = FU(183),
-             ou = FU(2094),
-             Wu = FU(2123),
-             Ku = FU(2204),
-             xu = FU(2226),
-             Lu = FU(2242),
-             eu = FU(755);
-           const bu = ou.b.requests["appCheck.getToken"].timeoutMs;
+         }, , , , (ss, ds, xs) => {
+           xs.d(ds, {
+             d: () => rs,
+             g: () => Xs,
+             h: () => Es
+           });
+           var fs = xs(755),
+             Bs = xs(456),
+             Gs = xs(763);
+           const Ys = ["classic_survivalFactory", "classic_survivalFactoryPersistent"];
```

#### 987. `bundles/bloxd.io/main.js` (Changed code · before: `L24731-L24737` → after: `L24386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L24386) · [Before (L24731-L24737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L24731-L24737)

```diff
-             const FU = function(UU) {
-               var uU;
-               if (UU instanceof pU.c) return String(UU.httpCode);
-               if (UU instanceof Wu.e && "timeout" === UU.code) return;
-               return null === (uU = /-?\d{1,12}/.exec(UU instanceof Error ? UU.message : String(UU))) || void 0 === uU ? void 0 : uU[0]
-             }(uU);
-             (0, Ku.reportClientError)("app_check", uU, void 0 === FU ? UU : `${UU}_${FU}`)
+             return (0, fs.l)(ss) ? rs((0, fs.n)(ss)) : ss !== Gs.g || ds ? Ys.includes(ss) ? "classic_survivalFactory" : "classic" === (0, Bs.rc)(ss) ? ss : (0, Bs.rc)(ss) : "classic_worlds"
```

#### 988. `bundles/bloxd.io/main.js` (Changed code · before: `L24739-L24753` → after: `L24388-L24390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24388-L24390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L24388-L24390) · [Before (L24739-L24753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L24739-L24753)

```diff
-           async function Cu(UU) {
-             try {
-               const {
-                 token: UU
-               } = await (0, Lu.c)(bu);
-               return {
-                 method: "appCheck",
-                 token: UU
-               }
-             } catch (uU) {
-               const FU = function(UU) {
-                 return UU instanceof Wu.e && "failed" === UU.code ? "failed" : UU instanceof Wu.e && "timeout" === UU.code ? "timeout" : "error"
-               }(uU);
-               return UU.reason = FU, "failed" === FU ? console.warn("The app couldn't get an App Check token:", uU) : console.error("Failed to get an App Check token:", uU), qu(FU, uU), null
-             }
+ 
+           function rs(ss) {
+             return (0, fs.r)(ss)
```

#### 989. `bundles/bloxd.io/main.js` (Changed code · before: `L24755-L24804` → after: `L24392-L24395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24392-L24395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L24392-L24395) · [Before (L24755-L24804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L24755-L24804)

```diff
-           async function vu(UU) {
-             let uU = null;
-             const FU = () => (null === uU && ((0, YU.i)("appCheck_b"), uU = async function() {
-                 try {
-                   return {
-                     method: "b",
-                     token: await zU.d.getRecaptchaToken()
-                   }
-                 } catch (UU) {
-                   return console.error("Failed to get token via method B:", UU), null
-                 }
-               }()), uU),
-               tU = {
-                 reason: null
-               },
-               aU = Cu(tU),
- ... (34 more removed lines; see GitHub link above)
+ 
+           function Es(ss) {
+             const ds = (0, fs.n)(ss);
+             return ds && (0, Bs.kd)(ds) ? ds : null
```

#### 990. `bundles/bloxd.io/main.js` (Changed code · before: `L24806-L24815` → after: `L24397-L24412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24397-L24412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L24397-L24412) · [Before (L24806-L24815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L24806-L24815)

```diff
-           async function iu(UU, uU) {
-             const {
-               trafficCode: FU
-             } = await HF(`${IU.clientSideServerUrls.indexUrl}/index/traffic-code`, {
-               x: UU
-             }, {
-               retries: 0
-             }, uU, {
-               [pU.S]: eu.x.client
-             });
+         }, , (ss, ds, xs) => {
+           xs.d(ds, {
+             b: () => Bs,
+             d: () => fs
+           });
+           const fs = ["arcadeMode", "backrooms", "bedwars", "bedwars_1v1", "bedwars_4v4", "bedwars_4v4v4v4", "bedwars_duo", "bedwars_solo", "bedwars_trio", "bingo", "bridge", "bridgeBattle", "buildAFactory2", "carDash", "classic", "classic_2d", "classic_anarchy", "classic_creativ … [truncated]
+             Bs = ["ranked", "customGames", "survivalFactory", "parkourPlace", "holidayPlace"]
+         }, , , (ss, ds, xs) => {
+           function fs(ss) {
+             const ds = [],
+               xs = ss => {
+                 if (Array.isArray(ss))
+                   for (const ds of ss) xs(ds);
+                 else ds.push(ss)
+               };
+             for (const fs of Object.values(ss.availableGameNamesWithVariation)) fs && xs(fs);
```

#### 991. `bundles/bloxd.io/main.js` (Changed code · before: `L24818-L24829` → after: `L24415-L24426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24415-L24426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L24415-L24426) · [Before (L24818-L24829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L24818-L24829)

```diff
-           var su = FU(2246),
-             Gu = FU(384),
-             Pu = FU(1444),
-             hu = FU(2255),
-             Eu = FU(1583),
-             yu = FU(209),
-             cu = FU(1836),
-             zu = FU(1843),
-             Ju = FU(1841),
-             Su = FU(1632);
-           let Zu = 0,
-             ju = Su.e;
+           xs.d(ds, {
+             e: () => fs
+           })
+         }, , , , , (ss, ds, xs) => {
+           xs.d(ds, {
+             e: () => Xs,
+             h: () => fs,
+             j: () => rs,
+             m: () => Es,
+             q: () => Bs
+           });
+           const fs = ["parkourPlace", "holidayPlace"];
```

#### 992. `bundles/bloxd.io/main.js` (Changed code · before: `L24831-L24891` → after: `L24428-L24429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24428-L24429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L24428-L24429) · [Before (L24831-L24891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L24831-L24891)

```diff
-           function Qu(UU, uU) {
-             (0, zu.reportClientAnalyticsEvent)({
-               type: "milestone",
-               milestone: "traffic_check_state",
-               durationMs: (0, Ju.c)(uU, yu.V),
-               elementValue: UU,
-               ...(0, cu.b)()
-             })
-           }(0, YU.D)((UU => {
-             let {
-               trigger: uU,
-               outcome: FU,
-               joinWaited: tU,
-               durationMs: aU,
-               frames: gU
-             } = UU;
- ... (45 more removed lines; see GitHub link above)
+           function Bs(ss) {
+             return fs.includes(ss)
```

#### 993. `bundles/bloxd.io/main.js` (Changed code · before: `L24894-L24896` → after: `L24432-L24495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24432-L24495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L24432-L24495) · [Before (L24894-L24896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L24894-L24896)

```diff
-             credential: null,
-             asked: !1
-           };
+               parkourPlace: "parkourObby",
+               holidayPlace: "other"
+             },
+             Ys = "classic_playerSchematic|dR2m6qyt6euJs6N6nmMpD",
+             Xs = {
+               parkourPlace: [{
+                 id: "coolParkour",
+                 category: "Cool Parkour",
+                 displayTranslationKey: "customGame:coolParkour",
+                 tintColour: "#3478db",
+                 selectedGames: ["classic_playerSchematic|jIfAJMhswKPXQjVMG5Bo4", "classic_playerSchematic|d9obQf6_rqQKEcaT9Tm2a", "classic_playerSchematic|OU880KInxcJrP66zAlGCU", "classic_playerSchematic|EXTuVGBlNOGyBQqNp4zY6"],
+                 maxGames: 4
+               }, {
+                 id: "progressiveParkour",
+                 category: "Progressive Parkour",
+                 displayTranslationKey: "customGame:progressiveParkour",
+ ... (48 more added lines; see GitHub link above)
```

#### 994. `bundles/bloxd.io/main.js` (Changed code · before: `L24899` → after: `L24498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L24498) · [Before (L24899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L24899)

```diff
-             return UU.currentType() === NU.d.ANONYMOUS && (0, Ru.f)()
+             return ss.flatMap((ss => Xs[ss].flatMap((ss => ss.selectedGames))))
```

#### 995. `bundles/bloxd.io/main.js` (Changed code · before: `L24901-L25010` → after: `L24500-L24523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24500-L24523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L24500-L24523) · [Before (L24901-L25010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L24901-L25010)

```diff
-           class wu {
-             constructor(UU, uU, FU) {
-               this.runLoginJob = UU, this.bridge = uU, this.appVersionPolicySettled = FU, this.refresh = void 0, this.silentLink = void 0, this.refresh = new Ru.c(uU, {
-                 runLoginJob: UU,
-                 postRefresh: (UU, uU, FU, tU) => this.logInInQueue((FU => FU.logIn(UU, uU, {
-                   onlyExisting: !0
-                 })), {
-                   showUpdating: !1,
-                   shouldProceed: tU,
-                   sameAccountAs: FU
-                 }),
-                 signOut: UU => {
-                   this.signOut(UU)
-                 }
-               }), this.silentLink = new fu.d(uU, {
-                 runLoginJob: UU,
- ... (94 more removed lines; see GitHub link above)
+ 
+           function Es(ss, ds) {
+             return ss.filter((ss => Gs[ss] === ds))
+           }
+         }, , , , , , , (ss, ds) => {
+           var xs;
+           ! function() {
+             var fs = {}.hasOwnProperty;
+ 
+             function Bs() {
+               for (var ss = [], ds = 0; ds < arguments.length; ds++) {
+                 var xs = arguments[ds];
+                 if (xs) {
+                   var Gs = typeof xs;
+                   if ("string" === Gs || "number" === Gs) ss.push(xs);
+                   else if (Array.isArray(xs)) {
+ ... (8 more added lines; see GitHub link above)
```

#### 996. `bundles/bloxd.io/main.js` (Changed code · before: `L25030-L25053` → after: `L24528-L24668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24528-L24668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L24528-L24668) · [Before (L25030-L25053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L25030-L25053)

```diff
-             logInLate(UU, uU) {
-               return this.logInSilently(UU, uU, {
-                 showUpdating: !1,
-                 shouldProceed: uU => {
-                   const FU = !(0, Mu.n)() && mu(uU);
-                   return FU || console.log(`Dropping a late ${UU} sign-in`), FU
-                 }
-               })
-             }
-             offerSwitch(UU, uU, FU) {
-               du.d.set({
-                 gameAccountSwitchPrompt: {
-                   userContextType: UU,
-                   name: FU,
-                   confirm: async () => {
-                     du.d.set({
- ... (8 more removed lines; see GitHub link above)
+             ss.exports ? (Bs.default = Bs, ss.exports = Bs) : void 0 === (xs = function() {
+               return Bs
+             }.apply(ds, [])) || (ss.exports = xs)
+           }()
+         }, , , , , , , (ss, ds, xs) => {
+           xs.d(ds, {
+             d: () => Ms
+           });
+           var fs = xs(66),
+             Bs = xs(1325),
+             Gs = xs(1331),
+             Ys = xs(2307),
+             Xs = xs(1418),
+             rs = xs(117),
+             Es = xs(1311),
+             qs = xs.n(Es),
+ ... (125 more added lines; see GitHub link above)
```

#### 997. `bundles/bloxd.io/main.js` (Changed code · before: `L25055-L25060` → after: `L24670-L24836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24670-L24836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L24670-L24836) · [Before (L25055-L25060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L25055-L25060)

```diff
-                   decline: () => {
-                     du.d.set({
-                       gameAccountSwitchPrompt: null
-                     }), (0, lu.j)(uU.accountId, !1)
-                   }
-                 }
+                   children: [(0, vs.jsx)(As.L, {}), (0, vs.jsx)(ws.e, {
+                     name: "store"
+                   }), (null !== Gj || Xj) && (0, vs.jsx)("span", {
+                     className: qs()("HomeHeaderStoreDot", {
+                       HomeHeaderStoreDotLow: Ej && dj
+                     })
+                   }), Ej && (0, vs.jsx)(os.b, {
+                     deal: rj,
+                     className: "HomeHeaderStoreDealChip",
+                     look: "tag"
+                   }), Xj && (0, vs.jsx)(zs.b, {
+                     surface: "homeHeader",
+                     bubble: "below",
+                     outlineClassName: "HomeHeaderStoreOutline",
+                     clearOf: Kj,
+                     edge: wj
+ ... (151 more added lines; see GitHub link above)
```

#### 998. `bundles/bloxd.io/main.js` (Changed code · before: `L25062-L25067` → after: `L24838-L24847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24838-L24847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L24838-L24847) · [Before (L25062-L25067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L25062-L25067)

```diff
-             }
-           }
-           var Yu = FU(2351),
-             Vu = FU(2295),
-             Du = FU(1833);
-           const UF = `${NU.d.CRAZY_GAMES}:login:cg_page`;
+             })
+           }))
+         }, , , , , , , (ss, ds, xs) => {
+           xs.d(ds, {
+             d: () => Ys,
+             e: () => Bs,
+             h: () => Gs,
+             i: () => Xs
+           });
+           var fs = xs(1192);
```

#### 999. `bundles/bloxd.io/main.js` (Changed code · before: `L25070-L25102` → after: `L24850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L24850) · [Before (L25070-L25102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L25070-L25102)

```diff
-             UU.addAuthListener(function(UU) {
-               let uU = !1;
-               const FU = () => {
-                 UU.whenOnHomepage((() => {
-                   UU.logInGuestWithCrazyGames(UU.isOnHomepage).then((uU => {
-                     "offHomepage" === uU ? FU() : "loggedIn" === uU && UU.reportLoggedIn()
-                   })).catch((UU => {
-                     console.error("Failed to log in with the account logged in on CrazyGames:", UU)
-                   }))
-                 }))
-               };
-               return tU => {
-                 null !== tU && void 0 !== tU && tU.username && !uU && (uU = !0, UU.isOwnCrazyGamesLogin() ? console.log("CrazyGames login on CrazyGames ignored: our own login had it") : (UU.isOnHomepage() || console.log("CrazyGames login during a game: logging in back on the home … [truncated]
-               }
-             }({
-               isOwnCrazyGamesLogin: () => uU.isOwnCrazyGamesLogin(),
- ... (17 more removed lines; see GitHub link above)
+             return ds >= ss
```

#### 1000. `bundles/bloxd.io/main.js` (Changed code · before: `L25104-L25153` → after: `L24852-L24854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24852-L24854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L24852-L24854) · [Before (L25104-L25153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L25104-L25153)

```diff
-           async function gF(UU, uU) {
-             const FU = UU.getMetricsCookies();
-             if ((0, YU.i)("pending"), await Nu.appBridge.ready, iF && UU.usesAppCheck() && await (tF ??= new Promise((UU => {
-                 const uU = setTimeout(UU, 6e3);
-                 ru.b.then((() => {
-                   clearTimeout(uU), UU()
-                 }))
-               })), tF), UU.usesAppCheck()) return (0, YU.i)("appCheck"), vu(FU);
-             zU.d.preload();
-             const tU = {
-                 x: {
-                   a: null,
-                   b: null,
-                   w: null
-                 }
-               },
- ... (34 more removed lines; see GitHub link above)
+ 
+           function Gs(ss, ds) {
+             return ds >= ss && ss <= 600
```

#### 1001. `bundles/bloxd.io/main.js` (Changed code · before: `L25155-L25180` → after: `L24856-L24859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24856-L24859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L24856-L24859) · [Before (L25155-L25180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L25155-L25180)

```diff
-           class pF {
-             constructor(UU, uU) {
-               this.prom = UU, this.isStored = uU, this.hasDoneOneTimeCleanup = !1
-             }
-             static create(UU, uU) {
-               return new pF((0, Uu.retryTransientHttpFailures)("Traffic code fetch", (() => gF(UU, uU))).then((UU => ({
-                 trafficCode: UU,
-                 createdAt: Date.now()
-               }))), !1)
-             }
-             static loadFromStorage(UU) {
-               return new pF(Promise.resolve(UU), !0)
-             }
-             async getTrafficCode() {
-               return this.prom.then((UU => (this.isStored && (0, xu.n)("cached"), UU.trafficCode)))
-             }
- ... (10 more removed lines; see GitHub link above)
+           const Ys = "(orientation: landscape) and (max-height: 500px)";
+ 
+           function Xs() {
+             return (0, fs.m)(fs.h)
```

#### 1002. `bundles/bloxd.io/main.js` (Changed code · before: `L25182-L25229` → after: `L24861-L24871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24861-L24871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L24861-L24871) · [Before (L25182-L25229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L25182-L25229)

```diff
-           const nF = new class {
-             constructor() {
-               this.storageKey = void 0, this.cache = {}, this.hadFreshCodeAtBoot = void 0, this.hadAccountCodeAtBoot = void 0, this.storageKey = "trafficCode_cache";
-               let UU = null;
-               try {
-                 var uU;
-                 const FU = JSON.parse(null !== (uU = cU.g.getItem(this.storageKey)) && void 0 !== uU ? uU : "{}");
-                 UU = FU;
-                 for (const UU in FU) {
-                   const uU = pF.loadFromStorage(FU[UU]);
-                   this.cache[UU] = uU, uU.doOneTimeCleanupIfStale((() => {
-                     delete this.cache[UU], this.onCacheUpdated()
-                   }))
-                 }
-               } catch (FU) {
-                 console.error("Failed to load traffic code cache from storage:", FU)
- ... (32 more removed lines; see GitHub link above)
+         }, , , , , , (ss, ds, xs) => {
+           xs.d(ds, {
+             d: () => ws
+           });
+           var fs = xs(66),
+             Bs = xs(88),
+             Gs = xs(19),
+             Ys = xs(1339);
+           let Xs = {
+             userContext: Ys.NULL_USER_CONTEXT,
+             isUserContextUpdating: !0
```

#### 1003. `bundles/bloxd.io/main.js` (Changed code · before: `L25231` → after: `L24873-L24876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24873-L24876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L24873-L24876) · [Before (L25231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L25231)

```diff
-           let NF = null;
+           const rs = new Set;
+           let Es = !1,
+             qs = 0,
+             Ns = null;
```

#### 1004. `bundles/bloxd.io/main.js` (Changed code · before: `L25234-L25239` → after: `L24879-L24881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24879-L24881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L24879-L24881) · [Before (L25234-L25239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L25234-L25239)

```diff
-             if (null === NF) return;
-             const uU = cU.g.getItem("pendingRecentlyPlayedJoin");
-             if (null === uU || null !== uU[3] || uU[1] !== NF[1] || uU[2] !== NF[2]) return;
-             const FU = Date.now(),
-               tU = [uU[0], uU[1], uU[2], UU ? FU : null, FU];
-             cU.g.setItem("pendingRecentlyPlayedJoin", tU)
+             Xs = ss, (0, Bs.unstable_batchedUpdates)((() => {
+               for (const ds of rs) ds(ss)
+             }))
```

#### 1005. `bundles/bloxd.io/main.js` (Changed code · before: `L25241-L25297` → after: `L24883-L24902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24883-L24902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L24883-L24902) · [Before (L25241-L25297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L25241-L25297)

```diff
-           setInterval((() => {
-             dF(!1)
-           }), 6e4), qU.h.subscribe("leaveGame", (() => {
-             dF(!0), NF = null
-           }));
-           class AF {
-             constructor(UU, uU, FU, aU, gU, pU, nU, NU, dU, AU, oU, WU, KU, xU, LU, eU, bU, qU, CU, vU) {
-               let iU = arguments.length > 20 && void 0 !== arguments[20] ? arguments[20] : null,
-                 sU = arguments.length > 21 && void 0 !== arguments[21] && arguments[21];
-               if (this.type = UU, this.loggedInInfo = uU, this.playerName = FU, this.cosmetics = aU, this.ranks = gU, this.requiresTrafficCode = dU, this.totalPlayMinutes = LU, this.countryCode = eU, this.appTrafficCodeOn = bU, this.ranksMayChange = qU, this.deleted = vU, this.tr … [truncated]
-                   ...pU
-                 }, this._newPlayerDeal = CU, this._gifting = iU, this.whamm = null !== nU && void 0 !== nU ? nU : function(UU) {
-                   var uU;
-                   return UU["3PSIDMC"] ? null === (uU = (0, tU.b)(UU["3PSIDMC"])) || void 0 === uU ? void 0 : uU.x : null
-                 }(this.metricsCookies), this._superRankInfo = AU, this._ownedCosmeticPacks = oU, this._dailyDrop = WU, this._availableUserContextTypes = NU, this.personalWorldLobbyName = KU, this.recentlyPlayedGames = xU, this.applyPendingJoin(), this.trafficCodePrefetchDeferred) … [truncated]
-                 const UU = () => {
- ... (41 more removed lines; see GitHub link above)
+ 
+           function ws() {
+             const [ss, ds] = (0, fs.useState)(Xs);
+             return (0, fs.useEffect)((() => (Es || (Es = !0, Gs.k.subscribe("userContextUpdated", (ss => {
+               qs++, Ks({
+                 userContext: ss,
+                 isUserContextUpdating: ss === Ys.NULL_USER_CONTEXT
+               })
+             })), Gs.k.subscribe("userContextIsUpdating", (() => {
+               qs++, Xs.isUserContextUpdating || Ks({
+                 ...Xs,
+                 isUserContextUpdating: !0
+               })
+             }))), rs.add(ds), ds(Xs), (Xs.isUserContextUpdating || Xs.userContext.hasExpired()) && function() {
+               const ss = qs;
+               Ns !== ss && (Ns = ss, Ys.userContextManager.getCurrentUserContext().then((ds => {
+ ... (4 more added lines; see GitHub link above)
```

#### 1006. `bundles/bloxd.io/main.js` (Changed code · before: `L25299-L25304` → after: `L24904-L24977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R24904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L24904-L24977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L24904-L24977) · [Before (L25299-L25304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L25299-L25304)

```diff
-                 console.warn("Failed to get user context to publish its update", UU)
-               }))
-             }
-             getMetricsCookies() {
-               return {
-                 ...this.metricsCookies
+                 console.warn("Failed to get user context", ss)
+               })).finally((() => {
+                 Ns === ss && (Ns = null)
+               })))
+             }(), () => {
+               rs.delete(ds)
+             })), []), ss
+           }
+         }, , , , , , , , (ss, ds, xs) => {
+           xs.r(ds), xs.d(ds, {
+             HttpPayloadType: () => jx,
+             LoginFailError: () => ld,
+             NULL_USER_CONTEXT: () => Fd,
+             SetUserContextOp: () => Xd,
+             discordActivityInstanceId: () => Td,
+             discordLoginCancelledErrorName: () => Cd,
+ ... (58 more added lines; see GitHub link above)
```

#### 1007. `bundles/bloxd.io/main.js` (Changed code · before: `L25307-L25355` → after: `L25002-L25005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25002-L25005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L25002-L25005) · [Before (L25307-L25355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L25307-L25355)

```diff
-             usesAppCheck() {
-               return Au.e && this.appTrafficCodeOn && Nu.appBridge.supports("appCheck")
-             }
-             hasTriedAppAttestation() {
-               return this.appAttestationTried
-             }
-             markAppAttestationTried() {
-               this.appAttestationTried = !0
-             }
-             setAppAttestedAuthJwt(UU) {
-               this.metricsCookies["3PSIDMCPP"] = UU, this.appAttestationTried = !0
-             }
-             hasExpired() {
-               return Date.now() - this.createdAt > 3e6
-             }
-             isPastHardExpiry() {
- ... (33 more removed lines; see GitHub link above)
+           }
+           class gs extends Error {
+             constructor(ss) {
+               super(), this.name = "AbortError", this.message = ss
```

#### 1008. `bundles/bloxd.io/main.js` (Changed code · before: `L25357-L25358` → after: `L25007-L25034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25007-L25034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L25007-L25034) · [Before (L25357-L25358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L25357-L25358)

```diff
-             playerHasRank(UU) {
-               return this.ranks.includes(UU)
+           }
+           const es = ss => void 0 === globalThis.DOMException ? new gs(ss) : new DOMException(ss),
+             Rs = ss => {
+               const ds = void 0 === ss.reason ? es("This operation was aborted.") : ss.reason;
+               return ds instanceof Error ? ds : es(ds)
+             };
+           class Ss {
+             #ss = [];
+             enqueue(ss, ds) {
+               const xs = {
+                 priority: (ds = {
+                   priority: 0,
+                   ...ds
+                 }).priority,
+                 run: ss
+               };
+ ... (12 more added lines; see GitHub link above)
```

#### 1009. `bundles/bloxd.io/main.js` (Changed code · before: `L25360-L25361` → after: `L25036-L25038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25036-L25038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L25036-L25038) · [Before (L25360-L25361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L25360-L25361)

```diff
-             getOwnedCosmeticPacks() {
-               return this._ownedCosmeticPacks
+             dequeue() {
+               const ss = this.#ss.shift();
+               return ss?.run
```

#### 1010. `bundles/bloxd.io/main.js` (Changed code · before: `L25363-L25364` → after: `L25040-L25041`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25040-L25041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L25040-L25041) · [Before (L25363-L25364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L25363-L25364)

```diff
-             addOwnedCosmeticPack(UU) {
-               this._ownedCosmeticPacks.includes(UU) || (this._ownedCosmeticPacks = [...this._ownedCosmeticPacks, UU], this.publishUpdateIfCurrent())
+             filter(ss) {
+               return this.#ss.filter((ds => ds.priority === ss.priority)).map((ss => ss.run))
```

#### 1011. `bundles/bloxd.io/main.js` (Changed code · before: `L25366-L25367` → after: `L25043-L25044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25043-L25044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L25043-L25044) · [Before (L25366-L25367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L25366-L25367)

```diff
-             get dailyDrop() {
-               return this._dailyDrop
+             get size() {
+               return this.#ss.length
```

#### 1012. `bundles/bloxd.io/main.js` (Changed code · before: `L25369-L25370` → after: `L25046-L25074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25046-L25074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L25046-L25074) · [Before (L25369-L25370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L25369-L25370)

```diff
-             get newPlayerDeal() {
-               return this._newPlayerDeal
+           }
+           class bs extends ps {
+             #ds;
+             #xs;
+             #fs = 0;
+             #Bs;
+             #Gs;
+             #Ys = 0;
+             #Xs;
+             #rs;
+             #ss;
+             #Es;
+             #qs = 0;
+             #Ns;
+             #Ks;
+             #ws;
+ ... (13 more added lines; see GitHub link above)
```

#### 1013. `bundles/bloxd.io/main.js` (Changed code · before: `L25372-L25373` → after: `L25076-L25077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25076-L25077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L25076-L25077) · [Before (L25372-L25373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L25372-L25373)

```diff
-             get gifting() {
-               return this._gifting
+             get #Ls() {
+               return this.#xs || this.#fs < this.#Bs
```

#### 1014. `bundles/bloxd.io/main.js` (Changed code · before: `L25375-L25376` → after: `L25079-L25080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25079-L25080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L25079-L25080) · [Before (L25375-L25376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L25375-L25376)

```diff
-             setDailyDrop(UU) {
-               this._dailyDrop = UU, this.publishUpdateIfCurrent()
+             get #Vs() {
+               return this.#qs < this.#Ns
```

#### 1015. `bundles/bloxd.io/main.js` (Changed code · before: `L25378-L25379` → after: `L25082-L25083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25082-L25083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L25082-L25083) · [Before (L25378-L25379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L25378-L25379)

```diff
-             getCountryCode() {
-               return this.countryCode
+             #Fs() {
+               this.#qs--, this.#is(), this.emit("next")
```

#### 1016. `bundles/bloxd.io/main.js` (Changed code · before: `L25381-L25382` → after: `L25085-L25086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25085-L25086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L25085-L25086) · [Before (L25381-L25382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L25381-L25382)

```diff
-             getPlayerNameWithRanks() {
-               return (0, eU.s)(this.ranks, this.getPlayerName(), AU.b)
+             #Os() {
+               this.#ps(), this.#us(), this.#rs = void 0
```

#### 1017. `bundles/bloxd.io/main.js` (Changed code · before: `L25384-L25385` → after: `L25088-L25097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25088-L25097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L25088-L25097) · [Before (L25384-L25385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L25384-L25385)

```diff
-             setPlayerName(UU) {
-               this.playerName = UU, this.publishUpdateIfCurrent()
+             get #gs() {
+               const ss = Date.now();
+               if (void 0 === this.#Xs) {
+                 const ds = this.#Ys - ss;
+                 if (!(ds < 0)) return void 0 === this.#rs && (this.#rs = setTimeout((() => {
+                   this.#Os()
+                 }), ds)), !0;
+                 this.#fs = this.#ds ? this.#qs : 0
+               }
+               return !1
```

#### 1018. `bundles/bloxd.io/main.js` (Changed code · before: `L25387-L25398` → after: `L25099-L25108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25099-L25108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L25099-L25108) · [Before (L25387-L25398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L25387-L25398)

```diff
-             async getTrafficCode() {
-               if (!this.requiresTrafficCode) return "[NULL_TRAFFIC_CODE]";
-               const UU = this.readTrafficCode("join");
-               return SU.l.showWidgetPopupWhile(UU), (0, xu.m)(UU),
-                 function(UU) {
-                   if (!ju) return;
-                   ju = !1;
-                   const uU = performance.now();
-                   UU.then((() => {
-                     Qu(`${yu.xb}:${(0,YU.I)()}`, performance.now() - uU)
-                   }), (() => {}))
-                 }(UU), UU
+             #is() {
+               if (0 === this.#ss.size) return this.#Xs && clearInterval(this.#Xs), this.#Xs = void 0, this.emit("empty"), 0 === this.#qs && this.emit("idle"), !1;
+               if (!this.#Ks) {
+                 const ss = !this.#gs;
+                 if (this.#Ls && this.#Vs) {
+                   const ds = this.#ss.dequeue();
+                   return !!ds && (this.emit("active"), ds(), ss && this.#us(), !0)
+                 }
+               }
+               return !1
```

#### 1019. `bundles/bloxd.io/main.js` (Changed code · before: `L25400-L25404` → after: `L25110-L25113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25110-L25113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L25110-L25113) · [Before (L25400-L25404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L25400-L25404)

```diff
-             readTrafficCode(UU) {
-               const uU = nF.getTrafficCode(this, UU);
-               return uU.catch((UU => {
-                 (0, Uu.f)(UU) && nF.getTrafficCode(this, "refetch").catch((() => {}))
-               })), uU
+             #us() {
+               this.#xs || void 0 !== this.#Xs || (this.#Xs = setInterval((() => {
+                 this.#ps()
+               }), this.#Gs), this.#Ys = Date.now() + this.#Gs)
```

#### 1020. `bundles/bloxd.io/main.js` (Changed code · before: `L25406-L25407` → after: `L25115-L25116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25115-L25116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L25115-L25116) · [Before (L25406-L25407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L25406-L25407)

```diff
-             prefetchTrafficCode(UU) {
-               this.requiresTrafficCode && this.readTrafficCode(UU).catch((() => {}))
+             #ps() {
+               0 === this.#fs && 0 === this.#qs && this.#Xs && (clearInterval(this.#Xs), this.#Xs = void 0), this.#fs = this.#ds ? this.#qs : 0, this.#es()
```

#### 1021. `bundles/bloxd.io/main.js` (Changed code · before: `L25409-L25410` → after: `L25118-L25119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25118-L25119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L25118-L25119) · [Before (L25409-L25410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L25409-L25410)

```diff
-             prefetchDeferredTrafficCode() {
-               this.trafficCodePrefetchDeferred && (this.trafficCodePrefetchDeferred = !1, this.prefetchTrafficCode("context"))
+             #es() {
+               for (; this.#is(););
```

#### 1022. `bundles/bloxd.io/main.js` (Changed code · before: `L25412-L25413` → after: `L25121-L25122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25121-L25122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L25121-L25122) · [Before (L25412-L25413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L25412-L25413)

```diff
-             async invalidateTrafficCode() {
-               await nF.invalidate(this), this.prefetchTrafficCode("refetch")
+             get concurrency() {
+               return this.#Ns
```

#### 1023. `bundles/bloxd.io/main.js` (Changed code · before: `L25415-L25431` → after: `L25124-L25126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25124-L25126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L25124-L25126) · [Before (L25415-L25431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L25415-L25431)

```diff
-           }
-           const oF = new AF(null, null, null, {}, [], {
-             "3PAPISID": "N/A",
-             "1PAPISID": "N/A",
-             "3PSID": "N/A",
-             "1PSID": "N/A",
-             "3PSIDMC": "N/A",
-             "3PSIDMCPP": "N/A",
-             "3PSIDMCSP": "N/A"
-           }, null, [], !1, null, [], null, null, [], 0, oU.d, !1, !1, null, !1);
-           var WF = function(UU) {
-             return UU[UU.GET = 0] = "GET", UU[UU.SET = 1] = "SET", UU
-           }(WF || {});
-           const KF = "CurrentUserContextIsNullError";
-           class xF extends Error {
-             constructor() {
- ... (1 more removed lines; see GitHub link above)
+             set concurrency(ss) {
+               if (!("number" === typeof ss && ss >= 1)) throw new TypeError(`Expected \`concurrency\` to be a number from 1 and up, got \`${ss}\` (${typeof ss})`);
+               this.#Ns = ss, this.#es()
```

#### 1024. `bundles/bloxd.io/main.js` (Changed code · before: `L25433-L25524` → after: `L25128-L25205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25128-L25205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L25128-L25205) · [Before (L25433-L25524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L25433-L25524)

```diff
-           }
- 
-           function LF(UU) {
-             jU.i.firebase().then((uU => null === uU || void 0 === uU ? void 0 : uU.signOut(UU))).catch((UU => {
-               console.error("Failed to sign out of Firebase:", UU), (0, Eu.OL)(new Error("Failed to sign out of Firebase"), {
-                 cause: String(UU)
-               })
-             }))
-           }
-           const eF = {
-               [NU.d.GOOGLE]: () => {
-                 LF(NU.d.GOOGLE)
-               },
-               [NU.d.DISCORD]: () => {
-                 if ((0, fU.isDiscordClient)()) throw new Error("Can't sign out of Discord from within the Discord client.");
-                 jU.i.discord().then((UU => {
- ... (76 more removed lines; see GitHub link above)
+             async #Rs(ss) {
+               return new Promise(((ds, xs) => {
+                 ss.addEventListener("abort", (() => {
+                   xs(ss.reason)
+                 }), {
+                   once: !0
+                 })
+               }))
+             }
+             async add(ss) {
+               let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+               return ds = {
+                 timeout: this.timeout,
+                 throwOnTimeout: this.#ws,
+                 ...ds
+               }, new Promise(((xs, fs) => {
+ ... (62 more added lines; see GitHub link above)
```

#### 1025. `bundles/bloxd.io/main.js` (Changed code · before: `L25526-L25530` → after: `L25207-L25208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25207-L25208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L25207-L25208) · [Before (L25526-L25530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L25526-L25530)

```diff
-             async synchronize(UU, uU) {
-               return this.pQueue.add(UU, {
-                 priority: uU,
-                 throwOnTimeout: !0
-               })
+             async addAll(ss, ds) {
+               return Promise.all(ss.map((async ss => this.add(ss, ds))))
```

#### 1026. `bundles/bloxd.io/main.js` (Changed code · before: `L25532-L25533` → after: `L25210-L25211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25210-L25211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L25210-L25211) · [Before (L25532-L25533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L25532-L25533)

```diff
-             onCurrentUserContextIsUpdating() {
-               this.isCurrentUserContextUpdating || (this.isCurrentUserContextUpdating = !0, qU.h.ao("userContextIsUpdating"))
+             start() {
+               return this.#Ks ? (this.#Ks = !1, this.#es(), this) : this
```

#### 1027. `bundles/bloxd.io/main.js` (Changed code · before: `L25535-L25538` → after: `L25213-L25214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25213-L25214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L25213-L25214) · [Before (L25535-L25538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L25535-L25538)

```diff
-             onCurrentUserContextIsNull() {
-               this.currentUserContextIsSetPromise = new Promise((UU => {
-                 this.onCurrentUserContextIsSet = UU
-               }))
+             pause() {
+               this.#Ks = !0
```

#### 1028. `bundles/bloxd.io/main.js` (Changed code · before: `L25540-L25541` → after: `L25216-L25217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25216-L25217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L25216-L25217) · [Before (L25540-L25541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L25540-L25541)

```diff
-             updateCurrentUserContext(UU) {
-               UU !== this.currentUserContextType && null === UU && this.onCurrentUserContextIsNull(), this.currentUserContextType = UU, this.shouldPublishUpdate = !0
+             clear() {
+               this.#ss = new this.#Es
```

#### 1029. `bundles/bloxd.io/main.js` (Changed code · before: `L25543-L25545` → after: `L25219-L25220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25219-L25220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L25219-L25220) · [Before (L25543-L25545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L25543-L25545)

```diff
-             async setCurrentUserContext(UU, uU, FU) {
-               let tU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-               return this.synchronize((() => this.setCurrentUserContextNow(UU, uU, FU, tU)), WF.SET)
+             async onEmpty() {
+               0 !== this.#ss.size && await this.#Ss("empty")
```

#### 1030. `bundles/bloxd.io/main.js` (Changed code · before: `L25547-L25548` → after: `L25222-L25223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25222-L25223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L25222-L25223) · [Before (L25547-L25548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L25547-L25548)

```diff
-             isOwnCrazyGamesLogin() {
-               return this.isMakingCrazyGamesContext || this.hadCrazyGamesUser
+             async onSizeLessThan(ss) {
+               this.#ss.size < ss || await this.#Ss("next", (() => this.#ss.size < ss))
```

#### 1031. `bundles/bloxd.io/main.js` (Changed code · before: `L25550-L25552` → after: `L25225-L25226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25225-L25226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L25225-L25226) · [Before (L25550-L25552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L25550-L25552)

```diff
-             async logInGuestWithCrazyGames(UU) {
-               await this.currentUserContextIsSetPromise;
-               return await this.synchronize((async () => this.currentUserContextType !== NU.d.ANONYMOUS ? (console.log("CrazyGames login on CrazyGames ignored: the player is", this.currentUserContextType), "ignored") : this.hadCrazyGamesUser ? (console.log("CrazyGames login on Cr … [truncated]
+             async onIdle() {
+               0 === this.#qs && 0 === this.#ss.size || await this.#Ss("idle")
```

#### 1032. `bundles/bloxd.io/main.js` (Changed code · before: `L25554-L25560` → after: `L25228-L25233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25228-L25233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L25228-L25233) · [Before (L25554-L25560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L25554-L25560)

```diff
-             async setCurrentUserContextNow(UU, uU, FU, tU) {
-               let aU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-               console.log("Setting current user context to", UU), this.onCurrentUserContextIsUpdating();
-               return (uU ? this.createUserContext(UU, FU, tU, aU) : this.getOrCreateUserContext(UU, FU, tU)).catch((uU => {
-                 throw console.error(`Failed to set current user context to ${UU}:`, uU.message), FU !== FF.LINK && XU.h.reloadIfScheduled(), this.currentUserContextType === UU ? this.updateCurrentUserContext(null) : this.updateCurrentUserContext(this.currentUserContextType), uU
-               })).then((uU => {
-                 this.updateCurrentUserContext(UU)
+             async #Ss(ss, ds) {
+               return new Promise((xs => {
+                 const fs = () => {
+                   ds && !ds() || (this.off(ss, fs), xs())
+                 };
+                 this.on(ss, fs)
```

#### 1033. `bundles/bloxd.io/main.js` (Changed code · before: `L25563-L25564` → after: `L25236-L25237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25236-L25237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L25236-L25237) · [Before (L25563-L25564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L25563-L25564)

```diff
-             async runLoginJob(UU) {
-               return this.synchronize((() => UU(this.loginJobContexts)), WF.SET)
+             get size() {
+               return this.#ss.size
```

#### 1034. `bundles/bloxd.io/main.js` (Changed code · before: `L25566-L25569` → after: `L25239-L25240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25239-L25240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L25239-L25240) · [Before (L25566-L25569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L25566-L25569)

```diff
-             async loadGuestAtBootStart() {
-               await this.synchronize((async () => {
-                 null === this.tryGetUserContext(NU.d.ANONYMOUS) && await this.createUserContext(NU.d.ANONYMOUS, FF.LOGIN, !1, !1, !0)
-               }), WF.SET)
+             sizeBy(ss) {
+               return this.#ss.filter(ss).length
```

#### 1035. `bundles/bloxd.io/main.js` (Changed code · before: `L25571-L25579` → after: `L25242-L25243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25242-L25243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L25242-L25243) · [Before (L25571-L25579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L25571-L25579)

```diff
-             async signOutToGuest(UU) {
-               let uU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-               await this.synchronize((async () => {
-                 const FU = this.currentAccountId(),
-                   tU = null === FU || FU === UU;
-                 var aU;
-                 if (tU && this.onCurrentUserContextIsUpdating(), uU || (0, lU.d)() !== UU || await (0, TU.t)(), !tU) return console.log("Sign Out pressed on an account the page has since left: keeping the page where it is"), void((null === (aU = this.userContexts.get(NU.d.ANONYMO … [truncated]
-                 await this.setCurrentUserContextNow(NU.d.ANONYMOUS, !0, FF.LOGIN, !1), this.userContexts.get(NU.d.ANONYMOUS).hasLogin() && (await (0, TU.t)(), await this.setCurrentUserContextNow(NU.d.ANONYMOUS, !0, FF.LOGIN, !1))
-               }), WF.SET)
+             get pending() {
+               return this.#qs
```

#### 1036. `bundles/bloxd.io/main.js` (Changed code · before: `L25581-L25583` → after: `L25245-L25246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25245-L25246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L25245-L25246) · [Before (L25581-L25583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L25581-L25583)

```diff
-             signOutReturnsToStoredGuest() {
-               const UU = this.userContexts.get(NU.d.ANONYMOUS);
-               return (null === UU || void 0 === UU ? void 0 : UU.whamm) === (0, lU.d)() && UU.whamm !== this.currentAccountId() && !UU.hasLogin()
+             get isPaused() {
+               return this.#Ks
```

#### 1037. `bundles/bloxd.io/main.js` (Changed code · before: `L25585-L25587` → after: `L25248-L25271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25248-L25271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L25248-L25271) · [Before (L25585-L25587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L25585-L25587)

```diff
-             currentAccountId() {
-               var UU, uU;
-               return null !== (UU = null === (uU = this.userContexts.get(this.currentUserContextType)) || void 0 === uU ? void 0 : uU.whamm) && void 0 !== UU ? UU : null
+           }
+           var Ws = xs(1357),
+             cs = xs.n(Ws),
+             Hs = xs(31),
+             vs = (xs(1389), xs(1395)),
+             Us = xs(1410),
+             Ts = xs(1414),
+             ys = xs(1587),
+             Zs = xs(1607);
+           var Cs = xs(2304),
+             As = xs(1636),
+             zs = xs(1429),
+             as = xs(744),
+             ls = xs(1477),
+             os = xs(2095),
+             ms = xs(1418),
+ ... (8 more added lines; see GitHub link above)
```

#### 1038. `bundles/bloxd.io/main.js` (Changed code · before: `L25589-L25614` → after: `L25273-L25281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25273-L25281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L25273-L25281) · [Before (L25589-L25614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L25589-L25614)

```diff
-             async getCurrentUserContext() {
-               let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-               await this.currentUserContextIsSetPromise;
-               const uU = this.currentUserContextType;
-               null !== uU && (0, dU.e)(uU) && await vF().refresh.refreshIfDue(uU, this.userContexts.get(uU));
-               const FU = async () => {
-                 if (null === this.currentUserContextType) throw new xF;
-                 if ((0, dU.e)(this.currentUserContextType)) return this.userContexts.get(this.currentUserContextType);
-                 if (!UU) {
-                   const UU = this.tryGetUserContext(this.currentUserContextType);
-                   if (UU) return UU
-                 }
-                 return this.onCurrentUserContextIsUpdating(), this.createUserContext(this.currentUserContextType, FF.LOGIN).catch((UU => {
-                   throw console.error("Failed to get current user context:", UU.message), XU.h.reloadIfScheduled(), this.updateCurrentUserContext(null), UU
-                 })).then((UU => (this.updateCurrentUserContext(this.currentUserContextType), UU)))
-               };
- ... (10 more removed lines; see GitHub link above)
+             async post(ss, ds) {
+               let xs, fs = null;
+               try {
+                 xs = await ds(ss, (ds => {
+                   if (fs = this.refusedReplacement(ds, ss), null !== fs) throw ds
+                 }))
+               } catch (Bs) {
+                 if (null === fs) throw Bs;
+                 return await ds(fs, (() => {}))
```

#### 1039. `bundles/bloxd.io/main.js` (Changed code · before: `L25616` → after: `L25283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L25283) · [Before (L25616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L25616)

```diff
-               throw new Error("Failed to get current user context after 3 attempts")
+               return fs = !0 === xs.deleted ? this.deletedReplacement(ss) : null, null === fs ? xs : await ds(fs, (() => {}))
```

#### 1040. `bundles/bloxd.io/main.js` (Changed code · before: `L25618-L25623` → after: `L25285-L25291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25285-L25291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L25285-L25291) · [Before (L25618-L25623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L25618-L25623)

```diff
-             async getEarliestUserContext() {
-               var UU;
-               const uU = this.peekCurrentUserContext();
-               if (null !== uU) return uU;
-               const FU = await this.firstUserContext;
-               return null !== (UU = this.peekCurrentUserContext()) && void 0 !== UU ? UU : FU
+             refusedReplacement(ss, ds) {
+               if (!(ss instanceof Ys.e && 401 === ss.httpCode)) return null;
+               const xs = (0, Ps.f)();
+               if (xs !== ds) return xs;
+               const fs = (0, Ps.q)(ds),
+                 Bs = null === fs ? null : this.freshGuest("refusedRecovery");
+               return null !== Bs && (console.error(`guest_token_fallback: the index refused recovered guest ${fs}'s token, so the page plays as a fresh guest`), (0, ns.h)((0, Ps.i)(Bs))), Bs
```

#### 1041. `bundles/bloxd.io/main.js` (Changed code · before: `L25625-L25626` → after: `L25293-L25297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25293-L25297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L25293-L25297) · [Before (L25625-L25626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L25625-L25626)

```diff
-             peekCurrentUserContext() {
-               return this.isCurrentUserContextUpdating || null === this.currentUserContextType ? null : this.tryGetUserContext(this.currentUserContextType)
+             deletedReplacement(ss) {
+               const ds = (0, Ps.f)();
+               if (ds !== ss) return ds;
+               const xs = "none" === Ps.d.state() ? null : this.freshGuest("deleted");
+               return null !== xs && console.warn(`guest_token_fallback: the page's guest ${(0,Ps.i)(ss)} was deleted, which the app's backup keeps, so the page plays as a fresh guest`), xs
```

#### 1042. `bundles/bloxd.io/main.js` (Changed code · before: `L25628-L25630` → after: `L25299-L25399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25299-L25399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L25299-L25399) · [Before (L25628-L25630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L25628-L25630)

```diff
-             peekCurrentUserContextOwner() {
-               var UU;
-               return this.isCurrentUserContextUpdating || null === this.currentUserContextType ? null : null !== (UU = this.userContexts.get(this.currentUserContextType)) && void 0 !== UU ? UU : null
+             freshGuest(ss) {
+               return this.fellBack.has(ss) ? null : (this.fellBack.add(ss), (0, Ps.H)())
+             }
+           };
+           var ts = xs(2142),
+             hs = xs(1556);
+           let Ds = null;
+           var sj = xs(1495),
+             jj = xs(2003),
+             dj = xs(2150),
+             xj = xs(1989);
+           let fj = null;
+ 
+           function Jj(ss) {
+             return ss instanceof Ys.e && 435 === ss.httpCode ? ss.responseBody : null
+           }
+ ... (85 more added lines; see GitHub link above)
```

#### 1043. `bundles/bloxd.io/main.js` (Changed code · before: `L25632` → after: `L25401-L25418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25401-L25418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L25401-L25418) · [Before (L25632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L25632)

```diff
-             async getOrCreateUserContext(UU, uU) {
+             return await As.NotificationProvider.showAlertPopup({
+               title: xs,
+               confirmText: "general:ok"
+             }).getResult(), null
+           }
+           var rj = xs(2037),
+             Ej = xs(16),
+             qj = xs(836),
+             Nj = xs(2053),
+             Kj = xs(2076),
+             wj = xs(2156),
+             Lj = xs(2180),
+             Vj = xs(2195),
+             Fj = xs(1015);
+           const ij = Nj.e.requests["appCheck.getToken"].timeoutMs;
+ 
+ ... (2 more added lines; see GitHub link above)
```

#### 1044. `bundles/bloxd.io/main.js` (Changed code · before: `L25634-L25639` → after: `L25420-L25439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25420-L25439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L25420-L25439) · [Before (L25634-L25639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L25634-L25639)

```diff
-               let tU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-               return null !== (FU = this.tryGetUserContext(UU)) && void 0 !== FU ? FU : await this.createUserContext(UU, uU, tU)
-             }
-             tryGetUserContext(UU) {
-               const uU = this.userContexts.get(UU);
-               return uU && !((0, dU.e)(UU) ? uU.isPastHardExpiry() : uU.hasExpired()) ? uU : null
+               if (ss instanceof Ys.e) return String(ss.httpCode);
+               if (ss instanceof Kj.b && "timeout" === ss.code) return;
+               return null === (ds = /-?\d{1,12}/.exec(ss instanceof Error ? ss.message : String(ss))) || void 0 === ds ? void 0 : ds[0]
+             }(ds);
+             (0, wj.reportClientError)("app_check", ds, void 0 === xs ? ss : `${ss}_${xs}`)
+           }
+           async function pj(ss) {
+             try {
+               const {
+                 token: ss
+               } = await (0, Vj.b)(ij);
+               return {
+                 method: "appCheck",
+                 token: ss
+               }
+             } catch (ds) {
+ ... (4 more added lines; see GitHub link above)
```

#### 1045. `bundles/bloxd.io/main.js` (Changed code · before: `L25641-L25888` → after: `L25441-L25448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25441-L25448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L25441-L25448) · [Before (L25641-L25888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L25641-L25888)

```diff
-             async createUserContext(UU, uU) {
-               let FU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-                 tU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-                 aU = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-               if (uU === FF.LINK && UU === this.currentUserContextType) throw new Error(`Cannot link to the same user context type: ${UU}`);
-               if ((0, dU.e)(UU)) throw new Error(`${UU} logs in only through GameAccountLogin`);
-               const gU = () => {
-                   switch (uU) {
-                     case FF.LOGIN:
-                       return this.getOrCreateUserContext(NU.d.ANONYMOUS, uU);
-                     case FF.LINK:
-                       return this.getOrCreateUserContext(this.currentUserContextType, uU)
-                   }
-                 },
-                 nU = UU === NU.d.CRAZY_GAMES;
-               return nU && (this.isMakingCrazyGamesContext = !0), await (async () => {
- ... (232 more removed lines; see GitHub link above)
+           }
+           async function uj(ss) {
+             let ds = null;
+             const xs = () => (null === ds && ((0, hs.i)("appCheck_b"), ds = async function() {
+                 try {
+                   return {
+                     method: "b",
+                     token: await vs.b.getRecaptchaToken()
```

#### 1046. `bundles/bloxd.io/main.js` (Changed code · before: `L25890-L25891` → after: `L25450-L25451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25450-L25451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L25450-L25451) · [Before (L25890-L25891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L25890-L25891)

```diff
-                   default:
-                     throw new Error(`Unknown user context type: ${UU}`)
+                 } catch (ss) {
+                   return console.error("Failed to get token via method B:", ss), null
```

#### 1047. `bundles/bloxd.io/main.js` (Changed code · before: `L25893-L25899` → after: `L25453-L25484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25453-L25484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L25453-L25484) · [Before (L25893-L25899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L25893-L25899)

```diff
-               })().finally((() => {
-                 nU && (this.isMakingCrazyGamesContext = !1)
-               })).then((uU => (this.userContexts.set(UU, uU), cU.g.setItem("recentlyPlayedGames", uU.getRecentlyPlayedGames()), this.onFirstUserContext(uU), uU))).catch((uU => {
-                 throw this.userContexts.delete(UU), new Error(`Failed to create ${UU} user context: ${uU.message}`, {
-                   cause: uU
-                 })
-               }))
+               }()), ds),
+               fs = {
+                 reason: null
+               },
+               Bs = pj(fs),
+               Gs = await Promise.race([Bs, (0, as.Z)(2500).then((() => "tooSlow"))]),
+               Ys = "tooSlow" === Gs ? await (Xs = [Bs, xs()], new Promise((ss => {
+                 let ds = Xs.length;
+                 for (const xs of Xs) xs.then((xs => {
+                   ds--, null === xs && 0 !== ds || ss(xs)
+                 }))
+               }))) : Gs;
+             var Xs;
+             const rs = fs.reason;
+             let Es = !1;
+             if ("appCheck" === (null === Ys || void 0 === Ys ? void 0 : Ys.method)) {
+ ... (16 more added lines; see GitHub link above)
```

#### 1048. `bundles/bloxd.io/main.js` (Changed code · before: `L25901` → after: `L25486-L25515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25486-L25515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L25486-L25515) · [Before (L25901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L25901)

```diff
-           };
+             const qs = "b" === (null === Ys || void 0 === Ys ? void 0 : Ys.method) ? Ys : await xs();
+             if (null === qs) throw new Error("No anti-bot token, as App Check and method B both failed");
+             const Ns = await gj({
+               b: qs.token
+             }, ss);
+             return (0, Lj.p)(`appCheck_b_${Es?"refused":null!==rs&&void 0!==rs?rs:"late"}`), Ns
+           }
+           async function gj(ss, ds) {
+             const {
+               trafficCode: xs
+             } = await xx(`${zs.clientSideServerUrls.indexUrl}/index/traffic-code`, {
+               x: ss
+             }, {
+               retries: 0
+             }, ds, {
+               [Ys.U]: Fj.r.client
+ ... (14 more added lines; see GitHub link above)
```

#### 1049. `bundles/bloxd.io/main.js` (Changed code · before: `L25903-L25904` → after: `L25517-L25553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25517-L25553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L25517-L25553) · [Before (L25903-L25904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L25903-L25904)

```diff
-           function vF() {
-             return qF ??= new wu((UU => CF.runLoginJob(UU)), Nu.appBridge, ru.b), qF
+           function Zj(ss, ds) {
+             (0, Hj.reportClientAnalyticsEvent)({
+               type: "milestone",
+               milestone: "traffic_check_state",
+               durationMs: (0, vj.b)(ds, Wj._),
+               elementValue: ss,
+               ...(0, cj.c)()
+             })
+           }(0, hs.A)((ss => {
+             let {
+               trigger: ds,
+               outcome: xs,
+               joinWaited: fs,
+               durationMs: Bs,
+               frames: Gs
+             } = ss;
+ ... (21 more added lines; see GitHub link above)
```

#### 1050. `bundles/bloxd.io/main.js` (Changed code · before: `L25906-L25910` → after: `L25555-L25569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25555-L25569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L25555-L25569) · [Before (L25906-L25910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L25906-L25910)

```diff
-           const iF = "mobileIos" === fU.siteUsed;
-           ! function() {
-             if (!(0, OU.isMobileApp)()) return;
-             const UU = qU.h.subscribe("userContextUpdated", (uU => {
-               null !== uU.type && (qU.h.unsubscribe(UU), console.log(`Boot login: ${uU.type}, set ${Math.round(performance.now())} ms after page start`))
+ 
+           function Qj(ss) {
+             ss.then((() => {
+               Ij("discord_login", performance.now(), "discord_login_ok")
+             }), (ss => {
+               Ij("discord_login", performance.now(), function(ss) {
+                 switch ((0, oj.u)(ss)) {
+                   case "sign_in_closed":
+                     return "discord_login_closed";
+                   case "server":
+                     return "discord_login_server";
+                   default:
+                     return "discord_login_failed"
+                 }
+               }(ss))
```

#### 1051. `bundles/bloxd.io/main.js` (Changed code · before: `L25912-L25948` → after: `L25571-L25614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25571-L25614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L25571-L25614) · [Before (L25912-L25948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L25912-L25948)

```diff
-           }(), async function() {
-             var UU, uU, FU, tU, aU;
-             (function(UU) {
-               if (null !== VU || UU || (0, OU.isMobileApp)() || (0, fU.isDiscordClient)() || !(0, JU.j)()) return;
-               const uU = (0, TU.g)((0, TU.o)());
-               if (null === uU) return;
-               const FU = new AbortController,
-                 tU = {
-                   cData: uU,
-                   stop: FU,
-                   token: SU.l.whenTurnstileLoaded().then((() => SU.l.getTurnstileToken(uU, "boot", FU.signal))).then((UU => (tU.issuedAt = Date.now(), UU))),
-                   issuedAt: null,
-                   timedOut: !1
-                 };
-               tU.token.catch((UU => {
-                 tU.timedOut = (0, SU.g)(UU)
- ... (21 more removed lines; see GitHub link above)
+           }
+           async function kj(ss, ds) {
+             const xs = await Zs.l.discordActivity(),
+               fs = xs.getCachedAccessToken();
+             if (null !== fs) return {
+               accessToken: fs,
+               preferDiscordName: null
+             };
+             const {
+               accessToken: Bs,
+               displayName: Gs,
+               doesAccountExist: Ys
+             } = await cs()((async () => {
+               const fs = performance.now(),
+                 Bs = await xs.askDiscordUserForAuthorization().catch((ss => {
+                   ! function(ss) {
+ ... (28 more added lines; see GitHub link above)
```

#### 1052. `bundles/bloxd.io/main.js` (Changed code · before: `L25950-L25951` → after: `L25616-L25625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25616-L25625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L25616-L25625) · [Before (L25950-L25951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L25950-L25951)

```diff
-             else {
-               (await jU.i.discord()).hasCurrentUser() && gU.push(NU.d.DISCORD)
+             let Xs = null;
+             if (!Ys) {
+               const ss = As.NotificationProvider.showPromptPopup({
+                 title: "homePage:discordNamePopupTitle",
+                 confirmText: (0, sj.r)(Gs),
+                 confirmTooltip: "homePage:discordNamePopupConfirmTooltip",
+                 cancelText: "homePage:discordNamePopupCancelText",
+                 cancelTooltip: "homePage:discordNamePopupCancelTooltip"
+               });
+               Xs = !0 === await ss.getResult()
```

#### 1053. `bundles/bloxd.io/main.js` (Changed code · before: `L25953-L25961` → after: `L25627-L25629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25627-L25629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L25627-L25629) · [Before (L25953-L25961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L25953-L25961)

```diff
-             const AU = await jU.i.msn();
-             null !== (null !== (aU = await (null === AU || void 0 === AU ? void 0 : AU.getSignedInUser())) && void 0 !== aU ? aU : null) && gU.push(NU.d.MSN);
-             iF && (0 === gU.length && await Nu.appBridge.ready, hu.b.markHomepageLoadEnd());
-             for (const NU of gU) try {
-               return await CF.setCurrentUserContext(NU, !0, FF.LOGIN), void CF.getCurrentUserContext().then((UU => vF().silentLink.attempt(UU))).catch((UU => {
-                 console.error("Failed to link the game account silently:", UU)
-               }))
-             } catch (oU) {
-               console.error(`Failed to set initial user context to ${NU}:`, oU)
+             return {
+               accessToken: Bs,
+               preferDiscordName: Xs
```

#### 1054. `bundles/bloxd.io/main.js` (Changed code · before: `L25974-L25982` → after: `L25632-L25642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25632-L25642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L25632-L25642) · [Before (L25974-L25982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L25974-L25982)

```diff
-           const hF = new Promise((UU => {
-             qU.h.Mq("updateBloxd", (() => {
-               UU()
-             }))
-           }));
- 
-           function EF() {
-             return null === fU.subsiteUsed ? {} : {
-               [pU.N]: fU.subsiteUsed
+           var Pj = xs(2243),
+             nj = xs(2249),
+             Mj = xs(2259),
+             tj = xs(2291),
+             hj = xs(2300),
+             Dj = xs(2294);
+           class sd {
+             constructor(ss, ds, xs) {
+               this.bridge = ss, this.appVersionPolicySettled = ds, this.logInLate = xs, this.er = null, ss.on("gameCenter.signedIn", (ds => {
+                 (0, Dj.e)("gameCenter", ds), this.logInOnHomepage(new nj.e(ss, ds))
+               }))
```

#### 1055. `bundles/bloxd.io/main.js` (Changed code · before: `L25984-L26004` → after: `L25644-L25648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25644-L25648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L25644-L25648) · [Before (L25984-L26004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L25984-L26004)

```diff
-           }
-           async function yF(UU) {
-             let {
-               atBootStart: uU = !1,
-               trafficCodeWaitsForLogin: FU = !1,
-               canPrompt: aU = !0
-             } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-             const gU = await (0, TU.x)(),
-               pU = oF.getMetricsCookies(),
-               dU = UU => {
-                 const uU = cU.c.getItem(UU);
-                 return (0, cU.r)(uU) ? uU : pU[UU.replaceAll("_", "").replace("Secure-", "")]
-               },
-               AU = {
-                 "3PAPISID": dU("__Secure-3PAPISID"),
-                 "1PAPISID": dU("__Secure-1PAPISID"),
- ... (5 more removed lines; see GitHub link above)
+             async logInOnHomepage(ss) {
+               if (await this.appVersionPolicySettled, (0, Mj.c)()) return void await this.logIn(ss);
+               if (console.log("Holding a late Game Center sign-in until the homepage"), null !== this.er) return void(this.er.latest = ss);
+               const ds = {
+                 latest: ss
```

#### 1056. `bundles/bloxd.io/main.js` (Changed code · before: `L26006-L26045` → after: `L25650-L25652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25650-L25652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L25650-L25652) · [Before (L26006-L26045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L26006-L26045)

```diff
-             AU["3PSIDMCSP"] === pU["3PSIDMCSP"] && (AU["3PSIDMCSP"] = (0, tU.c)((0, QU.l)(nU.c))), (0, TU.C)(AU["3PSIDMC"], {
-               fromRecovery: !1
-             }), uU || hu.b.markHomepageLoadEnd(), sF && (await hF, sF = !1), qU.h.unsubscribe(GF);
-             const WU = await au((() => mU.post(AU["3PSIDMC"], ((UU, FU) => (AU["3PSIDMC"] = UU, HF(`${IU.clientSideServerUrls.indexUrl}/index/metrics/cookies`, {}, {
-                 retries: uU ? 0 : 3,
-                 onFailedAttempt: FU
-               }, AU, EF()))))), (() => {
-                 AU["3PSIDMC"] = (0, TU.E)()
-               }), aU).catch((UU => {
-                 throw console.error("Bad response from the server when trying to flush cookie metrics:", UU), new Error("Failed to flush cookie metrics")
-               })),
-               {
-                 name: KU,
-                 cosmetics: xU,
-                 ranks: LU,
-                 availableUserContextTypes: eU,
- ... (24 more removed lines; see GitHub link above)
+               this.er = ds, (0, Mj.d)((() => {
+                 this.er = null, this.logIn(ds.latest)
+               }))
```

#### 1057. `bundles/bloxd.io/main.js` (Changed code · before: `L26047-L26052` → after: `L25654-L25666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25654-L25666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L25654-L25666) · [Before (L26047-L26052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L26047-L26052)

```diff
-           }
-           class SF extends Bu.d {
-             constructor(UU, uU) {
-               var FU;
-               let tU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-               tU.forceSignOut && eF[UU](), tU.showPopup && 0 === zF && jF(UU, uU), super(`Failed to log in with ${UU}: ${uU}`, null !== (FU = tU.failure) && void 0 !== FU ? FU : "failed", uU, tU.providerCode)
+             async logIn(ss) {
+               const ds = this.dropReason(ss.accountId);
+               if (null === ds) {
+                 try {
+                   await ss.renewIfStale()
+                 } catch (xs) {
+                   return void console.warn("Dropping a late Game Center sign-in: no fresh identity for its player:", xs)
+                 }
+                 await this.logInLate(ss)
+               } else console.log(`Dropping a late Game Center sign-in: ${ds}`)
+             }
+             dropReason(ss) {
+               return (0, Pj.m)(this.bridge, rs.c.GAME_CENTER) ? null !== Ej.c.get("appUpdateStoreUrl") ? "the app must update first" : (0, hj.h)(ss) ? "the player kept playing as a guest" : null !== Ej.c.get("gameAccountSwitchPrompt") ? "the player is already asked to switch acco … [truncated]
```

#### 1058. `bundles/bloxd.io/main.js` (Changed code · before: `L26056-L26061` → after: `L25674-L25675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25674-L25675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L25674-L25675) · [Before (L26056-L26061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L26056-L26061)

```diff
-           function ZF(UU, uU, FU, tU) {
-             var aU;
-             if (tU === FF.LINK && FU.type === NU.d.ANONYMOUS && "linkedElsewhere" === (null === (aU = (0, Iu.x)(uU)) || void 0 === aU ? void 0 : aU.errorCode)) throw new SF(UU, "its login is on another account", {
-               forceSignOut: !(0, dU.e)(UU),
-               failure: "linkedElsewhere"
-             })
+           function dd(ss) {
+             return ss.currentType() === rs.c.ANONYMOUS && (0, Mj.c)()
```

#### 1059. `bundles/bloxd.io/main.js` (Changed code · before: `L26063-L26075` → after: `L25677-L25689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25677-L25689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L25677-L25689) · [Before (L26063-L26075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L26063-L26075)

```diff
- 
-           function jF(UU, uU) {
-             const FU = NU.e[UU];
-             rU.NotificationProvider.showAlertPopup({
-               title: "auth:loginFailed",
-               subtitle: uU,
-               confirmText: "general:ok",
-               textOpts: {
-                 title: {
-                   authProvider: FU
-                 },
-                 subtitle: {
-                   authProvider: FU
+           class xd {
+             constructor(ss, ds, xs) {
+               this.runLoginJob = ss, this.bridge = ds, this.appVersionPolicySettled = xs, this.refresh = void 0, this.silentLink = void 0, this.refresh = new Mj.b(ds, {
+                 runLoginJob: ss,
+                 postRefresh: (ss, ds, xs, fs) => this.logInInQueue((xs => xs.logIn(ss, ds, {
+                   onlyExisting: !0
+                 })), {
+                   showUpdating: !1,
+                   shouldProceed: fs,
+                   sameAccountAs: xs
+                 }),
+                 signOut: ss => {
+                   this.signOut(ss)
```

#### 1060. `bundles/bloxd.io/main.js` (Changed code · before: `L26078-L26093` → after: `L25724-L25858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25724-L25858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L25724-L25858) · [Before (L26078-L26093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L26078-L26093)

```diff
-             })
-           }
-           async function QF(UU, uU, FU, tU) {
-             let aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
-             const gU = (0, dU.e)(UU);
-             let pU = null;
-             const nU = await au((() => HF(`${IU.clientSideServerUrls.indexUrl}${bF[UU]}`, (async () => ({
-               ...await uU.loginFields().catch((UU => {
-                 throw pU = new(yU().AbortError)(UU instanceof Error ? UU : String(UU)), pU
-               })),
-               onlyLink: tU === FF.LINK,
-               ...aU
-             })), {
-               retries: 3,
-               onFailedAttempt: uU => {
-                 if (UU === NU.d.GAME_CENTER && (0, Iu.q)(uU)) throw uU
+             }
+             async logInFromPlayerAction(ss, ds) {
+               const xs = Pj.e[ss];
+               if (await this.appVersionPolicySettled, !(0, Pj.m)(this.bridge, ss)) throw new Aj.l("unavailable");
+               await this.logInInQueue((async fs => {
+                 const Bs = await this.bridge.request(`${xs}.signIn`, {});
+                 if ((0, Dj.e)(xs, Bs), "reason" in Bs) throw new Aj.l(Bs.reason);
+                 const Gs = (0, nj.i)(this.bridge, Bs);
+                 if (ds) try {
+                   return await fs.link(ss, Gs)
+                 } catch (Xs) {
+                   throw "linkedElsewhere" === (0, oj.u)(Xs) && (0, hj.l)(Gs.accountId, !1), Xs
+                 }
+                 const Ys = await fs.logIn(ss, Gs, {
+                   confirmSwitch: !0
+                 });
+ ... (119 more added lines; see GitHub link above)
```

#### 1061. `bundles/bloxd.io/main.js` (Changed code · before: `L26095-L26101` → after: `L25860-L25869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25860-L25869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L25860-L25869) · [Before (L26095-L26101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L26095-L26101)

```diff
-             }, FU.getMetricsCookies(), EF())), (() => {
-               if (UU !== NU.d.GAME_CENTER) throw eF[UU](), new Bu.c(UU)
-             })).catch((uU => {
-               var aU;
-               if (ZF(UU, uU, FU, tU), gU || uU === (null === (aU = pU) || void 0 === aU ? void 0 : aU.originalError) || uU instanceof Bu.d) throw uU;
-               return console.error(`Bad response from the server when trying to login with ${UU} Firebase:`, uU), {
-                 error: (0, Iu.u)(uU, `An error occurred on ${UU} login! Please report on discord what steps you took to get this error message.`)
+             }({
+               isOwnCrazyGamesLogin: () => ds.isOwnCrazyGamesLogin(),
+               logInGuestWithCrazyGames: ss => ds.logInGuestWithCrazyGames(ss),
+               isOnHomepage: Mj.c,
+               whenOnHomepage: Mj.d,
+               reportLoggedIn: () => {
+                 (0, Bd.reportAnalyticsClick)({
+                   id: "auth.login_done",
+                   value: Gd
+                 })
```

#### 1062. `bundles/bloxd.io/main.js` (Changed code · before: `L26103-L26110` → after: `L25871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L25871) · [Before (L26103-L26110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L26103-L26110)

```diff
-             }));
-             if (nU.error && gU) throw new Iu.g(`The index server refused the ${UU} credential: ${nU.error}`);
-             if (nU.error) throw new SF(UU, nU.error, {
-               forceSignOut: nU.signOutRequired || tU === FF.LINK,
-               showPopup: !0,
-               failure: "server"
-             });
-             return nU
+             }))
```

#### 1063. `bundles/bloxd.io/main.js` (Changed code · before: `L26112-L26140` → after: `L25873-L25878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25873-L25878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L25873-L25878) · [Before (L26112-L26140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L26112-L26140)

```diff
-           async function rF(UU, uU, FU, tU) {
-             let aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
-             const {
-               anonymizedAccountInfo: gU,
-               name: pU,
-               cosmetics: nU,
-               availableUserContextTypes: dU,
-               "3PSIDMCPP": AU,
-               whamm: WU,
-               ranks: KU,
-               superRankInfo: xU,
-               ranksMayChange: LU,
-               ownedCosmeticPacks: eU,
-               dailyDrop: bU,
-               newPlayerDeal: qU,
-               newPlayerDealNotNew: CU,
- ... (13 more removed lines; see GitHub link above)
+           let Xd = function(ss) {
+             return ss[ss.LOGIN = 0] = "LOGIN", ss[ss.LINK = 1] = "LINK", ss
+           }({});
+           let rd = null;
+           async function Ed() {
+             return vs.b.getRecaptchaToken().catch((ss => (console.error("Failed to get token via method B:", ss), null)))
```

#### 1064. `bundles/bloxd.io/main.js` (Changed code · before: `L26143-L26147` → after: `L25881-L25894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25881-L25894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L25881-L25894) · [Before (L26143-L26147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L26143-L26147)

```diff
-             const FU = (UU, uU) => {
-                 var FU;
-                 return new Bu.d(String(null !== (FU = null === uU || void 0 === uU ? void 0 : uU.message) && void 0 !== FU ? FU : uU), "failed", void 0, (0, Bu.h)(UU, uU), {
-                   cause: uU
-                 })
+             const xs = ss.getMetricsCookies();
+             if ((0, hs.i)("pending"), await rj.appBridge.ready, Wd && ss.usesAppCheck() && await (rd ??= new Promise((ss => {
+                 const ds = setTimeout(ss, 6e3);
+                 Cj.b.then((() => {
+                   clearTimeout(ds), ss()
+                 }))
+               })), rd), ss.usesAppCheck()) return (0, hs.i)("appCheck"), uj(xs);
+             vs.b.preload();
+             const fs = {
+                 x: {
+                   a: null,
+                   b: null,
+                   w: null
+                 }
```

#### 1065. `bundles/bloxd.io/main.js` (Changed code · before: `L26149-L26162` → after: `L25896-L25906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25896-L25906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L25896-L25906) · [Before (L26149-L26162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L26149-L26162)

```diff
-               tU = null !== await UU.getCurrentUser().catch((UU => {
-                 throw FU("user", UU)
-               })) ? "token" : await async function(UU) {
-                 try {
-                   return null !== await UU.signInWithPopup() ? "token" : "no_user"
-                 } catch (uU) {
-                   if ((0, Bu.o)(uU)) return console.log("CrazyGames says the player is logged in already: asking for their token"), "already";
-                   const UU = (0, Bu.A)(uU);
-                   throw new SF(NU.d.CRAZY_GAMES, null !== UU ? uU.message : "Unknown error. Please report on Discord what steps you took to get this error message.", {
-                     forceSignOut: !0,
-                     showPopup: null === UU,
-                     failure: null !== UU && void 0 !== UU ? UU : "failed",
-                     providerCode: (0, Bu.h)("prompt", uU)
-                   })
+               Bs = (0, Us.k)();
+             if (Bs) {
+               (0, hs.i)("a");
+               const xs = function(ss) {
+                 const ds = Ds;
+                 if (Ds = null, null === ds) return null;
+                 if (ds.cData !== ss) return ds.stop.abort(), null;
+                 if (ds.timedOut) return null;
+                 if (null !== ds.issuedAt) {
+                   const ss = Date.now() - ds.issuedAt;
+                   if (ss < 0 || ss > 24e4) return null
```

#### 1066. `bundles/bloxd.io/main.js` (Changed code · before: `L26164-L26181` → after: `L25908-L25917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25908-L25917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L25908-L25917) · [Before (L26164-L26181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L26164-L26181)

```diff
-               }(UU);
-             "token" === tU && uU();
-             const aU = await UU.getCurrentUserToken().catch((UU => {
-               throw FU(tU, UU)
-             }));
-             if (!aU) throw new SF(NU.d.CRAZY_GAMES, "No CrazyGames token", {
-               providerCode: (0, Bu.h)(tU, {
-                 code: Bu.g
-               })
-             });
-             return "already" === tU && uU(), aU
-           }
-           async function kF(UU) {
-             const uU = await jU.i.msn();
-             if (null === uU) throw Error("MSN Play SDK is not available.");
-             const FU = await uU.getSignedInUser();
- ... (2 more removed lines; see GitHub link above)
+                 return ds.token
+               }(ss.whamm);
+               fs.x.a = await (null !== xs && void 0 !== xs ? xs : Ts.m.whenTurnstileLoaded().then((() => Ts.m.getTurnstileToken(ss.whamm, ds)))).catch((ss => (console.error("Failed to get token via method A:", ss), (0, Ts.f)(ss) || (0, Us.l)(), null)))
+             }
+             var Gs, Xs;
+             null !== fs.x.a ? fs.x.w = null !== (Gs = null === (Xs = (0, ys.d)()) || void 0 === Xs ? void 0 : Xs.id) && void 0 !== Gs ? Gs : null : ((0, hs.i)(Bs ? "a_b" : "b"), fs.x.b = await Ed());
+             const rs = null !== fs.x.a ? "a" : Bs ? "a_b" : "b";
+             for (const Ys in fs.x)(0, as.P)(fs.x[Ys]) && delete fs.x[Ys];
+             if (0 === Object.keys(fs.x).length) throw new ej.c("No anti-bot token, as both methods failed");
+             let Es;
```

#### 1067. `bundles/bloxd.io/main.js` (Changed code · before: `L26183` → after: `L25919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L25919) · [Before (L26183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L26183)

```diff
-               return await uU.signIn()
+               Es = await gj(fs.x, xs)
```

#### 1068. `bundles/bloxd.io/main.js` (Changed code · before: `L26186-L26190` → after: `L25979-L26069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R25979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L25979-L26069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L25979-L26069) · [Before (L26186-L26190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L26186-L26190)

```diff
-               const UU = "SERVICE_REQUEST_FAILED" === (null === aU || void 0 === aU ? void 0 : aU.code);
-               throw new SF(NU.d.MSN, UU ? "MSN Play couldn't sign you in. Please try again later." : String(null !== (tU = null === aU || void 0 === aU ? void 0 : aU.message) && void 0 !== tU ? tU : aU), {
-                 showPopup: UU,
-                 failure: void 0 === (null === aU || void 0 === aU ? void 0 : aU.code) ? "sign_in_closed" : "failed"
-               })
+               const fs = this.getCacheKey(ss);
+               let Bs = null !== (xs = this.cache[fs]) && void 0 !== xs ? xs : null;
+               if (null === Bs) {
+                 const xs = Nd.create(ss, ds);
+                 Bs = xs, this.cache[fs] = xs, xs.getTrafficCode().then((() => {
+                   this.onCacheUpdated()
+                 }), (() => {
+                   this.cache[fs] === xs && delete this.cache[fs]
+                 }))
+               }
+               return await Bs.doOneTimeCleanupIfStale((() => {
+                 delete this.cache[fs], this.onCacheUpdated()
+               })), this.cache[fs] !== Bs ? this.getTrafficCode(ss, "refetch") : await Bs.getTrafficCode()
+             }
+             getCacheKey(ss) {
+               return null === ss.whamm ? null : (0, Us.n)(ss.whamm, ss.type)
+ ... (75 more added lines; see GitHub link above)
```

#### 1069. `bundles/bloxd.io/main.js` (Changed code · before: `L26192-L26216` → after: `L26071-L26127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26071-L26127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L26071-L26127) · [Before (L26192-L26216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L26192-L26216)

```diff
-           }
-           async function BF(UU, uU, FU, tU) {
-             const aU = NU.e[UU],
-               gU = tU.getMetricsCookies(),
-               {
-                 availableUserContextTypes: pU,
-                 error: nU
-               } = await HF(`${IU.clientSideServerUrls.indexUrl}${uU}`, FU, {
-                 retries: 3
-               }, gU).catch((UU => (console.error(`Bad response from the server when trying to get ${aU} context:`, UU), {
-                 error: `An error occurred when logging in with ${aU}! Please report on discord what steps you took to get this error message.`
-               })));
-             if (nU) throw new SF(UU, nU, {
-               showPopup: !0,
-               failure: "server"
-             });
- ... (9 more removed lines; see GitHub link above)
+             publishUpdateIfCurrent() {
+               Sd.getCurrentUserContext().then((ss => {
+                 ss === this && Os.k.EE("userContextUpdated", ss)
+               })).catch((ss => {
+                 console.warn("Failed to get user context to publish its update", ss)
+               }))
+             }
+             getMetricsCookies() {
+               return {
+                 ...this.metricsCookies
+               }
+             }
+             usesAppCheck() {
+               return qj.b && this.appTrafficCodeOn && rj.appBridge.supports("appCheck")
+             }
+             hasTriedAppAttestation() {
+ ... (41 more added lines; see GitHub link above)
```

#### 1070. `bundles/bloxd.io/main.js` (Changed code · before: `L26218-L26247` → after: `L26129-L26190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26129-L26190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L26129-L26190) · [Before (L26218-L26247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L26218-L26247)

```diff
-                 availableUserContextTypes: KU,
-                 "3PSIDMCPP": xU,
-                 whamm: LU,
-                 error: eU,
-                 superRankInfo: bU,
-                 ranksMayChange: qU,
-                 ownedCosmeticPacks: CU,
-                 dailyDrop: vU,
-                 newPlayerDeal: iU,
-                 newPlayerDealNotNew: sU,
-                 gifting: GU,
-                 personalWorldLobbyName: PU,
-                 recentlyPlayedGames: hU,
-                 totalPlayMinutes: EU,
-                 webGpuLosses: yU,
-                 countryCode: cU
- ... (14 more removed lines; see GitHub link above)
+                 superRankInfo: xs
+               } = ss;
+               Gs()(ds, this.ranks) && Gs()(xs, this._superRankInfo) || (this.ranks = ds, this._superRankInfo = xs, this.publishUpdateIfCurrent())
+             }
+             playerHasRank(ss) {
+               return this.ranks.includes(ss)
+             }
+             getOwnedCosmeticPacks() {
+               return this._ownedCosmeticPacks
+             }
+             addOwnedCosmeticPack(ss) {
+               this._ownedCosmeticPacks.includes(ss) || (this._ownedCosmeticPacks = [...this._ownedCosmeticPacks, ss], this.publishUpdateIfCurrent())
+             }
+             get dailyDrop() {
+               return this._dailyDrop
+             }
+ ... (46 more added lines; see GitHub link above)
```

#### 1071. `bundles/bloxd.io/main.js` (Changed code · before: `L26249-L26251` → after: `L26192-L26208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26192-L26208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L26192-L26208) · [Before (L26249-L26251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L26249-L26251)

```diff
- 
-           function XF() {
-             if ((0, fU.isDiscordClient)()) throw new Error("Can't sign in anonymously from within the Discord client.")
+           const Fd = new Vd(null, null, null, {}, [], {
+             "3PAPISID": "N/A",
+             "1PAPISID": "N/A",
+             "3PSID": "N/A",
+             "1PSID": "N/A",
+             "3PSIDMC": "N/A",
+             "3PSIDMCPP": "N/A",
+             "3PSIDMCSP": "N/A"
+           }, null, [], !1, null, [], null, null, [], 0, Ns.f, !1, !1, null, !1);
+           var id = function(ss) {
+             return ss[ss.GET = 0] = "GET", ss[ss.SET = 1] = "SET", ss
+           }(id || {});
+           const Od = "CurrentUserContextIsNullError";
+           class pd extends Error {
+             constructor() {
+               super("Current user context is null"), this.name = Od
+ ... (1 more added lines; see GitHub link above)
```

#### 1072. `bundles/bloxd.io/main.js` (Changed code · before: `L26255` → after: `L26212-L26216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26212-L26216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L26212-L26216) · [Before (L26255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L26255)

```diff
-             return XF(), CF.setCurrentUserContext(NU.d.ANONYMOUS, UU, FF.LOGIN).catch(lF)
+             Zs.l.firebase().then((ds => null === ds || void 0 === ds ? void 0 : ds.signOut(ss))).catch((ss => {
+               console.error("Failed to sign out of Firebase:", ss), (0, bj.Zw)(new Error("Failed to sign out of Firebase"), {
+                 cause: String(ss)
+               })
+             }))
```

#### 1073. `bundles/bloxd.io/main.js` (Changed code · before: `L26257-L26266` → after: `L26218-L26239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26218-L26239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L26218-L26239) · [Before (L26257-L26266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L26257-L26266)

```diff
- 
-           function fF(UU) {
-             let {
-               keepGameAccounts: uU
-             } = UU;
-             for (const [tU, aU] of Object.entries(eF))
-               if (!uU || !(0, dU.e)(tU)) try {
-                 aU()
-               } catch (FU) {
-                 console.error("Failed to sign out of external auth provider:", FU)
+           const gd = {
+               [rs.c.GOOGLE]: () => {
+                 ud(rs.c.GOOGLE)
+               },
+               [rs.c.DISCORD]: () => {
+                 Zs.l.discord().then((ss => {
+                   null !== ss && ss.signOut()
+                 }))
+               },
+               [rs.c.CRAZY_GAMES]: () => {},
+               [rs.c.APPLE]: () => {
+                 ud(rs.c.APPLE)
+               },
+               [rs.c.MICROSOFT]: () => {
+                 ud(rs.c.MICROSOFT)
+               },
+ ... (6 more added lines; see GitHub link above)
```

#### 1074. `bundles/bloxd.io/main.js` (Changed code · before: `L26268-L26282` → after: `L26241-L26247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26241-L26247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L26241-L26247) · [Before (L26268-L26282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L26268-L26282)

```diff
-           }
- 
-           function lF(UU) {
-             console.error("Failed to set current user context to anonymous:", UU.message), XU.h.isReloading || qU.h.ao("unrecoverableError", "Can't connect to Bloxd!\n\nThis might be the server restarting.\n\nIf this happens repeatedly, please report on Discord what steps you too … [truncated]
-           }
-           let OF = function(UU) {
-             return UU[UU.json = 0] = "json", UU[UU.blob = 1] = "blob", UU
-           }({});
-           async function TF(UU, uU, tU, aU, gU) {
-             let nU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
-               NU = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : {};
-             const dU = {
-               randomize: !0,
-               maxTimeout: 3e4,
-               ...tU
+             },
+             ed = {
+               [rs.c.GOOGLE]: "/index/google/login",
+               [rs.c.APPLE]: "/index/apple/login",
+               [rs.c.MICROSOFT]: "/index/microsoft/login",
+               [rs.c.GAME_CENTER]: "/index/game-center/login",
+               [rs.c.PLAY_GAMES]: "/index/play-games/login"
```

#### 1075. `bundles/bloxd.io/main.js` (Changed code · before: `L26284-L26300` → after: `L26249-L26287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26249-L26287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L26249-L26287) · [Before (L26284-L26300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L26284-L26300)

```diff
-             let AU = !1;
-             const oU = !nU,
-               WU = new uu.e,
-               KU = await yU()((async () => {
-                 nU || (nU = await CF.getCurrentUserContext(AU).then((UU => UU.getMetricsCookies())), AU = !1);
-                 const dU = async () => {
-                   const UU = "function" === typeof uU ? await uU() : uU;
-                   return UU && Object.entries(UU).length > 0 ? {
-                     metricsCookies: nU,
-                     contents: UU
-                   } : {
-                     metricsCookies: nU
-                   }
-                 };
-                 let KU;
-                 if (aU === OF.json) KU = async () => (0, DU.e)(UU, await dU(), NU, tU);
- ... (1 more removed lines; see GitHub link above)
+           let Rd = null;
+           const Sd = new class {
+             constructor() {
+               this.currentUserContextIsSetPromise = void 0, this.onCurrentUserContextIsSet = void 0, this.currentUserContextType = null, this.userContexts = new Map, this.isCurrentUserContextUpdating = !1, this.isMakingCrazyGamesContext = !1, this.hadCrazyGamesUser = !1, this.sho … [truncated]
+                 this.onFirstUserContext = ss
+               })), this.pQueue = new bs({
+                 concurrency: 1,
+                 timeout: void 0
+               }).on("next", (() => {
+                 if (0 === this.pQueue.sizeBy({
+                     priority: id.SET
+                   }) && this.shouldPublishUpdate) {
+                   var ss, ds;
+                   const xs = null !== (ss = this.userContexts.get(this.currentUserContextType)) && void 0 !== ss ? ss : Fd;
+                   xs.prefetchDeferredTrafficCode(), (0, Hj.setClientAnalyticsUserContext)(null !== (ds = this.userContexts.get(this.currentUserContextType)) && void 0 !== ds ? ds : null), Os.k.EE("userContextUpdated", xs), this.isCurrentUserContextUpdating = !1, this.shouldPublis … [truncated]
+                     null !== ss && ss.setUserProperties({
+ ... (23 more added lines; see GitHub link above)
```

#### 1076. `bundles/bloxd.io/main.js` (Changed code · before: `L26302-L26304` → after: `L26289-L26297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26289-L26297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L26289-L26297) · [Before (L26302-L26304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L26302-L26304)

```diff
-                     encodeBinaryMessageWithMetricsCookies: uU
-                   } = await FU.e(163).then((() => FU(8337))), tU = uU(await dU()).toString("base64");
-                   KU = () => (0, DU.b)(UU, tU, NU)
+                     availableUserContextTypes: fs
+                   } = await Id(ds, xs, ss, Xd.LINK);
+                   ss.setAvailableUserContextTypes(fs)
+                 },
+                 switchToContext: ss => {
+                   this.userContexts.set(ss.type, ss), this.onFirstUserContext(ss), Hs.i.setItem("recentlyPlayedGames", ss.getRecentlyPlayedGames()), this.updateCurrentUserContext(ss.type)
+                 },
+                 switchTo: ss => {
+                   this.updateCurrentUserContext(ss)
```

#### 1077. `bundles/bloxd.io/main.js` (Changed code · before: `L26306-L26309` → after: `L26299-L26374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26299-L26374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L26299-L26374) · [Before (L26306-L26309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L26306-L26309)

```diff
-                 const xU = tU.retries > 0 ? await WU.send(KU) : await KU();
-                 if (xU.ok) {
-                   const UU = OF[gU];
-                   return await xU[UU]()
+               }, this.onCurrentUserContextIsNull()
+             }
+             async synchronize(ss, ds) {
+               return this.pQueue.add(ss, {
+                 priority: ds,
+                 throwOnTimeout: !0
+               })
+             }
+             onCurrentUserContextIsUpdating() {
+               this.isCurrentUserContextUpdating || (this.isCurrentUserContextUpdating = !0, Os.k.EE("userContextIsUpdating"))
+             }
+             onCurrentUserContextIsNull() {
+               this.currentUserContextIsSetPromise = new Promise((ss => {
+                 this.onCurrentUserContextIsSet = ss
+               }))
+             }
+ ... (60 more added lines; see GitHub link above)
```

#### 1078. `bundles/bloxd.io/main.js` (Changed code · before: `L26311-L26316` → after: `L26376-L26427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26376-L26427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L26376-L26427) · [Before (L26311-L26316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L26311-L26316)

```diff
-                 if (401 === xU.status && oU) AU = !0, nU = null;
-                 else {
-                   if (420 === xU.status) {
-                     XU.h.schedule();
-                     const UU = (0, RU.x)(MU.h.get().getCurrentLanguageCode(), "general:updatedReloading");
-                     return new pU.c(xU.status, UU, UU, null)
+                 return this.onCurrentUserContextIsUpdating(), this.createUserContext(this.currentUserContextType, Xd.LOGIN).catch((ss => {
+                   throw console.error("Failed to get current user context:", ss.message), os.i.reloadIfScheduled(), this.updateCurrentUserContext(null), ss
+                 })).then((ss => (this.updateCurrentUserContext(this.currentUserContextType), ss)))
+               };
+               for (let fs = 1; fs <= 3; fs++) {
+                 const ss = await this.synchronize(xs, id.GET).catch((ss => {
+                   if (ss.name === Od) return null;
+                   throw ss
+                 })).then((ss => {
+                   if ("undefined" === typeof ss) throw new Error("User context was undefined for some unknown reason");
+                   return ss
+                 }));
+                 if (ss) return ss;
+                 console.warn("Failed to get current user context on attempt", fs, "of", 3)
+               }
+               throw new Error("Failed to get current user context after 3 attempts")
+ ... (36 more added lines; see GitHub link above)
```

#### 1079. `bundles/bloxd.io/main.js` (Changed code · before: `L26318-L26321` → after: `L26429-L26476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26429-L26476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L26429-L26476) · [Before (L26318-L26321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L26318-L26321)

```diff
-                   if (435 === xU.status) {
-                     var LU, eU;
-                     const UU = await xU.json();
-                     return new pU.c(xU.status, xU.status.toString(), null !== (LU = UU.errorMessageForUser) && void 0 !== LU ? LU : null, null !== (eU = UU.errorMessageTranslationParams) && void 0 !== eU ? eU : null, UU)
+                 },
+                 Ys = ss === rs.c.CRAZY_GAMES;
+               return Ys && (this.isMakingCrazyGamesContext = !0), await (async () => {
+                 switch (ss) {
+                   case rs.c.ANONYMOUS:
+                     return await Zd(!(0, Is.isDiscordClient)(), {
+                       atBootStart: Bs,
+                       trafficCodeWaitsForLogin: qj.b && Kd.hadAccountCodeAtBoot
+                     });
+                   case rs.c.GOOGLE:
+                   case rs.c.APPLE:
+                   case rs.c.MICROSOFT: {
+                     const fs = Gs(),
+                       Bs = async function(ss, ds) {
+                         const xs = await Zs.l.firebase();
+                         if (null === xs) throw new Error("Firebase SDK is not available.");
+ ... (32 more added lines; see GitHub link above)
```

#### 1080. `bundles/bloxd.io/main.js` (Changed code · before: `L26323-L26366` → after: `L26478-L26575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26478-L26575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L26478-L26575) · [Before (L26323-L26366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L26323-L26366)

```diff
-                 }
-                 throw new pU.c(xU.status, `${xU.status} ${new URL(UU,location.href).pathname}`, null, null, null, (0, uu.f)(xU))
-               }), dU);
-             if (KU instanceof pU.c) throw KU;
-             return KU
-           }
-           async function HF(UU, uU, FU) {
-             let tU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
-               aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
-             return await TF(UU, uU, FU, OF.json, OF.json, tU, aU)
-           }
-           async function mF(UU, uU, FU, tU) {
-             let aU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
-               gU = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {};
-             return await TF(UU, uU, FU, OF.json, tU, aU, gU)
-           }
- ... (28 more removed lines; see GitHub link above)
+                   case rs.c.DISCORD: {
+                     const ss = Gs();
+                     if ((0, Is.isDiscordClient)()) {
+                       const fs = kj(ss, xs).then((async xs => {
+                         let {
+                           accessToken: fs,
+                           preferDiscordName: Bs
+                         } = xs;
+                         return kd(fs, await ss, Bs, ds, !1)
+                       }));
+                       return Qj(fs), await fs
+                     }
+                     const {
+                       accessToken: fs,
+                       newSession: Bs
+                     } = await async function(ss) {
+ ... (82 more added lines; see GitHub link above)
```

#### 1081. `bundles/bloxd.io/main.js` (Changed code · before: `L26368-L26378` → after: `L26577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L26577) · [Before (L26368-L26378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L26368-L26378)

```diff
-             return uU !== uU && FU !== FU
-           }
-         }, , , , , , UU => {
-           var uU = Object.prototype.hasOwnProperty,
-             FU = "~";
- 
-           function tU() {}
- 
-           function aU(UU, uU, FU) {
-             this.eo = UU, this.context = uU, this.once = FU || !1
-           }
+           };
```

#### 1082. `bundles/bloxd.io/main.js` (Changed code · before: `L26380-L26384` → after: `L26579-L26580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26579-L26580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L26579-L26580) · [Before (L26380-L26384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L26380-L26384)

```diff
-           function gU(UU, uU, tU, gU, pU) {
-             if ("function" !== typeof tU) throw new TypeError("The listener must be a function");
-             var nU = new aU(tU, gU || UU, pU),
-               NU = FU ? FU + uU : uU;
-             return UU._events[NU] ? UU._events[NU].eo ? UU._events[NU] = [UU._events[NU], nU] : UU._events[NU].push(nU) : (UU._events[NU] = nU, UU._eventsCount++), UU
+           function bd() {
+             return Rd ??= new xd((ss => Sd.runLoginJob(ss)), rj.appBridge, Cj.b), Rd
```

#### 1083. `bundles/bloxd.io/main.js` (Changed code · before: `L26387-L26388` → after: `L26653-L26654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26653-L26654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L26653-L26654) · [Before (L26387-L26388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L26387-L26388)

```diff
-           function pU(UU, uU) {
-             0 === --UU._eventsCount ? UU._events = new tU : delete UU._events[uU]
+           function vd() {
+             return cd
```

#### 1084. `bundles/bloxd.io/main.js` (Changed code · before: `L26392-L26480` → after: `L26664-L26665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26664-L26665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L26664-L26665) · [Before (L26392-L26480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L26392-L26480)

```diff
-             this._events = new tU, this._eventsCount = 0
-           }
-           Object.create && (tU.prototype = Object.create(null), (new tU).__proto__ || (FU = !1)), nU.prototype.eventNames = function() {
-             var UU, tU, aU = [];
-             if (0 === this._eventsCount) return aU;
-             for (tU in UU = this._events) uU.call(UU, tU) && aU.push(FU ? tU.slice(1) : tU);
-             return Object.getOwnPropertySymbols ? aU.concat(Object.getOwnPropertySymbols(UU)) : aU
-           }, nU.prototype.listeners = function(UU) {
-             var uU = FU ? FU + UU : UU,
-               tU = this._events[uU];
-             if (!tU) return [];
-             if (tU.eo) return [tU.eo];
-             for (var aU = 0, gU = tU.length, pU = new Array(gU); aU < gU; aU++) pU[aU] = tU[aU].eo;
-             return pU
-           }, nU.prototype.listenerCount = function(UU) {
-             var uU = FU ? FU + UU : UU,
- ... (73 more removed lines; see GitHub link above)
+             return null === Is.subsiteUsed ? {} : {
+               [Ys.M]: Is.subsiteUsed
```

#### 1085. `bundles/bloxd.io/main.js` (Changed code · before: `L26483-L26559` → after: `L26668-L26730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26668-L26730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L26668-L26730) · [Before (L26483-L26559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L26483-L26559)

```diff
-           const pU = (UU, uU) => new Promise(((FU, pU) => {
-             uU = {
-               onFailedAttempt: () => {},
-               retries: 10,
-               ...uU
-             };
-             const nU = tU.operation(uU);
-             nU.attempt((async tU => {
-               try {
-                 FU(await UU(tU))
-               } catch (dU) {
-                 if (!(dU instanceof Error)) return void pU(new TypeError(`Non-error was thrown: "${dU}". You should only throw errors.`));
-                 if (dU instanceof gU) nU.stop(), pU(dU.originalError);
-                 else if (dU instanceof TypeError && (NU = dU.message, !aU.includes(NU))) nU.stop(), pU(dU);
-                 else {
-                   ((UU, uU, FU) => {
- ... (61 more removed lines; see GitHub link above)
+           async function Zd(ss) {
+             let {
+               atBootStart: ds = !1,
+               trafficCodeWaitsForLogin: xs = !1,
+               canPrompt: Bs = !0
+             } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+             const Gs = await (0, Ps.w)(),
+               Ys = Fd.getMetricsCookies(),
+               Es = ss => {
+                 const ds = Hs.c.getItem(ss);
+                 return (0, Hs.r)(ds) ? ds : Ys[ss.replaceAll("_", "").replace("Secure-", "")]
+               },
+               qs = {
+                 "3PAPISID": Es("__Secure-3PAPISID"),
+                 "1PAPISID": Es("__Secure-1PAPISID"),
+                 "3PSID": Es("__Secure-3PSID"),
+ ... (47 more added lines; see GitHub link above)
```

#### 1086. `bundles/bloxd.io/main.js` (Changed code · before: `L26562` → after: `L26733-L26748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26733-L26748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L26733-L26748) · [Before (L26562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L26562)

```diff
-         }, , , UU => {
+           class ld extends oj.f {
+             constructor(ss, ds) {
+               var xs;
+               let fs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+               fs.forceSignOut && gd[ss](), fs.showPopup && 0 === Ad && md(ss, ds), super(`Failed to log in with ${ss}: ${ds}`, null !== (xs = fs.failure) && void 0 !== xs ? xs : "failed", ds, fs.providerCode)
+             }
+           }
+ 
+           function od(ss, ds, xs, fs) {
+             var Bs;
+             if (fs === Xd.LINK && xs.type === rs.c.ANONYMOUS && "linkedElsewhere" === (null === (Bs = (0, Aj.t)(ds)) || void 0 === Bs ? void 0 : Bs.errorCode)) throw new ld(ss, "its login is on another account", {
+               forceSignOut: !(0, Es.e)(ss),
+               failure: "linkedElsewhere"
+             })
+           }
+ 
```

#### 1087. `bundles/bloxd.io/main.js` (Changed code · before: `L26564-L26566` → after: `L26750-L26763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26750-L26763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L26750-L26763) · [Before (L26564-L26566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L26564-L26566)

```diff
-             "boolean" === typeof uU && (uU = {
-               forever: uU
-             }), this._originalTimeouts = JSON.parse(JSON.stringify(UU)), this._timeouts = UU, this._options = uU || {}, this._maxRetryTime = uU && uU.maxRetryTime || 1 / 0, this._fn = null, this._errors = [], this._attempts = 1, this._operationTimeout = null, this._operationTimeo … [truncated]
+             const xs = rs.k[ss];
+             As.NotificationProvider.showAlertPopup({
+               title: "auth:loginFailed",
+               subtitle: ds,
+               confirmText: "general:ok",
+               textOpts: {
+                 title: {
+                   authProvider: xs
+                 },
+                 subtitle: {
+                   authProvider: xs
+                 }
+               }
+             })
```

#### 1088. `bundles/bloxd.io/main.js` (Changed code · before: `L26568-L26609` → after: `L26765-L26794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26765-L26794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L26765-L26794) · [Before (L26568-L26609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L26568-L26609)

```diff
-           UU.exports = uU, uU.prototype.reset = function() {
-             this._attempts = 1, this._timeouts = this._originalTimeouts.slice(0)
-           }, uU.prototype.stop = function() {
-             this._timeout && clearTimeout(this._timeout), this._timer && clearTimeout(this._timer), this._timeouts = [], this._cachedTimeouts = null
-           }, uU.prototype.retry = function(UU) {
-             if (this._timeout && clearTimeout(this._timeout), !UU) return !1;
-             var uU = (new Date).getTime();
-             if (UU && uU - this._operationStart >= this._maxRetryTime) return this._errors.push(UU), this._errors.unshift(new Error("RetryOperation timeout occurred")), !1;
-             this._errors.push(UU);
-             var FU = this._timeouts.shift();
-             if (void 0 === FU) {
-               if (!this._cachedTimeouts) return !1;
-               this._errors.splice(0, this._errors.length - 1), FU = this._cachedTimeouts.slice(-1)
-             }
-             var tU = this;
-             return this._timer = setTimeout((function() {
- ... (26 more removed lines; see GitHub link above)
+           async function Id(ss, ds, xs, fs) {
+             let Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
+             const Gs = (0, Es.e)(ss);
+             let Ys = null;
+             const Xs = await Bj((() => xx(`${zs.clientSideServerUrls.indexUrl}${ed[ss]}`, (async () => ({
+               ...await ds.loginFields().catch((ss => {
+                 throw Ys = new(cs().AbortError)(ss instanceof Error ? ss : String(ss)), Ys
+               })),
+               onlyLink: fs === Xd.LINK,
+               ...Bs
+             })), {
+               retries: 3,
+               onFailedAttempt: ds => {
+                 if (ss === rs.c.GAME_CENTER && (0, Aj.o)(ds)) throw ds
+               }
+             }, xs.getMetricsCookies(), yd())), (() => {
+ ... (14 more added lines; see GitHub link above)
```

#### 1089. `bundles/bloxd.io/main.js` (Changed code · before: `L26612-L26631` → after: `L26797-L26927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26797-L26927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L26797-L26927) · [Before (L26612-L26631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L26612-L26631)

```diff
-         }, , , (UU, uU, FU) => {
-           FU.d(uU, {
-             b: () => aU
-           });
-           var tU = FU(34);
-           let aU;
-           (() => {
-             const UU = performance.now.bind(performance),
-               uU = Object.getPrototypeOf(crypto).getRandomValues.bind(crypto),
-               FU = new Uint32Array(64);
-             let gU = FU.length;
-             const pU = window.Reflect.apply;
-             let nU = -1 / 0,
-               NU = 0;
-             window.Reflect.apply = function() {
-               if (void 0 === aU) {
- ... (4 more removed lines; see GitHub link above)
+           async function Qd(ss, ds, xs, fs) {
+             let Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
+             const {
+               name: Gs,
+               cosmetics: Ys,
+               availableUserContextTypes: Xs,
+               "3PSIDMCPP": Es,
+               whamm: qs,
+               ranks: Ks,
+               superRankInfo: ws,
+               ranksMayChange: Ls,
+               ownedCosmeticPacks: Vs,
+               dailyDrop: Fs,
+               newPlayerDeal: is,
+               newPlayerDealNotNew: Os,
+               gifting: ps,
+ ... (115 more added lines; see GitHub link above)
```

#### 1090. `bundles/bloxd.io/main.js` (Changed code · before: `L26633-L26641` → after: `L26929-L26983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26929-L26983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L26929-L26983) · [Before (L26633-L26641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L26633-L26641)

```diff
-           })()
-         }, , , , , , , , , (UU, uU, FU) => {
-           FU.d(uU, {
-             d: () => eU
-           });
-           var tU = FU(101),
-             aU = FU(1398);
-           const gU = /^(pointer|mouse|touch|key|wheel|scroll|click|dblclick|contextmenu|focus|paste)/;
-           const pU = /^https:\/\/www\.(recaptcha\.net|google\.com)\/recaptcha\/(api2|enterprise)\//;
+           }
+           async function Md(ss, ds, xs, fs) {
+             const Bs = rs.k[ss],
+               Gs = fs.getMetricsCookies(),
+               {
+                 availableUserContextTypes: Ys,
+                 error: Xs
+               } = await xx(`${zs.clientSideServerUrls.indexUrl}${ds}`, xs, {
+                 retries: 3
+               }, Gs).catch((ss => (console.error(`Bad response from the server when trying to get ${Bs} context:`, ss), {
+                 error: `An error occurred when logging in with ${Bs}! Please report on discord what steps you took to get this error message.`
+               })));
+             if (Xs) throw new ld(ss, Xs, {
+               showPopup: !0,
+               failure: "server"
+             });
+ ... (39 more added lines; see GitHub link above)
```

#### 1091. `bundles/bloxd.io/main.js` (Changed code · before: `L26644-L26664` → after: `L26986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L26986) · [Before (L26644-L26664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L26644-L26664)

```diff
-             let uU = [];
-             return {
-               detach: () => {
-                 for (const FU of Array.from(UU.querySelectorAll("iframe"))) null !== FU.parentNode && pU.test(FU.src) && (uU.push({
-                   frame: FU,
-                   parent: FU.parentNode,
-                   next: FU.nextSibling
-                 }), FU.remove())
-               },
-               reattach: () => {
-                 const UU = uU;
-                 uU = [];
-                 for (const {
-                     frame: uU,
-                     parent: FU,
-                     next: tU
- ... (5 more removed lines; see GitHub link above)
+             return Sd.setCurrentUserContext(rs.c.ANONYMOUS, ss, Xd.LOGIN).catch(sx)
```

#### 1092. `bundles/bloxd.io/main.js` (Changed code · before: `L26668-L26673` → after: `L26989-L26998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R26989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L26989-L26998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L26989-L26998) · [Before (L26668-L26673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L26668-L26673)

```diff
-           function dU() {
-             var UU;
-             const uU = Error.stackTraceLimit;
-             Error.stackTraceLimit = 6;
-             const FU = null !== (UU = (new Error).stack) && void 0 !== UU ? UU : "";
-             return Error.stackTraceLimit = uU, NU.test(FU)
+           function Dd(ss) {
+             let {
+               keepGameAccounts: ds
+             } = ss;
+             for (const [fs, Bs] of Object.entries(gd))
+               if (!ds || !(0, Es.e)(fs)) try {
+                 Bs()
+               } catch (xs) {
+                 console.error("Failed to sign out of external auth provider:", xs)
+               }
```

#### 1093. `bundles/bloxd.io/main.js` (Changed code · before: `L26733-L26753` → after: `L27001-L27027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27001-L27027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L27001-L27027) · [Before (L26733-L26753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L26733-L26753)

```diff
-                 function sU(UU, uU) {
-                   return ("function" === typeof uU || "object" === typeof uU && null !== uU) && gU.test(UU)
-                 }
-                 dU.addEventListener = function(UU, uU, FU) {
-                   var aU;
-                   let gU;
-                   sU(UU, uU) && (gU = iU.get(uU), void 0 === gU && !WU(this) && CU(uU) && (gU = function(UU) {
-                     return function(uU) {
-                       tU() || ("function" === typeof UU ? UU.call(this, uU) : UU.handleEvent(uU))
-                     }
-                   }(uU), iU.set(uU, gU), function() {
-                     var UU;
-                     null === (UU = NU) || void 0 === UU || UU.markStarted(), NU = null
-                   }(), tU() && !GU && (GU = !0, setTimeout((() => {
-                     GU = !1, tU() && oU.detach()
-                   }), 0)))), eU.call(this, UU, null !== (aU = gU) && void 0 !== aU ? aU : uU, FU)
- ... (5 more removed lines; see GitHub link above)
+           function sx(ss) {
+             console.error("Failed to set current user context to anonymous:", ss.message), os.i.isReloading || Os.k.EE("unrecoverableError", "Can't connect to Bloxd!\n\nThis might be the server restarting.\n\nIf this happens repeatedly, please report on Discord what steps you too … [truncated]
+           }
+           let jx = function(ss) {
+             return ss[ss.json = 0] = "json", ss[ss.blob = 1] = "blob", ss
+           }({});
+           async function dx(ss, ds, fs, Bs, Gs) {
+             let Xs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
+               rs = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : {};
+             const Es = {
+               randomize: !0,
+               maxTimeout: 3e4,
+               ...fs
+             };
+             let qs = !1;
+             const Ns = !Xs,
+ ... (11 more added lines; see GitHub link above)
```

#### 1094. `bundles/bloxd.io/main.js` (Changed code · before: `L26755-L26779` → after: `L27029-L27035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27029-L27035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L27029-L27035) · [Before (L26755-L26779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L26755-L26779)

```diff
-                 let GU = !1,
-                   PU = null;
- 
-                 function hU() {
-                   null !== PU && (clearTimeout(PU), PU = null)
-                 }
-                 nU = () => {
-                   hU(), oU.reattach() && function() {
-                     let UU = () => {};
-                     const uU = new Promise((uU => {
-                       UU = uU
-                     }));
-                     NU = {
-                       started: uU,
-                       markStarted: UU
-                     }
- ... (9 more removed lines; see GitHub link above)
+                 let ws;
+                 if (Bs === jx.json) ws = async () => (0, jj.f)(ss, await Es(), rs, fs);
+                 else {
+                   const {
+                     encodeBinaryMessageWithMetricsCookies: ds
+                   } = await xs.e(163).then((() => xs(8449))), fs = ds(await Es()).toString("base64");
+                   ws = () => (0, jj.c)(ss, fs, rs)
```

#### 1095. `bundles/bloxd.io/main.js` (Changed code · before: `L26781-L26795` → after: `L27037-L27040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27037-L27040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L27037-L27040) · [Before (L26781-L26795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L26781-L26795)

```diff
-               },
-               setQuiet: UU => {
-                 dU((() => {
-                   uU = UU
-                 }))
-               },
-               holdAwake: () => {
-                 dU((() => {
-                   FU++
-                 })), nU();
-                 let UU = !1;
-                 return () => {
-                   UU || (UU = !0, dU((() => {
-                     FU--
-                   })))
+                 const Ls = fs.retries > 0 ? await Ks.send(ws) : await ws();
+                 if (Ls.ok) {
+                   const ss = jx[Gs];
+                   return await Ls[ss]()
```

#### 1096. `bundles/bloxd.io/main.js` (Changed code · before: `L26797-L26855` → after: `L27042-L27053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27042-L27053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L27042-L27053) · [Before (L26797-L26855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L26797-L26855)

```diff
-               },
-               whenReady: UU => {
-                 const uU = NU;
-                 return null === uU ? Promise.resolve() : new Promise((FU => {
-                   const tU = setTimeout((() => {
-                     NU === uU && (NU = null), FU()
-                   }), UU);
-                   uU.started.then((() => {
-                     clearTimeout(tU), FU()
-                   }))
-                 }))
-               }
-             }
-           }();
-           const oU = window.recaptchaQuieter;
-           let WU = null;
- ... (43 more removed lines; see GitHub link above)
+                 if (401 === Ls.status && Ns) qs = !0, Xs = null;
+                 else {
+                   if (420 === Ls.status) {
+                     os.i.schedule();
+                     const ss = (0, ms.B)(ls.h.get().getCurrentLanguageCode(), "general:updatedReloading");
+                     return new Ys.e(Ls.status, ss, ss, null)
+                   }
+                   if (435 === Ls.status) {
+                     var Vs, Fs;
+                     const ss = await Ls.json();
+                     return new Ys.e(Ls.status, Ls.status.toString(), null !== (Vs = ss.errorMessageForUser) && void 0 !== Vs ? Vs : null, null !== (Fs = ss.errorMessageTranslationParams) && void 0 !== Fs ? Fs : null, ss)
+                   }
```

#### 1097. `bundles/bloxd.io/main.js` (Changed code · before: `L26857-L26859` → after: `L27055-L27085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27055-L27085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L27055-L27085) · [Before (L26857-L26859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L26857-L26859)

```diff
-               },
-               setQuiet: UU => {
-                 oU.setQuiet(UU)
+                 throw new Ys.e(Ls.status, `${Ls.status} ${new URL(ss,location.href).pathname}`, null, null, null, (0, xj.i)(Ls))
+               }), Es);
+             if (ws instanceof Ys.e) throw ws;
+             return ws
+           }
+           async function xx(ss, ds, xs) {
+             let fs = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
+               Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
+             return await dx(ss, ds, xs, jx.json, jx.json, fs, Bs)
+           }
+           async function fx(ss, ds, xs, fs) {
+             let Bs = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
+               Gs = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : {};
+             return await dx(ss, ds, xs, jx.json, fs, Bs, Gs)
+           }
+           async function Jx(ss, ds, xs, fs) {
+ ... (15 more added lines; see GitHub link above)
```

#### 1098. `bundles/bloxd.io/main.js` (Changed code · before: `L26861-L26865` → after: `L27087-L27097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27087-L27097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L27087-L27097) · [Before (L26861-L26865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L26861-L26865)

```diff
-             },
-             eU = tU.featureFlags.useRecaptcha ? LU : {
-               preload: () => {},
-               getRecaptchaToken: async () => "[RECAPTCHA_DISABLED]",
-               setQuiet: () => {}
+               if (ds.constructor === RegExp) return ds.source === xs.source && ds.flags === xs.flags;
+               if (ds.valueOf !== Object.prototype.valueOf) return ds.valueOf() === xs.valueOf();
+               if (ds.toString !== Object.prototype.toString) return ds.toString() === xs.toString();
+               if ((fs = (Gs = Object.keys(ds)).length) !== Object.keys(xs).length) return !1;
+               for (Bs = fs; 0 !== Bs--;)
+                 if (!Object.prototype.hasOwnProperty.call(xs, Gs[Bs])) return !1;
+               for (Bs = fs; 0 !== Bs--;) {
+                 var Ys = Gs[Bs];
+                 if (!ss(ds[Ys], xs[Ys])) return !1
+               }
+               return !0
```

#### 1099. `bundles/bloxd.io/main.js` (Changed code · before: `L26867-L26891` → after: `L27099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L27099) · [Before (L26867-L26891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L26867-L26891)

```diff
-         }, , , , , (UU, uU, FU) => {
-           FU.d(uU, {
-             c: () => gU
-           });
-           var tU = FU(25),
-             aU = FU(22);
- 
-           function gU(UU, uU) {
-             let FU = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
-             return new Promise((function(gU, pU) {
-               const nU = () => {
-                 console.log("Executing", UU);
-                 const FU = document.createElement("script");
-                 FU.src = UU, FU.async = !0, FU.type = "text/javascript", FU.onload = gU, FU.onerror = uU => {
-                   pU(new Error(`Failed to load script ${UU}`, {
-                     cause: uU
- ... (9 more removed lines; see GitHub link above)
+             return ds !== ds && xs !== xs
```

#### 1100. `bundles/bloxd.io/main.js` (Changed code · before: `L26893-L26905` → after: `L27101-L27103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27101-L27103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L27101-L27103) · [Before (L26893-L26905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L26893-L26905)

```diff
-         }, , , , , , , , (UU, uU, FU) => {
-           FU.d(uU, {
-             d: () => WU,
-             e: () => NU,
-             g: () => nU,
-             j: () => LU,
-             l: () => xU,
-             p: () => oU
-           });
-           var tU = FU(1409),
-             aU = FU(34),
-             gU = FU(101);
-           const pU = 2376e5;
+         }, , , , ss => {
+           var ds = Object.prototype.hasOwnProperty,
+             xs = "~";
```

#### 1101. `bundles/bloxd.io/main.js` (Changed code · before: `L26907-L26909` → after: `L27105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L27105) · [Before (L26907-L26909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L26907-L26909)

```diff
-           function nU(UU, uU) {
-             return uU < UU || uU - UU > pU
-           }
+           function fs() {}
```

#### 1102. `bundles/bloxd.io/main.js` (Changed code · before: `L26911-L26912` → after: `L27107-L27108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27107-L27108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L27107-L27108) · [Before (L26911-L26912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L26911-L26912)

```diff
-           function NU(UU, uU) {
-             return "object" !== typeof UU || null === UU || !Object.values(UU).some((UU => "number" === typeof(null === UU || void 0 === UU ? void 0 : UU.createdAt) && !nU(UU.createdAt, uU)))
+           function Bs(ss, ds, xs) {
+             this.FE = ss, this.context = ds, this.once = xs || !1
```

#### 1103. `bundles/bloxd.io/main.js` (Changed code · before: `L26916-L26917` → after: `L27111-L27115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27111-L27115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L27111-L27115) · [Before (L26916-L26917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L26916-L26917)

```diff
-           function AU(UU) {
-             return `_${btoa(UU)}`
+           function Gs(ss, ds, fs, Gs, Ys) {
+             if ("function" !== typeof fs) throw new TypeError("The listener must be a function");
+             var Xs = new Bs(fs, Gs || ss, Ys),
+               rs = xs ? xs + ds : ds;
+             return ss._events[rs] ? ss._events[rs].FE ? ss._events[rs] = [ss._events[rs], Xs] : ss._events[rs].push(Xs) : (ss._events[rs] = Xs, ss._eventsCount++), ss
```

#### 1104. `bundles/bloxd.io/main.js` (Changed code · before: `L26921-L26932` → after: `L27119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L27119) · [Before (L26921-L26932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L26921-L26932)

```diff
-             return `${dU}${btoa(UU)}${AU(uU)}`
-           }
- 
-           function WU(UU) {
-             if ("object" !== typeof UU || null === UU) return !1;
-             const uU = AU(tU.d.ANONYMOUS);
-             return Object.keys(UU).some((UU => UU.startsWith(dU) && !UU.endsWith(uU)))
-           }
-           const KU = "trafficCode_b_until";
- 
-           function xU() {
-             aU.g.setItem(KU, (Date.now() + 6048e5).toString())
+             0 === --ss._eventsCount ? ss._events = new fs : delete ss._events[ds]
```

#### 1105. `bundles/bloxd.io/main.js` (Changed code · before: `L26936-L26942` → after: `L27123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L27123) · [Before (L26936-L26942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L26936-L26942)

```diff
-             if (!gU.featureFlags.useTurnstile) return !1;
-             const UU = aU.g.getItem(KU);
-             try {
-               return (UU ? parseInt(UU) : 0) < Date.now()
-             } catch {
-               return !1
-             }
+             this._events = new fs, this._eventsCount = 0
```

#### 1106. `bundles/bloxd.io/main.js` (Changed code · before: `L26944-L27006` → after: `L27125-L27182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27125-L27182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L27125-L27182) · [Before (L26944-L27006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L26944-L27006)

```diff
-         }, , , (UU, uU, FU) => {
-           FU.d(uU, {
-             d: () => tU,
-             e: () => pU,
-             i: () => gU,
-             j: () => aU
-           });
-           let tU = function(UU) {
-             return UU.ANONYMOUS = "ANONYMOUS", UU.GOOGLE = "FIREBASE", UU.DISCORD = "DISCORD", UU.CRAZY_GAMES = "CRAZY_GAMES", UU.APPLE = "APPLE", UU.MICROSOFT = "MICROSOFT", UU.MSN = "MSN", UU.PLAY_GAMES = "PLAY_GAMES", UU.GAME_CENTER = "GAME_CENTER", UU
-           }({});
-           const aU = [tU.GAME_CENTER, tU.PLAY_GAMES],
-             gU = {
-               [tU.GOOGLE]: "google.com",
-               [tU.APPLE]: "apple.com",
-               [tU.MICROSOFT]: "microsoft.com",
-               [tU.PLAY_GAMES]: "playgames.google.com"
- ... (47 more removed lines; see GitHub link above)
+           Object.create && (fs.prototype = Object.create(null), (new fs).__proto__ || (xs = !1)), Xs.prototype.eventNames = function() {
+             var ss, fs, Bs = [];
+             if (0 === this._eventsCount) return Bs;
+             for (fs in ss = this._events) ds.call(ss, fs) && Bs.push(xs ? fs.slice(1) : fs);
+             return Object.getOwnPropertySymbols ? Bs.concat(Object.getOwnPropertySymbols(ss)) : Bs
+           }, Xs.prototype.listeners = function(ss) {
+             var ds = xs ? xs + ss : ss,
+               fs = this._events[ds];
+             if (!fs) return [];
+             if (fs.FE) return [fs.FE];
+             for (var Bs = 0, Gs = fs.length, Ys = new Array(Gs); Bs < Gs; Bs++) Ys[Bs] = fs[Bs].FE;
+             return Ys
+           }, Xs.prototype.listenerCount = function(ss) {
+             var ds = xs ? xs + ss : ss,
+               fs = this._events[ds];
+             return fs ? fs.FE ? 1 : fs.length : 0
+ ... (42 more added lines; see GitHub link above)
```

#### 1107. `bundles/bloxd.io/main.js` (Changed code · before: `L27008-L27014` → after: `L27184-L27197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27184-L27197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L27184-L27197) · [Before (L27008-L27014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L27008-L27014)

```diff
-             addTask(UU) {
-               this.started(UU) && function(UU) {
-                 var uU, FU, tU;
-                 if ("cross-origin-descendant" !== UU.name) return !1;
-                 const aU = null !== (uU = null === (FU = UU.attribution) || void 0 === FU || null === (tU = FU[0]) || void 0 === tU ? void 0 : tU.containerSrc) && void 0 !== uU ? uU : "";
-                 return "" === aU || aU.startsWith("https://challenges.cloudflare.com/")
-               }(UU) && (this.challengeTaskMs += UU.duration)
+             return !0
+           }, Xs.prototype.on = function(ss, ds, xs) {
+             return Gs(this, ss, ds, xs, !1)
+           }, Xs.prototype.once = function(ss, ds, xs) {
+             return Gs(this, ss, ds, xs, !0)
+           }, Xs.prototype.removeListener = function(ss, ds, fs, Bs) {
+             var Gs = xs ? xs + ss : ss;
+             if (!this._events[Gs]) return this;
+             if (!ds) return Ys(this, Gs), this;
+             var Xs = this._events[Gs];
+             if (Xs.FE) Xs.FE !== ds || Bs && !Xs.once || fs && Xs.context !== fs || Ys(this, Gs);
+             else {
+               for (var rs = 0, Es = [], qs = Xs.length; rs < qs; rs++)(Xs[rs].FE !== ds || Bs && !Xs[rs].once || fs && Xs[rs].context !== fs) && Es.push(Xs[rs]);
+               Es.length ? this._events[Gs] = 1 === Es.length ? Es[0] : Es : Ys(this, Gs)
```

#### 1108. `bundles/bloxd.io/main.js` (Changed code · before: `L27016-L27017` → after: `L27199-L27211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27199-L27211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L27199-L27211) · [Before (L27016-L27017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L27016-L27017)

```diff
-             end(UU) {
-               this.toMs = UU
+             return this
+           }, Xs.prototype.DL = function(ss) {
+             var ds;
+             return ss ? (ds = xs ? xs + ss : ss, this._events[ds] && Ys(this, ds)) : (this._events = new fs, this._eventsCount = 0), this
+           }, Xs.prototype.off = Xs.prototype.removeListener, Xs.prototype.addListener = Xs.prototype.on, Xs.prefixed = xs, Xs.EventEmitter = Xs, ss.exports = Xs
+         }, , , , , , , (ss, ds, xs) => {
+           const fs = xs(1363),
+             Bs = ["Failed to fetch", "NetworkError when attempting to fetch resource.", "The Internet connection appears to be offline.", "Network request failed"];
+           class Gs extends Error {
+             constructor(ss) {
+               super(), ss instanceof Error ? (this.originalError = ss, ({
+                 message: ss
+               } = ss)) : (this.originalError = new Error(ss), this.originalError.stack = this.stack), this.name = "AbortError", this.message = ss
```

#### 1109. `bundles/bloxd.io/main.js` (Changed code · before: `L27019-L27023` → after: `L27213-L27239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27213-L27239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L27213-L27239) · [Before (L27019-L27023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L27019-L27023)

```diff
-             read() {
-               return {
-                 blockedMs: this.blockedMs,
-                 longestMs: this.longestMs,
-                 crossOriginTaskMs: this.watchesTasks ? this.challengeTaskMs : null
+           }
+           const Ys = (ss, ds) => new Promise(((xs, Ys) => {
+             ds = {
+               onFailedAttempt: () => {},
+               retries: 10,
+               ...ds
+             };
+             const Xs = fs.operation(ds);
+             Xs.attempt((async fs => {
+               try {
+                 xs(await ss(fs))
+               } catch (Es) {
+                 if (!(Es instanceof Error)) return void Ys(new TypeError(`Non-error was thrown: "${Es}". You should only throw errors.`));
+                 if (Es instanceof Gs) Xs.stop(), Ys(Es.originalError);
+                 else if (Es instanceof TypeError && (rs = Es.message, !Bs.includes(rs))) Xs.stop(), Ys(Es);
+                 else {
+ ... (11 more added lines; see GitHub link above)
```

#### 1110. `bundles/bloxd.io/main.js` (Changed code · before: `L27027` → after: `L27293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L27293) · [Before (L27027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L27027)

```diff
- 
+         }, , , , , , , , , ss => {
```

#### 1111. `bundles/bloxd.io/main.js` (Changed code · before: `L27029-L27033` → after: `L27295-L27297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27295-L27297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L27295-L27297) · [Before (L27029-L27033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L27029-L27033)

```diff
-             try {
-               return (0, CU.d)(UU, uU)
-             } catch {
-               return null
-             }
+             "boolean" === typeof ds && (ds = {
+               forever: ds
+             }), this._originalTimeouts = JSON.parse(JSON.stringify(ss)), this._timeouts = ss, this._options = ds || {}, this._maxRetryTime = ds && ds.maxRetryTime || 1 / 0, this._fn = null, this._errors = [], this._attempts = 1, this._operationTimeout = null, this._operationTimeo … [truncated]
```

#### 1112. `bundles/bloxd.io/main.js` (Changed code · before: `L27035-L27048` → after: `L27299-L27311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27299-L27311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L27299-L27311) · [Before (L27035-L27048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L27035-L27048)

```diff
-           var hU = FU(1548);
-           const EU = "turnstileWidgetPopup";
-           class yU {
-             constructor(UU, uU, FU, tU) {
-               this.resolveInternal = UU, this.rejectInternal = uU, this.cData = FU, this.trigger = tU, this.settled = !1, this.outcome = "stopped", this.onFulfilled = void 0, this.onFulfilledPromise = new Promise((UU => {
-                 this.onFulfilled = UU
-               }))
-             }
-             resolve(UU) {
-               this.outcome = this.settled ? this.outcome : "passed", this.settled = !0, this.resolveInternal(UU), this.onFulfilled()
-             }
-             reject(UU) {
-               let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "failed";
-               this.outcome = this.settled ? this.outcome : uU, this.settled = !0, this.rejectInternal(UU), this.onFulfilled()
+           ss.exports = ds, ds.prototype.reset = function() {
+             this._attempts = 1, this._timeouts = this._originalTimeouts.slice(0)
+           }, ds.prototype.stop = function() {
+             this._timeout && clearTimeout(this._timeout), this._timer && clearTimeout(this._timer), this._timeouts = [], this._cachedTimeouts = null
+           }, ds.prototype.retry = function(ss) {
+             if (this._timeout && clearTimeout(this._timeout), !ss) return !1;
+             var ds = (new Date).getTime();
+             if (ss && ds - this._operationStart >= this._maxRetryTime) return this._errors.push(ss), this._errors.unshift(new Error("RetryOperation timeout occurred")), !1;
+             this._errors.push(ss);
+             var xs = this._timeouts.shift();
+             if (void 0 === xs) {
+               if (!this._cachedTimeouts) return !1;
+               this._errors.splice(0, this._errors.length - 1), xs = this._cachedTimeouts.slice(-1)
```

#### 1113. `bundles/bloxd.io/main.js` (Changed code · before: `L27050-L27058` → after: `L27313-L27339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27313-L27339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L27313-L27339) · [Before (L27050-L27058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L27050-L27058)

```diff
-           }
-           const cU = new pU.b;
-           let zU = !1,
-             JU = 0,
-             SU = 0,
-             ZU = !1;
-           class jU extends Error {
-             constructor(UU) {
-               super("Turnstile not loaded after 15 s, script " + (UU ? "loaded" : "pending"))
+             var fs = this;
+             return this._timer = setTimeout((function() {
+               fs._attempts++, fs._operationTimeoutCb && (fs._timeout = setTimeout((function() {
+                 fs._operationTimeoutCb(fs._attempts)
+               }), fs._operationTimeout), fs._options.unref && fs._timeout.unref()), fs._fn(fs._attempts)
+             }), xs), this._options.unref && this._timer.unref(), !0
+           }, ds.prototype.attempt = function(ss, ds) {
+             this._fn = ss, ds && (ds.timeout && (this._operationTimeout = ds.timeout), ds.cb && (this._operationTimeoutCb = ds.cb));
+             var xs = this;
+             this._operationTimeoutCb && (this._timeout = setTimeout((function() {
+               xs._operationTimeoutCb()
+             }), xs._operationTimeout)), this._operationStart = (new Date).getTime(), this._fn(this._attempts)
+           }, ds.prototype.try = function(ss) {
+             console.log("Using RetryOperation.try() is deprecated"), this.attempt(ss)
+           }, ds.prototype.start = function(ss) {
+             console.log("Using RetryOperation.start() is deprecated"), this.attempt(ss)
+ ... (11 more added lines; see GitHub link above)
```

#### 1114. `bundles/bloxd.io/main.js` (Changed code · before: `L27061-L27074` → after: `L27343-L27362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27343-L27362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L27343-L27362) · [Before (L27061-L27074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L27061-L27074)

```diff
- 
-           function QU(UU) {
-             return UU instanceof jU
-           }
-           let rU = !1;
-           const IU = new Set;
-           let kU = !1,
-             BU = 0;
- 
-           function MU() {
-             JU++, mU();
-             let UU = !1;
-             return () => {
-               UU || (UU = !0, JU--, mU())
+         }, , , , , , , , (ss, ds, xs) => {
+           xs.d(ds, {
+             b: () => Bs
+           });
+           var fs = xs(31);
+           let Bs;
+           (() => {
+             const ss = performance.now.bind(performance),
+               ds = Object.getPrototypeOf(crypto).getRandomValues.bind(crypto),
+               xs = new Uint32Array(64);
+             let Gs = xs.length;
+             const Ys = window.Reflect.apply;
+             let Xs = -1 / 0,
+               rs = 0;
+             window.Reflect.apply = function() {
+               if (void 0 === Bs) {
+ ... (4 more added lines; see GitHub link above)
```

#### 1115. `bundles/bloxd.io/main.js` (Changed code · before: `L27076` → after: `L27364-L27372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27364-L27372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L27364-L27372) · [Before (L27076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L27076)

```diff
-           }
+           })()
+         }, , , , , , (ss, ds, xs) => {
+           xs.d(ds, {
+             b: () => Fs
+           });
+           var fs = xs(117),
+             Bs = xs(1403);
+           const Gs = /^(pointer|mouse|touch|key|wheel|scroll|click|dblclick|contextmenu|focus|paste)/;
+           const Ys = /^https:\/\/www\.(recaptcha\.net|google\.com)\/recaptcha\/(api2|enterprise)\//;
```

#### 1116. `bundles/bloxd.io/main.js` (Changed code · before: `L27079-L27170` → after: `L27375-L27393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27375-L27393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L27375-L27393) · [Before (L27079-L27170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L27079-L27170)

```diff
-             const uU = MU();
-             ! function(UU) {
-               let uU = !1,
-                 FU = !1;
-               const tU = () => {
-                 uU = !0, iU -= FU ? 1 : 0
-               };
-               UU.then(tU, tU), setTimeout((() => {
-                 FU = !uU, iU += FU ? 1 : 0, sU ||= FU
-               }), 0)
-             }(UU), BU++;
-             for (const FU of [...IU]) FU();
-             UU.then(uU, uU)
-           }
- 
-           function RU() {
- ... (76 more removed lines; see GitHub link above)
+             let ds = [];
+             return {
+               detach: () => {
+                 for (const xs of Array.from(ss.querySelectorAll("iframe"))) null !== xs.parentNode && Ys.test(xs.src) && (ds.push({
+                   frame: xs,
+                   parent: xs.parentNode,
+                   next: xs.nextSibling
+                 }), xs.remove())
+               },
+               reattach: () => {
+                 const ss = ds;
+                 ds = [];
+                 for (const {
+                     frame: ds,
+                     parent: xs,
+                     next: fs
+ ... (3 more added lines; see GitHub link above)
```

#### 1117. `bundles/bloxd.io/main.js` (Changed code · before: `L27172-L27175` → after: `L27395-L27397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27395-L27397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L27395-L27397) · [Before (L27172-L27175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L27172-L27175)

```diff
-             }() : fU,
-             OU = "turnstile-widget-popup",
-             TU = "turnstile-widget";
-           let HU = "hidden";
+             }
+           }
+           const rs = /\/recaptcha\/(releases\/|api\.js)/;
```

#### 1118. `bundles/bloxd.io/main.js` (Changed code · before: `L27178-L27201` → after: `L27400-L27404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27400-L27404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L27400-L27404) · [Before (L27178-L27201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L27178-L27201)

```diff
-             const UU = JU > 0;
-             let uU = HU;
-             zU ? arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && "shown" === HU ? uU = "silent" : "shown" !== HU ? UU ? uU = ZU ? "shown" : "silent" : "hidden" === HU && (0, LU.f)() && (uU = "silent") : !UU && kU && (uU = "silent") : uU = "hidden", uU !== HU && … [truncated]
-                 console.log("Setting turnstile widget popup state to", UU), HU = UU;
-                 const uU = document.getElementById(OU);
-                 if (uU) {
-                   const FU = function(UU, uU) {
-                     const FU = "silent" === UU;
-                     return {
-                       display: "hidden" === UU ? "none" : "block",
-                       opacity: FU && !uU ? "0" : "",
-                       visibility: FU && uU ? "hidden" : "",
-                       pointerEvents: FU ? "none" : ""
-                     }
-                   }(UU, (0, LU.f)());
-                   for (const UU in FU) uU.style[UU] = FU[UU];
- ... (8 more removed lines; see GitHub link above)
+             var ss;
+             const ds = Error.stackTraceLimit;
+             Error.stackTraceLimit = 6;
+             const xs = null !== (ss = (new Error).stack) && void 0 !== ss ? ss : "";
+             return Error.stackTraceLimit = ds, rs.test(xs)
```

#### 1119. `bundles/bloxd.io/main.js` (Changed code · before: `L27203-L27204` → after: `L27406-L27410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27406-L27410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L27406-L27410) · [Before (L27203-L27204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L27203-L27204)

```diff
-           let wU = null,
-             YU = 0;
+           const qs = "6LcPavIpAAAAANyg3LnQvmaWqESD8DUTRgQ7TRDk";
+           window.recaptchaQuieter ??= function() {
+             let ss = !1,
+               ds = !1,
+               xs = 0;
```

#### 1120. `bundles/bloxd.io/main.js` (Changed code · before: `L27206-L27213` → after: `L27412-L27413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27412-L27413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L27412-L27413) · [Before (L27206-L27213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L27206-L27213)

```diff
-           function VU() {
-             if (null !== wU) {
-               try {
-                 window.turnstile.remove(wU)
-               } catch (UU) {
-                 console.error("Failed to remove Turnstile widget:", UU)
-               }
-               wU = null
+             function fs() {
+               return ds && 0 === xs
```

#### 1121. `bundles/bloxd.io/main.js` (Changed code · before: `L27215-L27242` → after: `L27415-L27472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27415-L27472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L27415-L27472) · [Before (L27215-L27242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L27215-L27242)

```diff
-           }
-           const DU = (0, tU.memo)((function() {
-               const {
-                 t: UU
-               } = (0, gU.C)(), uU = async () => {
-                 var UU, uU;
-                 const FU = await cU.dequeue();
-                 if (FU.settled) return;
-                 zU = !0, ZU = !1, mU(!0), VU();
-                 const tU = ++YU,
-                   aU = {
-                     sitekey: null !== (UU = null === (uU = (0, qU.d)()) || void 0 === uU ? void 0 : uU.siteKey) && void 0 !== UU ? UU : NU.i,
-                     theme: "dark",
-                     action: "Greenlight",
-                     retry: "never",
-                     "refresh-expired": "never",
- ... (12 more removed lines; see GitHub link above)
+             let Bs = () => {},
+               Ys = () => {},
+               Xs = () => {},
+               rs = null;
+ 
+             function Es(ss) {
+               const ds = fs();
+               ss(), ds && !fs() ? Ys() : !ds && fs() && Bs()
+             }
+             return {
+               install: function(ds) {
+                 let {
+                   timers: xs,
+                   listeners: Es,
+                   isCalledFromRecaptcha: qs,
+                   frames: Ns,
+ ... (42 more added lines; see GitHub link above)
```

#### 1122. `bundles/bloxd.io/main.js` (Changed code · before: `L27244-L27260` → after: `L27474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L27474) · [Before (L27244-L27260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L27244-L27260)

```diff
-                   };
-                 (0, LU.e)();
-                 const gU = function() {
-                   const UU = performance.now();
-                   sU = iU > 0;
-                   let uU = null;
-                   const FU = UU => {
-                       var FU;
-                       null === (FU = uU) || void 0 === FU || FU.addFrame(UU)
-                     },
-                     tU = UU => {
-                       var FU;
-                       null === (FU = uU) || void 0 === FU || FU.addTask(UU)
-                     },
-                     aU = vU.e ? PU("long-animation-frame", FU) : null,
-                     gU = null === aU ? null : PU("longtask", tU);
- ... (1 more removed lines; see GitHub link above)
+                   }(ds), gs.set(ds, Gs), function() {
```

#### 1123. `bundles/bloxd.io/main.js` (Changed code · before: `L27262-L27279` → after: `L27476-L27490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27476-L27490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L27476-L27490) · [Before (L27262-L27279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L27262-L27279)

```diff
-                     const dU = performance.now(),
-                       AU = sU;
-                     null === (NU = uU) || void 0 === NU || NU.end(dU), setTimeout((() => {
-                       var NU, oU;
-                       null === aU || void 0 === aU || aU.takeRecords().forEach(FU), null === aU || void 0 === aU || aU.disconnect(), null === gU || void 0 === gU || gU.takeRecords().forEach(tU), null === gU || void 0 === gU || gU.disconnect(), (0, KU.o)({
-                         trigger: pU,
-                         outcome: nU,
-                         joinWaited: AU,
-                         durationMs: dU - UU,
-                         frames: null !== (NU = null === (oU = uU) || void 0 === oU ? void 0 : oU.read()) && void 0 !== NU ? NU : null
-                       })
-                     }), 1e3)
-                   }
-                 }();
-                 try {
-                   wU = window.turnstile.render(`#${TU}`, aU), (0, KU.s)(FU.trigger)
- ... (2 more removed lines; see GitHub link above)
+                     null === (ss = rs) || void 0 === ss || ss.markStarted(), rs = null
+                   }(), fs() && !Rs && (Rs = !0, setTimeout((() => {
+                     Rs = !1, fs() && Ns.detach()
+                   }), 0)))), Fs.call(this, ss, null !== (Bs = Gs) && void 0 !== Bs ? Bs : ds, xs)
+                 }, Es.removeEventListener = function(ss, ds, xs) {
+                   var fs;
+                   is.call(this, ss, null !== (fs = function(ss, ds) {
+                     if (es(ss, ds)) return gs.get(ds)
+                   }(ss, ds)) && void 0 !== fs ? fs : ds, xs)
+                 };
+                 let Rs = !1,
+                   Ss = null;
+ 
+                 function bs() {
+                   null !== Ss && (clearTimeout(Ss), Ss = null)
```

#### 1124. `bundles/bloxd.io/main.js` (Changed code · before: `L27281-L27355` → after: `L27492-L27538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27492-L27538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L27492-L27538) · [Before (L27281-L27355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L27281-L27355)

```diff
-                 await FU.onFulfilledPromise, gU(FU.trigger, FU.outcome),
-                   function(UU) {
-                     setTimeout((() => {
-                       UU === YU && VU()
-                     }), 0)
-                   }(tU)
-               };
-               return (0, tU.useEffect)((() => {
-                 lU.turnstileReadyPromise.then((async () => {
-                   for (;;) await uU(), cU.zo() && (zU = !1, mU())
-                 }), (() => {}))
-               }), []), (0, hU.jsx)("div", {
-                 id: OU,
-                 className: "TurnstileWidgetBody",
-                 style: {
-                   display: "none"
- ... (59 more removed lines; see GitHub link above)
+                 Xs = () => {
+                   bs(), Ns.reattach() && function() {
+                     let ss = () => {};
+                     const ds = new Promise((ds => {
+                       ss = ds
+                     }));
+                     rs = {
+                       started: ds,
+                       markStarted: ss
+                     }
+                   }()
+                 }, Bs = () => {
+                   bs(), Ns.detach()
+                 }, Ys = () => {
+                   for (const ss of us.keys()) Ls((ds => {
+                     const xs = us.get(ss);
+ ... (31 more added lines; see GitHub link above)
```

#### 1125. `bundles/bloxd.io/main.js` (Changed code · before: `L27426-L27430` → after: `L27541-L27543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6R27541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-908d774684107e3e3b46c61186a463a52705074b813e21c582e1d5ad693bf5c6) · [After (L27541-L27543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/main.js#L27541-L27543) · [Before (L27426-L27430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/main.js#L27426-L27430)

```diff
-           };
-           async function eU(UU, uU, FU) {
-             const tU = LU[UU];
-             return await cU(tU), hU(UU, uU, FU)
-           }
+           }();
+           const Ns = window.recaptchaQuieter;
+           let Ks = null;
```
