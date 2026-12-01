# Changed — Bundle Modifications Report (Part 006 / 073)

- **Updated at**: `2026-12-02T00:57 JST`
- **Part**: `6 / 73` (**294** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 005](part-005.md) · [Part 007 →](part-007.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/126.js` (2goem.1258214c → 1zrnn8.1a81ae0c · continued)

- **File**: `bundles/bloxd.io/chunks/js/126.js` (64 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b)

#### 45. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L1068-L1069` → after: `L489-L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L489-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/126.js#L489-L492) · [Before (L1068-L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/126.js#L1068-L1069)

```diff
-     function Xx() {
-       Promise.all([Ox.e(86), Ox.e(90), Ox.e(87), Ox.e(88), Ox.e(89), Ox.e(106), Ox.e(103), Ox.e(313), Ox.e(216), Ox.e(287), Ox.e(252), Ox.e(235), Ox.e(56)]).then((() => Ox(43602))).catch((() => {}))
+     function Xe(ee, Me) {
+       (null == Me || Me > ee.length) && (Me = ee.length);
+       for (var Pe = 0, Be = new Array(Me); Pe < Me; Pe++) Be[Pe] = ee[Pe];
+       return Be
```

#### 46. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L1072-L1082` → after: `L523-L525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L523-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/126.js#L523-L525) · [Before (L1072-L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/126.js#L1072-L1082)

```diff
-     function Ix() {
-       return cx.c.cancelDownloadForJoin(), (0, Jx.b)(), (0, Kx.g)(), (0, tx.d)(), (0, hx.h)(), Xx(), ox().then((xx => {
-         let {
-           startJoinLoad: Hx
-         } = xx;
-         Hx()
-       }), (() => {})), Dx ??= ix().then((xx => ((0, Sx.g)("phase_chunk"), xx.startWasmPlay(), (0, Sx.g)("phase_start"), xx.followPageUiPack((xx => {
-         rx.c.showGamePack(xx)
-       })), xx)), (xx => {
-         throw Dx = null, xx
-       })), Dx
+     function Te(ee, Me) {
+       var Pe = "application/x-moz-file" === ee.type || (0, ve.b)(ee, Me);
+       return [Pe, Pe ? null : Le(Me)]
```

#### 47. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L1085-L1088` → after: `L528-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L528-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/126.js#L528-L536) · [Before (L1085-L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/126.js#L1085-L1088)

```diff
-     function jx() {
-       return Xx(), Ox.e(127).then((() => Ox(43636))).catch((() => {})), ix().then((() => {
-         (0, Sx.g)("phase_chunk")
-       }))
+     function xe(ee, Me, Pe) {
+       if (He(ee.size))
+         if (He(Me) && He(Pe)) {
+           if (ee.size > Pe) return [!1, Ce(Pe)];
+           if (ee.size < Me) return [!1, We(Me)]
+         } else {
+           if (He(Me) && ee.size < Me) return [!1, We(Me)];
+           if (He(Pe) && ee.size > Pe) return [!1, Ce(Pe)]
+         } return [!0, null]
```

#### 48. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L1091-L1094` → after: `L539-L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L539-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/126.js#L539-L540) · [Before (L1091-L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/126.js#L1091-L1094)

```diff
-     function Nx() {
-       return ix().then((xx => {
-         xx.startWasmPreviews(), xx.prefetchWasmPreviews()
-       }))
+     function He(ee) {
+       return void 0 !== ee && null !== ee
```

#### 49. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L1110` → after: `L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/126.js#L544) · [Before (L1110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/126.js#L1110)

```diff
-       return !0 !== xx.rH && !(0, Jx.e)(xx.error)
+       return "function" === typeof ee.isPropagationStopped ? ee.isPropagationStopped() : "undefined" !== typeof ee.cancelBubble && ee.cancelBubble
```

#### 50. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L1114-L1128` → after: `L548-L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L548-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/126.js#L548-L550) · [Before (L1114-L1128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/126.js#L1114-L1128)

```diff
-       const Hx = xx.asError(),
-         {
-           debugResult: Ox
-         } = Hx;
-       if (tx.has(Ox) || !Sx(Ox)) return;
-       tx.add(Ox), console.log("Failed to join lobby:", Hx.message);
-       const Jx = "timedOut" === Ox.gameServerUnreachable;
-       (0, Kx.reportClientError)("matchmake_failed", Hx.message, Jx ? "CONNECT_TO_GAME_SERVER_TIMEOUT" : rx.k[Hx.code]);
-       const {
-         error: Dx
-       } = Ox;
-       if (Dx instanceof hx.m && "default" !== Dx.packSource) {
-         const xx = (0, cx.g)("js", "game" === Dx.packSource ? "game" : "page", (0, cx.k)(Dx));
-         (0, Kx.reportClientError)("texture_pack", Dx, xx)
-       }
+       return ee.dataTransfer ? Array.prototype.some.call(ee.dataTransfer.types, (function(ee) {
+         return "Files" === ee || "application/x-moz-file" === ee
+       })) : !!ee.target && !!ee.target.files
```

#### 51. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L1143` → after: `L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/126.js#L554) · [Before (L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/126.js#L1143)

```diff
-       return cx(xx) === rx.e.gameOrPluginOnPlayerAuthRejected.code
+       ee.preventDefault()
```

#### 52. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L1146-L1147` → after: `L557-L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L557-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/126.js#L557-L564) · [Before (L1146-L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/126.js#L1146-L1147)

```diff
-     function cx(xx) {
-       return "object" === typeof xx && null !== xx ? xx.code : void 0
+     function ce() {
+       for (var ee = arguments.length, Me = new Array(ee), Pe = 0; Pe < ee; Pe++) Me[Pe] = arguments[Pe];
+       return function(ee) {
+         for (var Pe = arguments.length, Be = new Array(Pe > 1 ? Pe - 1 : 0), fe = 1; fe < Pe; fe++) Be[fe - 1] = arguments[fe];
+         return Me.some((function(Me) {
+           return !qe(ee) && Me && Me.apply(void 0, [ee].concat(Be)), qe(ee)
+         }))
+       }
```

#### 53. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L1151-L1152` → after: `L568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/126.js#L568) · [Before (L1151-L1152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/126.js#L1151-L1152)

```diff
-       var Hx;
-       return null !== (Hx = Object.keys(Kx.d).find((Hx => Kx.d[Hx] === xx))) && void 0 !== Hx ? Hx : null
+       return "audio/*" === ee || "video/*" === ee || "image/*" === ee || "text/*" === ee || /\w+\/[-+.\w]+/g.test(ee)
```

#### 54. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L1156-L1162` → after: `L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/126.js#L572) · [Before (L1156-L1162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/126.js#L1156-L1162)

```diff
-       return "notWhitelisted" === xx ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
-     }
-     const Sx = {
-       private: "customLobby:cantJoinPrivate",
-       notWhitelisted: "customLobby:cantJoinNotWhitelisted",
-       banned: "customLobby:cantJoinBanned",
-       adminLocked: "customLobby:cantJoinAdminLocked"
+       return /^.*\.[\w]+$/.test(ee)
```

#### 55. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L1164-L1170` → after: `L574-L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L574-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/126.js#L574-L577) · [Before (L1164-L1170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/126.js#L1164-L1170)

```diff
-   },
-   10426: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       d: () => Sx,
-       g: () => tx
-     });
-     var rx = Ox(409);
+     var he = ["children"],
+       te = ["open"],
+       eM = ["refKey", "role", "onKeyDown", "onFocus", "onBlur", "onClick", "onDragEnter", "onDragOver", "onDragLeave", "onDrop"],
+       MM = ["refKey", "onChange", "onClick"];
```

#### 56. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L1173-L1177` → after: `L580-L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L580-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/126.js#L580-L608) · [Before (L1173-L1177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/126.js#L1173-L1177)

```diff
-       if (!xx.startsWith("{")) return xx;
-       let Hx;
-       try {
-         Hx = JSON.parse(xx)
-       } catch {
+       return function(ee) {
+         if (Array.isArray(ee)) return EM(ee)
+       }(ee) || function(ee) {
+         if ("undefined" !== typeof Symbol && null != ee[Symbol.iterator] || null != ee["@@iterator"]) return Array.from(ee)
+       }(ee) || fM(ee) || function() {
+         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
+       }()
+     }
+ 
+     function BM(ee, Me) {
+       return function(ee) {
+         if (Array.isArray(ee)) return ee
+       }(ee) || function(ee, Me) {
+         var Pe = null == ee ? null : "undefined" !== typeof Symbol && ee[Symbol.iterator] || ee["@@iterator"];
+         if (null == Pe) return;
+         var Be, fe, Ee = [],
+ ... (13 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L1191-L1192` → after: `L623-L626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L623-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/126.js#L623-L626) · [Before (L1191-L1192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/126.js#L1191-L1192)

```diff
-     function Jx(xx) {
-       return (0, hx.z)(cx.f.get().getCurrentLanguageCode(), xx.translationKey, xx.params)
+     function EM(ee, Me) {
+       (null == Me || Me > ee.length) && (Me = ee.length);
+       for (var Pe = 0, Be = new Array(Me); Pe < Me; Pe++) Be[Pe] = ee[Pe];
+       return Be
```

#### 58. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L1195-L1197` → after: `L629-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L629-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/126.js#L629-L637) · [Before (L1195-L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/126.js#L1195-L1197)

```diff
-     function tx(xx) {
-       const Hx = Kx(xx);
-       return "string" === typeof Hx ? Hx : Jx(Hx)
+     function NM(ee, Me) {
+       var Pe = Object.keys(ee);
+       if (Object.getOwnPropertySymbols) {
+         var Be = Object.getOwnPropertySymbols(ee);
+         Me && (Be = Be.filter((function(Me) {
+           return Object.getOwnPropertyDescriptor(ee, Me).enumerable
+         }))), Pe.push.apply(Pe, Be)
+       }
+       return Pe
```

#### 59. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L1201-L1207` → after: `L641-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L641-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/126.js#L641-L649) · [Before (L1201-L1207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/126.js#L1201-L1207)

```diff
-       const Hx = Kx(xx);
-       return "string" === typeof Hx ? Hx : Jx({
-         translationKey: "moderation:kicked",
-         params: {
-           reason: Jx(Hx)
-         }
-       })
+       for (var Me = 1; Me < arguments.length; Me++) {
+         var Pe = null != arguments[Me] ? arguments[Me] : {};
+         Me % 2 ? NM(Object(Pe), !0).forEach((function(Me) {
+           FM(ee, Me, Pe[Me])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ee, Object.getOwnPropertyDescriptors(Pe)) : NM(Object(Pe)).forEach((function(Me) {
+           Object.defineProperty(ee, Me, Object.getOwnPropertyDescriptor(Pe, Me))
+         }))
+       }
+       return ee
```

#### 60. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L1219-L1220` → after: `L652-L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L652-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/126.js#L652-L658) · [Before (L1219-L1220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/126.js#L1219-L1220)

```diff
-     function hx(xx) {
-       Kx.add(xx)
+     function FM(ee, Me, Pe) {
+       return Me in ee ? Object.defineProperty(ee, Me, {
+         value: Pe,
+         enumerable: !0,
+         configurable: !0,
+         writable: !0
+       }) : ee[Me] = Pe, ee
```

#### 61. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L1222-L1224` → after: `L660-L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L660-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/126.js#L660-L672) · [Before (L1222-L1224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/126.js#L1222-L1224)

```diff
-     class cx {
-       constructor(xx, Hx) {
-         this.joinSignal = xx, this.onWaiting = Hx, this.deadline = null, this.waits = 0, Kx.has(xx) && (this.deadline = performance.now())
+ 
+     function gM(ee, Me) {
+       if (null == ee) return {};
+       var Pe, Be, fe = function(ee, Me) {
+         if (null == ee) return {};
+         var Pe, Be, fe = {},
+           Ee = Object.keys(ee);
+         for (Be = 0; Be < Ee.length; Be++) Pe = Ee[Be], Me.indexOf(Pe) >= 0 || (fe[Pe] = ee[Pe]);
+         return fe
+       }(ee, Me);
+       if (Object.getOwnPropertySymbols) {
+         var Ee = Object.getOwnPropertySymbols(ee);
+         for (Be = 0; Be < Ee.length; Be++) Pe = Ee[Be], Me.indexOf(Pe) >= 0 || Object.prototype.propertyIsEnumerable.call(ee, Pe) && (fe[Pe] = ee[Pe])
```

#### 62. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L1226-L1245` → after: `L674-L966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L674-L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/126.js#L674-L966) · [Before (L1226-L1245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/126.js#L1226-L1245)

```diff
-       async waitToAskAgain(xx) {
-         if (this.joinSignal.aborted) return "left";
-         const Hx = function(xx, Hx) {
-             let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
-             const rx = Math.min(Math.max(xx * 2 ** Hx, 2e3), 15e3);
-             return Math.round(rx * (.75 + .5 * Ox()))
-           }(xx, this.waits),
-           Ox = performance.now();
-         return this.deadline ??= Ox + 18e4, Ox + Hx > this.deadline ? "over" : (this.waits++, this.onWaiting(!0), await
-           function(xx, Hx) {
-             if (Hx.aborted) return Promise.resolve(!1);
-             return new Promise((Ox => {
-               const rx = () => {
-                   clearTimeout(Kx), Ox(!1)
-                 },
-                 Kx = setTimeout((() => {
- ... (4 more removed lines; see GitHub link above)
+       return fe
+     }
+     var UM = (0, Be.forwardRef)((function(ee, Me) {
+       var Pe = ee.children,
+         fe = iM(gM(ee, he)),
+         Ee = fe.open,
+         Ne = gM(fe, te);
+       return (0, Be.useImperativeHandle)(Me, (function() {
+         return {
+           open: Ee
+         }
+       }), [Ee]), Be.createElement(Be.Fragment, null, Pe(QM(QM({}, Ne), {}, {
+         open: Ee
+       })))
+     }));
+     UM.displayName = "Dropzone";
+ ... (277 more added lines; see GitHub link above)
```

#### 63. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L1248-L1272` → after: `L976-L1042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L976-L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/126.js#L976-L1042) · [Before (L1248-L1272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/126.js#L1248-L1272)

```diff
-           }(Hx, this.joinSignal) ? "again" : "left")
-       }
-       placed() {
-         this.waits > 0 && this.onWaiting(!1)
-       }
-     }
-     async function Jx(xx, Hx, Ox) {
-       let Kx = xx;
-       for (;;) {
-         if (!Kx.result.isError()) return Ox.placed(), Kx;
-         const xx = Kx.result.asError(),
-           {
-             retryAfterMs: hx,
-             ...cx
-           } = xx.debugResult;
-         if (void 0 === hx) return Kx;
- ... (9 more removed lines; see GitHub link above)
+           } else ye.current && (We({
+             type: "openDialog"
+           }), le(), ye.current.value = null, ye.current.click())
+         }), [We, le, Ge, ue, ZM, iM, Xe, Fe]),
+         IM = (0, Be.useCallback)((function(ee) {
+           Ve.current && Ve.current.isEqualNode(ee.target) && (" " !== ee.key && "Enter" !== ee.key && 32 !== ee.keyCode && 13 !== ee.keyCode || (ee.preventDefault(), rM()))
+         }), [Ve, rM]),
+         DM = (0, Be.useCallback)((function() {
+           We({
+             type: "focus"
+           })
+         }), []),
+         bM = (0, Be.useCallback)((function() {
+           We({
+             type: "blur"
+           })
+ ... (51 more added lines; see GitHub link above)
```

#### 64. `bundles/bloxd.io/chunks/js/126.js` (Changed code · before: `L1274-L1275` → after: `L1044-L1111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33bR1044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-07de8eb96e4e8f0fe77135048befec55afab851636a7ddae1433d089f37fa33b) · [After (L1044-L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/126.js#L1044-L1111) · [Before (L1274-L1275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/126.js#L1274-L1275)

```diff
-         }
-         Kx = await Hx()
+         }), [Ve, IM, DM, bM, vM, OM, RM, uM, SM, Ie, De, fe]),
+         JM = (0, Be.useCallback)((function(ee) {
+           ee.stopPropagation()
+         }), []),
+         XM = (0, Be.useMemo)((function() {
+           return function() {
+             var ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
+               Me = ee.refKey,
+               Pe = void 0 === Me ? "ref" : Me,
+               Be = ee.onChange,
+               fe = ee.onClick,
+               Ee = gM(ee, MM);
+             return QM(QM({}, FM({
+               accept: Je,
+               multiple: Fe,
+               type: "file",
+ ... (52 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/127.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/127.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009)

#### 1. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L4-L6` → after: `L4-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L4-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/127.js#L4-L446) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/127.js#L4-L6)

```diff
-   6185: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       c: () => Kx
+   6167: (ee, Me, Pe) => {
+     function Be(ee) {
+       return Be = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ee) {
+         return typeof ee
+       } : function(ee) {
+         return ee && "function" == typeof Symbol && ee.constructor === Symbol && ee !== Symbol.prototype ? "symbol" : typeof ee
+       }, Be(ee)
+     }
+     Object.defineProperty(Me, "__esModule", {
+       value: !0
+     }), Me.default = void 0;
+     var fe = Ke(Pe(1251)),
+       Ee = function(ee, Me) {
+         if (!Me && ee && ee.__esModule) return ee;
+         if (null === ee || "object" !== Be(ee) && "function" !== typeof ee) return {
+           default: ee
+ ... (427 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L8-L18` → after: `L448-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L448-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/127.js#L448-L449) · [Before (L8-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/127.js#L8-L18)

```diff
-     var rx = Ox(1373);
-     async function Kx(xx) {
-       const Hx = await fetch(`${rx.clientSideServerUrls.s3Url}/${xx}`, {
-         headers: {
-           Accept: "application/json"
-         }
-       });
-       if (404 === Hx.status || 403 === Hx.status) return null;
-       if (!Hx.ok) throw new Error(`Failed to download the texture pack (${Hx.status})`);
-       return await Hx.json()
-     }
+     var Ie = re;
+     Me.default = Ie
```

#### 3. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L20` → after: `L451-L518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L451-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/127.js#L451-L518) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/127.js#L20)

```diff
-   43636: (xx, Hx, Ox) => {
+   6164: (ee, Me, Pe) => {
+     var Be;
+     Me.c = void 0;
+     var fe = ((Be = Pe(6167)) && Be.__esModule ? Be : {
+       default: Be
+     }).default;
+     Me.c = fe
+   },
+   6182: (ee, Me) => {
+     Object.defineProperty(Me, "__esModule", {
+       value: !0
+     }), Me.capitalize = function(ee) {
+       return ee.charAt(0).toUpperCase() + ee.substr(1)
+     }, Me.clamp = function(ee, Me, Pe) {
+       return Math.min(Math.max(ee, Me), Pe)
+     }
+ ... (52 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L22` → after: `L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/127.js#L520) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/127.js#L22)

```diff
-       gamePackSource: () => hx
+       default: () => be
```

#### 5. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L24-L27` → after: `L522-L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L522-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/127.js#L522-L701) · [Before (L24-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/127.js#L24-L27)

```diff
-     var rx = Ox(6185),
-       Kx = Ox(1824);
- 
-     function hx(xx) {
+     var Be = function() {
+         if ("undefined" !== typeof Map) return Map;
+ 
+         function ee(ee, Me) {
+           var Pe = -1;
+           return ee.some((function(ee, Be) {
+             return ee[0] === Me && (Pe = Be, !0)
+           })), Pe
+         }
+         return function() {
+           function Me() {
+             this.__entries__ = []
+           }
+           return Object.defineProperty(Me.prototype, "size", {
+             get: function() {
+               return this.__entries__.length
+ ... (164 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/127.js` (Changed code · before: `L29-L32` → after: `L703-L799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009R703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-386880278d0036aaf58d385d79a92f0ffaf4614204c2e6fff2627a7a36b63009) · [After (L703-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/127.js#L703-L799) · [Before (L29-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/127.js#L29-L32)

```diff
-         packKey: async Hx => (await Kx.b.getGame(xx, Hx, !0)).customTexturePackKey,
-         fetchPack: rx.c
-       }
-     }
+         x: ee,
+         y: Me,
+         width: Pe,
+         height: Be
+       }
+     }
+     var Ze = function() {
+         function ee(ee) {
+           this.broadcastWidth = 0, this.broadcastHeight = 0, this.contentRect_ = ue(0, 0, 0, 0), this.target = ee
+         }
+         return ee.prototype.isActive = function() {
+           var ee = Re(this.target);
+           return this.contentRect_ = ee, ee.width !== this.broadcastWidth || ee.height !== this.broadcastHeight
+         }, ee.prototype.broadcastRect = function() {
+           var ee = this.contentRect_;
+           return this.broadcastWidth = ee.width, this.broadcastHeight = ee.height, ee
+ ... (81 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/128.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/128.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf)

#### 1. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/128.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/128.js#L2)

```diff
- export const ids = [127, 128];
+ export const ids = [128, 133];
```

#### 2. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L4` → after: `L4-L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L4-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/128.js#L4-L697) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/128.js#L4)

```diff
-   6185: (xx, Hx, Ox) => {
+   6138: (ee, Me, Pe) => {
+     var Be = Pe(6143);
+ 
+     function fe() {}
+ 
+     function Ee() {}
+     Ee.resetWarningCache = fe, ee.exports = function() {
+       function ee(ee, Me, Pe, fe, Ee, Ne) {
+         if (Ne !== Be) {
+           var Qe = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
+           throw Qe.name = "Invariant Violation", Qe
+         }
+       }
+ 
+       function Me() {
+         return ee
+ ... (678 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L8-L12` → after: `L701-L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L701-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/128.js#L701-L745) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/128.js#L8-L12)

```diff
-     var rx = Ox(1373);
-     async function Kx(xx) {
-       const Hx = await fetch(`${rx.clientSideServerUrls.s3Url}/${xx}`, {
-         headers: {
-           Accept: "application/json"
+     var Be = Pe(59),
+       fe = Pe(36);
+ 
+     function Ee(ee, Me) {
+       var Pe;
+       const [Ee, Ne] = (0, Be.useState)(null !== (Pe = fe.k.getItem(ee)) && void 0 !== Pe ? Pe : Me);
+       return [Ee, Me => {
+         fe.k.setItem(ee, Me), Ne(Me)
+       }]
+     }
+   },
+   7765: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       B: () => fe,
+       D: () => re,
+       E: () => Ee,
+ ... (29 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L14-L82` → after: `L747-L774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L747-L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/128.js#L747-L774) · [Before (L14-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/128.js#L14-L82)

```diff
-       });
-       if (404 === Hx.status || 403 === Hx.status) return null;
-       if (!Hx.ok) throw new Error(`Failed to download the texture pack (${Hx.status})`);
-       return await Hx.json()
-     }
-   },
-   43636: (xx, Hx, Ox) => {
-     Ox.r(Hx), Ox.d(Hx, {
-       gamePackSource: () => hx
-     });
-     var rx = Ox(6185),
-       Kx = Ox(1824);
- 
-     function hx(xx) {
-       return {
-         packKey: async Hx => (await Kx.b.getGame(xx, Hx, !0)).customTexturePackKey,
- ... (53 more removed lines; see GitHub link above)
+       },
+       Ee = ["popular", "updated", "newest"],
+       Ne = 3,
+       Qe = 32,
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
+ ... (12 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/128.js` (Changed code · before: `L84-L108` → after: `L776-L788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edfR776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-a902da99aada7d3ea6b9a0551b78ef0d042e14a088ebc56afb353f86de0e7edf) · [After (L776-L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/128.js#L776-L788) · [Before (L84-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/128.js#L84-L108)

```diff
-       await (null === (xx = jx) || void 0 === xx ? void 0 : xx.invalidateTrafficCode())
-     }
-     async function Tx(xx, Hx, Ox) {
-       let hx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
-       ox();
-       const tx = null !== hx && void 0 !== hx ? hx : await (0, Jx.fetchAnonymousUserContext)(!0);
-       if (jx = tx, tx.isLoggedIn()) throw new Error("the shell's page joins as a guest only");
-       const Sx = await Kx.b.matchmakePlayer(tx, Hx, xx, (0, cx.e)()),
-         ix = performance.now();
-       if (!("gameServerHost" in Sx)) throw new Error(`matchmaking refused: ${Sx.failReason}`);
-       const Xx = rx.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(Sx.gameServerHost);
-       if (Xx.isError()) throw new Error(`no socket URL for ${Sx.gameServerHost}: ${Xx.asError().message}`);
-       const Ix = {
-         endpoint: Xx.getValue(),
-         gameNameWithVariation: Sx.gameNameWithVariation,
-         lobbyName: Sx.lobbyName
- ... (9 more removed lines; see GitHub link above)
+       return ee === Re || null !== (Me = null === ee || void 0 === ee ? void 0 : ee.startsWith(ue)) && void 0 !== Me && Me
+     }
+ 
+     function Se(ee, Me) {
+       return `shaderPacks/${ee}/${Me}.json`
+     }
+ 
+     function re(ee, Me, Pe, Be) {
+       return null === Me.renderId ? Ie(ee, Me.baselineVersion, Pe, Be) : `${ee}/${function(ee,Me,Pe,Be){return`shaderPacks/${ee}/${Me}/${Pe}-${Be}.webp`}(Me.packId,Me.renderId,Pe,Be)}`
+     }
+ 
+     function Ie(ee, Me, Pe, Be) {
+       return `${ee}/${function(ee,Me,Pe){return`shaderPacks/baseline/${ee}/${Me}-${Pe}.webp`}(Me,Pe,Be)}`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/129.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/129.js` (61 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15)

#### 1. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/129.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/129.js#L2)

```diff
- export const ids = [129];
+ export const ids = [129, 191];
```

#### 2. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L4-L9` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/129.js#L4-L6) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/129.js#L4-L9)

```diff
-   6192: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       b: () => Ix,
-       f: () => ax,
-       j: () => jx,
-       n: () => Tx
+   10389: (ee, Me, Pe) => {
+     Pe.r(Me), Pe.d(Me, {
+       default: () => YM
```

#### 3. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L11-L21` → after: `L8-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L8-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/129.js#L8-L56) · [Before (L11-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/129.js#L11-L21)

```diff
-     var rx = Ox(64),
-       Kx = Ox(6198),
-       hx = Ox(5416),
-       cx = Ox(1672),
-       Jx = Ox(4492),
-       tx = Ox(1271),
-       Sx = Ox.n(tx),
-       Dx = Ox(1662),
-       ox = Ox(2082),
-       ix = Ox(6223),
-       Xx = Ox(1484);
+     var Be = Pe(1780),
+       fe = Pe(24),
+       Ee = Pe(5678),
+       Ne = Pe(59),
+       Qe = Pe(1697);
+     var Fe = Pe(2269),
+       ge = Pe(1769),
+       Ue = Pe(1605),
+       Ke = Pe(1355),
+       ke = Pe(10391),
+       ie = Pe(10396),
+       de = Pe(5564),
+       me = Pe(177),
+       Oe = Pe(1276),
+       Re = Pe(26),
+       ue = Pe(1411),
+ ... (33 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L25-L31` → after: `L60-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L60-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/129.js#L60-L61) · [Before (L25-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/129.js#L25-L31)

```diff
-         label: Hx,
-         onClick: Ox,
-         checked: rx,
-         circleInfoText: Kx,
-         className: Jx,
-         disabled: tx,
-         note: Dx
+         onApply: Me,
+         onSkip: Pe
```

#### 5. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L33-L38` → after: `L63-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L63-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/129.js#L63-L77) · [Before (L33-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/129.js#L33-L38)

```diff
-       return (0, Xx.jsxs)("div", {
-         "aria-disabled": tx || void 0,
-         "data-pad-focusable": !0,
-         className: Sx()("SettingBox CheckboxContainer", {
-           [Jx]: Jx,
-           SettingBoxDisabled: tx
+       const {
+         t: Be
+       } = (0, Ke.A)();
+       return pe(), (0, ze.jsx)(We.j, {
+         icon: "download",
+         title: "customTexturePack:downloadTitle",
+         subtitle: (0, ze.jsxs)("div", {
+           className: "CustomTexturePackDownloaderSubtitleText",
+           children: [Be("customTexturePack:downloadPrompt"), (0, ze.jsx)("div", {
+             className: "CustomTexturePackDownloaderWarningText",
+             children: Be("customTexturePack:authorWarning")
+           }), (0, ze.jsx)("div", {
+             className: "CustomTexturePackDownloaderSecondaryText",
+             children: Be("customTexturePack:existingPackSaved")
+           })]
```

#### 6. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L40-L41` → after: `L79-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L79-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/129.js#L79-L81) · [Before (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/129.js#L40-L41)

```diff
-         onClick: () => {
-           tx || Ox(!rx)
+         confirm: {
+           text: "general:apply",
+           onClick: Me
```

#### 7. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L43-L66` → after: `L83-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L83-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/129.js#L83-L86) · [Before (L43-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/129.js#L43-L66)

```diff
-         children: [(0, Xx.jsxs)("div", {
-           className: "CheckboxInputAndText",
-           children: [(0, Xx.jsx)("label", {
-             className: "CheckboxClickableLabel",
-             children: (0, Xx.jsx)(hx.c, {
-               className: "SettingsCheckbox",
-               checked: rx,
-               disabled: tx,
-               onChange: () => {}
-             })
-           }), (0, Xx.jsxs)("div", {
-             className: "CheckboxText",
-             children: [Hx, Kx && (0, Xx.jsx)("span", {
-               onClick: xx => xx.stopPropagation(),
-               children: (0, Xx.jsx)(cx.c, {
-                 className: "SettingsTextInputCircleInfo",
- ... (8 more removed lines; see GitHub link above)
+         cancel: {
+           text: "customTexturePack:skip",
+           onClick: Pe
+         }
```

#### 8. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L72-L87` → after: `L92-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L92-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/129.js#L92-L93) · [Before (L72-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/129.js#L72-L87)

```diff
-         name: Hx,
-         onChange: Ox,
-         min: Kx,
-         max: hx,
-         step: Jx,
-         initValue: tx,
-         circleInfoText: Dx,
-         format: ox,
-         className: ix,
-         padStep: Ix,
-         disabled: jx = !1,
-         selectableMax: Nx,
-         cappedNote: Ax,
-         note: Tx,
-         onChangeComplete: ax,
-         labelAction: Px
+         onRetry: Me,
+         onSkip: Pe
```

#### 9. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L89-L137` → after: `L95-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L95-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/129.js#L95-L106) · [Before (L89-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/129.js#L89-L137)

```diff
-       const [zx, Wx] = (0, rx.useState)(tx), Yx = (0, rx.useRef)(tx);
-       (0, rx.useEffect)((() => {
-         Yx.current = tx, Wx(tx)
-       }), [tx]);
-       const Fx = void 0 !== Nx && Nx < hx,
-         ux = Fx ? {
-           "--slider-selectable": (Nx - Kx) / (hx - Kx)
-         } : void 0,
-         dx = Fx && Ax ? Ax : Tx,
-         Gx = (0, Xx.jsxs)("div", {
-           className: "SliderText",
-           children: [`${Hx}: ${ox?ox(zx):zx}`, Dx && (0, Xx.jsx)(cx.c, {
-             className: "SettingsTextInputCircleInfo",
-             hoverInfo: Dx
-           })]
-         });
- ... (33 more removed lines; see GitHub link above)
+       return pe(), (0, ze.jsx)(We.j, {
+         icon: "face-worried",
+         title: "customTexturePack:errorTitle",
+         subtitle: "customTexturePack:checkFailed",
+         confirm: {
+           text: "general:tryAgain",
+           onClick: Me
+         },
+         cancel: {
+           text: "customTexturePack:skip",
+           onClick: Pe
+         }
```

#### 10. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L140` → after: `L109-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L109-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/129.js#L109-L124) · [Before (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/129.js#L140)

```diff
-     const Nx = new Set(["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"]);
+     async function se(ee, Me) {
+       let Pe = !1;
+       const Be = Ue.NotificationProvider.showCustomPopup({
+           body: Me => ee((() => {
+             Pe = !0, Me()
+           }), Me),
+           disableExitButton: !0,
+           disablePressBackgroundToClose: !0
+         }),
+         fe = () => {
+           Be.tearDownNotification()
+         };
+       return null === Me || void 0 === Me || Me.addEventListener("abort", fe, {
+         once: !0
+       }), await Be.getResult(), null === Me || void 0 === Me || Me.removeEventListener("abort", fe), Pe && !(null !== Me && void 0 !== Me && Me.aborted)
+     }
```

#### 11. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L143-L144` → after: `L127-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L127-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/129.js#L127-L167) · [Before (L143-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/129.js#L143-L144)

```diff
-       var Hx;
-       return (null !== (Hx = String(xx).split(".")[1]) && void 0 !== Hx ? Hx : "").length
+       return se(((ee, Me) => (0, ze.jsx)(je, {
+         onRetry: ee,
+         onSkip: Me
+       })), ee)
+     }
+ 
+     function te() {
+       return se(((ee, Me) => (0, ze.jsx)(ce, {
+         onApply: ee,
+         onSkip: Me
+       })))
+     }
+     te.failed = (ee, Me) => (0, xe.g)(Me) ? Promise.resolve(!1) : he();
+     let eM = {
+       wanted: !1
+     };
+ ... (25 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L149-L164` → after: `L172-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L172-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/129.js#L172-L175) · [Before (L149-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/129.js#L149-L164)

```diff
-         value: Hx,
-         min: Ox,
-         max: hx,
-         step: cx,
-         onChange: Jx,
-         orientation: tx,
-         reverse: Sx,
-         setIsChanging: Dx,
-         tooltip: ox,
-         labels: Ix,
-         handleLabel: jx,
-         format: fx,
-         onChangeStart: Tx,
-         onChangeComplete: ax,
-         padStep: Px,
-         disabled: zx = !1
+         schematicId: Me,
+         texturePackKey: Pe,
+         fetched: Be,
+         onClose: fe
```

#### 13. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L166-L181` → after: `L177-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L177-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/129.js#L177-L196) · [Before (L166-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/129.js#L166-L181)

```diff
-       const Wx = (0, rx.useRef)(null),
-         Yx = (0, rx.useRef)(null);
-       (0, rx.useLayoutEffect)((() => {
-         var xx, Hx, Ox;
-         const rx = null !== (xx = null === (Hx = Wx.current) || void 0 === Hx ? void 0 : Hx.querySelector(".rangeslider")) && void 0 !== xx ? xx : null;
-         null === rx || void 0 === rx || rx.setAttribute("data-pad-slider", ""), null === rx || void 0 === rx || rx.setAttribute("data-pad-focusable", ""), null === rx || void 0 === rx || null === (Ox = rx.querySelector(".rangeslider__handle")) || void 0 === Ox || Ox.setAttribute( … [truncated]
-       }), []), (0, rx.useLayoutEffect)((() => {
-         var xx, Hx;
-         zx ? null === (xx = Yx.current) || void 0 === xx || xx.setAttribute("aria-disabled", "true") : null === (Hx = Yx.current) || void 0 === Hx || Hx.removeAttribute("aria-disabled")
-       }), [zx]);
-       const Fx = Math.max(Ax(cx), Ax(Ox)),
-         ux = xx => {
-           if (xx >= hx) return hx;
-           if (xx <= Ox) return Ox;
-           const Hx = Number((Math.round((xx - Ox) / cx) * cx + Ox).toFixed(Fx));
-           return Math.min(hx, Math.max(Ox, Hx))
+       const [Ee, Qe] = (0, Ne.useState)("prompt"), [Fe, ge] = (0, Ne.useState)(null), Ue = (0, BM.b)();
+ 
+       function Ke() {
+         fe()
+       }
+       return "prompt" === Ee ? (0, ze.jsx)(ce, {
+         onApply: async function() {
+           Qe("downloading");
+           try {
+             const ee = null !== Be && void 0 !== Be ? Be : await FM(Me, Pe);
+             if (!Ue.current) return;
+             if (!ee) return void fe();
+             if ((0, ye.k)(ee.pack)) return void Qe("refused");
+             const Ee = Ce.e.toJson(),
+               Ne = Ce.e.isUsingTemporaryTexturePack() ? "customGame" : "player";
+             if (Ce.e.setFromJson(ee.pack, "customGame"), await Ce.e.saveTemporaryTexturePack(ee.key), Ue.current) return void(0, Ze.reloadBloxd)();
+ ... (4 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L183-L192` → after: `L198-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L198-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/129.js#L198-L220) · [Before (L183-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/129.js#L183-L192)

```diff
-         dx = (0, rx.useRef)(ax);
-       dx.current = ax, (0, rx.useEffect)((() => {
-         const xx = Wx.current;
-         if (!xx) return;
-         const Hx = xx => {
-           var Hx;
-           Nx.has(xx.key) && (null === (Hx = dx.current) || void 0 === Hx || Hx.call(dx))
-         };
-         return xx.addEventListener("keyup", Hx), () => {
-           xx.removeEventListener("keyup", Hx)
+         onSkip: Ke
+       }) : "downloading" === Ee ? (0, ze.jsx)(We.j, {
+         icon: "download",
+         title: "customTexturePack:downloading",
+         subtitle: (0, ze.jsx)("div", {
+           className: "CustomTexturePackDownloaderLogoLoaderContainer",
+           children: (0, ze.jsx)(Ye.d, {
+             showFace: !0
+           })
+         })
+       }) : "error" === Ee ? (0, ze.jsx)(We.j, {
+         icon: "face-worried",
+         title: "customTexturePack:errorTitle",
+         subtitle: Fe,
+         confirm: {
+           text: "customTexturePack:refreshPage",
+ ... (7 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L194-L216` → after: `L222-L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L222-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/129.js#L222-L228) · [Before (L194-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/129.js#L194-L216)

```diff
-       }), []);
-       const Gx = (0, rx.useRef)(null),
-         bx = (0, rx.useRef)((() => {}));
-       bx.current = () => {
-         null === Dx || void 0 === Dx || Dx(!1), null === ax || void 0 === ax || ax()
-       }, (0, rx.useLayoutEffect)((() => {
-         const xx = Gx.current,
-           Hx = Wx.current;
-         let Ox = !1;
-         const rx = () => {
-             xx.state.active && xx.handleEnd()
-           },
-           Kx = xx => {
-             Ox = Array.from(xx.touches).some((xx => xx.target instanceof Node && Hx.contains(xx.target))), "touchcancel" !== xx.type || Ox || rx()
-           },
-           hx = () => {
- ... (7 more removed lines; see GitHub link above)
+       }) : "refused" === Ee ? (0, ze.jsx)(We.j, {
+         icon: "face-worried",
+         title: "customTexturePack:cantApplyTitle",
+         subtitle: "customTexturePack:gamePackHasExternalUrls",
+         confirm: {
+           text: "general:continue",
+           onClick: Ke
```

#### 16. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L218-L233` → after: `L230-L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L230-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/129.js#L230-L256) · [Before (L218-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/129.js#L218-L233)

```diff
-       }), []);
-       const Mx = (0, rx.useRef)(!1);
-       return (0, ix.i)(Yx, {
-         adjust: xx => {
-           if (zx) return;
-           const rx = null !== Px && void 0 !== Px ? Px : Math.max(cx, Math.round((hx - Ox) / 20 / cx) * cx),
-             Kx = ux(Hx + xx * rx * (Sx ? -1 : 1));
-           Kx !== Hx && (null === Tx || void 0 === Tx || Tx(), Jx(Kx), null === ax || void 0 === ax || ax())
-         },
-         setFraction: xx => {
-           if (zx) return;
-           const rx = ux(Ox + (Sx ? 1 - xx : xx) * (hx - Ox));
-           rx !== Hx && (Mx.current || (Mx.current = !0, null === Tx || void 0 === Tx || Tx()), Jx(rx))
-         },
-         endDrag: () => {
-           Mx.current && (Mx.current = !1, null === ax || void 0 === ax || ax())
+       }) : null
+     }
+     async function UM(ee, Me) {
+       await Ce.e.indexedDbValuesAreLoaded();
+       const Pe = await Oe.userContextManager.getCurrentUserContext(),
+         Be = (0, le.s)(ee);
+       let fe;
+       try {
+         fe = await (0, Te.h)(Pe, Be)
+       } catch (ge) {
+         return console.error("Failed to get game", ge), void(null !== Me && void 0 !== Me && Me.aborted || (0, xe.g)(ge) || Ce.e.isUsingCustomGameTexturePack(Be) || !await he(Me) || await UM(ee, Me))
+       }
+       if (null !== Me && void 0 !== Me && Me.aborted) return;
+       const Ee = fe.customTexturePackKey;
+       if (!Ee) return void(Ce.e.isUsingTemporaryTexturePack() && ((0, Ze.reloadBloxd)(), await new Promise((() => {}))));
+       if (Ce.e.isUsingTemporaryTexturePack() && Ce.e.getTemporaryTexturePackSource() === Ee) return;
+ ... (11 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L235-L266` → after: `L258-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L258-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/129.js#L258-L277) · [Before (L235-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/129.js#L235-L266)

```diff
-       }), (0, Xx.jsx)("div", {
-         ref: Wx,
-         style: {
-           display: "contents"
-         },
-         children: (0, Xx.jsx)(Kx.d, {
-           ref: Gx,
-           value: Hx,
-           min: Ox,
-           max: hx,
-           step: cx,
-           onChange: (xx, Hx) => {
-             if ("keydown" !== Hx.type) {
-               if ("mousemove" === Hx.type && 0 === Hx.buttons) return void Gx.current.handleEnd();
-               if (Gx.current.state.limit <= 0) return
-             }
- ... (16 more removed lines; see GitHub link above)
+         if (null !== Me && void 0 !== Me && Me.aborted || null === ee) return;
+         if (void 0 !== ee && !(0, ye.k)(ee.pack) && (0, NM.d)(ee.pack, Ce.e.toJson())) return void Ce.e.noteOwnPackIsGamePack(ee.key);
+         Ne = ee
+       }
+       const Qe = Ue.NotificationProvider.showCustomPopup({
+           body: ee => (0, ze.jsx)(gM, {
+             schematicId: Be,
+             texturePackKey: Ee,
+             fetched: Ne,
+             onClose: ee
+           }),
+           disableExitButton: !0,
+           disablePressBackgroundToClose: !0
+         }),
+         Fe = () => {
+           Qe.tearDownNotification()
+ ... (4 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L268-L277` → after: `L279-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L279-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/129.js#L279-L317) · [Before (L268-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/129.js#L268-L277)

```diff
-     async function Tx() {
-       const xx = Dx.NotificationProvider.showPromptPopup({
-         title: "settingsMenu:reloadPagePopupTitle",
-         subtitle: "settingsMenu:reloadPagePopupSubtitle",
-         confirmText: "settingsMenu:reloadPagePopupConfirm",
-         confirmTooltip: "",
-         cancelText: "general:cancel",
-         cancelTooltip: ""
-       });
-       !0 === await xx.getResult() && (0, ox.reloadBloxd)()
+     var KM = Pe(10431),
+       kM = Pe(5206),
+       iM = Pe(2102),
+       dM = Pe(10425),
+       mM = Pe(2070),
+       OM = Pe(10436),
+       RM = Pe(2516),
+       uM = Pe(10441),
+       ZM = Pe(4934);
+     class SM extends Error {
+       constructor() {
+         super("A later join started before matchmaking ahead could")
+       }
+     }
+     var rM = Pe(5754),
+       IM = Pe(10450),
+ ... (23 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L281-L302` → after: `L322-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L322-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/129.js#L322-L324) · [Before (L281-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/129.js#L281-L302)

```diff
-       let {
-         label: Hx,
-         options: Ox,
-         value: rx,
-         onChange: Kx,
-         circleInfoText: hx
-       } = xx;
-       return (0, Xx.jsxs)("div", {
-         className: "SettingBox SegmentedSettingRow",
-         children: [(0, Xx.jsxs)("div", {
-           className: "SliderText",
-           children: [Hx, hx && (0, Xx.jsx)(cx.c, {
-             className: "SettingsTextInputCircleInfo",
-             hoverInfo: hx
-           })]
-         }), (0, Xx.jsx)(Jx.b, {
- ... (6 more removed lines; see GitHub link above)
+       if (null === ee || void 0 === ee || !ee.isError()) return !1;
+       const Me = ee.asError();
+       return Me.code === me.m.REQUEST_TO_MATCHMAKING && !(0, bM.b)(Me.debugResult.error)
```

#### 20. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L339-L356` → after: `L328-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L328-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/129.js#L328-L371) · [Before (L339-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/129.js#L339-L356)

```diff
-       let {
-         details: Hx,
-         owner: Ox,
-         onChanged: Kx
-       } = xx;
-       const {
-         t: cx
-       } = (0, ax.D)(), Jx = (0, Dx.useNavigatePreserveSearch)(), {
-         userContext: tx
-       } = (0, Ax.b)(), [ix, Xx] = (0, rx.useState)(!1), [Ix, jx] = (0, rx.useState)(null), [Nx, Tx] = (0, rx.useState)(!1), {
-         packId: Px,
-         name: zx,
-         description: bx,
-         live: Mx
-       } = Hx;
-       async function Qx(xx) {
- ... (2 more removed lines; see GitHub link above)
+       return !0 === (null === ee || void 0 === ee ? void 0 : ee.isError()) && !0 === ee.asError().debugResult.serverWaitEnded
+     }
+     async function WM(ee, Me, Pe, Be) {
+       const Ne = (0, rM.B)(Me);
+       async function Qe(ee, Me, Pe, Qe) {
+         if (Qe.aborted) return null;
+         null === fe.d.get("gameEntrySource") && (0, fe.k)("directPlayUrl"), vM.E && (0, He.loadWasmPlay)().catch((() => {})), fe.d.set({
+           gameState: "findingLobby"
+         }), Re.i.cU("loadingScreenState", "loadingPage:findingLobby");
+         const ge = await Oe.userContextManager.getCurrentUserContext();
+         Fe.gameBridge.send("setRequestedGame", {
+           gameNameWithVariation: Me,
+           discordContext: ee instanceof Xe.h ? ee.getSerialisableParams() : null
+         });
+         const Ue = qe.d.playInputAt();
+         (0, iM.d)(null !== Ue && void 0 !== Ue ? Ue : performance.now()), Be.fromTap = null !== Ue, Be.mark("phase_join_started");
+ ... (28 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L358` → after: `L373-L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L373-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/129.js#L373-L384) · [Before (L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/129.js#L358)

```diff
-           await xx(), Hx()
+           var Ee;
+           let Be = ee,
+             Fe = await Qe(Be, Me, Pe, fe);
+           for (let ee = 0; Ne && ee < rM.h; ee++) {
+             if (CM(Fe)) {
+               if ("string" !== typeof Be || !(0, Ve.C)(Be)) break;
+               ee = rM.h - 1, (0, IM.k)(fe)
+             }
+             if (!LM(Fe) || !await (0, rM.C)((0, rM.m)(ee), fe)) break;
+             Be = (0, rM.q)(Be, ee + 1, "string" === typeof Be && (0, Ve.C)(Be)), Fe = await Qe(Be, Me, Pe, fe)
+           }
+           return null !== (Ee = Fe) && void 0 !== Ee && Ee.isError() && (0, OM.g)(Fe), Fe
```

#### 22. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L360-L362` → after: `L386-L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L386-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/129.js#L386-L389) · [Before (L360-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/129.js#L360-L362)

```diff
-           console.error("Failed to change a shader pack", Ox), jx((0, ux.y)(Ox, cx, "shaderPackListing:ownerActionFailed"))
-         } finally {
-           Xx(!1)
+           if ((0, mM.reportClientError)("matchmake_failed", ge, "unexpected"), Fe.gameBridge.send("leaveGame", {
+               reloadPath: fe.aborted ? null : "/"
+             }), fe.aborted) return null;
+           throw ge
```

#### 23. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L364-L443` → after: `L391-L531`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L391-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/129.js#L391-L531) · [Before (L364-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/129.js#L364-L443)

```diff
-       }
-       const mx = (0, ux.s)(tx);
-       return (0, dx.jsxs)("section", {
-         className: "ShaderPackOwnerPanel",
-         children: [(0, dx.jsx)("h2", {
-           className: "ShaderPackSectionTitle",
-           children: cx("general:manage")
-         }), (0, ux.X)(Ox, !(null === Mx || void 0 === Mx || !Mx.renderId), Date.now(), cx).map((xx => (0, dx.jsxs)("div", {
-           className: Wx()("ShaderPackOwnerNotice", {
-             Warning: "warning" === xx.tone
-           }),
-           children: [(0, dx.jsx)(Yx.e, {
-             name: "warning" === xx.tone ? "triangle-exclamation" : "circle-info"
-           }), (0, dx.jsxs)("div", {
-             children: [xx.text, xx.detail && (0, dx.jsx)("pre", {
-               className: "ShaderPackOwnerNoticeDetail",
- ... (64 more removed lines; see GitHub link above)
+       }), (async ee => {
+         var Pe;
+         if (Ne) return;
+         const Be = (0, re.D)();
+         null !== Be && (await Be, ee.aborted) || (null !== (Pe = Je.d[Me]) && void 0 !== Pe && Pe.playAdBeforeMatchmaking ? (qe.d.skipPlayWait(), await new Promise((ee => {
+           (0, re.X)((() => {
+             ee(!0)
+           }), "video_start")
+         }))) : (0, re.X)((() => {}), "video_start"))
+       }))
+     }
+ 
+     function YM() {
+       const {
+         t: ee
+       } = (0, Ke.A)(), Me = (0, ge.useNavigatePreserveSearch)(), Pe = (0, Be.r)(), oe = (0, Be.A)(), Xe = (0, Ne.useRef)({
+ ... (125 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L445-L469` → after: `L533-L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L533-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/129.js#L533-L644) · [Before (L445-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/129.js#L445-L469)

```diff
-             },
-             children: [(0, dx.jsx)(Yx.e, {
-               name: Ox.listed ? "eye-slash" : "eye"
-             }), " ", cx(Ox.listed ? "shaderPackListing:unlist" : "shaderPackListing:relist")]
-           }), !Ox.isBanned && (0, dx.jsxs)(ox.g, {
-             disabled: ix,
-             onClick: () => {
-               Tx(!Nx)
-             },
-             children: [(0, dx.jsx)(Yx.e, {
-               name: "upload"
-             }), " ", cx("shaderPackListing:uploadVersion")]
-           }), (0, dx.jsxs)(ox.O, {
-             disabled: ix || Ox.isBanned,
-             onClick: () => {
-               !async function() {
- ... (9 more removed lines; see GitHub link above)
+             })
+           }(he.lobbyName, he.game, pe, QM)
+         };
+         var MM;
+         const BM = null !== Ce.current;
+         Ce.current = null, (0, RM.k)(null);
+         const fM = () => {
+           Te ? (0, ge.navigateToHomePage)() : (We.current = BM, Ke(-1))
+         };
+         let EM = !1;
+         const NM = Pe.pathname + Pe.search,
+           QM = () => !EM && Ge.current === NM;
+         return (0, uM.d)(De, te, (ee => {
+           let {
+             shouldMatchmake: Me,
+             discordContext: Pe
+ ... (96 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L471-L498` → after: `L646-L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L646-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/129.js#L646-L697) · [Before (L471-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/129.js#L471-L498)

```diff
-                 }))
-               }()
-             },
-             children: [(0, dx.jsx)(Yx.e, {
-               name: "trash-can"
-             }), " ", cx("general:delete")]
-           }), mx && (0, dx.jsxs)(ox.O, {
-             disabled: ix,
-             onClick: () => {
-               Qx((() => fx.b.setShaderPackBanned(tx, Px, !Ox.isBanned)))
-             },
-             children: [(0, dx.jsx)(Yx.e, {
-               name: Ox.isBanned ? "circle-check" : "ban"
-             }), " ", Ox.isBanned ? "Unban" : "Ban"]
-           })]
-         }), Nx && (0, dx.jsx)(rx.Suspense, {
- ... (12 more removed lines; see GitHub link above)
+                 })]
+               }),
+               confirmText: Qe("general:tryAgain"),
+               cancelText: Qe("general:cancel")
+             }).getResult().then((ee => {
+               !0 === ee && (0, Ze.reloadBloxd)(GM(Ie.gameNameWithVariation, Ie.lobbyName, Me))
+             })), fM()
+           })) : Ke(-1))
+         }), QM), () => {
+           EM = !0, ye.abort()
+         }
+       }), [oe, Pe.search, Pe.pathname, Te]), (0, Ne.useEffect)((() => {
+         const ee = "inGame" === ye && (0, De.i)();
+         Le.disableFullscreen && (0, Ie.e)() ? (0, Ie.j)() : Le.disableFullscreen || !(0, Ie.i)() || ee || (0, Ie.r)({
+           automatic: !0
+         })
+ ... (36 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L501-L508` → after: `L700-L744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L700-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/129.js#L700-L744) · [Before (L501-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/129.js#L501-L508)

```diff
-     var Mx = Ox(83),
-       Qx = Ox(2282),
-       mx = Ox(1468),
-       sx = Ox(6223),
-       nx = Ox(1373),
-       lx = Ox(7891),
-       ex = Ox(7887),
-       px = Ox(7903);
+   },
+   6149: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       d: () => Ne,
+       h: () => Ee
+     });
+     var Be = Pe(1363),
+       fe = Pe(1754);
+     async function Ee(ee, Me) {
+       try {
+         return await fe.e.getGame(ee, Me, !0)
+       } catch (Pe) {
+         if ((0, fe.g)(Pe)) throw Pe;
+         return console.error("Failed to get game, asking again", Pe), await fe.e.getGame(ee, Me, !0)
+       }
+     }
+ ... (29 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L510-L513` → after: `L746-L761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L746-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/129.js#L746-L761) · [Before (L510-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/129.js#L510-L513)

```diff
-     function Ex(xx) {
-       let {
-         item: Hx
-       } = xx;
+     function Oe(ee, Me) {
+       const Pe = !0 === Me.debugResult.gameRefused,
+         Ee = Pe || Me.code === Be.m.REQUEST_TO_MATCHMAKING ? (0, ie.j)(Me.message) : null;
+       if (null !== Ee) return re(ee, ee((0, ie.p)(Ee)), ee(ie.m[Ee])), !0;
+       if (Pe) return async function(ee) {
+         const {
+           gameNameWithVariation: Me,
+           lobbyName: Pe,
+           shownLobbyName: Be
+         } = Fe.gameBridge.latest("connectedGame"), fe = "classic" === Me && (0, Qe.A)(Pe) ? Be : await (0, ge.c)(ee, Me, Pe);
+         return "" !== fe ? ee("general:cantJoinGame", {
+           game: fe
+         }) : ee("general:cantJoinThisGame")
+       }(ee).then((Pe => {
+         re(ee, Pe, Me.message)
+       })), !0;
```

#### 28. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L515-L583` → after: `L763-L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L763-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/129.js#L763-L808) · [Before (L515-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/129.js#L515-L583)

```diff
-         t: Ox
-       } = (0, ax.D)(), [Kx] = (0, lx.j)(), [cx, Jx] = (0, rx.useState)(Kx), [tx, Sx] = (0, rx.useState)(!1), [Dx, ox] = (0, rx.useState)(!1), {
-         s3Url: ix
-       } = nx.clientSideServerUrls, {
-         width: Xx,
-         height: Ix
-       } = hx.s.large, jx = (0, hx.v)(ix, Hx, cx, "large"), {
-         renderVersion: Nx
-       } = Hx;
-       return (0, dx.jsxs)("div", {
-         className: "ShaderPackPreviews",
-         children: [(0, dx.jsx)(px.b, {
-           selected: cx,
-           onSelect: xx => {
-             Jx(xx), Sx(!1)
-           },
- ... (53 more removed lines; see GitHub link above)
+         joinFailure: Ne
+       } = Me.debugResult, Ue = "refused" === (null === Ne || void 0 === Ne ? void 0 : Ne.at) ? Ne.code : null;
+       return Ue === fe.c.schematicNotPublished.code ? (async function(ee, Me) {
+         const Pe = ue(),
+           Be = await Se(Pe);
+         if (null === Be || Be.gamePublished) return void re(ee, ee("general:cantJoinThisGame"), Me);
+         await Ze(ee, "rocket-launch", ee("studio:gameNotPublishedTitle", {
+           game: Be.name
+         }), ee("studio:publishInStudio"), Pe)
+       }(ee, Me.message), !0) : (Ue === fe.c.schematicBanned.code || Ue === fe.c.customGameTakenDown.code) && (Se(ue()).then((Me => {
+         Re(ee, Me)
+       })), !0)
+     }
+ 
+     function Re(ee, Me) {
+       !0 !== (null === Me || void 0 === Me ? void 0 : Me.takenDown) ? re(ee, ee("general:cantJoinThisGame"), fe.c.customGameTakenDown.text) : Ze(ee, "lock", ee("studio:gameTakenDownTitle", {
+ ... (30 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L588-L600` → after: `L821-L832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L821-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/129.js#L821-L832) · [Before (L588-L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/129.js#L588-L600)

```diff
-       let {
-         fullUrl: Hx,
-         largeUrl: Ox,
-         alt: Kx,
-         onClose: hx
-       } = xx;
-       const cx = (0, rx.useRef)(null);
-       return (0, mx.m)("popup", cx, hx), (0, rx.useEffect)((() => {
-         function xx(xx) {
-           "Escape" === xx.key && (xx.stopPropagation(), hx())
-         }
-         return window.addEventListener("keydown", xx, !0), () => {
-           window.removeEventListener("keydown", xx, !0)
+       return ee = function(ee, Me) {
+         var Pe;
+         const Be = new URLSearchParams(Me),
+           fe = Be.get("lobby"),
+           Ee = Be.get("vm"),
+           Ne = null !== (Pe = fe) && void 0 !== Pe ? Pe : ee.lobbyName,
+           Qe = null !== Ee && void 0 !== Ee ? Ee : ee.directJoinVmUrl;
+         if (Ne === ee.lobbyName && Qe === ee.directJoinVmUrl) return ee;
+         return {
+           ...ee,
+           lobbyName: Ne,
+           directJoinVmUrl: Qe
```

#### 30. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L602-L618` → after: `L834-L867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L834-L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/129.js#L834-L867) · [Before (L602-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/129.js#L602-L618)

```diff
-       }), [hx]), (0, Mx.createPortal)((0, dx.jsxs)("div", {
-         ref: cx,
-         className: "ShaderPackFullSize",
-         onClick: hx,
-         children: [(0, dx.jsx)("img", {
-           className: "ShaderPackFullSizeImage",
-           src: Hx,
-           alt: Kx,
-           draggable: !1,
-           style: {
-             backgroundImage: `url(${Ox})`
-           }
-         }), (0, dx.jsx)(ox.j, {
-           className: "ShaderPackFullSizeClose",
-           onClick: hx
-         })]
- ... (1 more removed lines; see GitHub link above)
+       }(ee, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ""), ee = function(ee) {
+         if ((0, Ee.M)(ee.directJoinVmUrl)) return ee;
+         const Me = (0, fe.Q)(ee.directJoinVmUrl);
+         null === Me && (ee.directJoinVmUrl = void 0);
+         return ee
+       }(ee = function(ee) {
+         if ((0, Ee.M)(ee.gameNameWithVariation)) return ee;
+         return ee.gameNameWithVariation = (0, Be.k)(ee.gameNameWithVariation), ee
+       }(ee))
+     }
+   },
+   10425: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       b: () => fe,
+       c: () => Ne
+     });
+ ... (18 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L620` → after: `L869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/129.js#L869) · [Before (L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/129.js#L620)

```diff
-     const Ux = 5;
+     const Ee = new fe;
```

#### 32. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L623-L633` → after: `L872-L892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L872-L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/129.js#L872-L892) · [Before (L623-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/129.js#L623-L633)

```diff
-       let {
-         item: Hx,
-         packUrl: Ox,
-         baselineUrl: Kx
-       } = xx;
-       const {
-         t: cx
-       } = (0, ax.D)(), [Jx, tx] = (0, rx.useState)(50), Sx = (0, rx.useRef)(!1), Dx = (0, rx.useRef)(null), {
-         width: ox,
-         height: ix
-       } = hx.s.large;
+       Ee.mark(ee)
+     }
+   },
+   10408: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       c: () => me,
+       d: () => de,
+       g: () => ie,
+       h: () => ke
+     });
+     const Be = {
+       reason: "matchNotKept"
+     };
+     const fe = "replays/m/",
+       Ee = "A-Za-z0-9_",
+       Ne = new RegExp(`^${fe.replace(/\//g,"\\/")}\\d{8}\\/[${Ee}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
+ ... (5 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L635-L637` → after: `L894-L903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L894-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/129.js#L894-L903) · [Before (L635-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/129.js#L635-L637)

```diff
-       function Xx(xx) {
-         tx((Hx => (0, Qx.f)(Hx + xx, 0, 100)))
-       }
+     function ke() {
+       const ee = ge.currentUrl.getSearchParam(ge.MATCH_REPLAY_PARAM);
+       return null === ee ? null : (ge.currentUrl.removeSearchParam(ge.MATCH_REPLAY_PARAM), function(ee) {
+         return "string" === typeof ee && Ne.test(ee)
+       }(ee) ? ee : null)
+     }
+ 
+     function ie() {
+       return ge.currentUrl.getSearchParam(ge.MATCH_REPLAY_PARAM)
+     }
```

#### 34. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L639-L641` → after: `L905-L926`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L905-L926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/129.js#L905-L926) · [Before (L639-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/129.js#L639-L641)

```diff
-       function Ix(xx) {
-         const Hx = xx.currentTarget.getBoundingClientRect();
-         tx((0, Qx.f)((xx.clientX - Hx.left) / Hx.width * 100, 0, 100))
+     function de(ee) {
+       let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ie();
+       if (null === Me) return ee;
+       const Pe = new URL(ee, window.location.origin);
+       return Pe.searchParams.set(ge.MATCH_REPLAY_PARAM, Me), Pe.pathname + Pe.search + Pe.hash
+     }
+     async function me(ee) {
+       (0, Ke.g)(Ke.b.matchDownloading);
+       try {
+         return {
+           bytes: await Fe.e.getMatchReplay(await Ue.userContextManager.getCurrentUserContext(), ee),
+           source: {
+             fileName: ee.slice(ee.lastIndexOf("/") + 1)
+           }
+         }
+       } catch (Pe) {
+ ... (6 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L643-L645` → after: `L928-L944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R928) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L928-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/129.js#L928-L944) · [Before (L643-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/129.js#L643-L645)

```diff
-       return (0, sx.i)(Dx, {
-         adjust: xx => {
-           Xx(xx * Ux)
+       var Me
+     }
+   },
+   10410: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       b: () => Ne,
+       c: () => ge,
+       g: () => Ue,
+       j: () => Fe
+     });
+     var Be = Pe(26);
+     const fe = 1500,
+       Ee = 1e3,
+       Ne = {
+         recordingStarted: {
+           text: "Started recording",
+ ... (1 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L647-L648` → after: `L946-L948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L946-L948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/129.js#L946-L948) · [Before (L647-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/129.js#L647-L648)

```diff
-         setFraction: xx => {
-           tx(100 * xx)
+         recordingStopped: {
+           text: "Stopped recording",
+           type: "Success"
```

#### 37. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L650-L663` → after: `L950-L952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L950-L952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/129.js#L950-L952) · [Before (L650-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/129.js#L650-L663)

```diff
-         endDrag: () => {}
-       }), (0, dx.jsxs)("div", {
-         ref: Dx,
-         className: "ShaderPackCompare",
-         "data-pad-slider": "",
-         "data-pad-focusable": "",
-         role: "slider",
-         tabIndex: 0,
-         "aria-label": cx("shaderPackListing:compare"),
-         "aria-valuemin": 0,
-         "aria-valuemax": 100,
-         "aria-valuenow": Math.round(Jx),
-         style: {
-           "--split": `${Jx}%`
+         recordingSaved: {
+           text: "Recording saved",
+           type: "Success"
```

#### 38. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L665-L667` → after: `L954-L956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L954-L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/129.js#L954-L956) · [Before (L665-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/129.js#L665-L667)

```diff
-         onKeyDown: function(xx) {
-           const Hx = "ArrowLeft" === xx.key ? -Ux : "ArrowRight" === xx.key ? Ux : 0;
-           0 !== Hx && (xx.preventDefault(), Xx(Hx))
+         clipSaved: {
+           text: "Clip saved",
+           type: "Success"
```

#### 39. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L669-L670` → after: `L958-L960`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L958-L960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/129.js#L958-L960) · [Before (L669-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/129.js#L669-L670)

```diff
-         onPointerDown: xx => {
-           Sx.current = !0, xx.currentTarget.setPointerCapture(xx.pointerId), Ix(xx)
+         limitReached: {
+           text: "Your recording reached its size limit, so it was saved.",
+           type: "Warning"
```

#### 40. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L672-L673` → after: `L962-L964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L962-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/129.js#L962-L964) · [Before (L672-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/129.js#L672-L673)

```diff
-         onPointerMove: xx => {
-           Sx.current && Ix(xx)
+         recordingDiscarded: {
+           text: "Your recording stopped and couldn't be saved.",
+           type: "Error"
```

#### 41. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L675-L676` → after: `L966-L969`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L966-L969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/129.js#L966-L969) · [Before (L675-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/129.js#L675-L676)

```diff
-         onPointerUp: () => {
-           Sx.current = !1
+         recordingTurnedOff: {
+           text: "This game turned off recording, so your recording was discarded",
+           type: "Error",
+           timeoutMs: 3e3
```

#### 42. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L678-L679` → after: `L971-L973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L971-L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/129.js#L971-L973) · [Before (L678-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/129.js#L678-L679)

```diff
-         onPointerCancel: () => {
-           Sx.current = !1
+         recordingFailed: {
+           text: "Your recording couldn't be saved, so try again.",
+           type: "Error"
```

#### 43. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L681-L704` → after: `L975-L1053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L975-L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/129.js#L975-L1053) · [Before (L681-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/129.js#L681-L704)

```diff
-         children: [(0, dx.jsx)("img", {
-           className: "ShaderPackCompareBaseline",
-           src: Kx,
-           width: ox,
-           height: ix,
-           alt: "",
-           draggable: !1,
-           style: {
-             backgroundImage: `url(${Ox})`
-           }
-         }), (0, dx.jsx)("div", {
-           className: "ShaderPackCompareLine"
-         }), (0, dx.jsx)("img", {
-           className: "ShaderPackComparePack",
-           src: Ox,
-           width: ox,
- ... (8 more removed lines; see GitHub link above)
+         clipFailed: {
+           text: "Your clip couldn't be saved, so try again.",
+           type: "Error"
+         },
+         clipEmpty: {
+           text: "Clip buffer is empty",
+           type: "Error"
+         },
+         clippingNotOn: {
+           text: "Clipping is not enabled",
+           type: "Error"
+         },
+         disallowed: {
+           text: "Recording is turned off in this game",
+           type: "Error"
+         },
+ ... (63 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L708-L720` → after: `L1057-L1066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1057-L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/129.js#L1057-L1066) · [Before (L708-L720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/129.js#L708-L720)

```diff
-       let {
-         side: Hx,
-         onClick: Ox,
-         children: rx
-       } = xx;
-       return (0, dx.jsx)("button", {
-         type: "button",
-         className: `ShaderPackStageButton ${Hx}`,
-         onClick: Ox,
-         children: (0, dx.jsx)("span", {
-           className: "ShaderPackStageButtonFace SmallTextBold",
-           children: rx
-         })
+       Be.i.cU("hideBottomMessage", ee.text)
+     }
+ 
+     function Ue(ee) {
+       var Me;
+       const Pe = null !== (Me = ee.timeoutMs) && void 0 !== Me ? Me : "Error" === ee.type ? fe : Ee;
+       Be.i.cU("showBottomMessage", {
+         message: ee.text,
+         timeoutLength: Pe,
+         type: ee.type
```

#### 45. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L723-L733` → after: `L1069-L1075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1069-L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/129.js#L1069-L1075) · [Before (L723-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/129.js#L723-L733)

```diff
-     var Vx = Ox(6192),
-       wx = Ox(381),
-       Bx = Ox(7981);
-     const Zx = {
-       compiler: "shaderPack:compilerUnavailable",
-       download: "shaderPackListing:useDownloadFailed",
-       apiVersion: "shaderPackListing:useOtherApiVersion",
-       invalid: "shaderPackListing:useInvalid",
-       errors: "shaderPackListing:useFailsHere",
-       save: "shaderPack:saveFailed"
-     };
+   },
+   10458: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       c: () => Ee,
+       d: () => fe
+     });
+     let Be = Promise.resolve();
```

#### 46. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L736-L780` → after: `L1078-L1097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1078-L1097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/129.js#L1078-L1097) · [Before (L736-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/129.js#L736-L780)

```diff
-       const {
-         userContext: Hx
-       } = (0, Ax.b)(), [Kx, hx] = (0, rx.useState)(null), [cx, Jx] = (0, rx.useState)(!1), [tx, Sx] = (0, rx.useState)(!1), [Dx, ox] = (0, rx.useState)(null), ix = null === xx || void 0 === xx ? void 0 : xx.packId, Xx = null === xx || void 0 === xx ? void 0 : xx.sourceHash;
-       return (0, rx.useEffect)((() => {
-         if (Jx(!1), ox(null), void 0 === ix) return;
-         let xx = !1;
-         return Promise.all([(0, Tx.hasUsableWebGpuAdapter)(), (0, Bx.e)()]).then((Hx => {
-           let [Ox, rx] = Hx;
-           var Kx;
-           xx || (hx(Ox), Jx((null === rx || void 0 === rx || null === (Kx = rx.listing) || void 0 === Kx ? void 0 : Kx.packId) === ix && rx.listing.sourceHash === Xx))
-         })).catch((Hx => {
-           console.error("Failed to check whether this shader pack can be used", Hx), xx || hx(!1)
-         })), () => {
-           xx = !0
-         }
-       }), [ix, Xx]), {
- ... (29 more removed lines; see GitHub link above)
+       Be = ee
+     }
+ 
+     function Ee() {
+       return Be
+     }
+   },
+   10441: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       d: () => ge,
+       f: () => Ee,
+       i: () => Qe,
+       l: () => Ne,
+       n: () => Fe
+     });
+     let Be = null,
+ ... (4 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L784-L812` → after: `L1101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/129.js#L1101) · [Before (L784-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/129.js#L784-L812)

```diff
-       let {
-         packUse: Hx
-       } = xx;
-       const {
-         t: Ox
-       } = (0, ax.D)(), {
-         webGpuUsable: rx,
-         inUse: Kx,
-         busy: hx,
-         errorKey: cx,
-         use: Jx
-       } = Hx;
-       return (0, dx.jsxs)("div", {
-         className: "ShaderPackUse",
-         children: [(0, dx.jsxs)(ox.l, {
-           disabled: !0 !== rx || Kx,
- ... (13 more removed lines; see GitHub link above)
+       null === ee && fe++, Be = ee
```

#### 48. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L816-L824` → after: `L1105-L1106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1105-L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/129.js#L1105-L1106) · [Before (L816-L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/129.js#L816-L824)

```diff
-       var xx;
-       const {
-         t: Hx
-       } = (0, ax.D)(), Ox = (0, Dx.useNavigatePreserveSearch)(), {
-         packId: hx
-       } = (0, Kx.C)(), {
-         userContext: cx,
-         isUserContextUpdating: Jx
-       } = (0, Ax.b)(), [ix, Ix] = (0, rx.useState)(null), [jx, Tx] = (0, rx.useState)(null), [Px, zx] = (0, rx.useState)(0), Wx = (0, rx.useRef)(0);
+       return fe
+     }
```

#### 49. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L826-L839` → after: `L1108-L1114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1108-L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/129.js#L1108-L1114) · [Before (L826-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/129.js#L826-L839)

```diff
-       function Yx() {
-         var xx;
-         null !== (xx = (0, Dx.getPreviousLocation)()) && void 0 !== xx && xx.startsWith(ux.V) ? Ox(-1) : Ox(ux.V)
-       }(0, Nx.c)(Yx), (0, lx.e)(), (0, rx.useEffect)((() => {
-         if (Jx || void 0 === hx) return;
-         const xx = ++Wx.current;
-         Tx(null), fx.b.getShaderPack(cx, hx).then((Hx => {
-           Wx.current === xx && Ix(Hx)
-         })).catch((Hx => {
-           Wx.current === xx && (console.error("Failed to get the shader pack", Hx), Ix(null), Tx({
-             error: Hx
-           }))
-         }))
-       }), [hx, cx, Jx, Px]);
+     function Fe(ee) {
+       const Me = Be;
+       return Be = null, null !== Me && Me.key === ee ? Me.settled : null
+     }
+ 
+     function ge(ee, Me, Pe, Be) {
+       let fe = !1;
```

#### 50. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L841-L888` → after: `L1116-L1167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1116-L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/129.js#L1116-L1167) · [Before (L841-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/129.js#L841-L888)

```diff
-           zx((xx => xx + 1))
-         },
-         Gx = (null === ix || void 0 === ix ? void 0 : ix.packId) === hx ? ix : null,
-         Mx = (0, lx.k)(),
-         Qx = gx(null !== (xx = null === Gx || void 0 === Gx ? void 0 : Gx.live) && void 0 !== xx ? xx : null),
-         mx = null !== Gx && void 0 !== Gx && Gx.live ? (0, dx.jsx)(yx, {
-           item: Gx.live,
-           favourites: Mx,
-           packUse: Qx
-         }) : null;
-       return (0, dx.jsxs)("article", {
-         className: "ShaderPackInformation AnimFadeIn",
-         children: [null !== Gx && (0, dx.jsx)(Xx.b, {
-           meta: (0, tx.T)(Gx.name)
-         }), (0, dx.jsx)(ox.e, {
-           onClick: Yx,
- ... (32 more removed lines; see GitHub link above)
+         null !== Me && !fe && Be() && (fe = !0, Me())
+       };
+       null !== Me && setTimeout(Ee, 0), ee.then((ee => {
+         Ee(), Pe(ee)
+       }))
+     }
+   },
+   10419: (ee, Me, Pe) => {
+     Pe.r(Me), Pe.d(Me, {
+       importClientLoad: () => Ke,
+       loadWasmPlay: () => de,
+       loadWasmPlayAhead: () => me,
+       loadWasmPreviews: () => Oe
+     });
+     var Be = Pe(4601),
+       fe = Pe(3206),
+ ... (36 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L892-L910` → after: `L1189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/129.js#L1189) · [Before (L892-L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/129.js#L892-L910)

```diff
-       let {
-         item: Hx,
-         favourites: Ox,
-         packUse: rx
-       } = xx;
-       const Kx = Ox.isFavourite(Hx.packId);
-       return (0, dx.jsxs)("div", {
-         className: "ShaderPackInformationActions",
-         children: [Tx.featureFlags.settings.canUseShaderPacks && (0, dx.jsx)(Cx, {
-           packUse: rx
-         }), (0, dx.jsx)(ox.v, {
-           className: "ShaderPackInformationLike",
-           onClick: () => {
-             Ox.toggle(Hx.packId)
-           },
-           isLiked: !0 === Kx,
- ... (3 more removed lines; see GitHub link above)
+       return !0 !== ee.Le && !(0, Qe.b)(ee.error)
```

#### 52. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L914-L919` → after: `L1193-L1200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1193-L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/129.js#L1193-L1200) · [Before (L914-L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/129.js#L914-L919)

```diff
-       let {
-         item: Hx,
-         ownerPreview: Ox,
-         bloxdhubSlug: rx,
-         actions: Kx
-       } = xx;
+       const Me = ee.asError(),
+         {
+           debugResult: Pe
+         } = Me;
+       if (Fe.has(Pe) || !ge(Pe)) return;
+       Fe.add(Pe), console.log("Failed to join lobby:", Me.message);
+       const Qe = "timedOut" === Pe.gameServerUnreachable;
+       (0, fe.reportClientError)("matchmake_failed", Me.message, Qe ? "CONNECT_TO_GAME_SERVER_TIMEOUT" : Be.m[Me.code]);
```

#### 53. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L921-L1002` → after: `L1202-L1222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1202-L1222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/129.js#L1202-L1222) · [Before (L921-L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/129.js#L921-L1002)

```diff
-         t: Jx
-       } = (0, ax.D)(), tx = (0, jx.n)(), Sx = null === rx ? null : (0, hx.f)(rx);
-       return (0, dx.jsxs)("div", {
-         className: "ShaderPackFacts",
-         children: [Hx.description && (0, dx.jsx)("p", {
-           className: "ShaderPackDescription",
-           children: Hx.description
-         }), (0, dx.jsxs)("div", {
-           className: "ShaderPackFeatureList",
-           children: [(null !== Ox || null !== Sx) && (0, dx.jsx)("div", {
-             className: "ShaderPackAuthor",
-             children: null !== Ox ? (0, dx.jsxs)(dx.Fragment, {
-               children: [(0, dx.jsx)(Ix.g, {
-                 playerSocialPreview: Ox,
-                 showLocation: !1,
-                 linkToProfile: !0
- ... (66 more removed lines; see GitHub link above)
+         error: Ue
+       } = Pe;
+       if (Ue instanceof Ee.k && "default" !== Ue.packSource) {
+         const ee = (0, Ne.i)("js", "game" === Ue.packSource ? "game" : "page", (0, Ne.j)(Ue));
+         (0, fe.reportClientError)("texture_pack", Ue, ee)
+       }
+     }
+   },
+   10404: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       c: () => Ee,
+       g: () => Ne,
+       j: () => Qe,
+       m: () => ge,
+       p: () => Fe
+     });
+ ... (5 more added lines; see GitHub link above)
```

#### 54. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L1006-L1020` → after: `L1226-L1257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1226-L1257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/129.js#L1226-L1257) · [Before (L1006-L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/129.js#L1006-L1020)

```diff
-       let {
-         label: Hx,
-         time: Ox,
-         now: rx
-       } = xx;
-       const {
-         t: Kx,
-         selectedLanguage: hx
-       } = (0, ax.D)(), cx = new Date(Ox);
-       let tx = cx.toLocaleDateString();
-       if (rx - Ox <= 30 * Jx.i) {
-         const xx = (0, ax.p)(hx.code, "shaderPackListing:timeAgo");
-         tx = Kx("shaderPackListing:timeAgo", {
-           time: (0, Jx.ab)(xx, Ox, rx)
-         })
+       return "object" === typeof ee && null !== ee ? ee.code : void 0
+     }
+ 
+     function Qe(ee) {
+       var Me;
+       return null !== (Me = Object.keys(fe.d).find((Me => fe.d[Me] === ee))) && void 0 !== Me ? Me : null
+     }
+ 
+     function Fe(ee) {
+       return "notWhitelisted" === ee ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
+     }
+     const ge = {
+       private: "customLobby:cantJoinPrivate",
+       notWhitelisted: "customLobby:cantJoinNotWhitelisted",
+       banned: "customLobby:cantJoinBanned",
+       adminLocked: "customLobby:cantJoinAdminLocked"
+ ... (16 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L1022-L1030` → after: `L1259-L1285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1259-L1285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/129.js#L1259-L1285) · [Before (L1022-L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/129.js#L1022-L1030)

```diff
-       return (0, dx.jsx)(ix.e, {
-         tooltipInner: cx.toLocaleString(),
-         children: (0, dx.jsxs)("div", {
-           children: [(0, dx.jsx)("dt", {
-             children: Hx
-           }), (0, dx.jsx)("dd", {
-             children: tx
-           })]
-         })
+       return function(ee) {
+         if (null === (0, Be.Pe)(ee)) return !1;
+         const {
+           params: Me
+         } = ee;
+         return void 0 === Me || "object" === typeof Me && null !== Me && Object.values(Me).every((ee => "string" === typeof ee))
+       }(Me) ? Me : ee
+     }
+     var Ee = Pe(1355),
+       Ne = Pe(1415);
+ 
+     function Qe(ee) {
+       return (0, Ee.v)(Ne.e.get().getCurrentLanguageCode(), ee.translationKey, ee.params)
+     }
+ 
+     function Fe(ee) {
+ ... (11 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L1034` → after: `L1289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/129.js#L1289) · [Before (L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/129.js#L1034)

```diff
-   6223: (xx, Hx, Ox) => {
+   10450: (ee, Me, Pe) => {
```

#### 57. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L1036-L1037` → after: `L1291-L1295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1291-L1295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/129.js#L1291-L1295) · [Before (L1036-L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/129.js#L1036-L1037)

```diff
-       e: () => hx,
-       i: () => cx
+       b: () => ke,
+       f: () => Fe,
+       j: () => ge,
+       k: () => Ke,
+       n: () => ie
```

#### 58. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L1039-L1041` → after: `L1297-L1363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1297-L1363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/129.js#L1297-L1363) · [Before (L1039-L1041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/129.js#L1039-L1041)

```diff
-     var rx = Ox(64);
-     const Kx = new WeakMap,
-       hx = xx => {
+     var Be = Pe(177),
+       fe = Pe(1411),
+       Ee = Pe(2126);
+     const Ne = 5e3;
+ 
+     function Qe(ee) {
+       return ee.code !== Be.m.REQUEST_TO_MATCHMAKING || !0 === ee.debugResult.Le ? null : void 0 !== ee.debugResult.error ? (0, Ee.c)(ee.debugResult.error) ? "unreachable" : null : ee.message === Be.p ? "noServer" : null
+     }
+ 
+     function Fe(ee, Me) {
+       return fe.e.errorWithCode(ee, Be.m.REQUEST_TO_MATCHMAKING, {
+         severity: "low",
+         ...void 0 !== Me && Number.isFinite(Me) ? {
+           retryAfterMs: Me
+         } : {}
+       })
+ ... (51 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L1043-L1062` → after: `L1365-L1386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1365-L1386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/129.js#L1365-L1386) · [Before (L1043-L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/129.js#L1043-L1062)

```diff
-         const Ox = xx.closest("[data-pad-slider]");
-         return Ox && null !== (Hx = Kx.get(Ox)) && void 0 !== Hx ? Hx : null
-       },
-       cx = (xx, Hx) => {
-         const Ox = (0, rx.useRef)(Hx);
-         Ox.current = Hx, (0, rx.useEffect)((() => {
-           if (xx.current) return ((xx, Hx) => (Kx.set(xx, Hx), () => {
-             Kx.get(xx) === Hx && Kx.delete(xx)
-           }))(xx.current, {
-             adjust: xx => {
-               Ox.current.adjust(xx)
-             },
-             setFraction: xx => {
-               Ox.current.setFraction(xx)
-             },
-             endDrag: () => {
- ... (4 more removed lines; see GitHub link above)
+         if (!Be.result.isError()) return Pe.placed(), Be;
+         const ee = Be.result.asError(),
+           {
+             retryAfterMs: ge,
+             ...Ue
+           } = ee.debugResult,
+           Ke = void 0 === ge ? Qe(ee) : null;
+         if (void 0 === ge && null === Ke) return Be;
+         const ke = await Pe.waitToAskAgain(null !== ge && void 0 !== ge ? ge : Ne, null === Ke ? null : null !== (Fe = Be.askedAt) && void 0 !== Fe ? Fe : Be.at);
+         if ("left" === ke) return null;
+         if ("over" === ke) {
+           if (null !== Ke && !Ee) return Be;
+           return {
+             result: fe.e.errorWithCode(ee.message, ee.code, {
+               ...Ue,
+               serverWaitEnded: !0
+ ... (6 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L1065` → after: `L1390-L1420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1390-L1420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/129.js#L1390-L1420) · [Before (L1065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/129.js#L1065)

```diff
-   7981: (xx, Hx, Ox) => {
+   6220: (ee, Me, Pe) => {
+     function Be(ee, Me) {
+       return Ne(ee, Me)
+     }
+ 
+     function fe(ee, Me) {
+       return Ne(Ee(ee), Ee(Me))
+     }
+ 
+     function Ee(ee) {
+       var Me, Pe, Be, fe, Ee;
+       return {
+         textureOverrides: null !== (Me = ee.textureOverrides) && void 0 !== Me ? Me : {},
+         modelOverrides: null !== (Pe = ee.modelOverrides) && void 0 !== Pe ? Pe : {},
+         skyBoxes: null !== (Be = ee.skyBoxes) && void 0 !== Be ? Be : {},
+         customCss: null !== (fe = ee.customCss) && void 0 !== fe ? fe : {
+ ... (15 more added lines; see GitHub link above)
```

#### 61. `bundles/bloxd.io/chunks/js/129.js` (Changed code · before: `L1069-L1076` → after: `L1424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15R1424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-15fdfb9dcde36dc4ffc9dac97475d62bfd3a97319bb5250162bea44784266e15) · [After (L1424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/129.js#L1424) · [Before (L1069-L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/129.js#L1069-L1076)

```diff
-     });
-     var rx = Ox(29);
-     const Kx = "shaderPack";
-     async function hx() {
-       var xx;
-       let Hx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-       return null !== (xx = await rx.e.getItem(Kx, Hx)) && void 0 !== xx ? xx : null
-     }
+     })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/130.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/130.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a)

#### 1. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/130.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/130.js#L2)

```diff
- export const ids = [130];
+ export const ids = [130, 131];
```

#### 2. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/130.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/130.js#L4)

```diff
-   6252: (xx, Hx, Ox) => {
+   6149: (ee, Me, Pe) => {
```

#### 3. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L6-L52` → after: `L6-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L6-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/130.js#L6-L27) · [Before (L6-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/130.js#L6-L52)

```diff
-       c: () => Dx,
-       g: () => Sx
-     });
-     var rx = Ox(64),
-       Kx = Ox(1778),
-       hx = Ox(1360),
-       cx = Ox(99),
-       Jx = Ox(4637),
-       tx = Ox(1484);
- 
-     function Sx() {
-       return !(0, cx.isMobile)()
-     }
- 
-     function Dx(xx) {
-       let {
- ... (31 more removed lines; see GitHub link above)
+       d: () => Ne,
+       h: () => Ee
+     });
+     var Be = Pe(1363),
+       fe = Pe(1754);
+     async function Ee(ee, Me) {
+       try {
+         return await fe.e.getGame(ee, Me, !0)
+       } catch (Pe) {
+         if ((0, fe.g)(Pe)) throw Pe;
+         return console.error("Failed to get game, asking again", Pe), await fe.e.getGame(ee, Me, !0)
+       }
+     }
+     async function Ne(ee) {
+       const Me = await fetch(`${Be.clientSideServerUrls.s3Url}/${ee}`, {
+         headers: {
+ ... (6 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L55` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/130.js#L30) · [Before (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/130.js#L55)

```diff
-   6236: (xx, Hx, Ox) => {
+   10450: (ee, Me, Pe) => {
```

#### 5. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L58-L349` → after: `L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/130.js#L33) · [Before (L58-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/130.js#L58-L349)

```diff
-       c: () => cx,
-       g: () => hx
-     });
-     var rx = Ox(6239);
-     const Kx = [xx => xx.strict ? "strict" : "nonStrict", xx => xx.program];
- 
-     function hx(xx, Hx) {
-       let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-       const rx = {};
-       for (const Kx in Ox) rx[Kx] = `\0${Kx}\0`;
-       return xx(Hx, rx).replace(/\0(\w+)\0/g, ((xx, Hx) => Ox[Hx]))
-     }
- 
-     function cx(xx) {
-       return null === xx.file ? null : xx.line > 0 ? `${xx.file}:${xx.line}` : xx.file
-     }
- ... (276 more removed lines; see GitHub link above)
+       f: () => Fe,
```

#### 6. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L352-L394` → after: `L36-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L36-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/130.js#L36-L124) · [Before (L352-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/130.js#L352-L394)

```diff
-       l: () => ox,
-       m: () => Kx,
-       q: () => hx,
-       s: () => Sx,
-       t: () => Dx,
-       u: () => ix
-     });
-     const rx = 5;
- 
-     function Kx(xx) {
-       return xx === rx
-     }
- 
-     function hx(xx) {
-       return [...xx.features]
-     }
- ... (27 more removed lines; see GitHub link above)
+       n: () => ie
+     });
+     var Be = Pe(177),
+       fe = Pe(1411),
+       Ee = Pe(2126);
+     const Ne = 5e3;
+ 
+     function Qe(ee) {
+       return ee.code !== Be.m.REQUEST_TO_MATCHMAKING || !0 === ee.debugResult.Le ? null : void 0 !== ee.debugResult.error ? (0, Ee.c)(ee.debugResult.error) ? "unreachable" : null : ee.message === Be.p ? "noServer" : null
+     }
+ 
+     function Fe(ee, Me) {
+       return fe.e.errorWithCode(ee, Be.m.REQUEST_TO_MATCHMAKING, {
+         severity: "low",
+         ...void 0 !== Me && Number.isFinite(Me) ? {
+           retryAfterMs: Me
+ ... (73 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L416-L449` → after: `L127-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L127-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/130.js#L127-L237) · [Before (L416-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/130.js#L416-L449)

```diff
-         of xx) Ox += Hx.encode(rx).byteLength;
-       return Ox
-     }
- 
-     function Xx(xx) {
-       if (!xx.toLowerCase().endsWith(".wgsl")) return `${xx} isn't a .wgsl file.`;
-       if (xx.length > tx) return `A file path is over ${tx} characters.`;
-       if (xx.includes("\\") || /[\u0000-\u001f]/.test(xx)) return `${xx} isn't a valid file path.`;
-       return xx.split("/").some((xx => "" === xx || "." === xx || ".." === xx)) ? `${xx} isn't a valid file path.` : null
-     }
-     const Ix = /^(.*)\[rot\[([1-4])$/;
- 
-     function jx(xx, Hx) {
-       let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
-       const rx = new Map;
-       Hx.forEach(((xx, Hx) => {
- ... (18 more removed lines; see GitHub link above)
+         Ee ||= null !== Ke, Be = await Me("unreachable" === Ke)
+       }
+     }
+   },
+   43853: (ee, Me, Pe) => {
+     Pe.r(Me), Pe.d(Me, {
+       gamePackSource: () => fe
+     });
+     var Be = Pe(6149);
+ 
+     function fe(ee) {
+       return {
+         packKey: async Me => (await (0, Be.h)(ee, Me)).customTexturePackKey,
+         fetchPack: Be.d
+       }
+     }
+ ... (95 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/130.js` (Changed code · before: `L451-L524` → after: `L239-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342aR239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8f0f1e057e1be787e4d6d02f477e2613d5d3a87410b4b8031a99b4909004342a) · [After (L239-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/130.js#L239-L240) · [Before (L451-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/130.js#L451-L524)

```diff
-         Jx = new Set(Kx.map((xx => {
-           let [Hx] = xx;
-           return cx(Hx)?.root ?? Hx
-         }))),
-         tx = (xx, Ox) => {
-           const rx = xx.replace(/_?0$/, "");
-           return (Hx[Ox]?.numAnimStates ?? 0) > 1 && !Jx.has(rx) ? rx : xx
-         },
-         Sx = new Map;
-       for (const [Ix, jx] of Kx) Sx.set(jx, tx(cx(Ix)?.root ?? Ix, jx));
-       const Dx = Kx.reduce(((xx, Hx) => {
-           let [, Ox] = Hx;
-           return Math.max(xx, Ox + 1)
-         }), 0),
-         ox = Array.from({
-           length: Dx
- ... (58 more removed lines; see GitHub link above)
+         matchedAt: de,
+         freshMs: ke.d
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/131.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/131.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430)

#### 1. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/131.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/131.js#L2)

```diff
- export const ids = [131, 134, 155, 156];
+ export const ids = [131];
```

#### 2. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/131.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/131.js#L4)

```diff
-   6239: (xx, Hx, Ox) => {
+   6149: (ee, Me, Pe) => {
```

#### 3. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L6-L8` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/131.js#L6-L7) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/131.js#L6-L8)

```diff
-       e: () => rx.j,
-       i: () => Kx,
-       j: () => rx.m
+       d: () => Ne,
+       h: () => Ee
```

#### 4. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L10-L37` → after: `L9-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L9-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/131.js#L9-L16) · [Before (L10-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/131.js#L10-L37)

```diff
-     var rx = Ox(6243);
-     const Kx = [!1, !0].flatMap((xx => ["terrain", "liquid", "model"].map((Hx => ({
-       strict: xx,
-       program: Hx
-     })))))
-   },
-   43252: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       b: () => ox,
-       installListedShaderPack: () => Dx
-     });
-     var rx = Ox(7884),
-       Kx = Ox(6243),
-       hx = Ox(1373),
-       cx = Ox(7933),
-       Jx = Ox(6239),
- ... (12 more removed lines; see GitHub link above)
+     var Be = Pe(1363),
+       fe = Pe(1754);
+     async function Ee(ee, Me) {
+       try {
+         return await fe.e.getGame(ee, Me, !0)
+       } catch (Pe) {
+         if ((0, fe.g)(Pe)) throw Pe;
+         return console.error("Failed to get game, asking again", Pe), await fe.e.getGame(ee, Me, !0)
```

#### 5. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L40-L56` → after: `L19-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L19-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/131.js#L19-L22) · [Before (L40-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/131.js#L40-L56)

```diff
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
-         } catch (Kx) {
- ... (1 more removed lines; see GitHub link above)
+     async function Ne(ee) {
+       const Me = await fetch(`${Be.clientSideServerUrls.s3Url}/${ee}`, {
+         headers: {
+           Accept: "application/json"
```

#### 6. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L58-L93` → after: `L24-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L24-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/131.js#L24-L27) · [Before (L58-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/131.js#L58-L93)

```diff
-       }(xx);
-       if (null === Ox) return {
-         kind: "failed",
-         reason: "download"
-       };
-       if (!(0, Jx.j)(Ox.apiVersion)) return {
-         kind: "failed",
-         reason: "apiVersion"
-       };
-       const cx = (0, Kx.s)(Ox.files);
-       if ("string" === typeof cx) return console.error(`A listed shader pack breaks the pack rules: ${cx}`), {
-         kind: "failed",
-         reason: "invalid"
-       };
-       const Dx = await (0, Sx.d)(Hx, cx);
-       if (!1 === (null === Dx || void 0 === Dx ? void 0 : Dx.ok)) return {
- ... (20 more removed lines; see GitHub link above)
+       });
+       if (404 === Me.status || 403 === Me.status) return null;
+       if (!Me.ok) throw new Error(`Failed to download the texture pack (${Me.status})`);
+       return await Me.json()
```

#### 7. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L96` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/131.js#L30) · [Before (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/131.js#L96)

```diff
-   7978: (xx, Hx, Ox) => {
+   43853: (ee, Me, Pe) => {
```

#### 8. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L98-L111` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/131.js#L32) · [Before (L98-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/131.js#L98-L111)

```diff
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
+       gamePackSource: () => fe
```

#### 9. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L113-L132` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/131.js#L34) · [Before (L113-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/131.js#L113-L132)

```diff
-     var rx = Ox(6243),
-       Kx = Ox(6239),
-       hx = Ox(29),
-       cx = Ox(842),
-       Jx = Ox(7981),
-       tx = Ox(7953),
-       Sx = Ox(840);
-     const Dx = "shaderPackChangePending";
-     let ox = null;
- 
-     function ix(xx, Hx, Ox) {
-       return {
-         manifest: xx.manifest,
-         files: (0, rx.t)(xx.files),
-         validation: Hx,
-         ...Ox && {
- ... (4 more removed lines; see GitHub link above)
+     var Be = Pe(6149);
```

#### 10. `bundles/bloxd.io/chunks/js/131.js` (Changed code · before: `L333-L519` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-d66a62ddfd3b656aef7bbc61e993a002e9260ef98c60ef5b5f6bb5a25313b430) · [After (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/131.js#L38-L39) · [Before (L333-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/131.js#L333-L519)

```diff
-         headerVersion: (0, rx.pageShaderPackValidationVersion)(xx),
-         ok: 0 === Hx.length,
-         errors: Hx.slice(0, cx),
-         moreErrors: Math.max(0, Hx.length - cx),
-         offInStrict: Ox
-       }
-     }
-   },
-   6243: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       e: () => Jx,
-       g: () => cx,
-       j: () => rx,
-       k: () => jx,
-       l: () => ox,
-       m: () => Kx,
- ... (171 more removed lines; see GitHub link above)
+         packKey: async Me => (await (0, Be.h)(ee, Me)).customTexturePackKey,
+         fetchPack: Be.d
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/132.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/132.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f)

#### 1. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/132.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/132.js#L2)

```diff
- export const ids = [132, 134, 155, 156];
+ export const ids = [132];
```

#### 2. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/132.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/132.js#L4)

```diff
-   6239: (xx, Hx, Ox) => {
+   6159: (ee, Me, Pe) => {
```

#### 3. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L6-L8` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/132.js#L6-L9) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/132.js#L6-L8)

```diff
-       e: () => rx.j,
-       i: () => Kx,
-       j: () => rx.m
+       d: () => de,
+       h: () => Se,
+       j: () => me,
+       k: () => Ze
```

#### 4. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L10-L14` → after: `L11-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L11-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/132.js#L11-L303) · [Before (L10-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/132.js#L10-L14)

```diff
-     var rx = Ox(6243);
-     const Kx = [!1, !0].flatMap((xx => ["terrain", "liquid", "model"].map((Hx => ({
-       strict: xx,
-       program: Hx
-     })))))
+     var Be = Pe(59),
+       fe = Pe(6164),
+       Ee = Pe(5298),
+       Ne = Pe(1617),
+       Qe = Pe(4410),
+       Fe = Pe(1251),
+       ge = Pe.n(Fe),
+       Ue = Pe(1605),
+       Ke = Pe(2034),
+       ke = Pe(6189),
+       ie = Pe(1456);
+ 
+     function de(ee) {
+       let {
+         label: Me,
+         onClick: Pe,
+ ... (277 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L16` → after: `L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/132.js#L305) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/132.js#L16)

```diff
-   7978: (xx, Hx, Ox) => {
+   7865: (ee, Me, Pe) => {
```

#### 6. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L18-L31` → after: `L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/132.js#L307) · [Before (L18-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/132.js#L18-L31)

```diff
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
+       default: () => se
```

#### 7. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L33-L49` → after: `L309-L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L309-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/132.js#L309-L362) · [Before (L33-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/132.js#L33-L49)

```diff
-     var rx = Ox(6243),
-       Kx = Ox(6239),
-       hx = Ox(29),
-       cx = Ox(842),
-       Jx = Ox(7981),
-       tx = Ox(7953),
-       Sx = Ox(840);
-     const Dx = "shaderPackChangePending";
-     let ox = null;
- 
-     function ix(xx, Hx, Ox) {
-       return {
-         manifest: xx.manifest,
-         files: (0, rx.t)(xx.files),
-         validation: Hx,
-         ...Ox && {
- ... (1 more removed lines; see GitHub link above)
+     var Be = Pe(59),
+       fe = Pe(1780),
+       Ee = Pe(7765),
+       Ne = Pe(1394),
+       Qe = Pe(349),
+       Fe = Pe(1802),
+       ge = Pe(1576),
+       Ue = Pe(1769),
+       Ke = Pe(1702),
+       ke = Pe(1617),
+       ie = Pe(1875),
+       de = Pe(3820),
+       me = Pe(3950),
+       Oe = Pe(5539),
+       Re = Pe(1272),
+       ue = Pe(1754),
+ ... (38 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L52-L82` → after: `L365-L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L365-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/132.js#L365-L812) · [Before (L52-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/132.js#L52-L82)

```diff
-     }
- 
-     function Xx(xx) {
-       return Object.keys(xx.files).map((Hx => ({
-         path: Hx,
-         source: xx.files[Hx]
-       })))
-     }
-     let Ix = Promise.resolve();
- 
-     function jx(xx) {
-       const Hx = Ix.then(xx);
-       return Ix = Hx.catch((() => {})), Hx
-     }
- 
-     function Nx(xx, Hx) {
- ... (15 more removed lines; see GitHub link above)
+       const Xe = (0, ne.r)(Fe);
+       return (0, Ae.jsxs)("section", {
+         className: "ShaderPackOwnerPanel",
+         children: [(0, Ae.jsx)("h2", {
+           className: "ShaderPackSectionTitle",
+           children: Ne("general:manage")
+         }), (0, ne.V)(Pe, !(null === we || void 0 === we || !we.renderId), Date.now(), Ne).map((ee => (0, Ae.jsxs)("div", {
+           className: De()("ShaderPackOwnerNotice", {
+             Warning: "warning" === ee.tone
+           }),
+           children: [(0, Ae.jsx)(be.c, {
+             name: "warning" === ee.tone ? "triangle-exclamation" : "circle-info"
+           }), (0, Ae.jsxs)("div", {
+             children: [ee.text, ee.detail && (0, Ae.jsx)("pre", {
+               className: "ShaderPackOwnerNoticeDetail",
+               children: ee.detail
+ ... (432 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L95-L226` → after: `L817-L1019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L817-L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/132.js#L817-L1019) · [Before (L95-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/132.js#L95-L226)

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
- ... (116 more removed lines; see GitHub link above)
+       const {
+         t: Me
+       } = (0, Se.A)(), Pe = (0, Ue.useNavigatePreserveSearch)(), {
+         packId: Ee
+       } = (0, fe.A)(), {
+         userContext: Ne,
+         isUserContextUpdating: Qe
+       } = (0, Re.c)(), [ke, de] = (0, Be.useState)(null), [me, Ze] = (0, Be.useState)(null), [re, Ie] = (0, Be.useState)(0), De = (0, Be.useRef)(0);
+ 
+       function be() {
+         var ee;
+         null !== (ee = (0, Ue.getPreviousLocation)()) && void 0 !== ee && ee.startsWith(ne.U) ? Pe(-1) : Pe(ne.U)
+       }(0, Oe.d)(be), (0, Ve.c)(), (0, Be.useEffect)((() => {
+         if (Qe || void 0 === Ee) return;
+         const ee = ++De.current;
+         Ze(null), ue.e.getShaderPack(Ne, Ee).then((Me => {
+ ... (187 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L229-L235` → after: `L1022-L1059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR1022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L1022-L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/132.js#L1022-L1059) · [Before (L229-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/132.js#L229-L235)

```diff
-       return Hx.sort(((xx, Hx) => ox(xx.path, Hx.path))),
-         function(xx) {
-           if (0 === xx.length) return "The pack has no .wgsl files.";
-           if (xx.length > Jx) return `The pack has more than ${Jx} .wgsl files.`;
-           const Hx = new Set;
-           for (const {
-               path: Ox
+       return (0, Ae.jsx)(ke.g, {
+         tooltipInner: Ne.toLocaleString(),
+         children: (0, Ae.jsxs)("div", {
+           children: [(0, Ae.jsx)("dt", {
+             children: Me
+           }), (0, Ae.jsx)("dd", {
+             children: Fe
+           })]
+         })
+       })
+     }
+   },
+   6189: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       c: () => Ee,
+       g: () => Ne
+ ... (22 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/132.js` (Changed code · before: `L237-L289` → after: `L1061-L1062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1fR1061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-b974de3787d04c0098fcc64814ba9044aff61ba65b5c844e7791fdc1e1138c1f) · [After (L1061-L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/132.js#L1061-L1062) · [Before (L237-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/132.js#L237-L289)

```diff
-             of xx) {
-             const xx = Xx(Ox);
-             if (null !== xx) return xx;
-             if (Hx.has(Ox)) return `The pack has two files at ${Ox}.`;
-             Hx.add(Ox)
-           }
-           return ix(xx) > cx ? `The pack's .wgsl files are over ${cx/1024} KB in total.` : null
-         }(Hx) ?? Hx
-     }
- 
-     function Dx(xx) {
-       const Hx = {};
-       for (const Ox of xx) Hx[Ox.path] = Ox.source;
-       return Hx
-     }
- 
- ... (37 more removed lines; see GitHub link above)
+           })
+         }), [ee])
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/133.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/133.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934)

#### 1. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/133.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/133.js#L2)

```diff
- export const ids = [133, 134, 155];
+ export const ids = [133];
```

#### 2. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/133.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/133.js#L4)

```diff
-   6239: (xx, Hx, Ox) => {
+   6206: (ee, Me, Pe) => {
```

#### 3. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L6-L8` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/133.js#L6-L7) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/133.js#L6-L8)

```diff
-       e: () => rx.j,
-       i: () => Kx,
-       j: () => rx.m
+       b: () => Ue,
+       d: () => ge
```

#### 4. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L10-L14` → after: `L9-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L9-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/133.js#L9-L53) · [Before (L10-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/133.js#L10-L14)

```diff
-     var rx = Ox(6243);
-     const Kx = [!1, !0].flatMap((xx => ["terrain", "liquid", "model"].map((Hx => ({
-       strict: xx,
-       program: Hx
-     })))))
+     var Be = Pe(59),
+       fe = Pe(1702),
+       Ee = Pe(1355),
+       Ne = Pe(105),
+       Qe = Pe(4574),
+       Fe = Pe(1456);
+ 
+     function ge() {
+       return !(0, Ne.isMobile)()
+     }
+ 
+     function Ue(ee) {
+       let {
+         disabled: Me,
+         openFolderPicker: Pe,
+         onFiles: Ne
+ ... (29 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L16` → after: `L55-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L55-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/133.js#L55-L111) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/133.js#L16)

```diff
-   41609: (xx, Hx, Ox) => {
+   6197: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       b: () => Qe,
+       c: () => Ne,
+       d: () => Ee
+     });
+     var Be = Pe(4060);
+     const fe = [ee => ee.strict ? "strict" : "nonStrict", ee => ee.program];
+ 
+     function Ee(ee, Me) {
+       let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const Be = {};
+       for (const fe in Pe) Be[fe] = `\0${fe}\0`;
+       return ee(Me, Be).replace(/\0(\w+)\0/g, ((ee, Me) => Pe[Me]))
+     }
+ 
+ ... (41 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L18-L21` → after: `L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/133.js#L113) · [Before (L18-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/133.js#L18-L21)

```diff
-       ShaderPackPage: () => Sx,
-       harnessShaderPackMode: () => Xx,
-       setHarnessUrlShaderPack: () => ix,
-       shaderPackPage: () => ox
+       ShaderPackPublishForm: () => Ze
```

#### 7. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L23-L41` → after: `L115-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L115-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/133.js#L115-L163) · [Before (L23-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/133.js#L23-L41)

```diff
-     var rx = Ox(99),
-       Kx = Ox(29),
-       hx = (Ox(5007), Ox(6239), Ox(5005)),
-       cx = Ox(842),
-       Jx = Ox(7981);
-     Ox(7953);
-     const tx = {
-       status: "none"
-     };
-     class Sx {
-       constructor() {
-         this.stored = null, this.compiling = null, this.pagePack = null, this.resolved = null
-       }
-       preload() {
-         if (null === this.stored) {
-           if ((0, hx.d)(rx.featureFlags.settings.canUseShaderPacks)) return this.stored = Promise.resolve(null), Dx().then((xx => {
- ... (3 more removed lines; see GitHub link above)
+     var Be = Pe(59),
+       fe = Pe(7765),
+       Ee = Pe(224),
+       Ne = Pe(4064),
+       Qe = Pe(1585),
+       Fe = Pe(1702),
+       ge = Pe(1951),
+       Ue = Pe(1272),
+       Ke = Pe(7807),
+       ke = Pe(7812),
+       ie = Pe(1754),
+       de = Pe(1355),
+       me = Pe(7827),
+       Oe = Pe(7854),
+       Re = Pe(7763),
+       ue = Pe(1456);
+ ... (33 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L43-L91` → after: `L165-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L165-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/133.js#L165-L314) · [Before (L43-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/133.js#L43-L91)

```diff
-         return this.stored
-       }
-       prefetchHint() {
-         return (0, hx.c)(rx.featureFlags.settings.canUseShaderPacks)
-       }
-       async loadActive() {
-         const xx = await this.load();
-         return "active" === xx.status ? xx.pack : null
-       }
-       load() {
-         return this.pagePack ??= this.read().catch((xx => (console.error("Failed to load the shader pack", xx), tx))).then((xx => (this.resolved ??= xx, xx))), this.pagePack
-       }
-       hasNone() {
-         var xx;
-         return "none" === (null === (xx = this.resolved) || void 0 === xx ? void 0 : xx.status)
-       }
- ... (33 more removed lines; see GitHub link above)
+       })), pe = !ve && !be.isLoggedIn() && !Ee.e.offlineMode, ce = we.trim(), je = ce.length < fe.I, se = null !== ne && !1 !== (null === (Ke = ne.validation) || void 0 === Ke ? void 0 : Ke.ok) && !xe && !je && !pe && !ve;
+       return (0, ue.jsxs)("div", {
+         className: "ShaderPackPublishForm",
+         children: [(0, ue.jsx)("p", {
+           className: "ShaderPackPublishIntro",
+           children: Ze ? De("shaderPackListing:uploadIntro", {
+             minutes: String(fe.M / 6e4)
+           }) : De("shaderPackListing:publishIntro")
+         }), (0, ue.jsx)(Ie, {}), pe && (0, ue.jsx)("div", {
+           className: "ShaderPackPublishNote Warning",
+           children: De("shaderPackListing:publishNeedsLogin")
+         }), (0, ue.jsx)(ke.c, {
+           busy: xe,
+           disabled: xe || Ye,
+           onFiles: ee => {
+             Ae(null), ze(ee)
+ ... (134 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/133.js` (Changed code · before: `L94-L314` → after: `L317-L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934R317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9c58c53af5f58dbc346ca9492fed7089e16527e44d32f467d349395a7abdd934) · [After (L317-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/133.js#L317-L331) · [Before (L94-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/133.js#L94-L314)

```diff
-       return null
-     }
-   },
-   7981: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       d: () => Kx,
-       e: () => hx
-     });
-     var rx = Ox(29);
-     const Kx = "shaderPack";
-     async function hx() {
-       var xx;
-       let Hx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-       return null !== (xx = await rx.e.getItem(Kx, Hx)) && void 0 !== xx ? xx : null
-     }
-   },
- ... (205 more removed lines; see GitHub link above)
+       const {
+         t: ee
+       } = (0, de.A)(), [Me, Pe] = ee("shaderPackListing:bloxdhubHelp", {
+         site: re
+       }).split(re);
+       return (0, ue.jsxs)("p", {
+         className: "ShaderPackPublishIntro",
+         children: [Me, (0, ue.jsx)("a", {
+           className: "ShaderPackPublishLink",
+           href: fe.l,
+           target: "_blank",
+           rel: "noopener noreferrer",
+           children: fe.e
+         }), Pe]
+       })
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/134.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/134.js` (25 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789)

#### 1. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L2` → after: `L3`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R3) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/134.js#L3) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/134.js#L2)

```diff
- export const ids = [134, 155];
+ export const ids = [134];
```

#### 2. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L4` → after: `L5-L15828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L5-L15828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/134.js#L5-L15828) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/134.js#L4)

```diff
-   7953: (xx, Hx, Ox) => {
+   7346: function(ee, Me, Pe) {
+     var Be;
+     ! function() {
+       var fe, Ee = 1e9,
+         Ne = {
+           precision: 20,
+           rounding: 4,
+           toExpNeg: -7,
+           toExpPos: 21,
+           LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
+         },
+         Qe = !0,
+         Fe = "[DecimalError] ",
+         ge = Fe + "Invalid argument: ",
+         Ue = Fe + "Exponent out of range: ",
+         Ke = Math.floor,
+ ... (15808 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L6-L7` → after: `L15830-L19190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R15830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L15830-L19190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/134.js#L15830-L19190) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/134.js#L6-L7)

```diff
-       loadShaderPackTextures: () => cx,
-       shaderPackTextures: () => Jx
+       scaleBand: () => fe.e,
+       scaleDiverging: () => UE,
+       scaleDivergingLog: () => KE,
+       scaleDivergingPow: () => iE,
+       scaleDivergingSqrt: () => dE,
+       scaleDivergingSymlog: () => kE,
+       scaleIdentity: () => cM,
+       scaleImplicit: () => gP.g,
+       scaleLinear: () => pM,
+       scaleLog: () => fP,
+       scaleOrdinal: () => gP.c,
+       scalePoint: () => fe.g,
+       scalePow: () => dP,
+       scaleQuantile: () => nP,
+       scaleQuantize: () => AP,
+       scaleRadial: () => RP,
+ ... (3345 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L9-L11` → after: `L19192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R19192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L19192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/134.js#L19192) · [Before (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/134.js#L9-L11)

```diff
-     var rx = Ox(6243);
-     let Kx = null,
-       hx = null;
+     var Be = Pe(7140);
```

#### 5. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L13-L21` → after: `L19194-L19199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R19194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L19194-L19199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/134.js#L19194-L19199) · [Before (L13-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/134.js#L13-L21)

```diff
-     function cx() {
-       return hx ??= Promise.all([Ox.e(86), Ox.e(215)]).then((() => Ox(43250))).then((xx => {
-         let {
-           FORMER_BLOCK_IMAGE_NAMES: Hx,
-           textureNameToIndex: Ox,
-           textureAnimationData: hx
-         } = xx;
-         return Kx ??= (0, rx.k)(Ox, hx, Hx), Kx
-       })), hx
+     function fe(ee) {
+       return fe = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ee) {
+         return typeof ee
+       } : function(ee) {
+         return ee && "function" == typeof Symbol && ee.constructor === Symbol && ee !== Symbol.prototype ? "symbol" : typeof ee
+       }, fe(ee)
```

#### 6. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L24-L25` → after: `L19202-L19221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R19202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L19202-L19221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/134.js#L19202-L19221) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/134.js#L24-L25)

```diff
-     function Jx() {
-       if (null === Kx) throw new Error("Shader pack textures read before loadShaderPackTextures");
+     function Ee(ee, Me) {
+       var Pe = Object.keys(ee);
+       if (Object.getOwnPropertySymbols) {
+         var Be = Object.getOwnPropertySymbols(ee);
+         Me && (Be = Be.filter((function(Me) {
+           return Object.getOwnPropertyDescriptor(ee, Me).enumerable
+         }))), Pe.push.apply(Pe, Be)
+       }
+       return Pe
+     }
+ 
+     function Ne(ee) {
+       for (var Me = 1; Me < arguments.length; Me++) {
+         var Pe = null != arguments[Me] ? arguments[Me] : {};
+         Me % 2 ? Ee(Object(Pe), !0).forEach((function(Me) {
+           Qe(ee, Me, Pe[Me])
+ ... (4 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L29` → after: `L19301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R19301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L19301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/134.js#L19301) · [Before (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/134.js#L29)

```diff
-   6243: (xx, Hx, Ox) => {
+   6327: (ee, Me, Pe) => {
```

#### 8. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L31-L32` → after: `L19303-L19309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R19303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L19303-L19309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/134.js#L19303-L19309) · [Before (L31-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/134.js#L31-L32)

```diff
-       e: () => Jx,
-       g: () => cx,
+       A: () => me,
+       C: () => de,
+       G: () => ie,
+       K: () => Ze,
+       d: () => ne,
+       f: () => be,
+       i: () => re,
```

#### 9. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L34-L36` → after: `L19311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R19311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L19311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/134.js#L19311) · [Before (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/134.js#L34-L36)

```diff
-       k: () => jx,
-       l: () => ox,
-       m: () => Kx,
+       n: () => Se,
```

#### 10. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L39-L40` → after: `L19315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R19315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L19315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/134.js#L19315) · [Before (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/134.js#L39-L40)

```diff
-       t: () => Dx,
-       u: () => ix
+       w: () => Re
```

#### 11. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L42` → after: `L19317-L19376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R19317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L19317-L19376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/134.js#L19317-L19376) · [Before (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/134.js#L42)

```diff
-     const rx = 5;
+     var Be = Pe(6332),
+       fe = Pe.n(Be),
+       Ee = Pe(6340),
+       Ne = Pe.n(Ee),
+       Qe = Pe(6352),
+       Fe = Pe.n(Qe),
+       ge = Pe(6343),
+       Ue = Pe.n(ge),
+       Ke = Pe(6602),
+       ke = Pe.n(Ke),
+       ie = function(ee) {
+         return 0 === ee ? 0 : ee > 0 ? 1 : -1
+       },
+       de = function(ee) {
+         return fe()(ee) && ee.indexOf("%") === ee.length - 1
+       },
+ ... (44 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L44-L45` → after: `L19378-L19433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R19378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L19378-L19433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/134.js#L19378-L19433) · [Before (L44-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/134.js#L44-L45)

```diff
-     function Kx(xx) {
-       return xx === rx
+     function be(ee, Me, Pe) {
+       return ee && ee.length ? ee.find((function(ee) {
+         return ee && ("function" === typeof Me ? Me(ee) : Fe()(ee, Me)) === Pe
+       })) : null
+     }
+     var ve = function(ee) {
+         if (!ee || !ee.length) return null;
+         for (var Me = ee.length, Pe = 0, Be = 0, fe = 0, Ee = 0, Ne = 1 / 0, Qe = -1 / 0, Fe = 0, ge = 0, Ue = 0; Ue < Me; Ue++) Pe += Fe = ee[Ue].cx || 0, Be += ge = ee[Ue].cy || 0, fe += Fe * ge, Ee += Fe * Fe, Ne = Math.min(Ne, Fe), Qe = Math.max(Qe, Fe);
+         var Ke = Me * Ee !== Pe * Pe ? (Me * fe - Pe * Be) / (Me * Ee - Pe * Pe) : 0;
+         return {
+           xmin: Ne,
+           xmax: Qe,
+           a: Ke,
+           b: (Be - Ke * Pe) / Me
+         }
+       },
+ ... (40 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L49` → after: `L19445-L19460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R19445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L19445-L19460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/134.js#L19445-L19460) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/134.js#L49)

```diff
-       return [...xx.features]
+       return Be = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ee) {
+         return typeof ee
+       } : function(ee) {
+         return ee && "function" == typeof Symbol && ee.constructor === Symbol && ee !== Symbol.prototype ? "symbol" : typeof ee
+       }, Be(ee)
+     }
+ 
+     function fe(ee, Me) {
+       var Pe = Object.keys(ee);
+       if (Object.getOwnPropertySymbols) {
+         var Be = Object.getOwnPropertySymbols(ee);
+         Me && (Be = Be.filter((function(Me) {
+           return Object.getOwnPropertyDescriptor(ee, Me).enumerable
+         }))), Pe.push.apply(Pe, Be)
+       }
+       return Pe
```

#### 14. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L56-L63` → after: `L19464-L19470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R19464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L19464-L19470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/134.js#L19464-L19470) · [Before (L56-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/134.js#L56-L63)

```diff
-       if ("object" !== typeof xx || null === xx || Array.isArray(xx)) return "The pack has no files.";
-       const Hx = [];
-       for (const [Ox, rx] of Object.entries(xx)) {
-         if ("string" !== typeof rx) return `${Ox} isn't text.`;
-         Hx.push({
-           path: Ox,
-           source: rx
-         })
+       for (var Me = 1; Me < arguments.length; Me++) {
+         var Pe = null != arguments[Me] ? arguments[Me] : {};
+         Me % 2 ? fe(Object(Pe), !0).forEach((function(Me) {
+           Ne(ee, Me, Pe[Me])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ee, Object.getOwnPropertyDescriptors(Pe)) : fe(Object(Pe)).forEach((function(Me) {
+           Object.defineProperty(ee, Me, Object.getOwnPropertyDescriptor(Pe, Me))
+         }))
```

#### 15. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L65-L71` → after: `L19472-L19749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R19472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L19472-L19749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/134.js#L19472-L19749) · [Before (L65-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/134.js#L65-L71)

```diff
-       return Hx.sort(((xx, Hx) => ox(xx.path, Hx.path))),
-         function(xx) {
-           if (0 === xx.length) return "The pack has no .wgsl files.";
-           if (xx.length > Jx) return `The pack has more than ${Jx} .wgsl files.`;
-           const Hx = new Set;
-           for (const {
-               path: Ox
+       return ee
+     }
+ 
+     function Ne(ee, Me, Pe) {
+       return (Me = function(ee) {
+         var Me = function(ee, Me) {
+           if ("object" != Be(ee) || !ee) return ee;
+           var Pe = ee[Symbol.toPrimitive];
+           if (void 0 !== Pe) {
+             var fe = Pe.call(ee, Me || "default");
+             if ("object" != Be(fe)) return fe;
+             throw new TypeError("@@toPrimitive must return a primitive value.")
+           }
+           return ("string" === Me ? String : Number)(ee)
+         }(ee, "string");
+         return "symbol" == Be(Me) ? Me : Me + ""
+ ... (262 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L79-L80` → after: `L19752-L19768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R19752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L19752-L19768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/134.js#L19752-L19768) · [Before (L79-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/134.js#L79-L80)

```diff
-           return ix(xx) > cx ? `The pack's .wgsl files are over ${cx/1024} KB in total.` : null
-         }(Hx) ?? Hx
+         })), Pe
+       },
+       Le = function(ee) {
+         var Me = ee && ee.type;
+         return Me && Ie[Me] ? Ie[Me] : null
+       },
+       Ce = function(ee, Me) {
+         return ne(Me).indexOf(ee)
+       }
+   },
+   6629: (ee, Me, Pe) => {
+     function Be(ee, Me) {
+       for (var Pe in ee)
+         if ({}.hasOwnProperty.call(ee, Pe) && (!{}.hasOwnProperty.call(Me, Pe) || ee[Pe] !== Me[Pe])) return !1;
+       for (var Be in Me)
+         if ({}.hasOwnProperty.call(Me, Be) && !{}.hasOwnProperty.call(ee, Be)) return !1;
+ ... (1 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L84-L86` → after: `L19783-L19787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R19783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L19783-L19787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/134.js#L19783-L19787) · [Before (L84-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/134.js#L84-L86)

```diff
-       const Hx = {};
-       for (const Ox of xx) Hx[Ox.path] = Ox.source;
-       return Hx
+       return Ne = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(ee) {
+         return typeof ee
+       } : function(ee) {
+         return ee && "function" == typeof Symbol && ee.constructor === Symbol && ee !== Symbol.prototype ? "symbol" : typeof ee
+       }, Ne(ee)
```

#### 18. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L90` → after: `L19791-L19905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R19791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L19791-L19905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/134.js#L19791-L19905) · [Before (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/134.js#L90)

```diff
-       return xx < Hx ? -1 : xx > Hx ? 1 : 0
+       var Pe = Object.keys(ee);
+       if (Object.getOwnPropertySymbols) {
+         var Be = Object.getOwnPropertySymbols(ee);
+         Me && (Be = Be.filter((function(Me) {
+           return Object.getOwnPropertyDescriptor(ee, Me).enumerable
+         }))), Pe.push.apply(Pe, Be)
+       }
+       return Pe
+     }
+ 
+     function Fe(ee) {
+       for (var Me = 1; Me < arguments.length; Me++) {
+         var Pe = null != arguments[Me] ? arguments[Me] : {};
+         Me % 2 ? Qe(Object(Pe), !0).forEach((function(Me) {
+           ge(ee, Me, Pe[Me])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(ee, Object.getOwnPropertyDescriptors(Pe)) : Qe(Object(Pe)).forEach((function(Me) {
+ ... (99 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L94-L97` → after: `L19956-L19981`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R19956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L19956-L19981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/134.js#L19956-L19981) · [Before (L94-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/134.js#L94-L97)

```diff
-       const Hx = new TextEncoder;
-       let Ox = 0;
-       for (const {
-           source: rx
+       if ("object" === typeof ee && null !== ee) {
+         var Me = ee.$$typeof;
+         switch (Me) {
+           case Be:
+             switch (ee = ee.type) {
+               case Ee:
+               case Qe:
+               case Ne:
+               case ke:
+               case ie:
+                 return ee;
+               default:
+                 switch (ee = ee && ee.$$typeof) {
+                   case Ue:
+                   case ge:
+                   case Ke:
+ ... (10 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L99` → after: `L19983-L20008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R19983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L19983-L20008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/134.js#L19983-L20008) · [Before (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/134.js#L99)

```diff
-         of xx) Ox += Hx.encode(rx).byteLength;
+       }
+     }
+     Pe = Symbol.for("react.module.reference"), Me.isFragment = function(ee) {
+       return Re(ee) === Ee
+     }
+   },
+   6616: (ee, Me, Pe) => {
+     ee.exports = Pe(6623)
+   },
+   6243: (ee, Me, Pe) => {
+     function Be(ee) {
+       var Me, Pe, fe = "";
+       if ("string" == typeof ee || "number" == typeof ee) fe += ee;
+       else if ("object" == typeof ee)
+         if (Array.isArray(ee)) {
+           var Ee = ee.length;
+ ... (10 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L104-L107` → after: `L20072-L20075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R20072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L20072-L20075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/134.js#L20072-L20075) · [Before (L104-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/134.js#L104-L107)

```diff
-       if (!xx.toLowerCase().endsWith(".wgsl")) return `${xx} isn't a .wgsl file.`;
-       if (xx.length > tx) return `A file path is over ${tx} characters.`;
-       if (xx.includes("\\") || /[\u0000-\u001f]/.test(xx)) return `${xx} isn't a valid file path.`;
-       return xx.split("/").some((xx => "" === xx || "." === xx || ".." === xx)) ? `${xx} isn't a valid file path.` : null
+       var Me = ee.copy;
+       return ee.padding = ee.paddingOuter, delete ee.paddingInner, delete ee.paddingOuter, ee.copy = function() {
+         return Ne(Me())
+       }, ee
```

#### 22. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L112-L188` → after: `L20084-L20091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R20084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L20084-L20091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/134.js#L20084-L20091) · [Before (L112-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/134.js#L112-L188)

```diff
-       let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
-       const rx = new Map;
-       Hx.forEach(((xx, Hx) => {
-         let {
-           numAnimStates: Ox,
-           animStartIdx: Kx
-         } = xx;
-         for (let hx = 1; hx < Ox; hx++) rx.set(Kx + hx - 1, Hx)
-       }));
-       const Kx = Object.entries(xx),
-         hx = new Map;
-       for (const [jx, Nx] of Kx) {
-         const xx = Ix.exec(jx);
-         "1" === xx?.[2] && hx.set(xx[1], Nx + 1)
-       }
-       const cx = xx => {
- ... (61 more removed lines; see GitHub link above)
+       switch (arguments.length) {
+         case 0:
+           break;
+         case 1:
+           this.range(ee);
+           break;
+         default:
+           this.range(Me).domain(ee)
```

#### 23. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L190-L193` → after: `L20093-L20104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R20093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L20093-L20104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/134.js#L20093-L20104) · [Before (L190-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/134.js#L190-L193)

```diff
-       for (const Ix of ix.keys()) Xx.delete(Ix);
-       for (const [Ix, jx] of Ox) {
-         const xx = ix.get(jx);
-         void 0 === xx || ix.has(Ix) || (ix.set(Ix, xx), Xx.delete(Ix))
+       return this
+     }
+ 
+     function fe(ee, Me) {
+       switch (arguments.length) {
+         case 0:
+           break;
+         case 1:
+           "function" === typeof ee ? this.interpolator(ee) : this.range(ee);
+           break;
+         default:
+           this.domain(ee), "function" === typeof Me ? this.interpolator(Me) : this.range(Me)
```

#### 24. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L195-L203` → after: `L20106-L20249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R20106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L20106-L20249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/134.js#L20106-L20249) · [Before (L195-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/134.js#L195-L203)

```diff
-       return {
-         named: [...ix].sort(((xx, Hx) => {
-           let [Ox] = xx, [rx] = Hx;
-           return Ox < rx ? -1 : Ox > rx ? 1 : 0
-         })).map((xx => {
-           let [Hx, Ox] = xx;
-           return {
-             name: Hx,
-             id: Ox
+       return this
+     }
+     Pe.d(Me, {
+       b: () => fe,
+       d: () => Be
+     })
+   },
+   7298: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       c: () => Ue,
+       g: () => ge
+     });
+     class Be extends Map {
+       constructor(ee) {
+         let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Qe;
+         if (super(), Object.defineProperties(this, {
+ ... (128 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/134.js` (Changed code · before: `L205-L207` → after: `L20251-L20338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789R20251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-49aefbb429b2493b89c762c2f71f62bea844127a14149b796ffd0c577e687789) · [After (L20251-L20338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/134.js#L20251-L20338) · [Before (L205-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/134.js#L205-L207)

```diff
-         })),
-         aliases: [...Xx.values()],
-         layers: ox
+         }(ee)
+       }
+       moveTo(ee, Me) {
+         this._append`M${this._x0=this._x1=+ee},${this._y0=this._y1=+Me}`
+       }
+       closePath() {
+         null !== this._x1 && (this._x1 = this._x0, this._y1 = this._y0, this._append`Z`)
+       }
+       lineTo(ee, Me) {
+         this._append`L${this._x1=+ee},${this._y1=+Me}`
+       }
+       quadraticCurveTo(ee, Me, Pe, Be) {
+         this._append`Q${+ee},${+Me},${this._x1=+Pe},${this._y1=+Be}`
+       }
+       bezierCurveTo(ee, Me, Pe, Be, fe, Ee) {
+         this._append`C${+ee},${+Me},${+Pe},${+Be},${this._x1=+fe},${this._y1=+Ee}`
+ ... (72 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/135.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/135.js` (150 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13)

#### 1. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L1` → after: `L1`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R1) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L1) · [Before (L1)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L1)

```diff
- /*! For license information please see 2goem.135.41733327.chunk.js.LICENSE.txt */
+ /*! For license information please see 1zrnn8.135.39df43ce.chunk.js.LICENSE.txt */
```

#### 2. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L5-L34` → after: `L5-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L5-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L5-L41) · [Before (L5-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L5-L34)

```diff
-   7508: function(xx, Hx, Ox) {
-     var rx;
-     ! function() {
-       var Kx, hx = 1e9,
-         cx = {
-           precision: 20,
-           rounding: 4,
-           toExpNeg: -7,
-           toExpPos: 21,
-           LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286"
-         },
-         Jx = !0,
-         tx = "[DecimalError] ",
-         Sx = tx + "Invalid argument: ",
-         Dx = tx + "Exponent out of range: ",
-         ox = Math.floor,
- ... (14 more removed lines; see GitHub link above)
+   7600: (ee, Me, Pe) => {
+     Pe.r(Me), Pe.d(Me, {
+       Graph: () => We,
+       debug: () => oP,
+       default: () => JP,
+       graphlib: () => Ee,
+       layout: () => iP,
+       util: () => wP,
+       version: () => EM
+     });
+     var Be = Object.defineProperty,
+       fe = (ee, Me, Pe) => ((ee, Me, Pe) => Me in ee ? Be(ee, Me, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: Pe
+ ... (21 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L36-L131` → after: `L43-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L43-L44) · [Before (L36-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L36-L131)

```diff
-         for ((tx = Sx.length) - (hx = Dx.length) < 0 && (hx = tx, rx = Dx, Dx = Sx, Sx = rx), Ox = 0; hx;) Ox = (Sx[--hx] = Sx[hx] + Dx[hx] + Ox) / Ix | 0, Sx[hx] %= Ix;
-         for (Ox && (Sx.unshift(Ox), ++Kx), tx = Sx.length; 0 == Sx[--tx];) Sx.pop();
-         return Hx.d = Sx, Hx.e = Kx, Jx ? Gx(Hx, ix) : Hx
-       }
- 
-       function Tx(xx, Hx, Ox) {
-         if (xx !== ~~xx || xx < Hx || xx > Ox) throw Error(Sx + xx)
-       }
- 
-       function ax(xx) {
-         var Hx, Ox, rx, Kx = xx.length - 1,
-           hx = "",
-           cx = xx[0];
-         if (Kx > 0) {
-           for (hx += cx, Hx = 1; Hx < Kx; Hx++)(Ox = 7 - (rx = xx[Hx] + "").length) && (hx += Fx(Ox)), hx += rx;
-           (Ox = 7 - (rx = (cx = xx[Hx]) + "").length) && (hx += Fx(Ox))
- ... (80 more removed lines; see GitHub link above)
+         isDirected() {
+           return this._isDirected
```

#### 4. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L133-L139` → after: `L46-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L46-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L46-L47) · [Before (L133-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L133-L139)

```diff
-         return xx && Hx > Ox ? Hx : Ox
-       }, Ax.squareRoot = Ax.sqrt = function() {
-         var xx, Hx, Ox, rx, Kx, hx, cx, Sx = this,
-           Dx = Sx.constructor;
-         if (Sx.s < 1) {
-           if (!Sx.s) return new Dx(0);
-           throw Error(tx + "NaN")
+         isMultigraph() {
+           return this._isMultigraph
```

#### 5. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L141-L160` → after: `L49-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L49-L50) · [Before (L141-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L141-L160)

```diff
-         for (xx = Wx(Sx), Jx = !1, 0 == (Kx = Math.sqrt(+Sx)) || Kx == 1 / 0 ? (((Hx = ax(Sx.d)).length + xx) % 2 == 0 && (Hx += "0"), Kx = Math.sqrt(Hx), xx = ox((xx + 1) / 2) - (xx < 0 || xx % 2), rx = new Dx(Hx = Kx == 1 / 0 ? "1e" + xx : (Hx = Kx.toExponential()).slice(0, Hx. … [truncated]
-           if (rx = (hx = rx).plus(Px(Sx, hx, cx + 2)).times(.5), ax(hx.d).slice(0, cx) === (Hx = ax(rx.d)).slice(0, cx)) {
-             if (Hx = Hx.slice(cx - 3, cx + 1), Kx == cx && "4999" == Hx) {
-               if (Gx(hx, Ox + 1, 0), hx.times(hx).eq(Sx)) {
-                 rx = hx;
-                 break
-               }
-             } else if ("9999" != Hx) break;
-             cx += 4
-           } return Jx = !0, Gx(rx, Ox)
-       }, Ax.times = Ax.mul = function(xx) {
-         var Hx, Ox, rx, Kx, hx, cx, tx, Sx, Dx, ox = this,
-           ix = ox.constructor,
-           Xx = ox.d,
-           jx = (xx = new ix(xx)).d;
-         if (!ox.s || !xx.s) return new ix(0);
- ... (4 more removed lines; see GitHub link above)
+         isCompound() {
+           return this._isCompound
```

#### 6. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L162-L189` → after: `L52-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L52-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L52-L53) · [Before (L162-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L162-L189)

```diff
-         for (; !hx[--cx];) hx.pop();
-         return Hx ? ++Ox : hx.shift(), xx.d = hx, xx.e = Ox, Jx ? Gx(xx, ix.precision) : xx
-       }, Ax.toDecimalPlaces = Ax.todp = function(xx, Hx) {
-         var Ox = this,
-           rx = Ox.constructor;
-         return Ox = new rx(Ox), void 0 === xx ? Ox : (Tx(xx, 0, hx), void 0 === Hx ? Hx = rx.rounding : Tx(Hx, 0, 8), Gx(Ox, xx + Wx(Ox) + 1, Hx))
-       }, Ax.toExponential = function(xx, Hx) {
-         var Ox, rx = this,
-           Kx = rx.constructor;
-         return void 0 === xx ? Ox = Mx(rx, !0) : (Tx(xx, 0, hx), void 0 === Hx ? Hx = Kx.rounding : Tx(Hx, 0, 8), Ox = Mx(rx = Gx(new Kx(rx), xx + 1, Hx), !0, xx + 1)), Ox
-       }, Ax.toFixed = function(xx, Hx) {
-         var Ox, rx, Kx = this,
-           cx = Kx.constructor;
-         return void 0 === xx ? Mx(Kx) : (Tx(xx, 0, hx), void 0 === Hx ? Hx = cx.rounding : Tx(Hx, 0, 8), Ox = Mx((rx = Gx(new cx(Kx), xx + Wx(Kx) + 1, Hx)).abs(), !1, xx + Wx(rx) + 1), Kx.isneg() && !Kx.isZero() ? "-" + Ox : Ox)
-       }, Ax.toInteger = Ax.toint = function() {
-         var xx = this,
- ... (12 more removed lines; see GitHub link above)
+         setGraph(ee) {
+           return this._label = ee, this
```

#### 7. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L191-L218` → after: `L55-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L55-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L55-L56) · [Before (L191-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L191-L218)

```diff
-         if (Dx.eq(Kx)) return Dx;
-         if (rx = ix.precision, xx.eq(Kx)) return Gx(Dx, rx);
-         if (Sx = (Hx = xx.e) >= (Ox = xx.d.length - 1), cx = Dx.s, Sx) {
-           if ((Ox = Xx < 0 ? -Xx : Xx) <= jx) {
-             for (hx = new ix(Kx), Hx = Math.ceil(rx / 7 + 4), Jx = !1; Ox % 2 && Qx((hx = hx.times(Dx)).d, Hx), 0 !== (Ox = ox(Ox / 2));) Qx((Dx = Dx.times(Dx)).d, Hx);
-             return Jx = !0, xx.s < 0 ? new ix(Kx).div(hx) : Gx(hx, rx)
-           }
-         } else if (cx < 0) throw Error(tx + "NaN");
-         return cx = cx < 0 && 1 & xx.d[Math.max(Hx, Ox)] ? -1 : 1, Dx.s = 1, Jx = !1, hx = xx.times(ux(Dx, rx + 12)), Jx = !0, (hx = zx(hx)).s = cx, hx
-       }, Ax.toPrecision = function(xx, Hx) {
-         var Ox, rx, Kx = this,
-           cx = Kx.constructor;
-         return void 0 === xx ? rx = Mx(Kx, (Ox = Wx(Kx)) <= cx.toExpNeg || Ox >= cx.toExpPos) : (Tx(xx, 1, hx), void 0 === Hx ? Hx = cx.rounding : Tx(Hx, 0, 8), rx = Mx(Kx = Gx(new cx(Kx), xx, Hx), xx <= (Ox = Wx(Kx)) || Ox <= cx.toExpNeg, xx)), rx
-       }, Ax.toSignificantDigits = Ax.tosd = function(xx, Hx) {
-         var Ox = this.constructor;
-         return void 0 === xx ? (xx = Ox.precision, Hx = Ox.rounding) : (Tx(xx, 1, hx), void 0 === Hx ? Hx = Ox.rounding : Tx(Hx, 0, 8)), Gx(new Ox(this), xx, Hx)
- ... (12 more removed lines; see GitHub link above)
+         graph() {
+           return this._label
```

#### 8. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L220-L229` → after: `L58-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L58-L59) · [Before (L220-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L220-L229)

```diff
- 
-         function Hx(xx, Hx, Ox, rx) {
-           var Kx, hx;
-           if (Ox != rx) hx = Ox > rx ? 1 : -1;
-           else
-             for (Kx = hx = 0; Kx < Ox; Kx++)
-               if (xx[Kx] != Hx[Kx]) {
-                 hx = xx[Kx] > Hx[Kx] ? 1 : -1;
-                 break
-               } return hx
+         setDefaultNodeLabel(ee) {
+           return this._defaultNodeLabelFn = "function" != typeof ee ? () => ee : ee, this
```

#### 9. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L231-L234` → after: `L61-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L61-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L61-L68) · [Before (L231-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L231-L234)

```diff
- 
-         function Ox(xx, Hx, Ox) {
-           for (var rx = 0; Ox--;) xx[Ox] -= rx, rx = xx[Ox] < Hx[Ox] ? 1 : 0, xx[Ox] = rx * Ix + xx[Ox] - Hx[Ox];
-           for (; !xx[0] && xx.length > 1;) xx.shift()
+         nodeCount() {
+           return this._nodeCount
+         }
+         nodes() {
+           return Object.keys(this._nodes)
+         }
+         sources() {
+           return this.nodes().filter((ee => 0 === Object.keys(this._in[ee]).length))
```

#### 10. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L236-L247` → after: `L70-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L70-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L70-L98) · [Before (L236-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L236-L247)

```diff
-         return function(rx, Kx, hx, cx) {
-           var Jx, Sx, Dx, ox, ix, Xx, jx, Nx, Ax, fx, Tx, ax, Px, zx, Yx, Fx, ux, dx, bx = rx.constructor,
-             Mx = rx.s == Kx.s ? 1 : -1,
-             Qx = rx.d,
-             mx = Kx.d;
-           if (!rx.s) return new bx(rx);
-           if (!Kx.s) throw Error(tx + "Division by zero");
-           for (Sx = rx.e - Kx.e, ux = mx.length, Yx = Qx.length, Nx = (jx = new bx(Mx)).d = [], Dx = 0; mx[Dx] == (Qx[Dx] || 0);) ++Dx;
-           if (mx[Dx] > (Qx[Dx] || 0) && --Sx, (ax = null == hx ? hx = bx.precision : cx ? hx + (Wx(rx) - Wx(Kx)) + 1 : hx) < 0) return new bx(0);
-           if (ax = ax / 7 + 2 | 0, Dx = 0, 1 == ux)
-             for (ox = 0, mx = mx[0], ax++;
-               (Dx < Yx || ox) && ax--; Dx++) Px = ox * Ix + (Qx[Dx] || 0), Nx[Dx] = Px / mx | 0, ox = Px % mx | 0;
+         sinks() {
+           return this.nodes().filter((ee => 0 === Object.keys(this._out[ee]).length))
+         }
+         setNodes(ee, Me) {
+           return ee.forEach((ee => {
+             void 0 !== Me ? this.setNode(ee, Me) : this.setNode(ee)
+           })), this
+         }
+         setNode(ee, Me) {
+           return ee in this._nodes ? (arguments.length > 1 && (this._nodes[ee] = Me), this) : (this._nodes[ee] = arguments.length > 1 ? Me : this._defaultNodeLabelFn(ee), this._isCompound && (this._parent[ee] = "\0", this._children[ee] = {}, this._children["\0"][ee] = !0), this._ … [truncated]
+         }
+         node(ee) {
+           return this._nodes[ee]
+         }
+         hasNode(ee) {
+           return ee in this._nodes
+ ... (13 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L249-L253` → after: `L100-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L100-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L100-L102) · [Before (L249-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L249-L253)

```diff
-             for ((ox = Ix / (mx[0] + 1) | 0) > 1 && (mx = xx(mx, ox), Qx = xx(Qx, ox), ux = mx.length, Yx = Qx.length), zx = ux, fx = (Ax = Qx.slice(0, ux)).length; fx < ux;) Ax[fx++] = 0;
-             (dx = mx.slice()).unshift(0), Fx = mx[0], mx[1] >= Ix / 2 && ++Fx;
-             do {
-               ox = 0, (Jx = Hx(mx, Ax, ux, fx)) < 0 ? (Tx = Ax[0], ux != fx && (Tx = Tx * Ix + (Ax[1] || 0)), (ox = Tx / Fx | 0) > 1 ? (ox >= Ix && (ox = Ix - 1), 1 == (Jx = Hx(ix = xx(mx, ox), Ax, Xx = ix.length, fx = Ax.length)) && (ox--, Ox(ix, ux < Xx ? dx : mx, Xx))) : (0 == … [truncated]
-             } while ((zx++ < Yx || void 0 !== Ax[0]) && ax--)
+             for (let Pe = Me += ""; void 0 !== Pe; Pe = this.parent(Pe))
+               if (Pe === ee) throw new Error("Setting " + Me + " as parent of " + ee + " would create a cycle");
+             this.setNode(Me)
```

#### 12. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L255` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L104) · [Before (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L255)

```diff
-           return Nx[0] || Nx.shift(), jx.e = Sx, Gx(jx, cx ? hx + Wx(jx) + 1 : hx)
+           return this.setNode(ee), this._removeFromParentsChildList(ee), this._parent[ee] = Me, this._children[Me][ee] = !0, this
```

#### 13. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L257-L270` → after: `L106-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L106-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L106-L109) · [Before (L257-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L257-L270)

```diff
-       }();
- 
-       function zx(xx, Hx) {
-         var Ox, rx, hx, cx, tx, Sx = 0,
-           ox = 0,
-           Xx = xx.constructor,
-           Ix = Xx.precision;
-         if (Wx(xx) > 16) throw Error(Dx + Wx(xx));
-         if (!xx.s) return new Xx(Kx);
-         for (null == Hx ? (Jx = !1, tx = Ix) : tx = Hx, cx = new Xx(.03125); xx.abs().gte(.1);) xx = xx.times(cx), ox += 5;
-         for (tx += Math.log(ix(2, ox)) / Math.LN10 * 2 + 5 | 0, Ox = rx = hx = new Xx(Kx), Xx.precision = tx;;) {
-           if (rx = Gx(rx.times(xx), tx), Ox = Ox.times(++Sx), ax((cx = hx.plus(Px(rx, Ox, tx))).d).slice(0, tx) === ax(hx.d).slice(0, tx)) {
-             for (; ox--;) hx = Gx(hx.times(hx), tx);
-             return Xx.precision = Ix, null == Hx ? (Jx = !0, Gx(hx, Ix)) : hx
+         parent(ee) {
+           if (this._isCompound) {
+             let Me = this._parent[ee];
+             if ("\0" !== Me) return Me
```

#### 14. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L274-L304` → after: `L112-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L112-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L112-L121) · [Before (L274-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L274-L304)

```diff
-       }
- 
-       function Wx(xx) {
-         for (var Hx = 7 * xx.e, Ox = xx.d[0]; Ox >= 10; Ox /= 10) Hx++;
-         return Hx
-       }
- 
-       function Yx(xx, Hx, Ox) {
-         if (Hx > xx.LN10.sd()) throw Jx = !0, Ox && (xx.precision = Ox), Error(tx + "LN10 precision limit exceeded");
-         return Gx(new xx(xx.LN10), Hx)
-       }
- 
-       function Fx(xx) {
-         for (var Hx = ""; xx--;) Hx += "0";
-         return Hx
-       }
- ... (15 more removed lines; see GitHub link above)
+         children() {
+           let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "\0";
+           if (this._isCompound) {
+             let Me = this._children[ee];
+             if (Me) return Object.keys(Me)
+           } else {
+             if ("\0" === ee) return this.nodes();
+             if (this.hasNode(ee)) return []
+           }
+           return []
```

#### 15. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L306-L330` → after: `L123-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L123-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L123-L125) · [Before (L306-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L306-L330)

```diff
-       }
- 
-       function dx(xx, Hx) {
-         var Ox, rx, Kx;
-         for ((Ox = Hx.indexOf(".")) > -1 && (Hx = Hx.replace(".", "")), (rx = Hx.search(/e/i)) > 0 ? (Ox < 0 && (Ox = rx), Ox += +Hx.slice(rx + 1), Hx = Hx.substring(0, rx)) : Ox < 0 && (Ox = Hx.length), rx = 0; 48 === Hx.charCodeAt(rx);) ++rx;
-         for (Kx = Hx.length; 48 === Hx.charCodeAt(Kx - 1);) --Kx;
-         if (Hx = Hx.slice(rx, Kx)) {
-           if (Kx -= rx, Ox = Ox - rx - 1, xx.e = ox(Ox / 7), xx.d = [], rx = (Ox + 1) % 7, Ox < 0 && (rx += 7), rx < Kx) {
-             for (rx && xx.d.push(+Hx.slice(0, rx)), Kx -= 7; rx < Kx;) xx.d.push(+Hx.slice(rx, rx += 7));
-             rx = 7 - (Hx = Hx.slice(rx)).length
-           } else rx -= Kx;
-           for (; rx--;) Hx += "0";
-           if (xx.d.push(+Hx), Jx && (xx.e > Nx || xx.e < -Nx)) throw Error(Dx + Ox)
-         } else xx.s = 0, xx.e = 0, xx.d = [0];
-         return xx
-       }
- ... (9 more removed lines; see GitHub link above)
+         predecessors(ee) {
+           let Me = this._preds[ee];
+           if (Me) return Object.keys(Me)
```

#### 16. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L332-L340` → after: `L127-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L127-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L127-L138) · [Before (L332-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L332-L340)

```diff
-         if (void 0 !== Ox && (tx = Xx / (hx = ix(10, cx - Kx - 1)) % 10 | 0, Sx = Hx < 0 || void 0 !== Ax[jx + 1] || Xx % hx, Sx = Ox < 4 ? (tx || Sx) && (0 == Ox || Ox == (xx.s < 0 ? 3 : 2)) : tx > 5 || 5 == tx && (4 == Ox || Sx || 6 == Ox && (rx > 0 ? Kx > 0 ? Xx / ix(10, cx -  … [truncated]
-         if (0 == rx ? (Ax.length = jx, hx = 1, jx--) : (Ax.length = jx + 1, hx = ix(10, 7 - rx), Ax[jx] = Kx > 0 ? (Xx / ix(10, cx - Kx) % ix(10, Kx) | 0) * hx : 0), Sx)
-           for (;;) {
-             if (0 == jx) {
-               (Ax[0] += hx) == Ix && (Ax[0] = 1, ++xx.e);
-               break
-             }
-             if (Ax[jx] += hx, Ax[jx] != Ix) break;
-             Ax[jx--] = 0, hx = 1
+         successors(ee) {
+           let Me = this._sucs[ee];
+           if (Me) return Object.keys(Me)
+         }
+         neighbors(ee) {
+           let Me = this.predecessors(ee);
+           if (Me) {
+             let Pe = new Set(Me),
+               Be = this.successors(ee);
+             if (Be)
+               for (let ee of Be) Pe.add(ee);
+             return Array.from(Pe.values())
```

#### 17. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L361-L365` → after: `L141-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L141-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L141-L218) · [Before (L361-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L361-L365)

```diff
-         for (ox && (Ox = Sx, Sx = ix, ix = Ox, Hx.s = -Hx.s), tx = Sx.length, Kx = ix.length - tx; Kx > 0; --Kx) Sx[tx++] = 0;
-         for (Kx = ix.length; Kx > cx;) {
-           if (Sx[--Kx] < ix[Kx]) {
-             for (hx = Kx; hx && 0 === Sx[--hx];) Sx[hx] = Ix - 1;
-             --Sx[hx], Sx[Kx] += Ix
+         isLeaf(ee) {
+           var Me;
+           let Pe;
+           return Pe = this.isDirected() ? this.successors(ee) : this.neighbors(ee), 0 === (null != (Me = null == Pe ? void 0 : Pe.length) ? Me : 0)
+         }
+         filterNodes(ee) {
+           let Me = new this.constructor({
+             directed: this._isDirected,
+             multigraph: this._isMultigraph,
+             compound: this._isCompound
+           });
+           Me.setGraph(this.graph()), Object.entries(this._nodes).forEach((Pe => {
+             let [Be, fe] = Pe;
+             ee(Be) && Me.setNode(Be, fe)
+           })), Object.values(this._edgeObjs).forEach((ee => {
+             Me.hasNode(ee.v) && Me.hasNode(ee.w) && Me.setEdge(ee, this.edge(ee))
+ ... (62 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L367` → after: `L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L220) · [Before (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L367)

```diff
-           Sx[Kx] -= ix[Kx]
+           return this
```

#### 19. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L369-L372` → after: `L222-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L222-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L222-L242) · [Before (L369-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L369-L372)

```diff
-         for (; 0 === Sx[--tx];) Sx.pop();
-         for (; 0 === Sx[0]; Sx.shift()) --rx;
-         return Sx[0] ? (Hx.d = Sx, Hx.e = rx, Jx ? Gx(Hx, jx) : Hx) : new Xx(0)
-       }
+         inEdges(ee, Me) {
+           return this.isDirected() ? this.filterEdges(this._in[ee], ee, Me) : this.nodeEdges(ee, Me)
+         }
+         outEdges(ee, Me) {
+           return this.isDirected() ? this.filterEdges(this._out[ee], ee, Me) : this.nodeEdges(ee, Me)
+         }
+         nodeEdges(ee, Me) {
+           if (ee in this._nodes) return this.filterEdges({
+             ...this._in[ee],
+             ...this._out[ee]
+           }, ee, Me)
+         }
+         _removeFromParentsChildList(ee) {
+           delete this._children[this._parent[ee]][ee]
+         }
+         filterEdges(ee, Me, Pe) {
+ ... (5 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L374-L379` → after: `L244-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L244-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L244-L246) · [Before (L374-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L374-L379)

```diff
-       function Mx(xx, Hx, Ox) {
-         var rx, Kx = Wx(xx),
-           hx = ax(xx.d),
-           cx = hx.length;
-         return Hx ? (Ox && (rx = Ox - cx) > 0 ? hx = hx.charAt(0) + "." + hx.slice(1) + Fx(rx) : cx > 1 && (hx = hx.charAt(0) + "." + hx.slice(1)), hx = hx + (Kx < 0 ? "e" : "e+") + Kx) : Kx < 0 ? (hx = "0." + Fx(-Kx - 1) + hx, Ox && (rx = Ox - cx) > 0 && (hx += Fx(rx))) : Kx >=  … [truncated]
-       }
+     function ge(ee, Me) {
+       ee[Me] ? ee[Me]++ : ee[Me] = 1
+     }
```

#### 21. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L381-L383` → after: `L248-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L248-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L248-L250) · [Before (L381-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L381-L383)

```diff
-       function Qx(xx, Hx) {
-         if (xx.length > Hx) return xx.length = Hx, !0
-       }
+     function Ue(ee, Me) {
+       void 0 !== ee[Me] && !--ee[Me] && delete ee[Me]
+     }
```

#### 22. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L385-L396` → after: `L252-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L252-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L252-L257) · [Before (L385-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L385-L396)

```diff
-       function mx(xx) {
-         if (!xx || "object" !== typeof xx) throw Error(tx + "Object expected");
-         var Hx, Ox, rx, Kx = ["precision", 1, hx, "rounding", 0, 8, "toExpNeg", -1 / 0, 0, "toExpPos", 0, 1 / 0];
-         for (Hx = 0; Hx < Kx.length; Hx += 3)
-           if (void 0 !== (rx = xx[Ox = Kx[Hx]])) {
-             if (!(ox(rx) === rx && rx >= Kx[Hx + 1] && rx <= Kx[Hx + 2])) throw Error(Sx + Ox + ": " + rx);
-             this[Ox] = rx
-           } if (void 0 !== (rx = xx[Ox = "LN10"])) {
-           if (rx != Math.LN10) throw Error(Sx + Ox + ": " + rx);
-           this[Ox] = new this(rx)
-         }
-         return this
+     function Ke(ee, Me, Pe, Be) {
+       let fe = "" + Me,
+         Ee = "" + Pe;
+       if (!ee && fe > Ee) {
+         let ee = fe;
+         fe = Ee, Ee = ee
```

#### 23. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L398-L399` → after: `L259-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L259-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L259-L260) · [Before (L398-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L398-L399)

```diff
-       cx = function xx(Hx) {
-         var Ox, rx, Kx;
+       return fe + "\x01" + Ee + "\x01" + (void 0 === Be ? "\0" : Be)
+     }
```

#### 24. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L401-L435` → after: `L262-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L262-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L262-L264) · [Before (L401-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L401-L435)

```diff
-         function hx(xx) {
-           var Hx = this;
-           if (!(Hx instanceof hx)) return new hx(xx);
-           if (Hx.constructor = hx, xx instanceof hx) return Hx.s = xx.s, Hx.e = xx.e, void(Hx.d = (xx = xx.d) ? xx.slice() : xx);
-           if ("number" === typeof xx) {
-             if (0 * xx !== 0) throw Error(Sx + xx);
-             if (xx > 0) Hx.s = 1;
-             else {
-               if (!(xx < 0)) return Hx.s = 0, Hx.e = 0, void(Hx.d = [0]);
-               xx = -xx, Hx.s = -1
-             }
-             return xx === ~~xx && xx < 1e7 ? (Hx.e = 0, void(Hx.d = [xx])) : dx(Hx, xx.toString())
-           }
-           if ("string" !== typeof xx) throw Error(Sx + xx);
-           if (45 === xx.charCodeAt(0) ? (xx = xx.slice(1), Hx.s = -1) : Hx.s = 1, !Xx.test(xx)) throw Error(Sx + xx);
-           dx(Hx, xx)
- ... (19 more removed lines; see GitHub link above)
+     function ke(ee, Me) {
+       return Ke(ee, Me.v, Me.w, Me.name)
+     }
```

#### 25. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L438-L443` → after: `L267-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L267-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L267-L277) · [Before (L438-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L438-L443)

```diff
-       var Hx = -1,
-         Ox = null == xx ? 0 : xx.length;
-       for (this.clear(); ++Hx < Ox;) {
-         var rx = xx[Hx];
-         this.set(rx[0], rx[1])
-       }
+       let Me = {
+           options: {
+             directed: ee.isDirected(),
+             multigraph: ee.isMultigraph(),
+             compound: ee.isCompound()
+           },
+           nodes: de(ee),
+           edges: me(ee)
+         },
+         Pe = ee.graph();
+       return void 0 !== Pe && (Me.value = structuredClone(Pe)), Me
```

#### 26. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L455-L460` → after: `L281-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L281-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L281-L288) · [Before (L455-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L455-L460)

```diff
-       var Hx = -1,
-         Ox = null == xx ? 0 : xx.length;
-       for (this.clear(); ++Hx < Ox;) {
-         var rx = xx[Hx];
-         this.set(rx[0], rx[1])
-       }
+       return ee.nodes().map((Me => {
+         let Pe = ee.node(Me),
+           Be = ee.parent(Me),
+           fe = {
+             v: Me
+           };
+         return void 0 !== Pe && (fe.value = Pe), void 0 !== Be && (fe.parent = Be), fe
+       }))
```

#### 27. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L476-L481` → after: `L292-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L292-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L292-L299) · [Before (L476-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L476-L481)

```diff
-       var Hx = -1,
-         Ox = null == xx ? 0 : xx.length;
-       for (this.clear(); ++Hx < Ox;) {
-         var rx = xx[Hx];
-         this.set(rx[0], rx[1])
-       }
+       return ee.edges().map((Me => {
+         let Pe = ee.edge(Me),
+           Be = {
+             v: Me.v,
+             w: Me.w
+           };
+         return void 0 !== Me.name && (Be.name = Me.name), void 0 !== Pe && (Be.value = Pe), Be
+       }))
```

#### 28. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L499-L501` → after: `L303-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L303-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L303-L312) · [Before (L499-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L499-L501)

```diff
-       var Hx = -1,
-         Ox = null == xx ? 0 : xx.length;
-       for (this.__data__ = new rx; ++Hx < Ox;) this.add(xx[Hx])
+       let Me = new Fe(ee.options);
+       return void 0 !== ee.value && Me.setGraph(ee.value), ee.nodes.forEach((ee => {
+         Me.setNode(ee.v, ee.value), ee.parent && Me.setParent(ee.v, ee.parent)
+       })), ee.edges.forEach((ee => {
+         Me.setEdge({
+           v: ee.v,
+           w: ee.w,
+           name: ee.name
+         }, ee.value)
+       })), Me
```

#### 29. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L503-L511` → after: `L314-L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L314-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L314-L335) · [Before (L503-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L503-L511)

```diff
-     cx.prototype.add = cx.prototype.push = Kx, cx.prototype.has = hx, xx.exports = cx
-   },
-   6829: (xx, Hx, Ox) => {
-     var rx = Ox(6560),
-       Kx = Ox(6836),
-       hx = Ox(6839),
-       cx = Ox(6848),
-       Jx = Ox(6851),
-       tx = Ox(6858);
+     Qe({}, {
+       read: () => Oe,
+       write: () => ie
+     });
+     var Re = {};
+     Qe(Re, {
+       CycleException: () => oe,
+       bellmanFord: () => Ze,
+       components: () => Se,
+       dijkstra: () => De,
+       dijkstraAll: () => be,
+       findCycles: () => ne,
+       floydWarshall: () => ae,
+       isAcyclic: () => Je,
+       postorder: () => Ve,
+       preorder: () => ye,
+ ... (6 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L513-L515` → after: `L337-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L337-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L337-L378) · [Before (L513-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L513-L515)

```diff
-     function Sx(xx) {
-       var Hx = this.__data__ = new rx(xx);
-       this.size = Hx.size
+     function Ze(ee, Me, Pe, Be) {
+       return function(ee, Me, Pe, Be) {
+         let fe, Ee = {},
+           Ne = 0,
+           Qe = ee.nodes(),
+           Fe = function(ee) {
+             let Me = Ee[ee.v],
+               Be = Ee[ee.w];
+             if (!Me || !Be) return;
+             let Ne = Pe(ee);
+             Me.distance + Ne < Be.distance && (Ee[ee.w] = {
+               distance: Me.distance + Ne,
+               predecessor: ee.v
+             }, fe = !0)
+           },
+           ge = function() {
+ ... (26 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L517-L541` → after: `L380-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L380-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L380-L387) · [Before (L517-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L517-L541)

```diff
-     Sx.prototype.clear = Kx, Sx.prototype.delete = hx, Sx.prototype.get = cx, Sx.prototype.has = Jx, Sx.prototype.set = tx, xx.exports = Sx
-   },
-   6380: (xx, Hx, Ox) => {
-     var rx = Ox(6334).Symbol;
-     xx.exports = rx
-   },
-   6923: (xx, Hx, Ox) => {
-     var rx = Ox(6334).Uint8Array;
-     xx.exports = rx
-   },
-   7068: (xx, Hx, Ox) => {
-     var rx = Ox(6495)(Ox(6334), "WeakMap");
-     xx.exports = rx
-   },
-   7204: xx => {
-     xx.exports = function(xx, Hx, Ox) {
- ... (9 more removed lines; see GitHub link above)
+ 
+     function Se(ee) {
+       let Me, Pe = {},
+         Be = [];
+ 
+       function fe(Be) {
+         var Ee, Ne;
+         Be in Pe || (Pe[Be] = !0, Me.push(Be), null == (Ee = ee.successors(Be)) || Ee.forEach(fe), null == (Ne = ee.predecessors(Be)) || Ne.forEach(fe))
```

#### 32. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L543` → after: `L389-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L389-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L389-L391) · [Before (L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L543)

```diff
-       return xx.apply(Hx, Ox)
+       return ee.nodes().forEach((function(ee) {
+         Me = [], fe(ee), Me.length && Be.push(Me)
+       })), Be
```

#### 33. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L545-L550` → after: `L393-L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L393-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L393-L491) · [Before (L545-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L545-L550)

```diff
-   },
-   7568: xx => {
-     xx.exports = function(xx, Hx) {
-       for (var Ox = -1, rx = null == xx ? 0 : xx.length; ++Ox < rx;)
-         if (!Hx(xx[Ox], Ox, xx)) return !1;
-       return !0
+     var re = class {
+         constructor() {
+           this._arr = [], this._keyIndices = {}
+         }
+         size() {
+           return this._arr.length
+         }
+         keys() {
+           return this._arr.map((ee => ee.key))
+         }
+         has(ee) {
+           return ee in this._keyIndices
+         }
+         priority(ee) {
+           let Me = this._keyIndices[ee];
+           if (void 0 !== Me) return this._arr[Me].priority
+ ... (83 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L552-L559` → after: `L493-L497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L493-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L493-L497) · [Before (L552-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L552-L559)

```diff
-   },
-   6961: xx => {
-     xx.exports = function(xx, Hx) {
-       for (var Ox = -1, rx = null == xx ? 0 : xx.length, Kx = 0, hx = []; ++Ox < rx;) {
-         var cx = xx[Ox];
-         Hx(cx, Ox, xx) && (hx[Kx++] = cx)
-       }
-       return hx
+ 
+     function be(ee, Me, Pe) {
+       return ee.nodes().reduce((function(Be, fe) {
+         return Be[fe] = De(ee, fe, Me, Pe), Be
+       }), {})
```

#### 35. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L561-L565` → after: `L499-L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L499-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L499-L534) · [Before (L561-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L561-L565)

```diff
-   },
-   7288: (xx, Hx, Ox) => {
-     var rx = Ox(7291);
-     xx.exports = function(xx, Hx) {
-       return !!(null == xx ? 0 : xx.length) && rx(xx, Hx, 0) > -1
+ 
+     function ve(ee) {
+       let Me = 0,
+         Pe = [],
+         Be = {},
+         fe = [];
+ 
+       function Ee(Ne) {
+         var Qe;
+         let Fe = Be[Ne] = {
+           onStack: !0,
+           lowlink: Me,
+           index: Me++
+         };
+         if (Pe.push(Ne), null == (Qe = ee.successors(Ne)) || Qe.forEach((function(ee) {
+             if (ee in Be) {
+ ... (20 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L567-L572` → after: `L536-L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L536-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L536-L542) · [Before (L567-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L567-L572)

```diff
-   },
-   7314: xx => {
-     xx.exports = function(xx, Hx, Ox) {
-       for (var rx = -1, Kx = null == xx ? 0 : xx.length; ++rx < Kx;)
-         if (Ox(Hx, xx[rx])) return !0;
-       return !1
+ 
+     function ne(ee) {
+       return ve(ee).filter((function(Me) {
+         var Pe;
+         let Be = Me[0];
+         return !!Be && (Me.length > 1 || 1 === Me.length && (null != (Pe = ee.outEdges(Be, Be)) ? Pe : []).length > 0)
+       }))
```

#### 37. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L574-L592` → after: `L544-L586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L544-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L544-L586) · [Before (L574-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L574-L592)

```diff
-   },
-   6978: (xx, Hx, Ox) => {
-     var rx = Ox(6984),
-       Kx = Ox(6792),
-       hx = Ox(6416),
-       cx = Ox(6987),
-       Jx = Ox(6763),
-       tx = Ox(6999),
-       Sx = Object.prototype.hasOwnProperty;
-     xx.exports = function(xx, Hx) {
-       var Ox = hx(xx),
-         Dx = !Ox && Kx(xx),
-         ox = !Ox && !Dx && cx(xx),
-         ix = !Ox && !Dx && !ox && tx(xx),
-         Xx = Ox || Dx || ox || ix,
-         Ix = Xx ? rx(xx.length, String) : [],
- ... (3 more removed lines; see GitHub link above)
+     var Ae = () => 1;
+ 
+     function ae(ee, Me, Pe) {
+       return function(ee, Me, Pe) {
+         let Be = {},
+           fe = ee.nodes();
+         return fe.forEach((function(ee) {
+           let Ee = {};
+           Be[ee] = Ee, Ee[ee] = {
+             distance: 0,
+             predecessor: ""
+           }, fe.forEach((function(Me) {
+             ee !== Me && (Ee[Me] = {
+               distance: Number.POSITIVE_INFINITY,
+               predecessor: ""
+             })
+ ... (27 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L594-L597` → after: `L588-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L588-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L588-L602) · [Before (L594-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L594-L597)

```diff
-   },
-   6662: xx => {
-     xx.exports = function(xx, Hx) {
-       for (var Ox = -1, rx = null == xx ? 0 : xx.length, Kx = Array(rx); ++Ox < rx;) Kx[Ox] = Hx(xx[Ox], Ox, xx);
+     var oe = class extends Error {
+       constructor(ee) {
+         super(ee), this.name = "CycleException"
+       }
+     };
+ 
+     function we(ee) {
+       let Me = {},
+         Pe = {},
+         Be = [];
+       if (ee.sinks().forEach((function fe(Ee) {
+           var Ne;
+           if (Ee in Pe) throw new oe;
+           Ee in Me || (Pe[Ee] = !0, Me[Ee] = !0, null == (Ne = ee.predecessors(Ee)) || Ne.forEach(fe), delete Pe[Ee], Be.push(Ee))
+         })), Object.keys(Me).length !== ee.nodeCount()) throw new oe;
```

#### 39. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L600-L604` → after: `L605-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L605-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L605-L613) · [Before (L600-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L600-L604)

```diff
-   },
-   6782: xx => {
-     xx.exports = function(xx, Hx) {
-       for (var Ox = -1, rx = Hx.length, Kx = xx.length; ++Ox < rx;) xx[Kx + Ox] = Hx[Ox];
-       return xx
+ 
+     function Je(ee) {
+       try {
+         we(ee)
+       } catch (Me) {
+         if (Me instanceof oe) return !1;
+         throw Me
+       }
+       return !0
```

#### 40. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L606-L611` → after: `L615-L626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L615-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L615-L626) · [Before (L606-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L606-L611)

```diff
-   },
-   6900: xx => {
-     xx.exports = function(xx, Hx) {
-       for (var Ox = -1, rx = null == xx ? 0 : xx.length; ++Ox < rx;)
-         if (Hx(xx[Ox], Ox, xx)) return !0;
-       return !1
+ 
+     function Xe(ee, Me, Pe, Be, fe) {
+       Array.isArray(Me) || (Me = [Me]);
+       let Ee = Me => {
+           var Pe;
+           return null != (Pe = ee.isDirected() ? ee.successors(Me) : ee.neighbors(Me)) ? Pe : []
+         },
+         Ne = {};
+       return Me.forEach((function(Me) {
+         if (!ee.hasNode(Me)) throw new Error("Graph does not have node: " + Me);
+         fe = le(ee, Me, "post" === Pe, Ne, Ee, Be, fe)
+       })), fe
```

#### 41. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L613-L616` → after: `L628-L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L628-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L628-L632) · [Before (L613-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L613-L616)

```diff
-   },
-   7384: xx => {
-     xx.exports = function(xx) {
-       return xx.split("")
+ 
+     function le(ee, Me, Pe, Be, fe, Ee, Ne) {
+       return Me in Be || (Be[Me] = !0, Pe || (Ne = Ee(Ne, Me)), fe(Me).forEach((function(Me) {
+         Ne = le(ee, Me, Pe, Be, fe, Ee, Ne)
+       })), Pe && (Ne = Ee(Ne, Me))), Ne
```

#### 42. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L618-L624` → after: `L634-L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L634-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L634-L638) · [Before (L618-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L618-L624)

```diff
-   },
-   6582: (xx, Hx, Ox) => {
-     var rx = Ox(6588);
-     xx.exports = function(xx, Hx) {
-       for (var Ox = xx.length; Ox--;)
-         if (rx(xx[Ox][0], Hx)) return Ox;
-       return -1
+ 
+     function Ge(ee, Me, Pe) {
+       return Xe(ee, Me, Pe, (function(ee, Me) {
+         return ee.push(Me), ee
+       }), [])
```

#### 43. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L626-L635` → after: `L640-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L640-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L640-L642) · [Before (L626-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L626-L635)

```diff
-   },
-   7551: (xx, Hx, Ox) => {
-     var rx = Ox(7226);
-     xx.exports = function(xx, Hx, Ox) {
-       "__proto__" == Hx && rx ? rx(xx, Hx, {
-         configurable: !0,
-         enumerable: !0,
-         value: Ox,
-         writable: !0
-       }) : xx[Hx] = Ox
+ 
+     function Ve(ee, Me) {
+       return Ge(ee, Me, "post")
```

#### 44. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L637-L649` → after: `L644-L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L644-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L644-L646) · [Before (L637-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L637-L649)

```diff
-   },
-   7153: (xx, Hx, Ox) => {
-     var rx = Ox(7156),
-       Kx = Ox(7167)(rx);
-     xx.exports = Kx
-   },
-   7577: (xx, Hx, Ox) => {
-     var rx = Ox(7153);
-     xx.exports = function(xx, Hx) {
-       var Ox = !0;
-       return rx(xx, (function(xx, rx, Kx) {
-         return Ox = !!Hx(xx, rx, Kx)
-       })), Ox
+ 
+     function ye(ee, Me) {
+       return Ge(ee, Me, "pre")
```

#### 45. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L651-L659` → after: `L648-L661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L648-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L648-L661) · [Before (L651-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L651-L659)

```diff
-   },
-   7460: (xx, Hx, Ox) => {
-     var rx = Ox(6366);
-     xx.exports = function(xx, Hx, Ox) {
-       for (var Kx = -1, hx = xx.length; ++Kx < hx;) {
-         var cx = xx[Kx],
-           Jx = Hx(cx);
-         if (null != Jx && (void 0 === tx ? Jx === Jx && !rx(Jx) : Ox(Jx, tx))) var tx = Jx,
-           Sx = cx
+ 
+     function Le(ee, Me) {
+       var Pe;
+       let Be, fe = new Fe,
+         Ee = {},
+         Ne = new re;
+ 
+       function Qe(ee) {
+         let Pe = ee.v === Be ? ee.w : ee.v,
+           fe = Ne.priority(Pe);
+         if (void 0 !== fe) {
+           let Qe = Me(ee);
+           Qe < fe && (Ee[Pe] = Be, Ne.decrease(Pe, Qe))
+         }
```

#### 46. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L661-L679` → after: `L663-L676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L663-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L663-L676) · [Before (L661-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L661-L679)

```diff
-       return Sx
-     }
-   },
-   7299: xx => {
-     xx.exports = function(xx, Hx, Ox, rx) {
-       for (var Kx = xx.length, hx = Ox + (rx ? 1 : -1); rx ? hx-- : ++hx < Kx;)
-         if (Hx(xx[hx], hx, xx)) return hx;
-       return -1
-     }
-   },
-   6779: (xx, Hx, Ox) => {
-     var rx = Ox(6782),
-       Kx = Ox(6790);
-     xx.exports = function xx(Hx, Ox, hx, cx, Jx) {
-       var tx = -1,
-         Sx = Hx.length;
- ... (3 more removed lines; see GitHub link above)
+       if (0 === ee.nodeCount()) return fe;
+       ee.nodes().forEach((function(ee) {
+         Ne.add(ee, Number.POSITIVE_INFINITY), fe.setNode(ee)
+       }));
+       let ge = ee.nodes()[0];
+       void 0 !== ge && Ne.decrease(ge, 0);
+       let Ue = !1;
+       for (; Ne.size() > 0;) {
+         if (Be = Ne.removeMin(), Be in Ee) fe.setEdge(Be, Ee[Be]);
+         else {
+           if (Ue) throw new Error("Input graph is not connected: " + ee);
+           Ue = !0
+         }
+         null == (Pe = ee.nodeEdges(Be)) || Pe.forEach(Qe)
```

#### 47. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L683-L692` → after: `L680-L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L680-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L680-L705) · [Before (L683-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L683-L692)

```diff
-   },
-   7158: (xx, Hx, Ox) => {
-     var rx = Ox(7164)();
-     xx.exports = rx
-   },
-   7156: (xx, Hx, Ox) => {
-     var rx = Ox(7158),
-       Kx = Ox(6973);
-     xx.exports = function(xx, Hx) {
-       return xx && rx(xx, Hx, Kx)
+ 
+     function Ce(ee, Me, Pe, Be) {
+       return function(ee, Me, Pe, Be) {
+         if (void 0 === Pe) return De(ee, Me, Pe, Be);
+         let fe = !1,
+           Ee = ee.nodes();
+         for (let Ne = 0; Ne < Ee.length; Ne++) {
+           let Qe = Ee[Ne];
+           if (void 0 === Qe) continue;
+           let Fe = Be(Qe);
+           for (let ee = 0; ee < Fe.length; ee++) {
+             let Me = Fe[ee];
+             if (!Me) continue;
+             let Be = Me.v === Qe ? Me.v : Me.w;
+             Pe({
+               v: Be,
+ ... (10 more added lines; see GitHub link above)
```

#### 48. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L694-L722` → after: `L707-L712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L707-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L707-L712) · [Before (L694-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L694-L722)

```diff
-   },
-   6438: (xx, Hx, Ox) => {
-     var rx = Ox(6447),
-       Kx = Ox(6671);
-     xx.exports = function(xx, Hx) {
-       for (var Ox = 0, hx = (Hx = rx(Hx, xx)).length; null != xx && Ox < hx;) xx = xx[Kx(Hx[Ox++])];
-       return Ox && Ox == hx ? xx : void 0
-     }
-   },
-   6951: (xx, Hx, Ox) => {
-     var rx = Ox(6782),
-       Kx = Ox(6416);
-     xx.exports = function(xx, Hx, Ox) {
-       var hx = Hx(xx);
-       return Kx(xx) ? hx : rx(hx, Ox(xx))
-     }
- ... (13 more removed lines; see GitHub link above)
+     var We = Fe;
+ 
+     function Ye(ee, Me, Pe, Be) {
+       let fe = Be;
+       for (; ee.hasNode(fe);) fe = te(Be);
+       return Pe.dummy = Me, ee.setNode(fe, Pe), fe
```

#### 49. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L724-L727` → after: `L714-L723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L714-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L714-L723) · [Before (L724-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L724-L727)

```diff
-   },
-   7109: xx => {
-     xx.exports = function(xx, Hx) {
-       return null != xx && Hx in Object(xx)
+ 
+     function Te(ee) {
+       let Me = new We({
+         multigraph: ee.isMultigraph()
+       }).setGraph(ee.graph());
+       return ee.nodes().forEach((Pe => {
+         ee.children(Pe).length || Me.setNode(Pe, ee.node(Pe))
+       })), ee.edges().forEach((Pe => {
+         Me.setEdge(Pe, ee.edge(Pe))
+       })), Me
```

#### 50. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L729-L735` → after: `L725-L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L725-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L725-L737) · [Before (L729-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L729-L735)

```diff
-   },
-   7291: (xx, Hx, Ox) => {
-     var rx = Ox(7299),
-       Kx = Ox(7306),
-       hx = Ox(7311);
-     xx.exports = function(xx, Hx, Ox) {
-       return Hx === Hx ? hx(xx, Hx, Ox) : rx(xx, Kx, Ox)
+ 
+     function xe(ee, Me) {
+       let Pe, Be, fe = ee.x,
+         Ee = ee.y,
+         Ne = Me.x - fe,
+         Qe = Me.y - Ee,
+         Fe = ee.width / 2,
+         ge = ee.height / 2;
+       if (!Ne && !Qe) throw new Error("Not possible to find intersection inside of the rectangle");
+       return Math.abs(Qe) * Fe > Math.abs(Ne) * ge ? (Qe < 0 && (ge = -ge), Pe = ge * Ne / Qe, Be = ge) : (Ne < 0 && (Fe = -Fe), Pe = Fe, Be = Fe * Qe / Ne), {
+         x: fe + Pe,
+         y: Ee + Be
+       }
```

#### 51. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L737-L742` → after: `L739-L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L739-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L739-L746) · [Before (L737-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L737-L742)

```diff
-   },
-   6801: (xx, Hx, Ox) => {
-     var rx = Ox(6375),
-       Kx = Ox(6396);
-     xx.exports = function(xx) {
-       return Kx(xx) && "[object Arguments]" == rx(xx)
+ 
+     function He(ee) {
+       let Me = eM(ce(ee) + 1).map((() => []));
+       return ee.nodes().forEach((Pe => {
+         let Be = ee.node(Pe),
+           fe = Be.rank;
+         void 0 !== fe && (Me[fe] || (Me[fe] = []), Me[fe][Be.order] = Pe)
+       })), Me
```

#### 52. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L744-L749` → after: `L748-L754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L748-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L748-L754) · [Before (L744-L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L744-L749)

```diff
-   },
-   6866: (xx, Hx, Ox) => {
-     var rx = Ox(6875),
-       Kx = Ox(6396);
-     xx.exports = function xx(Hx, Ox, hx, cx, Jx) {
-       return Hx === Ox || (null == Hx || null == Ox || !Kx(Hx) && !Kx(Ox) ? Hx !== Hx && Ox !== Ox : rx(Hx, Ox, hx, cx, xx, Jx))
+ 
+     function qe(ee, Me, Pe, Be) {
+       let fe = {
+         width: 0,
+         height: 0
+       };
+       return arguments.length >= 4 && (fe.rank = Pe, fe.order = Be), Ye(ee, "border", fe, Me)
```

#### 53. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L751-L785` → after: `L756-L769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L756-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L756-L769) · [Before (L751-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L751-L785)

```diff
-   },
-   6875: (xx, Hx, Ox) => {
-     var rx = Ox(6829),
-       Kx = Ox(6882),
-       hx = Ox(6917),
-       cx = Ox(6944),
-       Jx = Ox(7037),
-       tx = Ox(6416),
-       Sx = Ox(6987),
-       Dx = Ox(6999),
-       ox = "[object Arguments]",
-       ix = "[object Array]",
-       Xx = "[object Object]",
-       Ix = Object.prototype.hasOwnProperty;
-     xx.exports = function(xx, Hx, Ox, jx, Nx, Ax) {
-       var fx = tx(xx),
- ... (19 more removed lines; see GitHub link above)
+     var ze = 65535;
+ 
+     function pe(ee, Me) {
+       if (Me.length > ze) {
+         let Pe = function(ee) {
+           let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ze,
+             Pe = [];
+           for (let Be = 0; Be < ee.length; Be += Me) {
+             let fe = ee.slice(Be, Be + Me);
+             Pe.push(fe)
+           }
+           return Pe
+         }(Me);
+         return ee(...Pe.map((Me => ee(...Me))))
```

#### 54. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L787` → after: `L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L771) · [Before (L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L787)

```diff
-       return !!Yx && (Ax || (Ax = new rx), cx(xx, Hx, Ox, jx, Nx, Ax))
+       return ee(...Me)
```

#### 55. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L789-L814` → after: `L773-L779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L773-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L773-L779) · [Before (L789-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L789-L814)

```diff
-   },
-   6825: (xx, Hx, Ox) => {
-     var rx = Ox(6829),
-       Kx = Ox(6866);
-     xx.exports = function(xx, Hx, Ox, hx) {
-       var cx = Ox.length,
-         Jx = cx,
-         tx = !hx;
-       if (null == xx) return !Jx;
-       for (xx = Object(xx); cx--;) {
-         var Sx = Ox[cx];
-         if (tx && Sx[2] ? Sx[1] !== xx[Sx[0]] : !(Sx[0] in xx)) return !1
-       }
-       for (; ++cx < Jx;) {
-         var Dx = (Sx = Ox[cx])[0],
-           ox = xx[Dx],
- ... (10 more removed lines; see GitHub link above)
+ 
+     function ce(ee) {
+       let Me = ee.nodes().map((Me => {
+         let Pe = ee.node(Me).rank;
+         return void 0 === Pe ? Number.MIN_VALUE : Pe
+       }));
+       return pe(Math.max, Me)
```

#### 56. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L816-L819` → after: `L781-L788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L781-L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L781-L788) · [Before (L816-L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L816-L819)

```diff
-   },
-   7306: xx => {
-     xx.exports = function(xx) {
-       return xx !== xx
+ 
+     function je(ee, Me) {
+       let Pe = Date.now();
+       try {
+         return Me()
+       } finally {
+         console.log(ee + " time: " + (Date.now() - Pe) + "ms")
+       }
```

#### 57. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L821-L834` → after: `L790-L792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L790-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L790-L792) · [Before (L821-L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L821-L834)

```diff
-   },
-   6502: (xx, Hx, Ox) => {
-     var rx = Ox(6509),
-       Kx = Ox(6515),
-       hx = Ox(6322),
-       cx = Ox(6524),
-       Jx = /^\[object .+?Constructor\]$/,
-       tx = Function.prototype,
-       Sx = Object.prototype,
-       Dx = tx.toString,
-       ox = Sx.hasOwnProperty,
-       ix = RegExp("^" + Dx.call(ox).replace(/[\\^$.*+?()[\]{}|]/g, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$");
-     xx.exports = function(xx) {
-       return !(!hx(xx) || Kx(xx)) && (rx(xx) ? ix : Jx).test(cx(xx))
+ 
+     function se(ee, Me) {
+       return Me()
```

#### 58. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L836-L843` → after: `L794-L797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L794-L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L794-L797) · [Before (L836-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L836-L843)

```diff
-   },
-   7005: (xx, Hx, Ox) => {
-     var rx = Ox(6375),
-       Kx = Ox(6757),
-       hx = Ox(6396),
-       cx = {};
-     cx["[object Float32Array]"] = cx["[object Float64Array]"] = cx["[object Int8Array]"] = cx["[object Int16Array]"] = cx["[object Int32Array]"] = cx["[object Uint8Array]"] = cx["[object Uint8ClampedArray]"] = cx["[object Uint16Array]"] = cx["[object Uint32Array]"] = !0, cx["[obj … [truncated]
-       return hx(xx) && Kx(xx.length) && !!cx[rx(xx)]
+     var he = 0;
+ 
+     function te(ee) {
+       return ee + "" + ++he
```

#### 59. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L845-L853` → after: `L799-L807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L799-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L799-L807) · [Before (L845-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L845-L853)

```diff
-   },
-   6813: (xx, Hx, Ox) => {
-     var rx = Ox(6816),
-       Kx = Ox(7102),
-       hx = Ox(7122),
-       cx = Ox(6416),
-       Jx = Ox(7129);
-     xx.exports = function(xx) {
-       return "function" == typeof xx ? xx : null == xx ? hx : "object" == typeof xx ? cx(xx) ? Kx(xx[0], xx[1]) : rx(xx) : Jx(xx)
+ 
+     function eM(ee, Me) {
+       let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
+       null == Me && (Me = ee, ee = 0);
+       let Be = ee => ee < Me;
+       Pe < 0 && (Be = ee => Me < ee);
+       let fe = [];
+       for (let Ee = ee; Be(Ee); Ee += Pe) fe.push(Ee);
+       return fe
```

#### 60. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L855-L863` → after: `L809-L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L809-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L809-L812) · [Before (L855-L863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L855-L863)

```diff
-   },
-   7013: (xx, Hx, Ox) => {
-     var rx = Ox(7019),
-       Kx = Ox(7028),
-       hx = Object.prototype.hasOwnProperty;
-     xx.exports = function(xx) {
-       if (!rx(xx)) return Kx(xx);
-       var Hx = [];
-       for (var Ox in Object(xx)) hx.call(xx, Ox) && "constructor" != Ox && Hx.push(Ox);
+ 
+     function MM(ee, Me) {
+       let Pe = {};
+       for (let Be of Me) void 0 !== ee[Be] && (Pe[Be] = ee[Be]);
```

#### 61. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L866-L869` → after: `L815-L821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L815-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L815-L821) · [Before (L866-L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L866-L869)

```diff
-   },
-   7477: xx => {
-     xx.exports = function(xx, Hx) {
-       return xx < Hx
+ 
+     function PM(ee, Me) {
+       let Pe;
+       return Pe = "string" == typeof Me ? ee => ee[Me] : Me, Object.entries(ee).reduce(((ee, Me) => {
+         let [Be, fe] = Me;
+         return ee[Be] = Pe(fe, Be), ee
+       }), {})
```

#### 62. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L871-L880` → after: `L823-L842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L823-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L823-L842) · [Before (L871-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L871-L880)

```diff
-   },
-   7146: (xx, Hx, Ox) => {
-     var rx = Ox(7153),
-       Kx = Ox(6751);
-     xx.exports = function(xx, Hx) {
-       var Ox = -1,
-         hx = Kx(xx) ? Array(xx.length) : [];
-       return rx(xx, (function(xx, rx, Kx) {
-         hx[++Ox] = Hx(xx, rx, Kx)
-       })), hx
+     var BM = "\0";
+ 
+     function fM(ee, Me, Pe) {
+       var Be, fe, Ee, Ne, Qe, Fe;
+       if (!(ee && Me && Pe && "edge" === Me.dummy && "edge" === Pe.dummy && Me.edgeObj && Pe.edgeObj && ee[Me.edgeObj.v] && ee[Pe.edgeObj.v] && ee[Me.edgeObj.w] && ee[Pe.edgeObj.w])) return 0;
+       let ge = !0;
+       Me.edgeObj.w === Pe.edgeObj.w && (ge = !1);
+       let Ue = ge ? null != (fe = null == (Be = ee[Me.edgeObj.v]) ? void 0 : Be.rank) ? fe : NaN : null != (Ne = null == (Ee = ee[Me.edgeObj.w]) ? void 0 : Ee.rank) ? Ne : NaN,
+         Ke = Object.entries(ee).find((ee => {
+           var Pe, Be;
+           return (null == (Pe = ee[1].edgeObj) ? void 0 : Pe.v) === Me.edgeObj.v && (null == (Be = ee[1].edgeObj) ? void 0 : Be.w) === Me.edgeObj.w && ee[1].rank === Ue
+         })),
+         ke = Object.entries(ee).find((ee => {
+           var Me, Be;
+           return (null == (Me = ee[1].edgeObj) ? void 0 : Me.v) === Pe.edgeObj.v && (null == (Be = ee[1].edgeObj) ? void 0 : Be.w) === Pe.edgeObj.w && ee[1].rank === Ue
+         }));
+ ... (4 more added lines; see GitHub link above)
```

#### 63. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L882-L891` → after: `L844-L847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L844-L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L844-L847) · [Before (L882-L891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L882-L891)

```diff
-   },
-   6816: (xx, Hx, Ox) => {
-     var rx = Ox(6825),
-       Kx = Ox(7077),
-       hx = Ox(7093);
-     xx.exports = function(xx) {
-       var Hx = Kx(xx);
-       return 1 == Hx.length && Hx[0][2] ? hx(Hx[0][0], Hx[0][1]) : function(Ox) {
-         return Ox === xx || rx(Ox, xx, Hx)
-       }
+     var EM = "3.1.1";
+ 
+     function NM(ee) {
+       ee._prev._next = ee._next, ee._next._prev = ee._prev, delete ee._next, delete ee._prev
```

#### 64. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L893-L906` → after: `L849-L851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L849-L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L849-L851) · [Before (L893-L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L893-L906)

```diff
-   },
-   7102: (xx, Hx, Ox) => {
-     var rx = Ox(6866),
-       Kx = Ox(6432),
-       hx = Ox(7104),
-       cx = Ox(6451),
-       Jx = Ox(7084),
-       tx = Ox(7093),
-       Sx = Ox(6671);
-     xx.exports = function(xx, Hx) {
-       return cx(xx) && Jx(Hx) ? tx(Sx(xx), Hx) : function(Ox) {
-         var cx = Kx(Ox, xx);
-         return void 0 === cx && cx === Hx ? hx(Ox, xx) : rx(Hx, cx, 3)
-       }
+ 
+     function QM(ee, Me) {
+       if ("_next" !== ee && "_prev" !== ee) return Me
```

#### 65. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L908-L933` → after: `L853-L857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L853-L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L853-L857) · [Before (L908-L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L908-L933)

```diff
-   },
-   6805: (xx, Hx, Ox) => {
-     var rx = Ox(6662),
-       Kx = Ox(6438),
-       hx = Ox(6813),
-       cx = Ox(7146),
-       Jx = Ox(7175),
-       tx = Ox(7008),
-       Sx = Ox(7183),
-       Dx = Ox(7122),
-       ox = Ox(6416);
-     xx.exports = function(xx, Hx, Ox) {
-       Hx = Hx.length ? rx(Hx, (function(xx) {
-         return ox(xx) ? function(Hx) {
-           return Kx(Hx, 1 === xx.length ? xx[0] : xx)
-         } : xx
- ... (10 more removed lines; see GitHub link above)
+     var FM = class {
+         constructor() {
+           fe(this, "_sentinel");
+           let ee = {};
+           ee._next = ee._prev = ee, this._sentinel = ee
```

#### 66. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L935-L938` → after: `L859-L929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L859-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L859-L929) · [Before (L935-L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L935-L938)

```diff
-       }));
-       return Jx(Xx, (function(xx, Hx) {
-         return Sx(xx, Hx, Ox)
-       }))
+         dequeue() {
+           let ee = this._sentinel,
+             Me = ee._prev;
+           if (Me !== ee) return NM(Me), Me
+         }
+         enqueue(ee) {
+           let Me = this._sentinel;
+           ee._prev && ee._next && NM(ee), ee._next = Me._next, Me._next._prev = ee, Me._next = ee, ee._prev = Me
+         }
+         toString() {
+           let ee = [],
+             Me = this._sentinel,
+             Pe = Me._prev;
+           for (; Pe !== Me;) ee.push(JSON.stringify(Pe, QM)), Pe = Pe._prev;
+           return "[" + ee.join(", ") + "]"
+         }
+ ... (55 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L940-L945` → after: `L931-L947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L931-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L931-L947) · [Before (L940-L945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L940-L945)

```diff
-   },
-   7138: xx => {
-     xx.exports = function(xx) {
-       return function(Hx) {
-         return null == Hx ? void 0 : Hx[xx]
-       }
+ 
+     function KM(ee, Me, Pe, Be, fe) {
+       let Ee = [],
+         Ne = fe ? Ee : void 0;
+       return (ee.inEdges(Be.v) || []).forEach((Be => {
+         let Ne = ee.edge(Be),
+           Qe = ee.node(Be.v);
+         fe && Ee.push({
+           v: Be.v,
+           w: Be.w
+         }), Qe.out -= Ne, kM(Me, Pe, Qe)
+       })), (ee.outEdges(Be.v) || []).forEach((Be => {
+         let fe = ee.edge(Be),
+           Ee = Be.w,
+           Ne = ee.node(Ee);
+         Ne.in -= fe, kM(Me, Pe, Ne)
+ ... (1 more added lines; see GitHub link above)
```

#### 68. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L947-L953` → after: `L949-L952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L949-L952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L949-L952) · [Before (L947-L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L947-L953)

```diff
-   },
-   7142: (xx, Hx, Ox) => {
-     var rx = Ox(6438);
-     xx.exports = function(xx) {
-       return function(Hx) {
-         return rx(Hx, xx)
-       }
+ 
+     function kM(ee, Me, Pe) {
+       var Be, fe, Ee;
+       Pe.out ? Pe.in ? null == (Ee = ee[Pe.out - Pe.in + Me]) || Ee.enqueue(Pe) : null == (fe = ee[ee.length - 1]) || fe.enqueue(Pe) : null == (Be = ee[0]) || Be.enqueue(Pe)
```

#### 69. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L955-L961` → after: `L954-L992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L954-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L954-L992) · [Before (L955-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L955-L961)

```diff
-   },
-   6736: xx => {
-     var Hx = Math.ceil,
-       Ox = Math.max;
-     xx.exports = function(xx, rx, Kx, hx) {
-       for (var cx = -1, Jx = Ox(Hx((rx - xx) / (Kx || 1)), 0), tx = Array(Jx); Jx--;) tx[hx ? Jx : ++cx] = xx, xx += Kx;
-       return tx
+ 
+     function iM(ee, Me) {
+       var Pe;
+       ("greedy" === ee.graph().acyclicer ? UM(ee, (Pe = ee, ee => Pe.edge(ee).weight)) : function(ee, Me) {
+         let Pe = [],
+           Be = {},
+           fe = {};
+ 
+         function Ee(Me) {
+           Object.hasOwn(fe, Me) || (fe[Me] = !0, Be[Me] = !0, ee.outEdges(Me).forEach((ee => {
+             Object.hasOwn(Be, ee.w) ? Pe.push(ee) : Ee(ee.w)
+           })), delete Be[Me])
+         }
+ 
+         function Ne(Ee) {
+           var Qe;
+ ... (23 more added lines; see GitHub link above)
```

#### 70. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L963-L969` → after: `L994-L1017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L994-L1017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L994-L1017) · [Before (L963-L969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L963-L969)

```diff
-   },
-   7194: (xx, Hx, Ox) => {
-     var rx = Ox(7122),
-       Kx = Ox(7198),
-       hx = Ox(7212);
-     xx.exports = function(xx, Hx) {
-       return hx(Kx(xx, Hx, rx), xx + "")
+ 
+     function dM(ee) {
+       ee.graph().dummyChains = [], ee.edges().forEach((Me => function(ee, Me) {
+         let Pe, Be, fe, Ee = Me.v,
+           Ne = ee.node(Ee).rank,
+           Qe = Me.w,
+           Fe = ee.node(Qe).rank,
+           ge = Me.name,
+           Ue = ee.edge(Me),
+           Ke = Ue.labelRank;
+         if (Fe === Ne + 1) return;
+         for (ee.removeEdge(Me), fe = 0, ++Ne; Ne < Fe; ++fe, ++Ne) Ue.points = [], Be = {
+           width: 0,
+           height: 0,
+           edgeLabel: Ue,
+           edgeObj: Me,
+ ... (8 more added lines; see GitHub link above)
```

#### 71. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L971-L992` → after: `L1019-L1030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R1019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L1019-L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L1019-L1030) · [Before (L971-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L971-L992)

```diff
-   },
-   7215: (xx, Hx, Ox) => {
-     var rx = Ox(7223),
-       Kx = Ox(7226),
-       hx = Ox(7122),
-       cx = Kx ? function(xx, Hx) {
-         return Kx(xx, "toString", {
-           configurable: !0,
-           enumerable: !1,
-           value: rx(Hx),
-           writable: !0
-         })
-       } : hx;
-     xx.exports = cx
-   },
-   7361: xx => {
- ... (6 more removed lines; see GitHub link above)
+ 
+     function mM(ee) {
+       let Me = {};
+       ee.sources().forEach((function Pe(Be) {
+         let fe = ee.node(Be);
+         if (Object.hasOwn(Me, Be)) return fe.rank;
+         Me[Be] = !0;
+         let Ee = ee.outEdges(Be),
+           Ne = Ee ? Ee.map((Me => null == Me ? Number.POSITIVE_INFINITY : Pe(Me.w) - ee.edge(Me).minlen)) : [],
+           Qe = pe(Math.min, Ne);
+         return Qe === Number.POSITIVE_INFINITY && (Qe = 0), fe.rank = Qe
+       }))
```

#### 72. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L994-L1001` → after: `L1032-L1034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R1032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L1032-L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L1032-L1034) · [Before (L994-L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L994-L1001)

```diff
-   },
-   7634: (xx, Hx, Ox) => {
-     var rx = Ox(7153);
-     xx.exports = function(xx, Hx) {
-       var Ox;
-       return rx(xx, (function(xx, rx, Kx) {
-         return !(Ox = Hx(xx, rx, Kx))
-       })), !!Ox
+ 
+     function OM(ee, Me) {
+       return ee.node(Me.w).rank - ee.node(Me.v).rank - ee.edge(Me).minlen
```

#### 73. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L1003-L1007` → after: `L1036-L1044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R1036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L1036-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L1036-L1044) · [Before (L1003-L1007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L1003-L1007)

```diff
-   },
-   7175: xx => {
-     xx.exports = function(xx, Hx) {
-       var Ox = xx.length;
-       for (xx.sort(Hx); Ox--;) xx[Ox] = xx[Ox].value;
+     var RM = function(ee) {
+       let Me = new We({
+           directed: !1
+         }),
+         Pe = ee.nodes();
+       if (0 === Pe.length) throw new Error("Graph must have at least one node");
+       let Be, fe, Ee = Pe[0],
+         Ne = ee.nodeCount();
+       for (Me.setNode(Ee, {}); uM(Me, ee) < Ne && (Be = ZM(Me, ee), Be);) fe = Me.hasNode(Be.v) ? OM(ee, Be) : -OM(ee, Be), SM(Me, ee, fe);
```

#### 74. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L1010-L1014` → after: `L1058-L1063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R1058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L1058-L1063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L1058-L1063) · [Before (L1010-L1014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L1010-L1014)

```diff
-   },
-   6984: xx => {
-     xx.exports = function(xx, Hx) {
-       for (var Ox = -1, rx = Array(xx); ++Ox < xx;) rx[Ox] = Hx(Ox);
-       return rx
+ 
+     function ZM(ee, Me) {
+       return Me.edges().reduce(((Pe, Be) => {
+         let fe = Number.POSITIVE_INFINITY;
+         return ee.hasNode(Be.v) !== ee.hasNode(Be.w) && (fe = OM(Me, Be)), fe < Pe[0] ? [fe, Be] : Pe
+       }), [Number.POSITIVE_INFINITY, null])[1]
```

#### 75. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L1016-L1029` → after: `L1065-L1067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R1065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L1065-L1067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L1065-L1067) · [Before (L1016-L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L1016-L1029)

```diff
-   },
-   6654: (xx, Hx, Ox) => {
-     var rx = Ox(6380),
-       Kx = Ox(6662),
-       hx = Ox(6416),
-       cx = Ox(6366),
-       Jx = rx ? rx.prototype : void 0,
-       tx = Jx ? Jx.toString : void 0;
-     xx.exports = function xx(Hx) {
-       if ("string" == typeof Hx) return Hx;
-       if (hx(Hx)) return Kx(Hx, xx) + "";
-       if (cx(Hx)) return tx ? tx.call(Hx) : "";
-       var Ox = Hx + "";
-       return "0" == Ox && 1 / Hx == -1 / 0 ? "-0" : Ox
+ 
+     function SM(ee, Me, Pe) {
+       ee.nodes().forEach((ee => Me.node(ee).rank += Pe))
```

#### 76. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L1031-L1036` → after: `L1069-L1090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R1069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L1069-L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L1069-L1090) · [Before (L1031-L1036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L1031-L1036)

```diff
-   },
-   6353: (xx, Hx, Ox) => {
-     var rx = Ox(6360),
-       Kx = /^\s+/;
-     xx.exports = function(xx) {
-       return xx ? xx.slice(0, rx(xx) + 1).replace(Kx, "") : xx
+     var {
+       preorder: rM,
+       postorder: IM
+     } = Re, DM = bM;
+ 
+     function bM(ee) {
+       ee = function(ee) {
+         let Me = (new We).setGraph(ee.graph());
+         return ee.nodes().forEach((Pe => Me.setNode(Pe, ee.node(Pe)))), ee.edges().forEach((Pe => {
+           let Be = Me.edge(Pe.v, Pe.w) || {
+               weight: 0,
+               minlen: 1
+             },
+             fe = ee.edge(Pe);
+           Me.setEdge(Pe.v, Pe.w, {
+             weight: Be.weight + fe.weight,
+ ... (6 more added lines; see GitHub link above)
```

#### 77. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L1038-L1043` → after: `L1092-L1099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R1092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L1092-L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L1092-L1099) · [Before (L1038-L1043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L1038-L1043)

```diff
-   },
-   7008: xx => {
-     xx.exports = function(xx) {
-       return function(Hx) {
-         return xx(Hx)
-       }
+ 
+     function vM(ee, Me) {
+       let Pe = IM(ee, ee.nodes());
+       Pe = Pe.slice(0, Pe.length - 1), Pe.forEach((Pe => function(ee, Me, Pe) {
+         let Be = ee.node(Pe).parent,
+           fe = ee.edge(Pe, Be);
+         fe.cutvalue = nM(ee, Me, Pe)
+       }(ee, Me, Pe)))
```

#### 78. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L1045-L1056` → after: `L1101-L1103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R1101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L1101-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L1101-L1103) · [Before (L1045-L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L1045-L1056)

```diff
-   },
-   7279: (xx, Hx, Ox) => {
-     var rx = Ox(6887),
-       Kx = Ox(7288),
-       hx = Ox(7314),
-       cx = Ox(6908),
-       Jx = Ox(7319),
-       tx = Ox(6938);
-     xx.exports = function(xx, Hx, Ox) {
-       var Sx = -1,
-         Dx = Kx,
-         ox = xx.length,
+ 
+     function nM(ee, Me, Pe) {
+       let Be = ee.node(Pe).parent,
```

#### 79. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L1058-L1080` → after: `L1105-L1122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R1105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L1105-L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L1105-L1122) · [Before (L1058-L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L1058-L1080)

```diff
-         Xx = [],
-         Ix = Xx;
-       if (Ox) ix = !1, Dx = hx;
-       else if (ox >= 200) {
-         var jx = Hx ? null : Jx(xx);
-         if (jx) return tx(jx);
-         ix = !1, Dx = cx, Ix = new rx
-       } else Ix = Hx ? [] : Xx;
-       xx: for (; ++Sx < ox;) {
-         var Nx = xx[Sx],
-           Ax = Hx ? Hx(Nx) : Nx;
-         if (Nx = Ox || 0 !== Nx ? Nx : 0, ix && Ax === Ax) {
-           for (var fx = Ix.length; fx--;)
-             if (Ix[fx] === Ax) continue xx;
-           Hx && Ix.push(Ax), Xx.push(Nx)
-         } else Dx(Ix, Ax, Ox) || (Ix !== Xx && Ix.push(Ax), Xx.push(Nx))
- ... (7 more removed lines; see GitHub link above)
+         Ee = Me.edge(Pe, Be),
+         Ne = 0;
+       Ee || (fe = !1, Ee = Me.edge(Be, Pe)), Ne = Ee.weight;
+       let Qe = Me.nodeEdges(Pe);
+       return Qe && Qe.forEach((Ee => {
+         let Qe = Ee.v === Pe,
+           Fe = Qe ? Ee.w : Ee.v;
+         if (Fe !== Be) {
+           let Be = Qe === fe,
+             ge = Me.edge(Ee).weight;
+           if (Ne += Be ? ge : -ge, function(ee, Me, Pe) {
+               return ee.hasEdge(Me, Pe)
+             }(ee, Pe, Fe)) {
+             let Me = ee.edge(Pe, Fe).cutvalue;
+             Ne += Be ? -Me : Me
+           }
+ ... (2 more added lines; see GitHub link above)
```

#### 80. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L1082-L1089` → after: `L1124-L1126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R1124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L1124-L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L1124-L1126) · [Before (L1082-L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L1082-L1089)

```diff
-   },
-   6447: (xx, Hx, Ox) => {
-     var rx = Ox(6416),
-       Kx = Ox(6451),
-       hx = Ox(6453),
-       cx = Ox(6648);
-     xx.exports = function(xx, Hx) {
-       return rx(xx) ? xx : Kx(xx, Hx) ? [xx] : hx(cx(xx))
+ 
+     function AM(ee, Me) {
+       arguments.length < 2 && (Me = ee.nodes()[0]), aM(ee, {}, 1, Me)
```

#### 81. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L1091-L1096` → after: `L1128-L1136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R1128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L1128-L1136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L1128-L1136) · [Before (L1091-L1096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L1091-L1096)

```diff
-   },
-   7352: (xx, Hx, Ox) => {
-     var rx = Ox(7361);
-     xx.exports = function(xx, Hx, Ox) {
-       var Kx = xx.length;
-       return Ox = void 0 === Ox ? Kx : Ox, !Hx && Ox >= Kx ? xx : rx(xx, Hx, Ox)
+ 
+     function aM(ee, Me, Pe, Be, fe) {
+       let Ee = Pe,
+         Ne = ee.node(Be);
+       Me[Be] = !0;
+       let Qe = ee.neighbors(Be);
+       return Qe && Qe.forEach((fe => {
+         Object.hasOwn(Me, fe) || (Pe = aM(ee, Me, Pe, fe, Be))
+       })), Ne.low = Ee, Ne.lim = Pe++, fe ? Ne.parent = fe : delete Ne.parent, Pe
```

#### 82. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L1098-L1114` → after: `L1138-L1140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R1138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L1138-L1140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L1138-L1140) · [Before (L1098-L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L1098-L1114)

```diff
-   },
-   7190: (xx, Hx, Ox) => {
-     var rx = Ox(6366);
-     xx.exports = function(xx, Hx) {
-       if (xx !== Hx) {
-         var Ox = void 0 !== xx,
-           Kx = null === xx,
-           hx = xx === xx,
-           cx = rx(xx),
-           Jx = void 0 !== Hx,
-           tx = null === Hx,
-           Sx = Hx === Hx,
-           Dx = rx(Hx);
-         if (!tx && !Dx && !cx && xx > Hx || cx && Jx && Sx && !tx && !Dx || Kx && Jx && Sx || !Ox && Sx || !hx) return 1;
-         if (!Kx && !cx && !Dx && xx < Hx || Dx && Ox && hx && !Kx && !cx || tx && Ox && hx || !Jx && hx || !Sx) return -1
-       }
- ... (1 more removed lines; see GitHub link above)
+ 
+     function oM(ee) {
+       return ee.edges().find((Me => ee.edge(Me).cutvalue < 0))
```

#### 83. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L1116-L1124` → after: `L1142-L1151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R1142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L1142-L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L1142-L1151) · [Before (L1116-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L1116-L1124)

```diff
-   },
-   7183: (xx, Hx, Ox) => {
-     var rx = Ox(7190);
-     xx.exports = function(xx, Hx, Ox) {
-       for (var Kx = -1, hx = xx.criteria, cx = Hx.criteria, Jx = hx.length, tx = Ox.length; ++Kx < Jx;) {
-         var Sx = rx(hx[Kx], cx[Kx]);
-         if (Sx) return Kx >= tx ? Sx : Sx * ("desc" == Ox[Kx] ? -1 : 1)
-       }
-       return xx.index - Hx.index
+ 
+     function wM(ee, Me, Pe) {
+       let Be = Pe.v,
+         fe = Pe.w;
+       Me.hasEdge(Be, fe) || (Be = Pe.w, fe = Pe.v);
+       let Ee = ee.node(Be),
+         Ne = ee.node(fe),
+         Qe = Ee,
+         Fe = !1;
+       return Ee.lim > Ne.lim && (Qe = Ne, Fe = !0), Me.edges().filter((Me => Fe === XM(ee, ee.node(Me.v), Qe) && Fe !== XM(ee, ee.node(Me.w), Qe))).reduce(((ee, Pe) => OM(Me, Pe) < OM(Me, ee) ? Pe : ee))
```

#### 84. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L1126-L1140` → after: `L1153-L1168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R1153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L1153-L1168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L1153-L1168) · [Before (L1126-L1140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L1126-L1140)

```diff
-   },
-   6521: (xx, Hx, Ox) => {
-     var rx = Ox(6334)["__core-js_shared__"];
-     xx.exports = rx
-   },
-   7167: (xx, Hx, Ox) => {
-     var rx = Ox(6751);
-     xx.exports = function(xx, Hx) {
-       return function(Ox, Kx) {
-         if (null == Ox) return Ox;
-         if (!rx(Ox)) return xx(Ox, Kx);
-         for (var hx = Ox.length, cx = Hx ? hx : -1, Jx = Object(Ox);
-           (Hx ? cx-- : ++cx < hx) && !1 !== Kx(Jx[cx], cx, Jx););
-         return Ox
-       }
+ 
+     function JM(ee, Me, Pe, Be) {
+       let fe = Pe.v,
+         Ee = Pe.w;
+       ee.removeEdge(fe, Ee), ee.setEdge(Be.v, Be.w, {}), AM(ee), vM(ee, Me),
+         function(ee, Me) {
+           let Pe = ee.nodes().find((Me => !ee.node(Me).parent));
+           if (!Pe) return;
+           let Be = rM(ee, [Pe]);
+           Be = Be.slice(1), Be.forEach((Pe => {
+             let Be = ee.node(Pe).parent,
+               fe = Me.edge(Pe, Be),
+               Ee = !1;
+             fe || (fe = Me.edge(Be, Pe), Ee = !0), Me.node(Pe).rank = Me.node(Be).rank + (Ee ? fe.minlen : -fe.minlen)
+           }))
+         }(ee, Me)
```

#### 85. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L1142-L1151` → after: `L1170-L1172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R1170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L1170-L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L1170-L1172) · [Before (L1142-L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L1142-L1151)

```diff
-   },
-   7164: xx => {
-     xx.exports = function(xx) {
-       return function(Hx, Ox, rx) {
-         for (var Kx = -1, hx = Object(Hx), cx = rx(Hx), Jx = cx.length; Jx--;) {
-           var tx = cx[xx ? Jx : ++Kx];
-           if (!1 === Ox(hx[tx], tx, hx)) break
-         }
-         return Hx
-       }
+ 
+     function XM(ee, Me, Pe) {
+       return Pe.low <= Me.lim && Me.lim <= Pe.lim
```

#### 86. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L1153-L1165` → after: `L1174-L1190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R1174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L1174-L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L1174-L1190) · [Before (L1153-L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L1153-L1165)

```diff
-   },
-   7343: (xx, Hx, Ox) => {
-     var rx = Ox(7352),
-       Kx = Ox(7369),
-       hx = Ox(7375),
-       cx = Ox(6648);
-     xx.exports = function(xx) {
-       return function(Hx) {
-         Hx = cx(Hx);
-         var Ox = Kx(Hx) ? hx(Hx) : void 0,
-           Jx = Ox ? Ox[0] : Hx.charAt(0),
-           tx = Ox ? rx(Ox, 1).join("") : Hx.slice(1);
-         return Jx[xx]() + tx
+     bM.initLowLimValues = AM, bM.initCutValues = vM, bM.calcCutValue = nM, bM.leaveEdge = oM, bM.enterEdge = wM, bM.exchangeEdges = JM;
+     var lM = function(ee) {
+       let Me = ee.graph().ranker;
+       if ("function" == typeof Me) return Me(ee);
+       switch (Me) {
+         case "network-simplex":
+         default:
+           VM(ee);
+           break;
+         case "tight-tree":
+           ! function(ee) {
+             mM(ee), RM(ee)
+           }(ee);
+           break;
+         case "longest-path":
+           GM(ee);
+ ... (1 more added lines; see GitHub link above)
```

#### 87. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L1168-L1179` → after: `L1198-L1244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R1198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L1198-L1244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L1198-L1244) · [Before (L1168-L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L1168-L1179)

```diff
-   },
-   7649: (xx, Hx, Ox) => {
-     var rx = Ox(6813),
-       Kx = Ox(6751),
-       hx = Ox(6973);
-     xx.exports = function(xx) {
-       return function(Hx, Ox, cx) {
-         var Jx = Object(Hx);
-         if (!Kx(Hx)) {
-           var tx = rx(Ox, 3);
-           Hx = hx(Hx), Ox = function(xx) {
-             return tx(Jx[xx], xx, Jx)
+     var yM = function(ee) {
+       let Me = function(ee) {
+           let Me = {},
+             Pe = 0;
+ 
+           function Be(fe) {
+             let Ee = Pe;
+             ee.children(fe).forEach(Be), Me[fe] = {
+               low: Ee,
+               lim: Pe++
+             }
+           }
+           return ee.children(BM).forEach(Be), Me
+         }(ee),
+         Pe = ee.graph();
+       if (!Array.isArray(Pe.dummyChains)) return;
+ ... (31 more added lines; see GitHub link above)
```

#### 88. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L1181-L1245` → after: `L1246-L1248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R1246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L1246-L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L1246-L1248) · [Before (L1181-L1245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L1181-L1245)

```diff
-         }
-         var Sx = xx(Hx, Ox, cx);
-         return Sx > -1 ? Jx[tx ? Hx[Sx] : Sx] : void 0
-       }
-     }
-   },
-   6733: (xx, Hx, Ox) => {
-     var rx = Ox(6736),
-       Kx = Ox(6743),
-       hx = Ox(6772);
-     xx.exports = function(xx) {
-       return function(Hx, Ox, cx) {
-         return cx && "number" != typeof cx && Kx(Hx, Ox, cx) && (Ox = cx = void 0), Hx = hx(Hx), void 0 === Ox ? (Ox = Hx, Hx = 0) : Ox = hx(Ox), cx = void 0 === cx ? Hx < Ox ? 1 : -1 : hx(cx), rx(Hx, Ox, cx, xx)
-       }
-     }
-   },
- ... (49 more removed lines; see GitHub link above)
+           if (!Ue) {
+             for (; Fe < Ne.length - 1 && ee.node(Ne[Fe + 1]).minRank <= Be.rank;) Fe++;
+             ge = Ne[Fe]
```

#### 89. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L1247-L1249` → after: `L1250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R1250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L1250) · [Before (L1247-L1249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L1247-L1249)

```diff
-         } else if (Ax !== fx && !Jx(Ax, fx, Ox, cx, tx)) {
-           jx = !1;
-           break
+           void 0 !== ge && ee.setParent(Pe, ge), Pe = ee.successors(Pe)[0]
```

#### 90. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L1251-L1293` → after: `L1252-L1308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R1252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L1252-L1308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L1252-L1308) · [Before (L1251-L1293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L1251-L1293)

```diff
-       }
-       return tx.delete(xx), tx.delete(Hx), jx
-     }
-   },
-   6917: (xx, Hx, Ox) => {
-     var rx = Ox(6380),
-       Kx = Ox(6923),
-       hx = Ox(6588),
-       cx = Ox(6882),
-       Jx = Ox(6929),
-       tx = Ox(6938),
-       Sx = rx ? rx.prototype : void 0,
-       Dx = Sx ? Sx.valueOf : void 0;
-     xx.exports = function(xx, Hx, Ox, rx, Sx, ox, ix) {
-       switch (Ox) {
-         case "[object DataView]":
- ... (27 more removed lines; see GitHub link above)
+       }))
+     };
+ 
+     function LM(ee) {
+       let Me = Ye(ee, "root", {}, "_root"),
+         Pe = function(ee) {
+           let Me = {};
+ 
+           function Pe(Be, fe) {
+             let Ee = ee.children(Be);
+             Ee && Ee.length && Ee.forEach((ee => Pe(ee, fe + 1))), Me[Be] = fe
+           }
+           return ee.children(BM).forEach((ee => Pe(ee, 1))), Me
+         }(ee),
+         Be = Object.values(Pe),
+         fe = pe(Math.max, Be) - 1,
+ ... (41 more added lines; see GitHub link above)
```

#### 91. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L1295-L1319` → after: `L1310-L1316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R1310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L1310-L1316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L1310-L1316) · [Before (L1295-L1319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L1295-L1319)

```diff
-   },
-   6944: (xx, Hx, Ox) => {
-     var rx = Ox(6949),
-       Kx = Object.prototype.hasOwnProperty;
-     xx.exports = function(xx, Hx, Ox, hx, cx, Jx) {
-       var tx = 1 & Ox,
-         Sx = rx(xx),
-         Dx = Sx.length;
-       if (Dx != rx(Hx).length && !tx) return !1;
-       for (var ox = Dx; ox--;) {
-         var ix = Sx[ox];
-         if (!(tx ? ix in Hx : Kx.call(Hx, ix))) return !1
-       }
-       var Xx = Jx.get(xx),
-         Ix = Jx.get(Hx);
-       if (Xx && Ix) return Xx == Hx && Ix == xx;
- ... (9 more removed lines; see GitHub link above)
+     var WM = function(ee) {
+       ee.children(BM).forEach((function Me(Pe) {
+         let Be = ee.children(Pe),
+           fe = ee.node(Pe);
+         if (Be.length && Be.forEach(Me), fe && Object.hasOwn(fe, "minRank")) {
+           fe.borderLeft = [], fe.borderRight = [];
+           for (let Me = fe.minRank, Be = fe.maxRank + 1; Me < Be; ++Me) YM(ee, "borderLeft", "_bl", Pe, fe, Me), YM(ee, "borderRight", "_br", Pe, fe, Me)
```

#### 92. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L1321-L1328` → after: `L1318-L1332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R1318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L1318-L1332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L1318-L1332) · [Before (L1321-L1328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L1321-L1328)

```diff
-         Nx || (Nx = "constructor" == ix)
-       }
-       if (jx && !Nx) {
-         var ax = xx.constructor,
-           Px = Hx.constructor;
-         ax == Px || !("constructor" in xx) || !("constructor" in Hx) || "function" == typeof ax && ax instanceof ax && "function" == typeof Px && Px instanceof Px || (jx = !1)
-       }
-       return Jx.delete(xx), Jx.delete(Hx), jx
+       }))
+     };
+ 
+     function YM(ee, Me, Pe, Be, fe, Ee) {
+       let Ne = {
+           width: 0,
+           height: 0,
+           rank: Ee,
+           borderType: Me
+         },
+         Qe = fe[Me][Ee - 1],
+         Fe = Ye(ee, "border", Ne, Pe);
+       fe[Me][Ee] = Fe, ee.setParent(Fe, Be), Qe && ee.setEdge(Qe, Fe, {
+         weight: 1
+       })
```

#### 93. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L1330-L1340` → after: `L1334-L1350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R1334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L1334-L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L1334-L1350) · [Before (L1330-L1340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L1330-L1340)

```diff
-   },
-   6343: (xx, Hx, Ox) => {
-     var rx = "object" == typeof Ox.g && Ox.g && Ox.g.Object === Object && Ox.g;
-     xx.exports = rx
-   },
-   6949: (xx, Hx, Ox) => {
-     var rx = Ox(6951),
-       Kx = Ox(6958),
-       hx = Ox(6973);
-     xx.exports = function(xx) {
-       return rx(xx, hx, Kx)
+ 
+     function TM(ee) {
+       var Me;
+       let Pe = null == (Me = ee.graph().rankdir) ? void 0 : Me.toLowerCase();
+       ("bt" === Pe || "rl" === Pe) && function(ee) {
+         ee.nodes().forEach((Me => qM(ee.node(Me)))), ee.edges().forEach((Me => {
+           var Pe;
+           let Be = ee.edge(Me);
+           null == (Pe = Be.points) || Pe.forEach(qM), Object.hasOwn(Be, "y") && qM(Be)
+         }))
+       }(ee), ("lr" === Pe || "rl" === Pe) && (function(ee) {
+         ee.nodes().forEach((Me => zM(ee.node(Me)))), ee.edges().forEach((Me => {
+           var Pe;
+           let Be = ee.edge(Me);
+           null == (Pe = Be.points) || Pe.forEach(zM), Object.hasOwn(Be, "x") && zM(Be)
+         }))
+ ... (1 more added lines; see GitHub link above)
```

#### 94. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L1342-L1347` → after: `L1352-L1354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R1352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L1352-L1354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L1352-L1354) · [Before (L1342-L1347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L1342-L1347)

```diff
-   },
-   6619: (xx, Hx, Ox) => {
-     var rx = Ox(6624);
-     xx.exports = function(xx, Hx) {
-       var Ox = xx.__data__;
-       return rx(Hx) ? Ox["string" == typeof Hx ? "string" : "hash"] : Ox.map
+ 
+     function xM(ee) {
+       ee.nodes().forEach((Me => HM(ee.node(Me)))), ee.edges().forEach((Me => HM(ee.edge(Me))))
```

#### 95. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L1349-L1359` → after: `L1356-L1359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R1356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L1356-L1359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L1356-L1359) · [Before (L1349-L1359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L1349-L1359)

```diff
-   },
-   7077: (xx, Hx, Ox) => {
-     var rx = Ox(7084),
-       Kx = Ox(6973);
-     xx.exports = function(xx) {
-       for (var Hx = Kx(xx), Ox = Hx.length; Ox--;) {
-         var hx = Hx[Ox],
-           cx = xx[hx];
-         Hx[Ox] = [hx, cx, rx(cx)]
-       }
-       return Hx
+ 
+     function HM(ee) {
+       let Me = ee.width;
+       ee.width = ee.height, ee.height = Me
```

#### 96. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L1361-L1367` → after: `L1361-L1363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R1361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L1361-L1363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L1361-L1363) · [Before (L1361-L1367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L1361-L1367)

```diff
-   },
-   6495: (xx, Hx, Ox) => {
-     var rx = Ox(6502),
-       Kx = Ox(6533);
-     xx.exports = function(xx, Hx) {
-       var Ox = Kx(xx, Hx);
-       return rx(Ox) ? Ox : void 0
+ 
+     function qM(ee) {
+       ee.y = -ee.y
```

#### 97. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L1369-L1388` → after: `L1365-L1368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R1365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L1365-L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L1365-L1368) · [Before (L1369-L1388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L1369-L1388)

```diff
-   },
-   7611: (xx, Hx, Ox) => {
-     var rx = Ox(7035)(Object.getPrototypeOf, Object);
-     xx.exports = rx
-   },
-   6387: (xx, Hx, Ox) => {
-     var rx = Ox(6380),
-       Kx = Object.prototype,
-       hx = Kx.hasOwnProperty,
-       cx = Kx.toString,
-       Jx = rx ? rx.toStringTag : void 0;
-     xx.exports = function(xx) {
-       var Hx = hx.call(xx, Jx),
-         Ox = xx[Jx];
-       try {
-         xx[Jx] = void 0;
- ... (4 more removed lines; see GitHub link above)
+ 
+     function zM(ee) {
+       let Me = ee.x;
+       ee.x = ee.y, ee.y = Me
```

#### 98. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L1390-L1654` → after: `L1370-L1387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R1370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L1370-L1387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L1370-L1387) · [Before (L1390-L1654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L1390-L1654)

```diff
-   },
-   6958: (xx, Hx, Ox) => {
-     var rx = Ox(6961),
-       Kx = Ox(6964),
-       hx = Object.prototype.propertyIsEnumerable,
-       cx = Object.getOwnPropertySymbols,
-       Jx = cx ? function(xx) {
-         return null == xx ? [] : (xx = Object(xx), rx(cx(xx), (function(Hx) {
-           return hx.call(xx, Hx)
-         })))
-       } : Kx;
-     xx.exports = Jx
-   },
-   7037: (xx, Hx, Ox) => {
-     var rx = Ox(7046),
-       Kx = Ox(6613),
- ... (249 more removed lines; see GitHub link above)
+ 
+     function pM(ee) {
+       let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+         Pe = {},
+         Be = ee.nodes().filter((Me => !ee.children(Me).length)),
+         fe = Be.map((Me => ee.node(Me).rank)),
+         Ee = eM(pe(Math.max, fe) + 1).map((() => []));
+       return Be.sort(((Me, Pe) => ee.node(Me).rank - ee.node(Pe).rank)).forEach((function Be(fe) {
+         if (Pe[fe]) return;
+         Pe[fe] = !0;
+         let Ne = ee.node(fe);
+         Ee[Ne.rank].push(fe);
+         let Qe = ee.successors(fe);
+         Qe && [...Qe].sort(((Pe, Be) => function(Pe, Be) {
+           let fe = ee.node(Pe),
+             Ee = ee.node(Be);
+ ... (2 more added lines; see GitHub link above)
```

#### 99. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L1657-L1671` → after: `L1390-L1393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R1390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L1390-L1393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L1390-L1393) · [Before (L1657-L1671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L1657-L1671)

```diff
-   },
-   7093: xx => {
-     xx.exports = function(xx, Hx) {
-       return function(Ox) {
-         return null != Ox && (Ox[xx] === Hx && (void 0 !== Hx || xx in Object(Ox)))
-       }
-     }
-   },
-   6460: (xx, Hx, Ox) => {
-     var rx = Ox(6466);
-     xx.exports = function(xx) {
-       var Hx = rx(xx, (function(xx) {
-           return 500 === Ox.size && Ox.clear(), xx
-         })),
-         Ox = Hx.cache;
+ 
+     function cM(ee, Me) {
+       let Pe = 0;
+       for (let Be = 1; Be < Me.length; ++Be) Pe += jM(ee, Me[Be - 1], Me[Be]);
```

#### 100. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L1674-L1756` → after: `L1396-L1412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R1396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L1396-L1412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L1396-L1412) · [Before (L1674-L1756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L1674-L1756)

```diff
-   },
-   6489: (xx, Hx, Ox) => {
-     var rx = Ox(6495)(Object, "create");
-     xx.exports = rx
-   },
-   7028: (xx, Hx, Ox) => {
-     var rx = Ox(7035)(Object.keys, Object);
-     xx.exports = rx
-   },
-   7010: (xx, Hx, Ox) => {
-     xx = Ox.nmd(xx);
-     var rx = Ox(6343),
-       Kx = Hx && !Hx.nodeType && Hx,
-       hx = Kx && xx && !xx.nodeType && xx,
-       cx = hx && hx.exports === Kx && rx.process,
-       Jx = function() {
- ... (67 more removed lines; see GitHub link above)
+ 
+     function jM(ee, Me, Pe) {
+       let Be = function(ee, Me) {
+           return ee.reduce(((ee, Pe, Be) => (ee[Pe] = Me[Be], ee)), {})
+         }(Pe, Pe.map(((ee, Me) => Me))),
+         fe = Me.flatMap((Me => {
+           let Pe = ee.outEdges(Me);
+           return Pe ? Pe.map((Me => ({
+             pos: Be[Me.w],
+             weight: ee.edge(Me).weight
+           }))).sort(((ee, Me) => ee.pos - Me.pos)) : []
+         })),
+         Ee = 1;
+       for (; Ee < Pe.length;) Ee <<= 1;
+       let Ne = 2 * Ee - 1;
+       Ee -= 1;
+ ... (1 more added lines; see GitHub link above)
```

#### 101. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L1758-L1882` → after: `L1414-L1420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R1414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L1414-L1420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L1414-L1420) · [Before (L1758-L1882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L1758-L1882)

```diff
-       return function() {
-         var Kx = Hx(),
-           hx = 16 - (Kx - rx);
-         if (rx = Kx, hx > 0) {
-           if (++Ox >= 800) return arguments[0]
-         } else Ox = 0;
-         return xx.apply(void 0, arguments)
-       }
-     }
-   },
-   6836: (xx, Hx, Ox) => {
-     var rx = Ox(6560);
-     xx.exports = function() {
-       this.__data__ = new rx, this.size = 0
-     }
-   },
- ... (109 more removed lines; see GitHub link above)
+       return fe.forEach((ee => {
+         let Me = ee.pos + Ee;
+         Qe[Me] += ee.weight;
+         let Pe = 0;
+         for (; Me > 0;) Me % 2 && (Pe += Qe[Me + 1]), Me = Me - 1 >> 1, Qe[Me] += ee.weight;
+         Fe += ee.weight * Pe
+       })), Fe
```

#### 102. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L1909-L1916` → after: `L1423-L1440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R1423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L1423-L1440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L1423-L1440) · [Before (L1909-L1916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L1909-L1916)

```diff
-       function ax() {
-         var xx = Kx();
-         if (Tx(xx)) return Px(xx);
-         ix = setTimeout(ax, function(xx) {
-           var Ox = Hx - (xx - Xx);
-           return Nx ? Jx(Ox, Dx - (xx - Ix)) : Ox
-         }(xx))
-       }
+     function sM(ee, Me) {
+       let Pe = {};
+       return ee.forEach(((ee, Me) => {
+           let Be = {
+             indegree: 0,
+             in: [],
+             out: [],
+             vs: [ee.v],
+             i: Me
+           };
+           void 0 !== ee.barycenter && (Be.barycenter = ee.barycenter, Be.weight = ee.weight), Pe[ee.v] = Be
+         })), Me.edges().forEach((ee => {
+           let Me = Pe[ee.v],
+             Be = Pe[ee.w];
+           void 0 !== Me && void 0 !== Be && (Be.indegree++, Me.out.push(Be))
+         })),
+ ... (2 more added lines; see GitHub link above)
```

#### 103. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L1918-L1920` → after: `L1442-L1450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R1442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L1442-L1450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L1442-L1450) · [Before (L1918-L1920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L1918-L1920)

```diff
-       function Px(xx) {
-         return ix = void 0, Ax && tx ? fx(xx) : (tx = Sx = void 0, ox)
-       }
+           function Pe(ee) {
+             return Me => {
+               Me.merged || (void 0 === Me.barycenter || void 0 === ee.barycenter || Me.barycenter >= ee.barycenter) && function(ee, Me) {
+                 let Pe = 0,
+                   Be = 0;
+                 ee.weight && (Pe += ee.barycenter * ee.weight, Be += ee.weight), Me.weight && (Pe += Me.barycenter * Me.weight, Be += Me.weight), ee.vs = Me.vs.concat(ee.vs), ee.barycenter = Pe / Be, ee.weight = Be, ee.i = Math.min(Me.i, ee.i), Me.merged = !0
+               }(ee, Me)
+             }
+           }
```

#### 104. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L1922-L2167` → after: `L1452-L1462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R1452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L1452-L1462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L1452-L1462) · [Before (L1922-L2167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L1922-L2167)

```diff
-       function zx() {
-         var xx = Kx(),
-           Ox = Tx(xx);
-         if (tx = arguments, Sx = this, Xx = xx, Ox) {
-           if (void 0 === ix) return function(xx) {
-             return Ix = xx, ix = setTimeout(ax, Hx), jx ? fx(xx) : ox
-           }(Xx);
-           if (Nx) return clearTimeout(ix), ix = setTimeout(ax, Hx), fx(Xx)
-         }
-         return void 0 === ix && (ix = setTimeout(ax, Hx)), ox
-       }
-       return Hx = hx(Hx) || 0, rx(Ox) && (jx = !!Ox.leading, Dx = (Nx = "maxWait" in Ox) ? cx(hx(Ox.maxWait) || 0, Hx) : Dx, Ax = "trailing" in Ox ? !!Ox.trailing : Ax), zx.cancel = function() {
-         void 0 !== ix && clearTimeout(ix), Ix = 0, tx = Xx = Sx = ix = void 0
-       }, zx.flush = function() {
-         return void 0 === ix ? ox : Px(Kx())
-       }, zx
- ... (230 more removed lines; see GitHub link above)
+           function Be(Me) {
+             return Pe => {
+               Pe.in.push(Me), 0 === --Pe.indegree && ee.push(Pe)
+             }
+           }
+           for (; ee.length;) {
+             let fe = ee.pop();
+             Me.push(fe), fe.in.reverse().forEach(Pe(fe)), fe.out.forEach(Be(fe))
+           }
+           return Me.filter((ee => !ee.merged)).map((ee => MM(ee, ["vs", "i", "barycenter", "weight"])))
+         }(Object.values(Pe).filter((ee => !ee.indegree)))
```

#### 105. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L2173-L2181` → after: `L1465-L1507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R1465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L1465-L1507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L1465-L1507) · [Before (L2173-L2181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L2173-L2181)

```diff
-     function Kx(xx, Hx) {
-       if ("function" != typeof xx || null != Hx && "function" != typeof Hx) throw new TypeError("Expected a function");
-       var Ox = function() {
-         var rx = arguments,
-           Kx = Hx ? Hx.apply(this, rx) : rx[0],
-           hx = Ox.cache;
-         if (hx.has(Kx)) return hx.get(Kx);
-         var cx = xx.apply(this, rx);
-         return Ox.cache = hx.set(Kx, cx) || hx, cx
+     function hM(ee, Me, Pe, Be, fe) {
+       let Ee = {},
+         Ne = null,
+         Qe = null,
+         Fe = fe;
+       "boolean" == typeof Me ? (Fe = Me, Ee = {}) : Me && (Ee = Me, Ne = null != Pe ? Pe : null, Qe = null != Be ? Be : null);
+       let ge = function(ee, Me) {
+           let Pe = {
+             lhs: [],
+             rhs: []
+           };
+           return ee.forEach((ee => {
+             Me(ee) ? Pe.lhs.push(ee) : Pe.rhs.push(ee)
+           })), Pe
+         }(ee, (ee => Object.hasOwn(ee, "barycenter"))),
+         Ue = ge.lhs,
+ ... (27 more added lines; see GitHub link above)
```

#### 106. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L2183-L2210` → after: `L1509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R1509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L1509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L1509) · [Before (L2183-L2210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L2183-L2210)

```diff
-       return Ox.cache = new(Kx.Cache || rx), Ox
-     }
-     Kx.Cache = rx, xx.exports = Kx
-   },
-   7470: (xx, Hx, Ox) => {
-     var rx = Ox(7460),
-       Kx = Ox(7477),
-       hx = Ox(7122);
-     xx.exports = function(xx) {
-       return xx && xx.length ? rx(xx, hx, Kx) : void 0
-     }
-   },
-   7327: xx => {
-     xx.exports = function() {}
-   },
-   6327: (xx, Hx, Ox) => {
- ... (12 more removed lines; see GitHub link above)
+       return de && (Oe.barycenter = ie / de, Oe.weight = de), Oe
```

#### 107. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L2212-L2225` → after: `L1511-L1515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R1511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L1511-L1515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L1511-L1515) · [Before (L2212-L2225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L2212-L2225)

```diff
-   },
-   6727: (xx, Hx, Ox) => {
-     var rx = Ox(6733)();
-     xx.exports = rx
-   },
-   7626: (xx, Hx, Ox) => {
-     var rx = Ox(6900),
-       Kx = Ox(6813),
-       hx = Ox(7634),
-       cx = Ox(6416),
-       Jx = Ox(6743);
-     xx.exports = function(xx, Hx, Ox) {
-       var tx = cx(xx) ? rx : hx;
-       return Ox && Jx(xx, Hx, Ox) && (Hx = void 0), tx(xx, Kx(Hx, 3))
+ 
+     function tM(ee, Me, Pe) {
+       let Be;
+       for (; Me.length && (Be = Me[Me.length - 1]).i <= Pe;) Me.pop(), ee.push(Be.vs), Pe++;
+       return Pe
```

#### 108. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L2227-L2236` → after: `L1517-L1563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R1517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L1517-L1563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L1517-L1563) · [Before (L2227-L2236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L2227-L2236)

```diff
-   },
-   6775: (xx, Hx, Ox) => {
-     var rx = Ox(6779),
-       Kx = Ox(6805),
-       hx = Ox(7194),
-       cx = Ox(6743),
-       Jx = hx((function(xx, Hx) {
-         if (null == xx) return [];
-         var Ox = Hx.length;
-         return Ox > 1 && cx(xx, Hx[0], Hx[1]) ? Hx = [] : Ox > 2 && cx(Hx[0], Hx[1], Hx[2]) && (Hx = [Hx[0]]), Kx(xx, rx(Hx, 1), [])
+ 
+     function eP(ee, Me, Pe, Be, fe) {
+       var Ee, Ne, Qe, Fe, ge, Ue, Ke, ke, ie, de, me;
+       let Oe = null,
+         Re = fe;
+       "boolean" == typeof Be ? (Re = Be, Oe = null) : void 0 !== Be && (Oe = Be);
+       let ue = ee.children(Me),
+         Ze = ee.node(Me),
+         Se = Ze ? Ze.borderLeft : void 0,
+         re = Ze ? Ze.borderRight : void 0,
+         Ie = {};
+       Se && (ue = ue.filter((ee => ee !== Se && ee !== re)));
+       let De = function(ee) {
+         return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : []).map((Me => {
+           let Pe = ee.inEdges(Me);
+           if (!Pe || !Pe.length) return {
+ ... (31 more added lines; see GitHub link above)
```

#### 109. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L2238-L2292` → after: `L1565-L1596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R1565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L1565-L1596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L1565-L1596) · [Before (L2238-L2292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L2238-L2292)

```diff
-     xx.exports = Jx
-   },
-   6964: xx => {
-     xx.exports = function() {
-       return []
-     }
-   },
-   6996: xx => {
-     xx.exports = function() {
-       return !1
-     }
-   },
-   6304: (xx, Hx, Ox) => {
-     var rx = Ox(6313),
-       Kx = Ox(6322);
-     xx.exports = function(xx, Hx, Ox) {
- ... (39 more removed lines; see GitHub link above)
+       let be = sM(De, Pe);
+       ! function(ee, Me) {
+         ee.forEach((ee => {
+           ee.vs = ee.vs.flatMap((ee => Me[ee] ? Me[ee].vs : ee))
+         }))
+       }(be, Ie);
+       let ve = {},
+         ne = !1;
+       for (let ae = 0; ae < be.length; ae++)
+         for (let Me = ae + 1; Me < be.length; Me++)
+           if (be[ae] && be[Me] && null != (Ee = be[ae]) && Ee.barycenter && null != (Ne = be[Me]) && Ne.barycenter && (null == (Qe = be[ae]) ? void 0 : Qe.barycenter) === be[Me].barycenter) {
+             let Pe = null != (ge = null == (Fe = be[ae]) ? void 0 : Fe.vs[0]) ? ge : "",
+               Be = null != (Ke = null == (Ue = be[Me]) ? void 0 : Ue.vs[0]) ? Ke : "",
+               fe = ee.node(Pe),
+               Ee = ee.node(Be);
+             if ("edge" === fe.dummy && "edge" === Ee.dummy && (null == (ke = fe.edgeObj) ? void 0 : ke.v) === (null == (ie = Ee.edgeObj) ? void 0 : ie.v) && (null == (de = fe.edgeObj) ? void 0 : de.w) === (null == (me = Ee.edgeObj) ? void 0 : me.w)) {
+ ... (16 more added lines; see GitHub link above)
```

#### 110. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L2294-L2310` → after: `L1598-L1608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R1598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L1598-L1608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L1598-L1608) · [Before (L2294-L2310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L2294-L2310)

```diff
-       if ("string" != typeof xx) return 0 === xx ? xx : +xx;
-       xx = rx(xx);
-       var Ox = Jx.test(xx);
-       return Ox || tx.test(xx) ? Sx(xx.slice(2), Ox ? 2 : 8) : cx.test(xx) ? NaN : +xx
-     }
-   },
-   6648: (xx, Hx, Ox) => {
-     var rx = Ox(6654);
-     xx.exports = function(xx) {
-       return null == xx ? "" : rx(xx)
-     }
-   },
-   7276: (xx, Hx, Ox) => {
-     var rx = Ox(6813),
-       Kx = Ox(7279);
-     xx.exports = function(xx, Hx) {
- ... (1 more removed lines; see GitHub link above)
+       return Object.defineProperty(Ae, "result", {
+         value: Ae,
+         enumerable: !1,
+         configurable: !0,
+         writable: !0
+       }), Object.defineProperty(Ae, "usedBias", {
+         value: ne,
+         enumerable: !1,
+         configurable: !0,
+         writable: !0
+       }), Ae
```

#### 111. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L2331-L2334` → after: `L1611-L1641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R1611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L1611-L1641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L1611-L1641) · [Before (L2331-L2334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L2331-L2334)

```diff
-     function Sx(xx, Hx) {
-       return function(Ox, rx, Kx) {
-         return xx(Ox, rx, Kx) && Hx(Ox, rx, Kx)
-       }
+     function MP(ee, Me, Pe, Be) {
+       Be || (Be = ee.nodes());
+       let fe = function(ee) {
+           let Me;
+           for (; ee.hasNode(Me = te("_root")););
+           return Me
+         }(ee),
+         Ee = new We({
+           compound: !0
+         }).setGraph({
+           root: fe
+         }).setDefaultNodeLabel((Me => ee.node(Me)));
+       return Be.forEach((Be => {
+         let Ne = ee.node(Be),
+           Qe = ee.parent(Be);
+         if (Ne.rank === Me || Ne.minRank <= Me && Me <= Ne.maxRank) {
+ ... (15 more added lines; see GitHub link above)
```

#### 112. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L2338-L2346` → after: `L1645-L1658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R1645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L1645-L1658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L1645-L1658) · [Before (L2338-L2346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L2338-L2346)

```diff
-       return function(Hx, Ox, rx) {
-         if (!Hx || !Ox || "object" !== typeof Hx || "object" !== typeof Ox) return xx(Hx, Ox, rx);
-         const {
-           cache: Kx
-         } = rx, hx = Kx.get(Hx), cx = Kx.get(Ox);
-         if (hx && cx) return hx === Ox && cx === Hx;
-         Kx.set(Hx, Ox), Kx.set(Ox, Hx);
-         const Jx = xx(Hx, Ox, rx);
-         return Kx.delete(Hx), Kx.delete(Ox), Jx
+       let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+         Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       if ("function" == typeof Me.customOrder) return void Me.customOrder(ee, PP);
+       let Be = ce(ee),
+         fe = BP(ee, eM(1, Be + 1), "inEdges"),
+         Ee = BP(ee, eM(Be - 1, -1, -1), "outEdges"),
+         Ne = pM(ee, Pe);
+       if (EP(ee, Ne), Me.disableOptimalOrderHeuristic) return;
+       let Qe, Fe = Number.POSITIVE_INFINITY,
+         ge = Me.constraints || [];
+       for (let Ue = 0, Ke = 0; Ke < 4; ++Ue, ++Ke) {
+         fP(Ue % 2 ? fe : Ee, Ue % 4 >= 2, ge, Pe), Ne = He(ee);
+         let Me = cM(ee, Ne);
+         Me < Fe ? (Ke = 0, Qe = Object.assign({}, Ne), Fe = Me) : Me === Fe && (Qe = structuredClone(Ne))
```

#### 113. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L2348-L2364` → after: `L1660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R1660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L1660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L1660) · [Before (L2348-L2364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L2348-L2364)

```diff
-     }
- 
-     function ox(xx) {
-       return cx(xx).concat(Jx(xx))
-     }
-     const ix = Object.hasOwn || ((xx, Hx) => tx.call(xx, Hx));
- 
-     function Xx(xx, Hx) {
-       return xx === Hx || !xx && !Hx && xx !== xx && Hx !== Hx
-     }
-     const {
-       getOwnPropertyDescriptor: Ix,
-       keys: jx
-     } = Object;
- 
-     function Nx(xx, Hx) {
- ... (1 more removed lines; see GitHub link above)
+       EP(ee, Qe)
```

#### 114. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L2368-L2380` → after: `L1664-L1675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R1664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L1664-L1675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L1664-L1675) · [Before (L2368-L2380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L2368-L2380)

```diff
-       let rx = xx.length;
-       if (Hx.length !== rx) return !1;
-       for (; rx-- > 0;)
-         if (!Ox.equals(xx[rx], Hx[rx], rx, rx, xx, Hx, Ox)) return !1;
-       return !0
-     }
- 
-     function fx(xx, Hx) {
-       return xx.byteLength === Hx.byteLength && bx(new Uint8Array(xx.buffer, xx.byteOffset, xx.byteLength), new Uint8Array(Hx.buffer, Hx.byteOffset, Hx.byteLength))
-     }
- 
-     function Tx(xx, Hx) {
-       return Xx(xx.getTime(), Hx.getTime())
+       let Be = new Map,
+         fe = (ee, Me) => {
+           Be.has(ee) || Be.set(ee, []), Be.get(ee).push(Me)
+         };
+       for (let Ee of ee.nodes()) {
+         let Me = ee.node(Ee);
+         if ("number" == typeof Me.rank && fe(Me.rank, Ee), "number" == typeof Me.minRank && "number" == typeof Me.maxRank)
+           for (let ee = Me.minRank; ee <= Me.maxRank; ee++) ee !== Me.rank && fe(ee, Ee)
+       }
+       return Me.map((function(Me) {
+         return MP(ee, Me, Pe, Be.get(Me) || [])
+       }))
```

#### 115. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L2383-L2384` → after: `L1678-L1699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R1678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L1678-L1699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L1678-L1699) · [Before (L2383-L2384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L2383-L2384)

```diff
-     function ax(xx, Hx) {
-       return xx.name === Hx.name && xx.message === Hx.message && xx.cause === Hx.cause && xx.stack === Hx.stack
+     function fP(ee, Me, Pe, Be) {
+       let fe = !0,
+         Ee = new We;
+       ee.forEach((function(ee) {
+         Pe.forEach((ee => Ee.setEdge(ee.left, ee.right)));
+         let Ne = ee.graph().root,
+           {
+             result: Qe,
+             usedBias: Fe
+           } = eP(ee, Ne, Ee, Be, fe);
+         Me && Fe && (fe = !fe), Qe.vs.forEach(((Me, Pe) => ee.node(Me).order = Pe)),
+           function(ee, Me, Pe) {
+             let Be, fe = {};
+             Pe.forEach((Pe => {
+               let Ee, Ne, Qe = ee.parent(Pe);
+               for (; Qe;) {
+ ... (6 more added lines; see GitHub link above)
```

#### 116. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L2388` → after: `L1703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R1703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L1703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L1703) · [Before (L2388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L2388)

```diff
-       return xx === Hx
+       Object.values(Me).forEach((Me => Me.forEach(((Me, Pe) => ee.node(Me).order = Pe))))
```

#### 117. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L2392-L2418` → after: `L1707-L1709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R1707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L1707-L1709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L1707-L1709) · [Before (L2392-L2418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L2392-L2418)

```diff
-       const rx = xx.size;
-       if (rx !== Hx.size) return !1;
-       if (!rx) return !0;
-       const Kx = new Array(rx),
-         hx = xx.entries();
-       let cx, Jx, tx = 0;
-       for (;
-         (cx = hx.next()) && !cx.done;) {
-         const rx = Hx.entries();
-         let hx = !1,
-           Sx = 0;
-         for (;
-           (Jx = rx.next()) && !Jx.done;) {
-           if (Kx[Sx]) {
-             Sx++;
-             continue
- ... (11 more removed lines; see GitHub link above)
+       if (Me > Pe) {
+         let ee = Me;
+         Me = Pe, Pe = ee
```

#### 118. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L2420-L2430` → after: `L1711-L1712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R1711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L1711-L1712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L1711-L1712) · [Before (L2420-L2430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L2420-L2430)

```diff
-       return !0
-     }
-     const Wx = Xx;
- 
-     function Yx(xx, Hx, Ox) {
-       const rx = jx(xx);
-       let Kx = rx.length;
-       if (jx(Hx).length !== Kx) return !1;
-       for (; Kx-- > 0;)
-         if (!Qx(xx, Hx, Ox, rx[Kx])) return !1;
-       return !0
+       let Be = ee[Me];
+       Be || (ee[Me] = Be = {}), Be[Pe] = !0
```

#### 119. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L2434-L2439` → after: `L1716-L1718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R1716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L1716-L1718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L1716-L1718) · [Before (L2434-L2439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L2434-L2439)

```diff
-       const rx = ox(xx);
-       let Kx, hx, cx, Jx = rx.length;
-       if (ox(Hx).length !== Jx) return !1;
-       for (; Jx-- > 0;) {
-         if (Kx = rx[Jx], !Qx(xx, Hx, Ox, Kx)) return !1;
-         if (hx = Ix(xx, Kx), cx = Ix(Hx, Kx), (hx || cx) && (!hx || !cx || hx.configurable !== cx.configurable || hx.enumerable !== cx.enumerable || hx.writable !== cx.writable)) return !1
+       if (Me > Pe) {
+         let ee = Me;
+         Me = Pe, Pe = ee
```

#### 120. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L2441` → after: `L1720-L1721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R1720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L1720-L1721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L1720-L1721) · [Before (L2441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L2441)

```diff
-       return !0
+       let Be = ee[Me];
+       return void 0 !== Be && Object.hasOwn(Be, Pe)
```

#### 121. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L2444-L2450` → after: `L1724-L1769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R1724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L1724-L1769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L1724-L1769) · [Before (L2444-L2450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L2444-L2450)

```diff
-     function ux(xx, Hx) {
-       return Xx(xx.valueOf(), Hx.valueOf())
-     }
- 
-     function dx(xx, Hx) {
-       return xx.source === Hx.source && xx.flags === Hx.flags
-     }
+     function FP(ee, Me, Pe, Be) {
+       let fe = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+         Ee = {},
+         Ne = function(ee, Me, Pe, Be) {
+           let fe = new We,
+             Ee = ee.graph(),
+             Ne = function(ee, Me, Pe) {
+               return (Be, fe, Ee) => {
+                 let Ne, Qe = Be.node(fe),
+                   Fe = Be.node(Ee),
+                   ge = 0;
+                 if (ge += Qe.width / 2, Object.hasOwn(Qe, "labelpos")) switch (Qe.labelpos.toLowerCase()) {
+                   case "l":
+                     Ne = -Qe.width / 2;
+                     break;
+                   case "r":
+ ... (30 more added lines; see GitHub link above)
```

#### 122. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L2452-L2468` → after: `L1771-L1779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R1771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L1771-L1779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L1771-L1779) · [Before (L2452-L2468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L2452-L2468)

```diff
-     function Gx(xx, Hx, Ox) {
-       const rx = xx.size;
-       if (rx !== Hx.size) return !1;
-       if (!rx) return !0;
-       const Kx = new Array(rx),
-         hx = xx.values();
-       let cx, Jx;
-       for (;
-         (cx = hx.next()) && !cx.done;) {
-         const rx = Hx.values();
-         let hx = !1,
-           tx = 0;
-         for (;
-           (Jx = rx.next()) && !Jx.done;) {
-           if (!Kx[tx] && Ox.equals(cx.value, Jx.value, cx.value, Jx.value, xx, Hx, Ox)) {
-             hx = Kx[tx] = !0;
- ... (1 more removed lines; see GitHub link above)
+       function Fe(ee, Me) {
+         let Pe = Ne.nodes().slice(),
+           Be = {},
+           fe = Pe.pop();
+         for (; fe;) {
+           if (Be[fe]) ee(fe);
+           else {
+             Be[fe] = !0, Pe.push(fe);
+             for (let ee of Me(fe)) Pe.push(ee)
```

#### 123. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L2470` → after: `L1781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R1781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L1781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L1781) · [Before (L2470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L2470)

```diff
-           tx++
+           fe = Pe.pop()
```

#### 124. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L2474` → after: `L1784-L1810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R1784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L1784-L1810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L1784-L1810) · [Before (L2474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L2474)

```diff
-       return !0
+       return Fe((function(ee) {
+         let Me = Ne.inEdges(ee);
+         Ee[ee] = Me ? Me.reduce(((ee, Me) => {
+           var Pe;
+           let Be = null != (Pe = Ee[Me.v]) ? Pe : 0,
+             fe = Ne.edge(Me);
+           return Math.max(ee, Be + (void 0 !== fe ? fe : 0))
+         }), 0) : 0
+       }), (function(ee) {
+         return Ne.predecessors(ee) || []
+       })), Fe((function(Me) {
+         let Pe = Ne.outEdges(Me),
+           Be = Number.POSITIVE_INFINITY;
+         Pe && (Be = Pe.reduce(((ee, Me) => {
+           let Pe = Ee[Me.w],
+             Be = Ne.edge(Me);
+ ... (11 more added lines; see GitHub link above)
```

#### 125. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L2478-L2557` → after: `L1814-L1854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R1814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L1814-L1854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L1814-L1854) · [Before (L2478-L2557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L2478-L2557)

```diff
-       let Ox = xx.byteLength;
-       if (Hx.byteLength !== Ox || xx.byteOffset !== Hx.byteOffset) return !1;
-       for (; Ox-- > 0;)
-         if (xx[Ox] !== Hx[Ox]) return !1;
-       return !0
-     }
- 
-     function Mx(xx, Hx) {
-       return xx.hostname === Hx.hostname && xx.pathname === Hx.pathname && xx.protocol === Hx.protocol && xx.port === Hx.port && xx.hash === Hx.hash && xx.username === Hx.username && xx.password === Hx.password
-     }
- 
-     function Qx(xx, Hx, Ox, rx) {
-       return !("_owner" !== rx && "__o" !== rx && "__v" !== rx || !xx.$$typeof && !Hx.$$typeof) || ix(Hx, rx) && Ox.equals(xx[rx], Hx[rx], rx, rx, xx, Hx, Ox)
-     }
-     const mx = {
-         "[object Int8Array]": !0,
- ... (64 more removed lines; see GitHub link above)
+       let Pe, Be = He(ee),
+         fe = Object.assign(function(ee, Me) {
+           let Pe = {};
+           return Me.length && Me.reduce((function(Me, Be) {
+             let fe = 0,
+               Ee = 0,
+               Ne = Me.length,
+               Qe = Be[Be.length - 1];
+             return Be.forEach(((Me, Fe) => {
+               let ge = function(ee, Me) {
+                   if (ee.node(Me).dummy) {
+                     let Pe = ee.predecessors(Me);
+                     if (Pe) return Pe.find((Me => ee.node(Me).dummy))
+                   }
+                 }(ee, Me),
+                 Ue = ge ? ee.node(ge).order : Ne;
+ ... (25 more added lines; see GitHub link above)
```

#### 126. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L2559-L2563` → after: `L1856-L1967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R1856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L1856-L1967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L1856-L1967) · [Before (L2559-L2563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L2559-L2563)

```diff
-           if (Hx) return Hx(xx, Nx, Ax)
-         }
-         var Px;
-         return !1
-       }
+           return Me.length && Me.reduce((function(Me, Pe) {
+             let fe = -1,
+               Ee = -1,
+               Ne = 0;
+             return Pe.forEach(((Qe, Fe) => {
+               if ("border" === ee.node(Qe).dummy) {
+                 let Me = ee.predecessors(Qe);
+                 if (Me && Me.length) {
+                   let Qe = Me[0];
+                   if (void 0 === Qe) return;
+                   Ee = ee.node(Qe).order, Be(Pe, Ne, Fe, fe, Ee), Ne = Fe, fe = Ee
+                 }
+               }
+               Be(Pe, Ne, Pe.length, Ee, Me.length)
+             })), Pe
+           })), Pe
+ ... (96 more added lines; see GitHub link above)
```

#### 127. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L2587-L2629` → after: `L1970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R1970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L1970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L1970) · [Before (L2587-L2629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L2587-L2629)

```diff
-     function ex() {
-       let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
-       const {
-         circular: Hx = !1,
-         createInternalComparator: Ox,
-         createState: rx,
-         strict: Kx = !1
-       } = xx, hx = function(xx) {
-         let {
-           circular: Hx,
-           createCustomConfig: Ox,
-           strict: rx
-         } = xx, Kx = {
-           areArrayBuffersEqual: Nx,
-           areArraysEqual: rx ? Fx : Ax,
-           areDataViewsEqual: fx,
- ... (27 more removed lines; see GitHub link above)
+     function UP(ee, Me, Pe) {
```

#### 128. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L2631-L2676` → after: `L1972-L1977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R1972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L1972-L1977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L1972-L1977) · [Before (L2631-L2676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L2631-L2676)

```diff
-       return function(xx) {
-         let {
-           circular: Hx,
-           comparator: Ox,
-           createState: rx,
-           equals: Kx,
-           strict: hx
-         } = xx;
-         if (rx) return function(xx, cx) {
-           const {
-             cache: Jx = (Hx ? new WeakMap : void 0),
-             meta: tx
-           } = rx();
-           return Ox(xx, cx, {
-             cache: Jx,
-             equals: Kx,
- ... (30 more removed lines; see GitHub link above)
+       if (!Pe) return !1;
+       let fe = null == (Be = Me.node(ee)) ? void 0 : Be.edgeObj;
+       if (!fe || Me.node(ee).edgeLabel.reversed) return !1;
+       let Ee = Pe.indexOf(null == fe ? void 0 : fe.v),
+         Ne = Pe.indexOf(null == fe ? void 0 : fe.w);
+       return -1 !== Ee && -1 !== Ne && Ee === (Ne + 1) % Pe.length || Ee === (Ne - 1) % Pe.length
```

#### 129. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L2679-L2685` → after: `L1980-L2000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R1980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L1980-L2000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L1980-L2000) · [Before (L2679-L2685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L2679-L2685)

```diff
-     function px(xx) {
-       var Hx = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-         Ox = -1;
-       requestAnimationFrame((function rx(Kx) {
-         Ox < 0 && (Ox = Kx), Kx - Ox > Hx ? (xx(Kx), Ox = -1) : function(xx) {
-           "undefined" !== typeof requestAnimationFrame && requestAnimationFrame(xx)
-         }(rx)
+     function KP(ee, Me) {
+       (function(ee) {
+         let Me = He(ee),
+           Pe = ee.graph(),
+           Be = Pe.ranksep,
+           fe = Pe.rankalign,
+           Ee = 0;
+         Me.forEach((Me => {
+           let Pe = Me.reduce(((Me, Pe) => {
+             var Be;
+             let fe = null != (Be = ee.node(Pe).height) ? Be : 0;
+             return Me > fe ? Me : fe
+           }), 0);
+           Me.forEach((Me => {
+             let Be = ee.node(Me);
+             Be.y = "top" === fe ? Ee + Be.height / 2 : "bottom" === fe ? Ee + Pe - Be.height / 2 : Ee + Pe / 2
+ ... (5 more added lines; see GitHub link above)
```

#### 130. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L2690-L2711` → after: `L2006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R2006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L2006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L2006) · [Before (L2690-L2711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L2690-L2711)

```diff
-       return Ex = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(xx) {
-         return typeof xx
-       } : function(xx) {
-         return xx && "function" == typeof Symbol && xx.constructor === Symbol && xx !== Symbol.prototype ? "symbol" : typeof xx
-       }, Ex(xx)
-     }
- 
-     function Rx(xx) {
-       return function(xx) {
-         if (Array.isArray(xx)) return xx
-       }(xx) || function(xx) {
-         if ("undefined" !== typeof Symbol && null != xx[Symbol.iterator] || null != xx["@@iterator"]) return Array.from(xx)
-       }(xx) || function(xx, Hx) {
-         if (!xx) return;
-         if ("string" === typeof xx) return Ux(xx, Hx);
-         var Ox = Object.prototype.toString.call(xx).slice(8, -1);
- ... (6 more removed lines; see GitHub link above)
+       return mP(ee, se, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}), ee
```

#### 131. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L2714-L2717` → after: `L2009-L2015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R2009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L2009-L2015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L2009-L2015) · [Before (L2714-L2717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L2714-L2717)

```diff
-     function Ux(xx, Hx) {
-       (null == Hx || Hx > xx.length) && (Hx = xx.length);
-       for (var Ox = 0, rx = new Array(Hx); Ox < Hx; Ox++) rx[Ox] = xx[Ox];
-       return rx
+     function dP(ee, Me, Pe) {
+       let Be = Me;
+       for (; void 0 !== Be;) {
+         let Me = ee.parent(Be);
+         if (Me === Pe) return Be;
+         Be = Me
+       }
```

#### 132. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L2720-L2732` → after: `L2018-L2049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R2018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L2018-L2049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L2018-L2049) · [Before (L2720-L2732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L2720-L2732)

```diff
-     function qx() {
-       var xx = function() {
-           return null
-         },
-         Hx = !1,
-         Ox = function Ox(rx) {
-           if (!Hx) {
-             if (Array.isArray(rx)) {
-               if (!rx.length) return;
-               var Kx = Rx(rx),
-                 hx = Kx[0],
-                 cx = Kx.slice(1);
-               return "number" === typeof hx ? void px(Ox.bind(null, cx), hx) : (Ox(hx), void px(Ox.bind(null, cx)))
+     function mP(ee, Me, Pe) {
+       var Be;
+       let fe = ee.nodes().filter((Me => ee.children(Me).length)),
+         Ee = {};
+       fe.forEach((Be => {
+         let fe = ee.node(Be);
+         if (fe && fe.rankdir) {
+           let Ne = new We({
+             multigraph: !0,
+             compound: !0
+           });
+           Ne.setGraph({
+             rankdir: fe.rankdir
+           });
+           let Qe = ee.children(Be);
+           Qe.forEach((Me => {
+ ... (16 more added lines; see GitHub link above)
```

#### 133. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L2734` → after: `L2051-L2091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R2051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L2051-L2091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L2051-L2091) · [Before (L2734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L2734)

```diff
-             "object" === Ex(rx) && xx(rx), "function" === typeof rx && rx()
+           })), mP(Ne, Me, Pe);
+           let ge = nP(Ne);
+           OP(ge, Me, Pe, null), RP(Ne, ge);
+           let Ue = 1 / 0,
+             Ke = 1 / 0,
+             ke = -1 / 0,
+             ie = -1 / 0;
+           Ne.nodes().forEach((ee => {
+             if (ee === Be) return;
+             let Me = Ne.node(ee);
+             Me && "number" == typeof Me.x && "number" == typeof Me.y && "number" == typeof Me.width && "number" == typeof Me.height && (Ue = Math.min(Ue, Me.x - Me.width / 2), ke = Math.max(ke, Me.x + Me.width / 2), Ke = Math.min(Ke, Me.y - Me.height / 2), ie = Math.max(ie, Me.y  … [truncated]
+           })), (!isFinite(Ue) || !isFinite(Ke) || !isFinite(ke) || !isFinite(ie)) && (Ue = Ke = 0, ke = ie = 0);
+           let de = ke - Ue,
+             me = ie - Ke;
+           Ee[Be] = {
+             minX: Ue,
+ ... (25 more added lines; see GitHub link above)
```

#### 134. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L2736-L2742` → after: `L2093-L2100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R2093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L2093-L2100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L2093-L2100) · [Before (L2736-L2742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L2736-L2742)

```diff
-         };
-       return {
-         stop: function() {
-           Hx = !0
-         },
-         start: function(xx) {
-           Hx = !1, Ox(xx)
+           return Pe
+         })(Pe))
+       }));
+       let Ue = new Set([...ge.values()].flat()),
+         Ke = ee => {
+           for (let [Me, Pe] of ge)
+             if (Pe.includes(ee)) return Me;
+           return ee
```

#### 135. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L2744-L2750` → after: `L2102-L2152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R2102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L2102-L2152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L2102-L2152) · [Before (L2744-L2750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L2744-L2750)

```diff
-         subscribe: function(Hx) {
-           return xx = Hx,
-             function() {
-               xx = function() {
-                 return null
-               }
-             }
+         ke = [];
+       ee.edges().forEach((Me => {
+         (Ue.has(Me.v) || Ue.has(Me.w)) && ke.push({
+           edge: Me,
+           label: ee.edge(Me)
+         })
+       }));
+       let ie = new Map;
+       Ue.forEach((Me => {
+         let Pe = ee.parent(Me);
+         ie.set(Me, "string" == typeof Pe ? Pe : void 0)
+       })), ge.forEach(((Me, Pe) => {
+         let Be = ee.node(Pe),
+           fe = [];
+         Me.forEach((Me => {
+           let Pe = ee.node(Me);
+ ... (35 more added lines; see GitHub link above)
```

#### 136. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L2752-L2783` → after: `L2154-L2216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R2154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L2154-L2216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L2154-L2216) · [Before (L2752-L2783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L2752-L2783)

```diff
-       }
-     }
- 
-     function Lx(xx) {
-       return Lx = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(xx) {
-         return typeof xx
-       } : function(xx) {
-         return xx && "function" == typeof Symbol && xx.constructor === Symbol && xx !== Symbol.prototype ? "symbol" : typeof xx
-       }, Lx(xx)
-     }
- 
-     function Vx(xx, Hx) {
-       var Ox = Object.keys(xx);
-       if (Object.getOwnPropertySymbols) {
-         var rx = Object.getOwnPropertySymbols(xx);
-         Hx && (rx = rx.filter((function(Hx) {
- ... (16 more removed lines; see GitHub link above)
+       }));
+       let me = nP(ee),
+         Oe = OP(me, Me, Pe, null != (Be = kP.get(ee)) ? Be : null);
+       kP.set(ee, Oe), RP(ee, me), de.forEach((Me => {
+         let Pe = Me.indexOf("\0"),
+           Be = Me.slice(0, Pe),
+           fe = Me.slice(Pe + 1);
+         ee.hasEdge(Be, fe) && ee.removeEdge(Be, fe)
+       })), Ne.forEach((Me => {
+         let {
+           clusterId: Pe,
+           subgraph: Be,
+           bounds: fe,
+           removedNodes: Ee,
+           removedEdges: Ne
+         } = Me;
+ ... (47 more added lines; see GitHub link above)
```

#### 137. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L2787-L2794` → after: `L2220-L2239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R2220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L2220-L2239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L2220-L2239) · [Before (L2787-L2794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L2787-L2794)

```diff
-       return (Hx = function(xx) {
-         var Hx = function(xx, Hx) {
-           if ("object" !== Lx(xx) || null === xx) return xx;
-           var Ox = xx[Symbol.toPrimitive];
-           if (void 0 !== Ox) {
-             var rx = Ox.call(xx, Hx || "default");
-             if ("object" !== Lx(rx)) return rx;
-             throw new TypeError("@@toPrimitive must return a primitive value.")
+       let Be = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
+       var fe, Ee;
+       let Ne = !1 !== (null == Pe ? void 0 : Pe.useDynamic),
+         Qe = Ne && null != (fe = null == Be ? void 0 : Be.graph) ? fe : null,
+         Fe = Ne && null != (Ee = null == Be ? void 0 : Be.rawNodes) ? Ee : null;
+       Me("    makeSpaceForEdgeLabels", (() => function(ee) {
+         let Me = ee.graph();
+         Me.ranksep /= 2, ee.edges().forEach((Pe => {
+           var Be;
+           let fe = ee.edge(Pe);
+           fe.minlen *= 2, "c" !== (null != (Be = fe.labelpos) ? Be : "r").toLowerCase() && ("TB" === Me.rankdir || "BT" === Me.rankdir ? fe.width += fe.labeloffset : fe.height += fe.labeloffset)
+         }))
+       }(ee))), Me("    removeSelfEdges", (() => function(ee) {
+         ee.edges().forEach((Me => {
+           if (Me.v === Me.w) {
+             let Pe = ee.node(Me.v);
+ ... (4 more added lines; see GitHub link above)
```

#### 138. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L2796-L2844` → after: `L2241-L2402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R2241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L2241-L2402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L2241-L2402) · [Before (L2796-L2844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L2796-L2844)

```diff
-           return ("string" === Hx ? String : Number)(xx)
-         }(xx, "string");
-         return "symbol" === Lx(Hx) ? Hx : String(Hx)
-       }(Hx)) in xx ? Object.defineProperty(xx, Hx, {
-         value: Ox,
-         enumerable: !0,
-         configurable: !0,
-         writable: !0
-       }) : xx[Hx] = Ox, xx
-     }
-     var Zx = function(xx) {
-         return xx
-       },
-       gx = function(xx, Hx) {
-         return Object.keys(Hx).reduce((function(Ox, rx) {
-           return wx(wx({}, Ox), {}, Bx({}, rx, xx(rx, Hx[rx])))
- ... (33 more removed lines; see GitHub link above)
+         }))
+       }(ee))), Me("    acyclic", (() => iM(ee, Qe))), Me("    nestingGraph.run", (() => LM(ee))), Me("    rank", (() => lM(Te(ee)))), Me("    injectEdgeLabelProxies", (() => function(ee) {
+         ee.edges().forEach((Me => {
+           let Pe = ee.edge(Me);
+           if (Pe.width && Pe.height) {
+             let Pe = ee.node(Me.v),
+               Be = {
+                 rank: (ee.node(Me.w).rank - Pe.rank) / 2 + Pe.rank,
+                 e: Me
+               };
+             Ye(ee, "edge-proxy", Be, "_ep")
+           }
+         }))
+       }(ee))), Me("    removeEmptyRanks", (() => function(ee) {
+         let Me = ee.nodes().map((Me => ee.node(Me).rank)).filter((ee => void 0 !== ee)),
+           Pe = pe(Math.min, Me),
+ ... (146 more added lines; see GitHub link above)
```

#### 139. `bundles/bloxd.io/chunks/js/135.js` (Changed code · before: `L2847-L2862` → after: `L2440-L2448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13R2440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-723b341b43da1361d12e3020dfccf3d0f9c7988596be1a67190b7da71c544a13) · [After (L2440-L2448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/135.js#L2440-L2448) · [Before (L2847-L2862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/135.js#L2847-L2862)

```diff
-           return Jx
-         }
-       }(xx, Hx) || vx(xx, Hx) || function() {
-         throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
-     }
- 
-     function yx(xx) {
-       return function(xx) {
-         if (Array.isArray(xx)) return xH(xx)
-       }(xx) || function(xx) {
-         if ("undefined" !== typeof Symbol && null != xx[Symbol.iterator] || null != xx["@@iterator"]) return Array.from(xx)
-       }(xx) || vx(xx) || function() {
-         throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")
-       }()
-     }
+         }))
+       }(ee))), Me("    undoCoordinateSystem", (() => TM(ee))), Me("    translateGraph", (() => function(ee) {
+         let Me = Number.POSITIVE_INFINITY,
+           Pe = 0,
+           Be = Number.POSITIVE_INFINITY,
+           fe = 0,
+           Ee = ee.graph(),
+           Ne = Ee.marginx || 0,
+           Qe = Ee.marginy || 0;
```
