# Changed — Bundle Modifications Report (Part 039 / 118)

- **Updated at**: `2026-12-12T01:22 JST`
- **Part**: `39 / 118` (**316** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 038](part-038.md) · [Part 040 →](part-040.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/144.js` (u5xdw.1043d2f9 → bvbs3a.145410a6 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/144.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c)

#### 8. `bundles/preprod.bloxd.io/chunks/js/144.js` (Changed code · before: `L535-L652` → after: `L90-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3cR90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ecf53dc906339e9f8c565722cf0e6a252e27b1c3e90559623a40b5ee40de0f3c) · [After (L90-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/144.js#L90-L91) · [Before (L535-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/144.js#L535-L652)

```diff
-           return Object.defineProperty(Wr.prototype, "size", {
-             get: function() {
-               return this.__entries__.length
-             },
-             enumerable: !0,
-             configurable: !0
-           }), Wr.prototype.get = function(Wr) {
-             var or = rr(this.__entries__, Wr),
-               mr = this.__entries__[or];
-             return mr && mr[1]
-           }, Wr.prototype.set = function(Wr, or) {
-             var mr = rr(this.__entries__, Wr);
-             ~mr ? this.__entries__[mr][1] = or : this.__entries__.push([Wr, or])
-           }, Wr.prototype.delete = function(Wr) {
-             var or = this.__entries__,
-               mr = rr(or, Wr);
- ... (102 more removed lines; see GitHub link above)
+         })]
+       })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/145.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/145.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31)

#### 1. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L5-L16` → after: `L4-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/145.js#L4-L11) · [Before (L5-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/145.js#L5-L16)

```diff
-   39632: (rr, Wr) => {
-     var or = "anchor",
-       mr = [9875],
-       xr = "f13d",
-       Vr = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
-     Wr.d = {
-       prefix: "fas",
-       iconName: or,
-       icon: [576, 512, mr, xr, Vr]
-     }, Wr.g = Wr.d
-   },
-   9184: (rr, Wr) => {
+   9118: (xx, Ex, Hx) => {
+     function Kx(xx) {
+       return Kx = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(xx) {
+         return typeof xx
+       } : function(xx) {
+         return xx && "function" == typeof Symbol && xx.constructor === Symbol && xx !== Symbol.prototype ? "symbol" : typeof xx
+       }, Kx(xx)
+     }
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L20-L28` → after: `L448-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L448-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/145.js#L448-L449) · [Before (L20-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/145.js#L20-L28)

```diff
-     var or = "bolt",
-       mr = [9889, "zap"],
-       xr = "f0e7",
-       Vr = "M338.8-9.9c11.9 8.6 16.3 24.2 10.9 37.8L271.3 224 416 224c13.5 0 25.5 8.4 30.1 21.1s.7 26.9-9.6 35.5l-288 240c-11.3 9.4-27.4 9.9-39.3 1.3s-16.3-24.2-10.9-37.8L176.7 288 32 288c-13.5 0-25.5-8.4-30.1-21.1s-.7-26.9 9.6-35.5l288-240c11.3-9.4 27.4-9.9 39.3-1.3z";
-     Wr.definition = {
-       prefix: "fas",
-       iconName: or,
-       icon: [448, 512, mr, xr, Vr]
-     }, Wr.faBolt = Wr.definition, Wr.prefix = "fas", Wr.iconName = or, Wr.width = 448, Wr.height = 512, Wr.ligatures = mr, Wr.unicode = xr, Wr.svgPathData = Vr, Wr.aliases = mr
+     var Rx = ax;
+     Ex.default = Rx
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L30-L39` → after: `L451-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L451-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/145.js#L451-L457) · [Before (L30-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/145.js#L30-L39)

```diff
-   9276: (rr, Wr) => {
-     var or = "circle",
-       mr = [128308, 128309, 128992, 128993, 128994, 128995, 128996, 9679, 9898, 9899, 11044, 61708, 61915],
-       xr = "f111",
-       Vr = "M0 256a256 256 0 1 1 512 0 256 256 0 1 1 -512 0z";
-     Wr.d = {
-       prefix: "fas",
-       iconName: or,
-       icon: [512, 512, mr, xr, Vr]
-     }, Wr.g = Wr.d
+   9112: (xx, Ex, Hx) => {
+     var Kx;
+     Ex.e = void 0;
+     var rx = ((Kx = Hx(9118)) && Kx.__esModule ? Kx : {
+       default: Kx
+     }).default;
+     Ex.e = rx
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L41-L118` → after: `L459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/145.js#L459) · [Before (L41-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/145.js#L41-L118)

```diff
-   39639: (rr, Wr) => {
-     var or = "cloud",
-       mr = [9729],
-       xr = "f0c2",
-       Vr = "M0 336c0 79.5 64.5 144 144 144l304 0c70.7 0 128-57.3 128-128 0-51.6-30.5-96.1-74.5-116.3 6.7-13.1 10.5-28 10.5-43.7 0-53-43-96-96-96-17.7 0-34.2 4.8-48.4 13.1-24.1-45.8-72.2-77.1-127.6-77.1-79.5 0-144 64.5-144 144 0 8 .7 15.9 1.9 23.5-56.9 19.2-97.9 73.1-97.9 136.5z";
-     Wr.b = {
-       prefix: "fas",
-       iconName: or,
-       icon: [576, 512, mr, xr, Vr]
-     }, Wr.d = Wr.b
-   },
-   39642: (rr, Wr) => {
-     var or = "club",
-       mr = [9827],
-       xr = "f327",
-       Vr = "M380 160.1c2.6-10.2 4-21 4-32.1 0-70.7-57.3-128-128-128S128 57.3 128 128c0 11.1 1.4 21.8 4 32.1-1.3 0-2.7-.1-4-.1-70.7 0-128 57.3-128 128S57.3 416 128 416c38.2 0 72.5-16.8 96-43.3l0 75.3-32 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l128 0c17.7 0 32-14.3 32-32s-14.3-32-32-3 … [truncated]
- ... (62 more removed lines; see GitHub link above)
+   9132: (xx, Ex) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L121-L129` → after: `L462-L466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L462-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/145.js#L462-L466) · [Before (L121-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/145.js#L121-L129)

```diff
-     });
-     var or = "plus",
-       mr = [10133, 61543, "add"],
-       xr = "M256 64c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 160-160 0c-17.7 0-32 14.3-32 32s14.3 32 32 32l160 0 0 160c0 17.7 14.3 32 32 32s32-14.3 32-32l0-160 160 0c17.7 0 32-14.3 32-32s-14.3-32-32-32l-160 0 0-160z";
-     Wr.definition = {
-       prefix: "fas",
-       iconName: or,
-       icon: [448, 512, mr, "2b", xr]
-     }, Wr.faPlus = Wr.definition, Wr.prefix = "fas", Wr.iconName = or, Wr.width = 448, Wr.height = 512, Wr.ligatures = mr, Wr.unicode = "2b", Wr.svgPathData = xr, Wr.aliases = mr
+     }), Ex.capitalize = function(xx) {
+       return xx.charAt(0).toUpperCase() + xx.substr(1)
+     }, Ex.clamp = function(xx, Ex, Hx) {
+       return Math.min(Math.max(xx, Ex), Hx)
+     }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L131-L294` → after: `L468-L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L468-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/145.js#L468-L469) · [Before (L131-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/145.js#L131-L294)

```diff
-   10191: (rr, Wr) => {
-     var or = "snowflake",
-       mr = [10052, 10054],
-       xr = "f2dc",
-       Vr = "M288.2 0c0-17.7-14.3-32-32-32s-32 14.3-32 32l0 62.1-15-15c-9.4-9.4-24.6-9.4-33.9 0s-9.4 24.6 0 33.9l49 49 0 70.6-61.2-35.3-17.9-66.9c-3.4-12.8-16.6-20.4-29.4-17S95.3 98 98.7 110.8l5.5 20.5-53.7-31C35.2 91.5 15.6 96.7 6.8 112s-3.6 34.9 11.7 43.7l53.7 31-20.5 5.5c-12.8  … [truncated]
-     Wr.e = {
-       prefix: "fas",
-       iconName: or,
-       icon: [512, 512, mr, xr, Vr]
-     }, Wr.f = Wr.e
-   },
-   39662: (rr, Wr) => {
-     var or = "spade",
-       mr = [9824],
-       xr = "f2f4",
-       Vr = "M220.6 14.9C230.1 5.3 243 0 256.5 0s26.4 5.3 35.9 14.9L475 197.5c50 50 50 131 0 181s-131 50-181 0l-5.5-5.5 0 75 32 0c17.7 0 32 14.3 32 32s-14.3 32-32 32l-128 0c-17.7 0-32-14.3-32-32s14.3-32 32-32l32 0 0-75-5.5 5.5c-50 50-131 50-181 0s-50-131 0-181L220.6 14.9z";
- ... (148 more removed lines; see GitHub link above)
+   7367: (xx, Ex, Hx) => {
+     var Kx = Hx(7370);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L337-L338` → after: `L512-L513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L512-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/145.js#L512-L513) · [Before (L337-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/145.js#L337-L338)

```diff
-   7174: (rr, Wr, or) => {
-     rr.exports = or(7176)()
+   7360: (xx, Ex, Hx) => {
+     xx.exports = Hx(7367)()
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L340` → after: `L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/145.js#L515) · [Before (L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/145.js#L340)

```diff
-   7179: rr => {
+   7370: xx => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L343-L345` → after: `L518-L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L518-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/145.js#L518-L520) · [Before (L343-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/145.js#L343-L345)

```diff
-   40548: (rr, Wr, or) => {
-     or.d(Wr, {
-       e: () => Zr
+   9124: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       default: () => Ax
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L347-L353` → after: `L522-L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L522-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/145.js#L522-L691) · [Before (L347-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/145.js#L347-L353)

```diff
-     var mr = or(68);
-     const xr = mr.useLayoutEffect;
-     const Vr = function(rr) {
-       var Wr = (0, mr.useRef)(rr);
-       return xr((function() {
-         Wr.current = rr
-       })), Wr
+     var Kx = function() {
+         if ("undefined" !== typeof Map) return Map;
+ 
+         function xx(xx, Ex) {
+           var Hx = -1;
+           return xx.some((function(xx, Kx) {
+             return xx[0] === Ex && (Hx = Kx, !0)
+           })), Hx
+         }
+         return function() {
+           function Ex() {
+             this.__entries__ = []
+           }
+           return Object.defineProperty(Ex.prototype, "size", {
+             get: function() {
+               return this.__entries__.length
+ ... (154 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L355-L357` → after: `L693-L721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L693-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/145.js#L693-L721) · [Before (L355-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/145.js#L355-L357)

```diff
-     var Zr = function(rr) {
-       var Wr = Vr(rr);
-       (0, mr.useEffect)((function() {
+ 
+     function Sx(xx) {
+       return rx ? Yx(xx) ? function(xx) {
+         var Ex = xx.getBBox();
+         return dx(0, 0, Ex.width, Ex.height)
+       }(xx) : jx(xx) : hx
+     }
+ 
+     function dx(xx, Ex, Hx, Kx) {
+       return {
+         x: xx,
+         y: Ex,
+         width: Hx,
+         height: Kx
+       }
+     }
+ ... (13 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L359-L476` → after: `L723-L791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L723-L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/145.js#L723-L791) · [Before (L359-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/145.js#L359-L476)

```diff
-           var or;
-           if (null != Wr.current && (or = Wr.current(rr)), rr.defaultPrevented && (rr.returnValue = ""), "string" === typeof or) return rr.returnValue = or, or
-         };
-         return window.addEventListener("beforeunload", rr),
-           function() {
-             window.removeEventListener("beforeunload", rr)
-           }
-       }), [])
-     }
-   },
-   40458: rr => {
-     var Wr, or = "undefined" !== typeof window ? window.navigator.userAgent : "",
-       mr = /OS X/.test(or),
-       xr = /Opera/.test(or),
-       Vr = !/like Gecko/.test(or) && !xr,
-       Zr = rr.exports = {
- ... (102 more removed lines; see GitHub link above)
+           var Ex = xx.x,
+             Hx = xx.y,
+             Kx = xx.width,
+             rx = xx.height,
+             vx = "undefined" !== typeof DOMRectReadOnly ? DOMRectReadOnly : Object,
+             Bx = Object.create(vx.prototype);
+           return Tx(Bx, {
+             x: Ex,
+             y: Hx,
+             width: Kx,
+             height: rx,
+             top: Hx,
+             right: Ex + Kx,
+             bottom: rx + Hx,
+             left: Ex
+           }), Bx
+ ... (53 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/145.js` (Changed code · before: `L478-L482` → after: `L793-L799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31R793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-d7476da6586b056055a6853875ed9d984e24046896744443d986f4c09f586b31) · [After (L793-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/145.js#L793-L799) · [Before (L478-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/145.js#L478-L482)

```diff
-     for (Wr = 58; Wr < 65; ++Wr) Zr[Wr] = String.fromCharCode(Wr);
-     for (Wr = 48; Wr < 58; ++Wr) Zr[Wr] = Wr - 48 + "";
-     for (Wr = 65; Wr < 91; ++Wr) Zr[Wr] = String.fromCharCode(Wr);
-     for (Wr = 96; Wr < 106; ++Wr) Zr[Wr] = "<num-" + (Wr - 96) + ">";
-     for (Wr = 112; Wr < 136; ++Wr) Zr[Wr] = "F" + (Wr - 111)
+     ["observe", "unobserve", "disconnect"].forEach((function(xx) {
+       tx.prototype[xx] = function() {
+         var Ex;
+         return (Ex = Rx.get(this))[xx].apply(Ex, arguments)
+       }
+     }));
+     const Ax = "undefined" !== typeof vx.ResizeObserver ? vx.ResizeObserver : tx
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/146.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/146.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af)

#### 1. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L4-L5` → after: `L5-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L5-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/146.js#L5-L294) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/146.js#L4-L5)

```diff
-   7176: (rr, Wr, or) => {
-     var mr = or(7179);
+   39843: (xx, Ex) => {
+     var Hx = "anchor",
+       Kx = [9875],
+       rx = "f13d",
+       vx = "M288 64a32 32 0 1 0 0 64 32 32 0 1 0 0-64zM192 96c0-53 43-96 96-96s96 43 96 96c0 41.8-26.7 77.4-64 90.5l0 257.9c62.9-14.3 110.2-69.7 111.9-136.5l-16.1 14.1c-10 8.7-25.1 7.7-33.9-2.3s-7.7-25.1 2.3-33.9l64-56c9-7.9 22.6-7.9 31.6 0l64 56c10 8.7 11 23.9 2.3 33.9s-23.9 11- … [truncated]
+     Ex.d = {
+       prefix: "fas",
+       iconName: Hx,
+       icon: [576, 512, Kx, rx, vx]
+     }, Ex.h = Ex.d
+   },
+   9394: (xx, Ex) => {
+     Object.defineProperty(Ex, "__esModule", {
+       value: !0
+     });
+     var Hx = "bolt",
+ ... (274 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L48-L51` → after: `L337-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L337-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/146.js#L337-L340) · [Before (L48-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/146.js#L48-L51)

```diff
-   7174: (rr, Wr, or) => {
-     rr.exports = or(7176)()
-   },
-   7179: rr => {
+   7360: (xx, Ex, Hx) => {
+     xx.exports = Hx(7367)()
+   },
+   7370: xx => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L54-L539` → after: `L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/146.js#L343) · [Before (L54-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/146.js#L54-L539)

```diff
-   37069: (rr, Wr, or) => {
-     or.r(Wr), or.d(Wr, {
-       CreateCustomLobby: () => wr
-     });
-     or(37071);
-     var mr = or(6364),
-       xr = or(68),
-       Vr = or(2016),
-       Zr = or(1247),
-       dr = or.n(Zr),
-       Rr = or(5452),
-       gr = or(1270),
-       Xr = or(1343),
-       nr = or(2713),
-       Sr = or(1733),
-       Er = or(37077),
- ... (470 more removed lines; see GitHub link above)
+   40755: (xx, Ex, Hx) => {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L543-L564` → after: `L347-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L347-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/146.js#L347-L366) · [Before (L543-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/146.js#L543-L564)

```diff
-     var mr = or(1247),
-       xr = or.n(mr),
-       Vr = or(68),
-       Zr = or(6318),
-       dr = or(1425);
- 
-     function Rr(rr) {
-       let {
-         locked: Wr,
-         children: or
-       } = rr;
-       const mr = (0, Vr.useRef)(null),
-         Rr = (0, Zr.g)(mr, "y");
-       return (0, dr.jsx)("div", {
-         ref: mr,
-         className: xr()("CreateCustomLobbyBody", {
- ... (6 more removed lines; see GitHub link above)
+     var Kx = Hx(76);
+     const rx = Kx.useLayoutEffect;
+     const vx = function(xx) {
+       var Ex = (0, Kx.useRef)(xx);
+       return rx((function() {
+         Ex.current = xx
+       })), Ex
+     };
+     var Bx = function(xx) {
+       var Ex = vx(xx);
+       (0, Kx.useEffect)((function() {
+         var xx = function(xx) {
+           var Hx;
+           if (null != Ex.current && (Hx = Ex.current(xx)), xx.defaultPrevented && (xx.returnValue = ""), "string" === typeof Hx) return xx.returnValue = Hx, Hx
+         };
+         return window.addEventListener("beforeunload", xx),
+ ... (4 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/146.js` (Changed code · before: `L567-L766` → after: `L369-L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7afR369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f45008abfce3dfde279590575b9078ee898a2fdec0e04711456a07a97013f7af) · [After (L369-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/146.js#L369-L483) · [Before (L567-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/146.js#L567-L766)

```diff
-   37077: (rr, Wr, or) => {
-     or.d(Wr, {
-       c: () => Xr,
-       g: () => Sr
-     });
-     var mr = or(68),
-       xr = or(1604),
-       Vr = or(1329),
-       Zr = or(1743),
-       dr = or(5832),
-       Rr = or(7127),
-       gr = or(1425);
- 
-     function Xr(rr) {
-       let {
-         loading: Wr,
- ... (184 more removed lines; see GitHub link above)
+   40673: xx => {
+     var Ex, Hx = "undefined" !== typeof window ? window.navigator.userAgent : "",
+       Kx = /OS X/.test(Hx),
+       rx = /Opera/.test(Hx),
+       vx = !/like Gecko/.test(Hx) && !rx,
+       Bx = xx.exports = {
+         0: Kx ? "<menu>" : "<UNK>",
+         1: "<mouse 1>",
+         2: "<mouse 2>",
+         3: "<break>",
+         4: "<mouse 3>",
+         5: "<mouse 4>",
+         6: "<mouse 5>",
+         8: "<backspace>",
+         9: "<tab>",
+         12: "<clear>",
+ ... (99 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/147.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/147.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39)

#### 1. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L4-L5` → after: `L4-L5`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/147.js#L4-L5) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/147.js#L4-L5)

```diff
-   7176: (rr, Wr, or) => {
-     var mr = or(7179);
+   7367: (xx, Ex, Hx) => {
+     var Kx = Hx(7370);
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L48-L49` → after: `L48-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L48-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/147.js#L48-L49) · [Before (L48-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/147.js#L48-L49)

```diff
-   7174: (rr, Wr, or) => {
-     rr.exports = or(7176)()
+   7360: (xx, Ex, Hx) => {
+     xx.exports = Hx(7367)()
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L51` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/147.js#L51) · [Before (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/147.js#L51)

```diff
-   7179: rr => {
+   7370: xx => {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L54` → after: `L54-L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L54-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/147.js#L54-L541) · [Before (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/147.js#L54)

```diff
-   37077: (rr, Wr, or) => {
+   37166: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       CreateCustomLobby: () => Xx
+     });
+     var Kx = Hx(1475),
+       rx = (Hx(37169), Hx(6524)),
+       vx = Hx(76),
+       Bx = Hx(2105),
+       ox = Hx(1311),
+       fx = Hx.n(ox),
+       cx = Hx(5038),
+       Tx = Hx(1331),
+       px = Hx(1404),
+       hx = Hx(2837),
+       Px = Hx(1772),
+       Zx = Hx(37176),
+ ... (472 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L56-L57` → after: `L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/147.js#L543) · [Before (L56-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/147.js#L56-L57)

```diff
-       c: () => Xr,
-       g: () => Sr
+       e: () => fx
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L59-L65` → after: `L545-L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L545-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/147.js#L545-L582) · [Before (L59-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/147.js#L59-L65)

```diff
-     var mr = or(68),
-       xr = or(1604),
-       Vr = or(1329),
-       Zr = or(1743),
-       dr = or(5832),
-       Rr = or(7127),
-       gr = or(1425);
+     var Kx = Hx(1311),
+       rx = Hx.n(Kx),
+       vx = Hx(76),
+       Bx = Hx(6476),
+       ox = Hx(1482);
+ 
+     function fx(xx) {
+       let {
+         locked: Ex,
+         children: Hx
+       } = xx;
+       const Kx = (0, vx.useRef)(null),
+         fx = (0, Bx.h)(Kx, "y");
+       return (0, ox.jsx)("div", {
+         ref: Kx,
+         className: rx()("CreateCustomLobbyBody", {
+ ... (22 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L77` → after: `L594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/147.js#L594) · [Before (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/147.js#L77)

```diff
-       } = (0, Vr.v)();
+       } = (0, vx.J)();
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L83` → after: `L600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/147.js#L600) · [Before (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/147.js#L83)

```diff
-         }), !Wr && or.map((rr => (0, gr.jsx)(dr.e, {
+         }), !Ex && Hx.map((xx => (0, px.jsx)(ox.d, {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L112` → after: `L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/147.js#L629) · [Before (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/147.js#L112)

```diff
-       } = (0, Vr.v)(), [dr, nr] = (0, mr.useState)(null);
+       } = (0, vx.J)(), [ox, Px] = (0, Kx.useState)(null);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L116-L117` → after: `L633-L635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L633-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/147.js#L633-L635) · [Before (L116-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/147.js#L116-L117)

```diff
-           children: [(0, gr.jsx)("h1", {
-             className: "SchematicPopupTitle",
+           children: [(0, px.jsx)(Tx.e, {
+             role: "heading",
+             "aria-level": 1,
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L119-L131` → after: `L637-L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L637-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/147.js#L637-L653) · [Before (L119-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/147.js#L119-L131)

```diff
-           }), (0, gr.jsx)("h2", {
-             className: "SchematicPopupSubtitle",
-             children: Zr("worldBuilder:clickSchematicForOptions")
-           }), (0, gr.jsx)("div", {
-             className: "SchematicPopupSchematicListContainer",
-             children: (0, gr.jsx)(Xr, {
-               loading: !1,
-               schematics: Wr,
-               onSchematicPicked: rr => {
-                 nr(rr)
-               },
-               disableAutoExport: !1
-             })
+           }), (0, px.jsxs)("div", {
+             className: "SchematicPopupBody",
+             children: [(0, px.jsx)("h2", {
+               className: "SchematicPopupSubtitle",
+               children: Bx("worldBuilder:clickSchematicForOptions")
+             }), (0, px.jsx)(cx.b, {
+               level: 2,
+               className: "SchematicPopupSchematicListContainer",
+               children: (0, px.jsx)(hx, {
+                 loading: !1,
+                 schematics: Ex,
+                 onSchematicPicked: xx => {
+                   Px(xx)
+                 },
+                 disableAutoExport: !1
+               })
+ ... (1 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L133` → after: `L655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/147.js#L655) · [Before (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/147.js#L133)

```diff
-         }), null !== dr && (0, gr.jsx)(Rr.h, {
+         }), null !== ox && (0, px.jsx)(fx.g, {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L164-L166` → after: `L686-L689`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L686-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/147.js#L686-L689) · [Before (L164-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/147.js#L164-L166)

```diff
-   53606: (rr, Wr, or) => {
-     or.r(Wr), or.d(Wr, {
-       runClientGameMessage: () => wr
+   37183: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => Tx,
+       g: () => px
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L168-L173` → after: `L691-L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L691-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/147.js#L691-L692) · [Before (L168-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/147.js#L168-L173)

```diff
-     var mr = or(3085),
-       xr = or(3132),
-       Vr = or(1587),
-       Zr = or(37077),
-       dr = or(7172),
-       Rr = or(1247),
+     var Kx = Hx(1475),
+       rx = (Hx(76), Hx(1311)),
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L175-L181` → after: `L694-L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L694-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/147.js#L694-L697) · [Before (L175-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/147.js#L175-L181)

```diff
-       Xr = or(68),
-       nr = or(1604),
-       Sr = or(1733),
-       Er = or(423),
-       Br = or(1329),
-       Nr = or(1644),
-       Ur = or(1425);
+       Bx = Hx(6524),
+       ox = Hx(452),
+       fx = Hx(1391),
+       cx = Hx(1482);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L185` → after: `L701-L704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L701-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/147.js#L701-L704) · [Before (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/147.js#L185)

```diff
-         onFilePicked: Wr
+         value: Ex,
+         onChange: Hx,
+         showAll: rx,
+         disabled: Tx = !1
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L189-L198` → after: `L708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/147.js#L708) · [Before (L189-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/147.js#L189-L198)

```diff
-       } = (0, Br.v)(), [mr, xr] = (0, Xr.useState)(null), {
-         getRootProps: Vr,
-         getInputProps: Zr,
-         isDragActive: Rr
-       } = (0, dr.e)({
-         onDrop: rr => {
-           rr.length > 0 && xr(rr[0])
-         },
-         useFsAccessApi: !1
-       }), nr = mr && mr.size > 1024 * Er.Yc;
+       } = (0, fx.J)();
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L200-L242` → after: `L710-L732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L710-L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/147.js#L710-L732) · [Before (L200-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/147.js#L200-L242)

```diff
-         className: "SchematicUploadContainer",
-         children: [(0, Ur.jsxs)("div", {
-           ...Vr({
-             className: gr()("SchematicUpload", {
-               ActiveDrag: Rr
-             })
-           }),
-           children: [(0, Ur.jsx)("input", {
-             ...Zr({
-               accept: ".bloxdschem"
-             })
-           }), !Rr && mr ? (0, Ur.jsxs)(Ur.Fragment, {
-             children: [(0, Ur.jsx)("div", {
-               className: gr()("SchematicUploadIcon", "Active", {
-                 TooBig: nr
-               }),
- ... (27 more removed lines; see GitHub link above)
+         className: vx()("BloxdForm GamemodeForm", {
+           BasicOptions: !rx
+         }),
+         children: [(0, cx.jsx)("div", {
+           className: "SectionTitle",
+           children: px("classic:defaultGamemode")
+         }), (0, cx.jsx)(Kx.b, {
+           level: 2,
+           className: "SectionBody",
+           children: Bx.H.map((xx => rx || (0, Bx.B)(xx) ? (0, cx.jsx)("button", {
+             type: "button",
+             className: vx()("WorldGamemode", {
+               Selected: Ex === xx
+             }),
+             disabled: Tx,
+             onClick: () => {
+ ... (7 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L249-L252` → after: `L739-L744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L739-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/147.js#L739-L744) · [Before (L249-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/147.js#L249-L252)

```diff
-         ownedSchematics: Wr,
-         onClose: or,
-         onChosenPreset: mr,
-         onChosenFile: xr
+         mapTypes: Ex,
+         value: Hx,
+         onChange: rx,
+         showAll: Tx,
+         disabled: px = !1,
+         children: hx
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L256-L269` → after: `L748-L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L748-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/147.js#L748-L766) · [Before (L256-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/147.js#L256-L269)

```diff
-       } = (0, Br.v)();
-       return (0, Ur.jsxs)(Ur.Fragment, {
-         children: [(0, Ur.jsx)("h1", {
-           className: "SchematicPopupTitle",
-           children: Vr("worldBuilder:loadSchematic")
-         }), (0, Ur.jsx)("h2", {
-           className: "SchematicPopupSubtitle",
-           children: Vr("worldBuilder:chooseOneOfYourSchematics")
-         }), (0, Ur.jsx)("div", {
-           className: "SchematicPopupSchematicListContainer",
-           children: (0, Ur.jsx)(Zr.c, {
-             schematics: Wr,
-             onSchematicPicked: rr => {
-               mr(rr.schematicId), or()
+       } = (0, fx.J)();
+       return (0, cx.jsxs)("div", {
+         className: vx()("BloxdForm MapTypeForm", {
+           BasicOptions: !Tx
+         }),
+         children: [(0, cx.jsx)("div", {
+           className: "SectionTitle",
+           children: Px("customLobby:mapType")
+         }), (0, cx.jsx)(Kx.b, {
+           level: 2,
+           className: "SectionBody",
+           children: Ex.map((xx => Tx || (0, Bx.C)(xx) ? (0, cx.jsx)("button", {
+             type: "button",
+             className: vx()("MapType", {
+               Selected: Hx === xx
+             }),
+ ... (3 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L271-L287` → after: `L768-L773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L768-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/147.js#L768-L773) · [Before (L271-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/147.js#L271-L287)

```diff
-             loading: !1,
-             disableAutoExport: !0
-           })
-         }), (0, Ur.jsx)("h2", {
-           className: "SchematicPopupSubtitle",
-           children: Vr("worldBuilder:uploadNewSchematic")
-         }), (0, Ur.jsx)(zr, {
-           onFilePicked: async rr => {
-             try {
-               await xr(rr)
-             } catch (Wr) {
-               console.warn("Schematic upload failed", Wr)
-             } finally {
-               or()
-             }
-           }
- ... (1 more removed lines; see GitHub link above)
+             style: {
+               "--background-image": `url(${ox.h[xx]})`
+             },
+             children: ox.g[xx]
+           }, xx) : null))
+         }), hx]
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/147.js` (Changed code · before: `L290-L595` → after: `L776-L777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39R776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5626c8d71e23a5d4bf1b164f242480391966d00f43988feaee8e9c2eac3c6e39) · [After (L776-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/147.js#L776-L777) · [Before (L290-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/147.js#L290-L595)

```diff
-     var pr = or(7127),
-       Kr = or(2016),
-       Lr = or(6137),
-       lr = or(400);
- 
-     function Qr(rr) {
-       var Wr;
-       let {
-         ownedSchematics: or,
-         onClose: mr,
-         onChosenEdit: xr,
-         onChosenNew: Vr,
-         onChosenDownload: dr
-       } = rr;
-       const {
-         t: Rr
- ... (290 more removed lines; see GitHub link above)
+   },
+   37169: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/148.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/148.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/148.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/148.js#L2)

```diff
- export const ids = [148, 149];
+ export const ids = [148];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L4` → after: `L4-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L4-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/148.js#L4-L54) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/148.js#L4)

```diff
-   7195: (rr, Wr, or) => {
+   7367: (xx, Ex, Hx) => {
+     var Kx = Hx(7370);
+ 
+     function rx() {}
+ 
+     function vx() {}
+     vx.resetWarningCache = rx, xx.exports = function() {
+       function xx(xx, Ex, Hx, rx, vx, Bx) {
+         if (Bx !== Kx) {
+           var ox = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
+           throw ox.name = "Invariant Violation", ox
+         }
+       }
+ 
+       function Ex() {
+         return xx
+ ... (35 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L6-L7` → after: `L56-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L56-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/148.js#L56-L57) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/148.js#L6-L7)

```diff
-       c: () => Zr,
-       d: () => Vr
+       b: () => hx,
+       c: () => Zx
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L9-L27` → after: `L59-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L59-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/148.js#L59-L168) · [Before (L9-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/148.js#L9-L27)

```diff
-     var mr = or(1343),
-       xr = or(1793);
-     async function Vr(rr, Wr) {
-       try {
-         return await xr.e.getGame(rr, Wr, !0)
-       } catch (or) {
-         if ((0, xr.g)(or)) throw or;
-         return console.error("Failed to get game, asking again", or), await xr.e.getGame(rr, Wr, !0)
-       }
-     }
-     async function Zr(rr) {
-       const Wr = await fetch(`${mr.clientSideServerUrls.s3Url}/${rr}`, {
-         headers: {
-           Accept: "application/json"
-         }
-       });
- ... (3 more removed lines; see GitHub link above)
+     var Kx = Hx(76),
+       rx = Hx(1662),
+       vx = Hx(1391),
+       Bx = Hx(1781),
+       ox = Hx(5980),
+       fx = Hx(7298),
+       cx = Hx(1475),
+       Tx = Hx(1505),
+       px = Hx(1482);
+ 
+     function hx(xx) {
+       let {
+         loading: Ex,
+         schematics: Hx,
+         onSchematicPicked: Kx,
+         selectedSchematicIdList: rx = [],
+ ... (94 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L30-L36` → after: `L171-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L171-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/148.js#L171-L173) · [Before (L30-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/148.js#L30-L36)

```diff
-   11565: (rr, Wr, or) => {
-     or.d(Wr, {
-       c: () => Sr,
-       d: () => Rr,
-       e: () => gr,
-       h: () => nr,
-       j: () => Er
+   53801: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       runClientGameMessage: () => Xx
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L38-L41` → after: `L175-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L175-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/148.js#L175-L190) · [Before (L38-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/148.js#L38-L41)

```diff
-     var mr = or(684),
-       xr = or(1374),
-       Vr = or(2132);
-     const Zr = 5e3;
+     var Kx = Hx(3181),
+       rx = Hx(3216),
+       vx = Hx(1646),
+       Bx = Hx(37176),
+       ox = Hx(7351),
+       fx = Hx(1311),
+       cx = Hx.n(fx),
+       Tx = Hx(76),
+       px = Hx(1662),
+       hx = Hx(1772),
+       Px = Hx(468),
+       Zx = Hx(1391),
+       jx = Hx(1700),
+       Yx = Hx(1475),
+       Sx = Hx(1505),
+       dx = Hx(1482);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L44-L45` → after: `L193-L463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L193-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/148.js#L193-L463) · [Before (L44-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/148.js#L44-L45)

```diff
-       return rr.code !== mr.m.REQUEST_TO_MATCHMAKING || !0 === rr.debugResult.uW ? null : void 0 !== rr.debugResult.error ? (0, Vr.d)(rr.debugResult.error) ? "unreachable" : null : rr.message === mr.n || rr.message === mr.l ? "noServer" : null
-     }
+       let {
+         onFilePicked: Ex
+       } = xx;
+       const {
+         t: Hx
+       } = (0, Zx.J)(), [Kx, rx] = (0, Tx.useState)(null), {
+         getRootProps: vx,
+         getInputProps: Bx,
+         isDragActive: fx
+       } = (0, ox.d)({
+         onDrop: xx => {
+           xx.length > 0 && rx(xx[0])
+         },
+         useFsAccessApi: !1
+       }), px = Kx && Kx.size > 1024 * Px.id;
+       return (0, dx.jsxs)("div", {
+ ... (255 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L48-L93` → after: `L466-L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L466-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/148.js#L466-L521) · [Before (L48-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/148.js#L48-L93)

```diff
-       return xr.b.errorWithCode(rr, mr.m.REQUEST_TO_MATCHMAKING, {
-         severity: "low",
-         ...void 0 !== Wr && Number.isFinite(Wr) ? {
-           retryAfterMs: Wr
-         } : {}
-       })
-     }
- 
-     function gr(rr) {
-       return xr.b.errorWithCode(String(rr), mr.m.REQUEST_TO_MATCHMAKING, {
-         error: rr,
-         severity: "medium"
-       })
-     }
-     const Xr = new WeakSet;
- 
- ... (30 more removed lines; see GitHub link above)
+       if ("devDownloadJson" !== xx) ! function(xx, Ex) {
+         const Hx = nx.clientSideServerUrls.getHttpUrlFromWebSocketUrl((0, vx.c)().websocketUrl);
+         let ox = !1;
+         const fx = async (xx, Ex) => {
+           if (ox) return;
+           ox = !0;
+           const {
+             gameNameWithVariation: Kx,
+             lobbyName: Bx
+           } = (0, vx.c)(), fx = {
+             gameNameWithVariation: Kx,
+             lobbyName: Bx
+           };
+           return await (0, Fx.postJsonWithMetricsCookiesAndJsonResponse)(`${Hx}/schematic/${xx}`, rx.m[xx].toBuffer({
+             ...fx,
+             ...Ex
+ ... (40 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L95-L121` → after: `L523-L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L523-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/148.js#L523-L556) · [Before (L95-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/148.js#L95-L121)

```diff
-           }(or, this.joinSignal) ? "again" : "left")
-       }
-       placed() {
-         this.shownWaiting && this.onWaiting(!1)
-       }
-     }
-     async function Er(rr, Wr, or) {
-       let mr = rr,
-         Vr = !1;
-       for (;;) {
-         var Rr;
-         if (!mr.result.isError()) return or.placed(), mr;
-         const rr = mr.result.asError(),
-           {
-             retryAfterMs: gr,
-             ...Xr
- ... (11 more removed lines; see GitHub link above)
+           },
+           onClose: () => {
+             fx("cancel", {})
+           },
+           onChosenEdit: (xx, Ex, Hx, Kx) => {
+             fx("save-to-profile", {
+               schematicId: xx,
+               name: Ex,
+               description: Hx,
+               includeLobbyCode: Kx
+             })
+           },
+           onChosenNew: (xx, Ex, Hx) => {
+             fx("save-to-profile", {
+               schematicId: null,
+               name: xx,
+ ... (18 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L123-L124` → after: `L558-L584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L558-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/148.js#L558-L584) · [Before (L123-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/148.js#L123-L124)

```diff
-             at: mr.at,
-             askedAt: mr.askedAt
+             middleScreenPopupClassName: "SchematicPopup",
+             onClose: rx,
+             unlockPointerKey: "schematicLoaderPopup"
+           })
+         }({
+           ownedSchematics: Ex,
+           onChosenFile: async xx => {
+             const Ex = Kx.Rp.from(await xx.arrayBuffer()),
+               {
+                 gameNameWithVariation: Bx,
+                 lobbyName: ox
+               } = (0, vx.c)();
+             await (0, Fx.postBinaryWithMetricsCookiesAndCustomResponse)(`${Hx}/schematic/upload-schematic`, rx.m["upload-schematic"].toBuffer({
+               gameNameWithVariation: Bx,
+               lobbyName: ox,
+               schematic: Ex
+ ... (11 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L126-L217` → after: `L586-L591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L586-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/148.js#L586-L591) · [Before (L126-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/148.js#L126-L217)

```diff
-         }
-         Vr ||= null !== nr, mr = await Wr("unreachable" === nr)
-       }
-     }
-   },
-   42300: (rr, Wr, or) => {
-     or.r(Wr), or.d(Wr, {
-       gamePackSource: () => xr
-     });
-     var mr = or(7195);
- 
-     function xr(rr) {
-       return {
-         packKey: async Wr => (await (0, mr.d)(rr, Wr)).customTexturePackKey,
-         fetchPack: mr.c
-       }
- ... (76 more removed lines; see GitHub link above)
+         });
+         else if ("Plugin|WorldBuilder|ListSchematics" === xx)(0, Bx.c)({
+           ownedSchematics: Array.isArray(Ex) ? Ex : Ex.schematics,
+           currentWorldSchematicId: Array.isArray(Ex) ? null : Ex.currentWorldSchematicId,
+           onClose: () => {
+             fx("cancel", {})
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/148.js` (Changed code · before: `L219-L246` → after: `L593-L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30dR593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1a3bb85ef23595aa0eee0d3c8fe96ee48c5d7471bb45fcdb4c75cf918d88c30d) · [After (L593-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/148.js#L593-L611) · [Before (L219-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/148.js#L219-L246)

```diff
-           return {
-             result: gr,
-             at: performance.now(),
-             askedAt: Zr
-           }
-         }, Zr = new Rr.c((new AbortController).signal, (() => {})), gr = await (0, Rr.j)(await xr(!1), xr, Zr);
-         if (!gr.result.isError()) return gr.result.getValue();
-         const Xr = gr.result.asError(),
-           {
-             error: nr
-           } = Xr.debugResult;
-         if (nr instanceof Error) throw nr;
-         if (void 0 !== nr) throw new Error(Xr.message);
-         throw new Error(`matchmaking refused: ${Xr.message}`)
-       }(Xr, Wr, rr), Br = performance.now(), Nr = xr.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(nr.gameServerHost);
-       if (Nr.isError()) throw new Error(`no socket URL for ${nr.gameServerHost}: ${Nr.asError().message}`);
- ... (12 more removed lines; see GitHub link above)
+         });
+         else if ("Plugin|WorldBuilder|ExportWorld" === xx) {
+           var cx;
+           const xx = null !== (cx = Ex.schematic) && void 0 !== cx ? cx : Ex;
+           (0, ax.j)({
+             schematic: xx,
+             inSourceWorld: xx.schematicId === Ex.currentWorldSchematicId,
+             presetGameCategory: (0, Dx.j)(),
+             onClose: () => {
+               fx("cancel", {})
+             }
+           })
+         } else console.error(`Unknown plugin message type ${xx}`)
+       }(xx, Ex);
+       else {
+         const xx = JSON.stringify(Ex.data, null, 2);
+ ... (3 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/149.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/149.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/149.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/149.js#L2)

```diff
- export const ids = [149];
+ export const ids = [149, 150];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/149.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/149.js#L4)

```diff
-   7195: (rr, Wr, or) => {
+   7379: (xx, Ex, Hx) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L6-L10` → after: `L6-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/149.js#L6-L10) · [Before (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/149.js#L6-L10)

```diff
-       c: () => Zr,
-       d: () => Vr
-     });
-     var mr = or(1343),
-       xr = or(1793);
+       d: () => Bx,
+       e: () => vx
+     });
+     var Kx = Hx(1404),
+       rx = Hx(1834);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L13` → after: `L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/149.js#L13) · [Before (L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/149.js#L13)

```diff
-         return await xr.e.getGame(rr, Wr, !0)
+         return await rx.d.getGame(xx, Ex, !0)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L15-L16` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/149.js#L15-L16) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/149.js#L15-L16)

```diff
-         if ((0, xr.g)(or)) throw or;
-         return console.error("Failed to get game, asking again", or), await xr.e.getGame(rr, Wr, !0)
+         if ((0, rx.h)(Hx)) throw Hx;
+         return console.error("Failed to get game, asking again", Hx), await rx.d.getGame(xx, Ex, !0)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L20` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/149.js#L20) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/149.js#L20)

```diff
-       const Wr = await fetch(`${mr.clientSideServerUrls.s3Url}/${rr}`, {
+       const Ex = await fetch(`${Kx.clientSideServerUrls.s3Url}/${xx}`, {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L26` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/149.js#L26) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/149.js#L26)

```diff
-       if (!Wr.ok) throw new Error(`Failed to download the texture pack (${Wr.status})`);
+       if (!Ex.ok) throw new Error(`Failed to download the texture pack (${Ex.status})`);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L30` → after: `L30-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L30-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/149.js#L30-L131) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/149.js#L30)

```diff
-   42300: (rr, Wr, or) => {
+   11733: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       e: () => hx,
+       f: () => fx,
+       g: () => cx,
+       j: () => px,
+       m: () => Px
+     });
+     var Kx = Hx(727),
+       rx = Hx(1432),
+       vx = Hx(2218);
+     const Bx = 5e3;
+ 
+     function ox(xx) {
+       return xx.code !== Kx.q.REQUEST_TO_MATCHMAKING || !0 === xx.debugResult.SK ? null : void 0 !== xx.debugResult.error ? (0, vx.c)(xx.debugResult.error) ? "unreachable" : null : xx.message === Kx.t || xx.message === Kx.m ? "noServer" : null
+     }
+ ... (86 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L34` → after: `L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/149.js#L135) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/149.js#L34)

```diff
-     var mr = or(7195);
+     var Kx = Hx(7379);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/149.js` (Changed code · before: `L38-L39` → after: `L139-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-a727bd4202a864ec01437330035d530f14c47fa6fd46ddc2ab2de9a44c5ad5c6) · [After (L139-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/149.js#L139-L246) · [Before (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/149.js#L38-L39)

```diff
-         packKey: async Wr => (await (0, mr.d)(rr, Wr)).customTexturePackKey,
-         fetchPack: mr.c
+         packKey: async Ex => (await (0, Kx.e)(xx, Ex)).customTexturePackKey,
+         fetchPack: Kx.d
+       }
+     }
+   },
+   54384: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       fetchGuestContext: () => Zx,
+       guestJoinTarget: () => ax,
+       guestJoinWithPack: () => Yx,
+       guestPackForGame: () => jx,
+       invalidateGuestTrafficCode: () => ux
+     });
+     var Kx = Hx(1432),
+       rx = Hx(1404),
+       vx = Hx(1834),
+ ... (92 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/150.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/150.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/150.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/150.js#L4)

```diff
-   7218: (rr, Wr, or) => {
+   7379: (xx, Ex, Hx) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/150.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/150.js#L6-L7)

```diff
-       c: () => Xr,
-       d: () => gr
+       d: () => Bx,
+       e: () => vx
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L9-L17` → after: `L9-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L9-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/150.js#L9-L17) · [Before (L9-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/150.js#L9-L17)

```diff
-     var mr = or(68),
-       xr = or(1733),
-       Vr = or(1329),
-       Zr = or(103),
-       dr = or(5465),
-       Rr = or(1425);
- 
-     function gr() {
-       return !(0, Zr.isMobile)()
+     var Kx = Hx(1404),
+       rx = Hx(1834);
+     async function vx(xx, Ex) {
+       try {
+         return await rx.d.getGame(xx, Ex, !0)
+       } catch (Hx) {
+         if ((0, rx.h)(Hx)) throw Hx;
+         return console.error("Failed to get game, asking again", Hx), await rx.d.getGame(xx, Ex, !0)
+       }
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/150.js` (Changed code · before: `L198-L212` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2cR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-9e652ff6bd666cbf8d757fe1f90b4ef44bb44c7611401d52c60c3099d4641a2c) · [After (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/150.js#L38-L39) · [Before (L198-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/150.js#L198-L212)

```diff
-         loading: or,
-         error: Vr,
-         setError: Zr,
-         onFiles: async function(or) {
-           if (!dr.current) {
-             dr.current = !0, xr(!0), Zr(null);
-             try {
-               await rr(await (0, Xr.e)(or))
-             } catch (mr) {
-               mr instanceof nr.b ? Zr((0, Sr.i)(Wr, mr.translationKey, mr.params)) : (console.error("Failed to load the shader pack", mr), Zr(Wr("shaderPack:unexpectedError")))
-             } finally {
-               dr.current = !1, xr(!1)
-             }
-           }
-         }
+         packKey: async Ex => (await (0, Kx.e)(xx, Ex)).customTexturePackKey,
+         fetchPack: Kx.d
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/151.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/151.js` (31 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L5-L30` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/151.js#L4-L7) · [Before (L5-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/151.js#L5-L30)

```diff
-   8640: (rr, Wr, or) => {
-     or.r(Wr), or.d(Wr, {
-       Graph: () => vr,
-       debug: () => ko,
-       default: () => co,
-       graphlib: () => Vr,
-       layout: () => Bo,
-       util: () => ho,
-       version: () => VW
-     });
-     var mr = Object.defineProperty,
-       xr = (rr, Wr, or) => ((rr, Wr, or) => Wr in rr ? mr(rr, Wr, {
-         enumerable: !0,
-         configurable: !0,
-         writable: !0,
-         value: or
- ... (10 more removed lines; see GitHub link above)
+   7402: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       e: () => Tx,
+       i: () => cx
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L32-L246` → after: `L9-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L9-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/151.js#L9-L14) · [Before (L32-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/151.js#L32-L246)

```diff
-     var Zr = Object.defineProperty,
-       dr = (rr, Wr) => {
-         for (var or in Wr) Zr(rr, or, {
-           get: Wr[or],
-           enumerable: !0
-         })
-       },
-       Rr = class {
-         constructor(rr) {
-           this._isDirected = !0, this._isMultigraph = !1, this._isCompound = !1, this._nodes = {}, this._in = {}, this._preds = {}, this._out = {}, this._sucs = {}, this._edgeObjs = {}, this._edgeLabels = {}, this._nodeCount = 0, this._edgeCount = 0, this._defaultNodeLabelFn = () … [truncated]
-         }
-         isDirected() {
-           return this._isDirected
-         }
-         isMultigraph() {
-           return this._isMultigraph
- ... (199 more removed lines; see GitHub link above)
+     var Kx = Hx(76),
+       rx = Hx(1772),
+       vx = Hx(1391),
+       Bx = Hx(113),
+       ox = Hx(5569),
+       fx = Hx(1482);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L248-L263` → after: `L16-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/151.js#L16-L17) · [Before (L248-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/151.js#L248-L263)

```diff
-     function Xr(rr, Wr) {
-       void 0 !== rr[Wr] && !--rr[Wr] && delete rr[Wr]
-     }
- 
-     function nr(rr, Wr, or, mr) {
-       let xr = "" + Wr,
-         Vr = "" + or;
-       if (!rr && xr > Vr) {
-         let rr = xr;
-         xr = Vr, Vr = rr
-       }
-       return xr + "\x01" + Vr + "\x01" + (void 0 === mr ? "\0" : mr)
-     }
- 
-     function Sr(rr, Wr) {
-       return nr(rr, Wr.v, Wr.w, Wr.name)
+     function cx() {
+       return !(0, Bx.isMobile)()
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L267-L368` → after: `L21-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L21-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/151.js#L21-L39) · [Before (L267-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/151.js#L267-L368)

```diff
-       let Wr = {
-           options: {
-             directed: rr.isDirected(),
-             multigraph: rr.isMultigraph(),
-             compound: rr.isCompound()
-           },
-           nodes: Br(rr),
-           edges: Nr(rr)
-         },
-         or = rr.graph();
-       return void 0 !== or && (Wr.value = structuredClone(or)), Wr
-     }
- 
-     function Br(rr) {
-       return rr.nodes().map((Wr => {
-         let or = rr.node(Wr),
- ... (86 more removed lines; see GitHub link above)
+       let {
+         disabled: Ex,
+         openFolderPicker: Hx,
+         onFiles: Bx
+       } = xx;
+       const {
+         t: Tx
+       } = (0, vx.J)(), px = (0, Kx.useRef)(null);
+       return (0, fx.jsxs)("div", {
+         className: "PackPickButtons",
+         "data-pad-mouse-only": !0,
+         children: [(0, fx.jsx)("input", {
+           ref: px,
+           type: "file",
+           accept: ".zip,application/zip",
+           hidden: !0,
+ ... (3 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L370-L377` → after: `L41-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L41-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/151.js#L41-L51) · [Before (L370-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/151.js#L370-L377)

```diff
-         }));
-         let Xr = dr.length;
-         for (let nr = 1; nr < Xr && (xr = !1, Zr++, gr(), xr); nr++);
-         if (Zr === Xr - 1 && (xr = !1, gr(), xr)) throw new Error("The graph contains a negative weight cycle");
-         return Vr
-       }(rr, String(Wr), or || Dr, mr || function(Wr) {
-         var or;
-         return null != (or = rr.outEdges(Wr)) ? or : []
+         }), cx() && (0, fx.jsx)(rx.f, {
+           disabled: Ex,
+           onClick: Hx,
+           children: Tx("general:chooseFolder")
+         }), (0, fx.jsx)(rx.f, {
+           disabled: Ex,
+           onClick: () => {
+             (0, ox.e)(px.current)
+           },
+           children: Tx("general:chooseZip")
+         })]
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L382-L490` → after: `L73-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L73-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/151.js#L73-L102) · [Before (L382-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/151.js#L382-L490)

```diff
-       let Wr, or = {},
-         mr = [];
- 
-       function xr(mr) {
-         var Vr, Zr;
-         mr in or || (or[mr] = !0, Wr.push(mr), null == (Vr = rr.successors(mr)) || Vr.forEach(xr), null == (Zr = rr.predecessors(mr)) || Zr.forEach(xr))
-       }
-       return rr.nodes().forEach((function(rr) {
-         Wr = [], xr(rr), Wr.length && mr.push(Wr)
-       })), mr
-     }
-     var Lr = class {
-         constructor() {
-           this._arr = [], this._keyIndices = {}
-         }
-         size() {
- ... (93 more removed lines; see GitHub link above)
+       let {
+         diagnostics: Ex,
+         more: Hx = 0,
+         t: Kx
+       } = xx;
+       return (0, vx.jsxs)("ul", {
+         className: "ShaderPackDiagnostics",
+         children: [Ex.map(((xx, Ex) => {
+           const Hx = (0, rx.d)(xx),
+             ox = function(xx, Ex) {
+               const Hx = (0, rx.c)(null !== xx && void 0 !== xx ? xx : []);
+               if (0 === Hx.length) return null;
+               return Hx.map((xx => xx.map((xx => Ex(Bx[xx]))).join(", "))).join("; ")
+             }(xx.variants, Kx);
+           return (0, vx.jsxs)("li", {
+             children: [Hx && (0, vx.jsx)("span", {
+ ... (14 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L501-L534` → after: `L107-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L107-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/151.js#L107-L123) · [Before (L501-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/151.js#L501-L534)

```diff
-       let Wr = 0,
-         or = [],
-         mr = {},
-         xr = [];
- 
-       function Vr(Zr) {
-         var dr;
-         let Rr = mr[Zr] = {
-           onStack: !0,
-           lowlink: Wr,
-           index: Wr++
-         };
-         if (or.push(Zr), null == (dr = rr.successors(Zr)) || dr.forEach((function(rr) {
-             if (rr in mr) {
-               let Wr = mr[rr];
-               null != Wr && Wr.onStack && (Rr.lowlink = Math.min(Rr.lowlink, Wr.index))
- ... (18 more removed lines; see GitHub link above)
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
+         })]
+ ... (1 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L538-L558` → after: `L145-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L145-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/151.js#L145-L179) · [Before (L538-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/151.js#L538-L558)

```diff
-       return ar(rr).filter((function(Wr) {
-         var or;
-         let mr = Wr[0];
-         return !!mr && (Wr.length > 1 || 1 === Wr.length && (null != (or = rr.outEdges(mr, mr)) ? or : []).length > 0)
-       }))
-     }
-     var Ar = () => 1;
- 
-     function fr(rr, Wr, or) {
-       return function(rr, Wr, or) {
-         let mr = {},
-           xr = rr.nodes();
-         return xr.forEach((function(rr) {
-           let Vr = {};
-           mr[rr] = Vr, Vr[rr] = {
-             QS: 0,
- ... (5 more removed lines; see GitHub link above)
+       let {
+         busy: Ex,
+         disabled: Hx,
+         onFiles: Kx
+       } = xx;
+       const {
+         t: rx
+       } = (0, cx.J)(), {
+         getRootProps: Tx,
+         getInputProps: px,
+         isDragActive: hx,
+         open: jx
+       } = (0, Bx.d)({
+         onDrop: Kx,
+         noClick: !0,
+         noKeyboard: !0,
+ ... (19 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L560-L585` → after: `L181-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L181-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/151.js#L181-L189) · [Before (L560-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/151.js#L560-L585)

```diff
-           })), or(rr).forEach((function(or) {
-             let mr = or.v === rr ? or.w : or.v,
-               xr = Wr(or);
-             Vr[mr] = {
-               QS: xr,
-               predecessor: rr
-             }
-           }))
-         })), xr.forEach((function(rr) {
-           let Wr = mr[rr];
-           Wr && xr.forEach((function(or) {
-             let Vr = mr[or];
-             Vr && xr.forEach((function(or) {
-               let mr = Vr[rr],
-                 xr = Wr[or],
-                 Zr = Vr[or];
- ... (10 more removed lines; see GitHub link above)
+           }), (0, Zx.jsx)("div", {
+             className: "ShaderPackDropZoneInstructions",
+             children: rx((0, Px.i)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
+           }), (0, Zx.jsx)(Px.e, {
+             disabled: Hx,
+             openFolderPicker: jx,
+             onFiles: Kx
+           })]
+         })]
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L607-L697` → after: `L194-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L194-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/151.js#L194-L210) · [Before (L607-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/151.js#L607-L697)

```diff
-       try {
-         Or(rr)
-       } catch (Wr) {
-         if (Wr instanceof wr) return !1;
-         throw Wr
-       }
-       return !0
-     }
- 
-     function hr(rr, Wr, or, mr, xr) {
-       Array.isArray(Wr) || (Wr = [Wr]);
-       let Vr = Wr => {
-           var or;
-           return null != (or = rr.isDirected() ? rr.successors(Wr) : rr.neighbors(Wr)) ? or : []
-         },
-         Zr = {};
- ... (75 more removed lines; see GitHub link above)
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
+               ox.current = !1, rx(!1)
+ ... (1 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L792` → after: `L226-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L226-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/151.js#L226-L229) · [Before (L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/151.js#L792)

```diff
-       return Wr()
+       let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+       const Kx = {};
+       for (const rx in Hx) Kx[rx] = `\0${rx}\0`;
+       return xx(Ex, Kx).replace(/\0(\w+)\0/g, ((xx, Ex) => Hx[Ex]))
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L797-L807` → after: `L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/151.js#L233) · [Before (L797-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/151.js#L797-L807)

```diff
-       return rr + "" + ++Pr
-     }
- 
-     function rW(rr, Wr) {
-       let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-       null == Wr && (Wr = rr, rr = 0);
-       let mr = rr => rr < Wr;
-       or < 0 && (mr = rr => Wr < rr);
-       let xr = [];
-       for (let Vr = rr; mr(Vr); Vr += or) xr.push(Vr);
-       return xr
+       return null === xx.file ? null : xx.line > 0 ? `${xx.file}:${xx.line}` : xx.file
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L847-L992` → after: `L237-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L237-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/151.js#L237-L240) · [Before (L847-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/151.js#L847-L992)

```diff
-       rr._prev._next = rr._next, rr._next._prev = rr._prev, delete rr._next, delete rr._prev
-     }
- 
-     function dW(rr, Wr) {
-       if ("_next" !== rr && "_prev" !== rr) return Wr
-     }
-     var RW = class {
-         constructor() {
-           xr(this, "_sentinel");
-           let rr = {};
-           rr._next = rr._prev = rr, this._sentinel = rr
-         }
-         dequeue() {
-           let rr = this._sentinel,
-             Wr = rr._prev;
-           if (Wr !== rr) return ZW(Wr), Wr
- ... (130 more removed lines; see GitHub link above)
+       const Ex = new Map(xx.map((xx => [fx(xx).join("."), xx])));
+       if (0 === Ex.size) return [];
+       const Hx = Tx([...Ex.values()]);
+       return 0 === Hx[0].length ? [] : Hx
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L996-L1017` → after: `L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/151.js#L244) · [Before (L996-L1017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/151.js#L996-L1017)

```diff
-       rr.graph().dummyChains = [], rr.edges().forEach((Wr => function(rr, Wr) {
-         let or, mr, xr, Vr = Wr.v,
-           Zr = rr.node(Vr).rank,
-           dr = Wr.w,
-           Rr = rr.node(dr).rank,
-           gr = Wr.name,
-           Xr = rr.edge(Wr),
-           nr = Xr.labelRank;
-         if (Rr === Zr + 1) return;
-         for (rr.removeEdge(Wr), xr = 0, ++Zr; Zr < Rr; ++xr, ++Zr) Xr.points = [], mr = {
-           width: 0,
-           height: 0,
-           edgeLabel: Xr,
-           edgeObj: Wr,
-           rank: Zr
-         }, or = Mr(rr, "edge", mr, "_d"), Zr === nr && (mr.width = Xr.width, mr.height = Xr.height, mr.dummy = "edge-label", mr.labelpos = Xr.labelpos), rr.setEdge(Vr, or, {
- ... (6 more removed lines; see GitHub link above)
+       return rx.map((Ex => Ex(xx)))
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L1021-L1044` → after: `L249-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L249-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/151.js#L249-L258) · [Before (L1021-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/151.js#L1021-L1044)

```diff
-       let Wr = {};
-       rr.sources().forEach((function or(mr) {
-         let xr = rr.node(mr);
-         if (Object.hasOwn(Wr, mr)) return xr.rank;
-         Wr[mr] = !0;
-         let Vr = rr.outEdges(mr),
-           Zr = Vr ? Vr.map((Wr => null == Wr ? Number.POSITIVE_INFINITY : or(Wr.w) - rr.edge(Wr).minlen)) : [],
-           dr = Yr(Math.min, Zr);
-         return dr === Number.POSITIVE_INFINITY && (dr = 0), xr.rank = dr
-       }))
-     }
- 
-     function UW(rr, Wr) {
-       return rr.node(Wr.w).rank - rr.node(Wr.v).rank - rr.edge(Wr).minlen
-     }
-     var zW = function(rr) {
- ... (8 more removed lines; see GitHub link above)
+       const Ex = rx.map((Ex => new Set(xx.map(Ex)))),
+         Hx = Ex.reduce(((xx, Ex) => xx * Ex.size), 1),
+         Kx = Ex.every(((xx, Ex) => 1 === xx.size || xx.size === cx[Ex]));
+       if (Hx === xx.length && Kx) return [rx.filter(((xx, Hx) => 1 === Ex[Hx].size)).map((Ex => Ex(xx[0])))];
+       let vx = null;
+       for (let Bx = 0; Bx < rx.length; Bx++) {
+         if (1 === Ex[Bx].size) continue;
+         const Hx = px(xx, rx[Bx]).flatMap(Tx);
+         (null === vx || Hx.length < vx.length) && (vx = Hx)
+       }
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L1094-L1190` → after: `L263-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L263-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/151.js#L263-L267) · [Before (L1094-L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/151.js#L1094-L1190)

```diff
-       let or = lW(rr, rr.nodes());
-       or = or.slice(0, or.length - 1), or.forEach((or => function(rr, Wr, or) {
-         let mr = rr.node(or).parent,
-           xr = rr.edge(or, mr);
-         xr.cutvalue = CW(rr, Wr, or)
-       }(rr, Wr, or)))
-     }
- 
-     function CW(rr, Wr, or) {
-       let mr = rr.node(or).parent,
-         xr = !0,
-         Vr = Wr.edge(or, mr),
-         Zr = 0;
-       Vr || (xr = !1, Vr = Wr.edge(mr, or)), Zr = Vr.weight;
-       let dr = Wr.nodeEdges(or);
-       return dr && dr.forEach((Vr => {
- ... (81 more removed lines; see GitHub link above)
+       const Hx = new Map;
+       for (const rx of xx) {
+         var Kx;
+         const xx = Ex(rx);
+         Hx.set(xx, [...null !== (Kx = Hx.get(xx)) && void 0 !== Kx ? Kx : [], rx])
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L1192-L1196` → after: `L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/151.js#L269) · [Before (L1192-L1196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/151.js#L1192-L1196)

```diff
-     };
-     var bW = NW;
- 
-     function GW(rr) {
-       QW(rr)
+       return [...Hx.values()]
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L1198-L1253` → after: `L271-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L271-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/151.js#L271-L292) · [Before (L1198-L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/151.js#L1198-L1253)

```diff
-     var tW = function(rr) {
-       let Wr = function(rr) {
-           let Wr = {},
-             or = 0;
- 
-           function mr(xr) {
-             let Vr = or;
-             rr.children(xr).forEach(mr), Wr[xr] = {
-               low: Vr,
-               lim: or++
-             }
-           }
-           return rr.children(mW).forEach(mr), Wr
-         }(rr),
-         or = rr.graph();
-       if (!Array.isArray(or.dummyChains)) return;
- ... (40 more removed lines; see GitHub link above)
+   },
+   9013: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       ShaderPackPublishForm: () => ux
+     });
+     var Kx = Hx(76),
+       rx = Hx(8978),
+       vx = Hx(412),
+       Bx = Hx(5315),
+       ox = Hx(1700),
+       fx = Hx(1772),
+       cx = Hx(2105),
+       Tx = Hx(1326),
+       px = Hx(9018),
+       hx = Hx(9025),
+       Px = Hx(1834),
+ ... (6 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L1256-L1262` → after: `L295-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L295-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/151.js#L295-L342) · [Before (L1256-L1262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/151.js#L1256-L1262)

```diff
-       let Wr = Mr(rr, "root", {}, "_root"),
-         or = function(rr) {
-           let Wr = {};
- 
-           function or(mr, xr) {
-             let Vr = rr.children(mr);
-             Vr && Vr.length && Vr.forEach((rr => or(rr, xr + 1))), Wr[mr] = xr
+       var Ex, Hx, px;
+       let {
+         existing: jx,
+         onPublished: ux
+       } = xx;
+       const {
+         t: tx
+       } = (0, Zx.J)(), {
+         userContext: Ax,
+         isUserContextUpdating: bx
+       } = (0, Tx.c)(), [Qx, nx] = (0, Kx.useState)(null), [wx, Dx] = (0, Kx.useState)(0), [Fx, Xx] = (0, Kx.useState)(null !== (Ex = null === jx || void 0 === jx ? void 0 : jx.name) && void 0 !== Ex ? Ex : ""), qx = (0, Kx.useRef)(Fx), gx = (0, Kx.useRef)(""), Vx = xx => {
+         qx.current = xx, Xx(xx)
+       }, [Ix, lx] = (0, Kx.useState)(null !== (Hx = null === jx || void 0 === jx ? void 0 : jx.description) && void 0 !== Hx ? Hx : ""), yx = (0, Kx.useRef)(Ix), Ux = (0, Kx.useRef)(""), kx = xx => {
+         yx.current = xx, lx(xx)
+       }, [Mx, Jx] = (0, Kx.useState)(!1), {
+         loading: ex,
+ ... (32 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L1264-L1275` → after: `L344-L431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L344-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/151.js#L344-L431) · [Before (L1264-L1275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/151.js#L1264-L1275)

```diff
-           return rr.children(mW).forEach((rr => or(rr, 1))), Wr
-         }(rr),
-         mr = Object.values(or),
-         xr = Yr(Math.max, mr) - 1,
-         Vr = 2 * xr + 1;
-       rr.graph().nestingRoot = Wr, rr.edges().forEach((Wr => rr.edge(Wr).minlen *= Vr));
-       let Zr = function(rr) {
-         return rr.edges().reduce(((Wr, or) => Wr + rr.edge(or).weight), 0)
-       }(rr) + 1;
-       rr.children(mW).forEach((mr => {
-         IW(rr, Wr, Vr, Zr, xr, or, mr)
-       })), rr.graph().nodeRankFactor = Vr
+         }), Qx && (0, Gx.jsxs)("div", {
+           className: "ShaderPackPublishSummary",
+           children: [(0, Gx.jsx)("div", {
+             className: "ShaderPackPublishPackName",
+             children: Qx.pack.manifest.name
+           }), (0, Gx.jsxs)("div", {
+             className: "ShaderPackPublishPackSize",
+             children: [tx("shaderPackListing:sizeValue", {
+               kilobytes: String((0, dx.Z)(Qx.sourceBytes))
+             }), " \xb7", " ", tx("shaderPackListing:filesValue", {
+               files: String(Qx.pack.files.length)
+             })]
+           }), (0, Gx.jsx)(ax, {
+             picked: Qx
+           })]
+         }), !jx && (0, Gx.jsxs)(Gx.Fragment, {
+ ... (72 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L1278` → after: `L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/151.js#L434) · [Before (L1278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/151.js#L1278)

```diff
-     function IW(rr, Wr, or, mr, xr, Vr, Zr) {
+     function ax(xx) {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L1280-L1303` → after: `L436-L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L436-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/151.js#L436-L469) · [Before (L1280-L1303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/151.js#L1280-L1303)

```diff
-       let Rr = rr.children(Zr);
-       if (!Rr.length) return void(Zr !== Wr && rr.setEdge(Wr, Zr, {
-         weight: 0,
-         minlen: or
-       }));
-       let gr = ur(rr, "_bt"),
-         Xr = ur(rr, "_bb"),
-         nr = rr.node(Zr);
-       rr.setParent(gr, Zr), nr.borderTop = gr, rr.setParent(Xr, Zr), nr.borderBottom = Xr, Rr.forEach((dr => {
-         var Rr;
-         IW(rr, Wr, or, mr, xr, Vr, dr);
-         let nr = rr.node(dr),
-           Sr = nr.borderTop ? nr.borderTop : dr,
-           Er = nr.borderBottom ? nr.borderBottom : dr,
-           Br = nr.borderTop ? mr : 2 * mr,
-           Nr = Sr !== Er ? 1 : xr - (null != (Rr = Vr[Zr]) ? Rr : 0) + 1;
- ... (8 more removed lines; see GitHub link above)
+       let {
+         picked: Hx
+       } = xx;
+       const {
+         t: Kx
+       } = (0, Zx.J)(), {
+         validation: rx
+       } = Hx;
+       if (null === rx) return (0, Gx.jsx)("div", {
+         className: "ShaderPackPublishNote",
+         children: Kx("shaderPackListing:publishUnchecked")
+       });
+       if (!rx.ok) {
+         const {
+           forWarnings: xx,
+           errors: Ex,
+ ... (18 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L1305-L1307` → after: `L471-L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L471-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/151.js#L471-L488) · [Before (L1305-L1307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/151.js#L1305-L1307)

```diff
-       })), rr.parent(Zr) || rr.setEdge(Wr, gr, {
-         weight: 0,
-         minlen: xr + (null != (dr = Vr[Zr]) ? dr : 0)
+       }
+       return (0, Gx.jsxs)(Gx.Fragment, {
+         children: [(0, Gx.jsxs)("div", {
+           className: "ShaderPackPublishNote Ready",
+           children: [(0, Gx.jsx)(ox.c, {
+             name: "circle-check"
+           }), " ", Kx("shaderPackListing:publishReady")]
+         }), (0, Gx.jsx)(px.h, {
+           className: "ShaderPackPublishNote Warning",
+           label: "shaderPack:offInStrict",
+           diagnostics: rx.offInStrict,
+           t: Kx
+         }), (0, Gx.jsx)(px.h, {
+           className: "ShaderPackPublishNote Warning",
+           label: "shaderPack:notEveryBrowser",
+           diagnostics: null !== (Ex = rx.warnings) && void 0 !== Ex ? Ex : [],
+ ... (2 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L1321-L1331` → after: `L492-L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L492-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/151.js#L492-L504) · [Before (L1321-L1331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/151.js#L1321-L1331)

```diff
-     function MW(rr, Wr, or, mr, xr, Vr) {
-       let Zr = {
-           width: 0,
-           height: 0,
-           rank: Vr,
-           borderType: Wr
-         },
-         dr = xr[Wr][Vr - 1],
-         Rr = Mr(rr, "border", Zr, or);
-       xr[Wr][Vr] = Rr, rr.setParent(Rr, mr), dr && rr.setEdge(dr, Rr, {
-         weight: 1
+     function Rx() {
+       const {
+         t: xx
+       } = (0, Zx.J)(), [Ex, Hx] = (0, jx.b)(xx, "shaderPackListing:bloxdhubHelp", "site");
+       return (0, Gx.jsxs)("p", {
+         className: "ShaderPackPublishIntro",
+         children: [Ex, (0, Gx.jsx)("a", {
+           className: "ShaderPackPublishLink",
+           href: rx.j,
+           target: "_blank",
+           rel: "noopener noreferrer",
+           children: rx.e
+         }), Hx]
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L1337-L1501` → after: `L524-L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L524-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/151.js#L524-L533) · [Before (L1337-L1501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/151.js#L1337-L1501)

```diff
-       let or = null == (Wr = rr.graph().rankdir) ? void 0 : Wr.toLowerCase();
-       ("bt" === or || "rl" === or) && function(rr) {
-         rr.nodes().forEach((Wr => uW(rr.node(Wr)))), rr.edges().forEach((Wr => {
-           var or;
-           let mr = rr.edge(Wr);
-           null == (or = mr.points) || or.forEach(uW), Object.hasOwn(mr, "y") && uW(mr)
-         }))
-       }(rr), ("lr" === or || "rl" === or) && (function(rr) {
-         rr.nodes().forEach((Wr => TW(rr.node(Wr)))), rr.edges().forEach((Wr => {
-           var or;
-           let mr = rr.edge(Wr);
-           null == (or = mr.points) || or.forEach(TW), Object.hasOwn(mr, "x") && TW(mr)
-         }))
-       }(rr), qW(rr))
-     }
- 
- ... (149 more removed lines; see GitHub link above)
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
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L1513-L1563` → after: `L538-L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L538-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/151.js#L538-L559) · [Before (L1513-L1563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/151.js#L1513-L1563)

```diff
-       let mr;
-       for (; Wr.length && (mr = Wr[Wr.length - 1]).i <= or;) Wr.pop(), rr.push(mr.vs), or++;
-       return or
-     }
- 
-     function ro(rr, Wr, or, mr, xr) {
-       var Vr, Zr, dr, Rr, gr, Xr, nr, Sr, Er, Br, Nr;
-       let Ur = null,
-         zr = xr;
-       "boolean" == typeof mr ? (zr = mr, Ur = null) : void 0 !== mr && (Ur = mr);
-       let Dr = rr.children(Wr),
-         pr = rr.node(Wr),
-         Kr = pr ? pr.borderLeft : void 0,
-         Lr = pr ? pr.borderRight : void 0,
-         lr = {};
-       Kr && (Dr = Dr.filter((rr => rr !== Kr && rr !== Lr)));
- ... (35 more removed lines; see GitHub link above)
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
+           return console.error("Couldn't get a WebGPU device to validate the shader pack.", Ex), null
+ ... (6 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L1565-L1615` → after: `L561-L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L561-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/151.js#L561-L578) · [Before (L1565-L1615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/151.js#L1565-L1615)

```diff
-       let Fr = iW(Qr, or);
-       ! function(rr, Wr) {
-         rr.forEach((rr => {
-           rr.vs = rr.vs.flatMap((rr => Wr[rr] ? Wr[rr].vs : rr))
-         }))
-       }(Fr, lr);
-       let ar = {},
-         Cr = !1;
-       for (let fr = 0; fr < Fr.length; fr++)
-         for (let Wr = fr + 1; Wr < Fr.length; Wr++)
-           if (Fr[fr] && Fr[Wr] && null != (Vr = Fr[fr]) && Vr.barycenter && null != (Zr = Fr[Wr]) && Zr.barycenter && (null == (dr = Fr[fr]) ? void 0 : dr.barycenter) === Fr[Wr].barycenter) {
-             let or = null != (gr = null == (Rr = Fr[fr]) ? void 0 : Rr.vs[0]) ? gr : "",
-               mr = null != (nr = null == (Xr = Fr[Wr]) ? void 0 : Xr.vs[0]) ? nr : "",
-               xr = rr.node(or),
-               Vr = rr.node(mr);
-             if ("edge" === xr.dummy && "edge" === Vr.dummy && (null == (Sr = xr.edgeObj) ? void 0 : Sr.v) === (null == (Er = Vr.edgeObj) ? void 0 : Er.v) && (null == (Br = xr.edgeObj) ? void 0 : Br.w) === (null == (Nr = Vr.edgeObj) ? void 0 : Nr.w)) {
- ... (35 more removed lines; see GitHub link above)
+       try {
+         const Hx = await Promise.all(Ex.validationModules.map((Ex => async function(xx, Ex, Hx) {
+           Ex.pushErrorScope("validation");
+           const Kx = Ex.createShaderModule({
+               code: Hx.code
+             }),
+             rx = Ex.popErrorScope(),
+             {
+               messages: vx
+             } = await Kx.getCompilationInfo(),
+             Bx = vx.filter((xx => "error" === xx.type)).map((Ex => xx.mapValidationMessage(Hx, Ex))),
+             ox = await rx;
+           ox && 0 === Bx.length && Bx.push({
+             file: null,
+             line: 0,
+             message: ox.message,
+ ... (2 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L1617-L2014` → after: `L580-L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L580-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/151.js#L580-L585) · [Before (L1617-L2014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/151.js#L1617-L2014)

```diff
-         }(rr),
-         Vr = new vr({
-           compound: !0
-         }).setGraph({
-           root: xr
-         }).setDefaultNodeLabel((Wr => rr.node(Wr)));
-       return mr.forEach((mr => {
-         let Zr = rr.node(mr),
-           dr = rr.parent(mr);
-         if (Zr.rank === Wr || Zr.minRank <= Wr && Wr <= Zr.maxRank) {
-           Vr.setNode(mr), Vr.setParent(mr, dr || xr);
-           let Rr = rr[or](mr);
-           Rr && Rr.forEach((Wr => {
-             let or = Wr.v === mr ? Wr.w : Wr.v,
-               xr = Vr.edge(or, mr),
-               Zr = void 0 !== xr ? xr.weight : 0;
- ... (382 more removed lines; see GitHub link above)
+         }(xx, Bx, Ex))));
+         return fx ? null : Zx(xx, xx.Yk(Hx.flat()), Ex)
+       } catch (cx) {
+         return console.error("Couldn't validate the shader pack on WebGPU.", cx), null
+       } finally {
+         Bx.destroy()
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L2017-L2148` → after: `L588-L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L588-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/151.js#L588-L597) · [Before (L2017-L2148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/151.js#L2017-L2148)

```diff
- 
-     function Uo(rr, Wr, or) {
-       var mr;
-       let xr = rr.nodes().filter((Wr => rr.children(Wr).length)),
-         Vr = {};
-       xr.forEach((mr => {
-         let xr = rr.node(mr);
-         if (xr && xr.rankdir) {
-           let Zr = new vr({
-             multigraph: !0,
-             compound: !0
-           });
-           Zr.setGraph({
-             rankdir: xr.rankdir
-           });
-           let dr = rr.children(mr);
- ... (116 more removed lines; see GitHub link above)
+     async function Px(xx, Ex) {
+       var Hx, Kx;
+       let fx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => Ex.Zk((0, vx.storedShaderPackFiles)(xx), (0, Bx.shaderPackTextures)());
+       if (!(0, vx.shaderPackNeedsCheck)(xx, Ex) || (0, vx.isOtherApiVersion)(xx) || null !== (Hx = xx.validation) && void 0 !== Hx && Hx.failedInGame) return xx;
+       const cx = await hx(Ex, fx(), (0, rx.shippedPresetOf)(xx), (0, ox.z)());
+       if (!cx) return xx;
+       const Tx = !1 === (null === (Kx = xx.validation) || void 0 === Kx ? void 0 : Kx.ok) && !xx.validation.fromRecheck,
+         px = {
+           ...xx,
+           validation: Tx ? cx : {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L2150-L2216` → after: `L599-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L599-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/151.js#L599-L602) · [Before (L2150-L2216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/151.js#L2150-L2216)

```diff
-             width: 0,
-             height: 0
-           }))
-         }
-       }));
-       let Nr = fo(rr),
-         Ur = zo(Nr, Wr, or, null != (mr = Eo.get(rr)) ? mr : null);
-       Eo.set(rr, Ur), Do(rr, Nr), Br.forEach((Wr => {
-         let or = Wr.indexOf("\0"),
-           mr = Wr.slice(0, or),
-           xr = Wr.slice(or + 1);
-         rr.hasEdge(mr, xr) && rr.removeEdge(mr, xr)
-       })), Zr.forEach((Wr => {
-         let {
-           clusterId: or,
-           subgraph: mr,
- ... (51 more removed lines; see GitHub link above)
+             fromRecheck: !0
+           }
+         };
+       return await (0, vx.replaceShaderPack)(xx, px, Ex) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), px
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/151.js` (Changed code · before: `L2220-L2493` → after: `L606-L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0R606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-b5e6590f1143469f6d28e2649676cfe89498565388d3a6af71b19aa80c13b4d0) · [After (L606-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/151.js#L606-L612) · [Before (L2220-L2493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/151.js#L2220-L2493)

```diff
-       let mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
-       var xr, Vr;
-       let Zr = !1 !== (null == or ? void 0 : or.useDynamic),
-         dr = Zr && null != (xr = null == mr ? void 0 : mr.graph) ? xr : null,
-         Rr = Zr && null != (Vr = null == mr ? void 0 : mr.rawNodes) ? Vr : null;
-       Wr("    makeSpaceForEdgeLabels", (() => function(rr) {
-         let Wr = rr.graph();
-         Wr.ranksep /= 2, rr.edges().forEach((or => {
-           var mr;
-           let xr = rr.edge(or);
-           xr.minlen *= 2, "c" !== (null != (mr = xr.labelpos) ? mr : "r").toLowerCase() && ("TB" === Wr.rankdir || "BT" === Wr.rankdir ? xr.width += xr.labeloffset : xr.height += xr.labeloffset)
-         }))
-       }(rr))), Wr("    removeSelfEdges", (() => function(rr) {
-         rr.edges().forEach((Wr => {
-           if (Wr.v === Wr.w) {
-             let or = rr.node(Wr.v);
- ... (258 more removed lines; see GitHub link above)
+       return {
+         headerVersion: (0, vx.pageShaderPackValidationVersion)(xx),
+         ok: 0 === Ex.length,
+         errors: Ex.slice(0, fx),
+         moreErrors: Math.max(0, Ex.length - fx),
+         offInStrict: Hx.offInStrict,
+         warnings: Hx.warnings
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/152.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/152.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27)

#### 1. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L4-L6` → after: `L5-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L5-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/152.js#L5-L13) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/152.js#L4-L6)

```diff
-   8672: (rr, Wr, or) => {
-     or.d(Wr, {
-       e: () => mr
+   8803: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       Graph: () => kx,
+       debug: () => DH,
+       default: () => XH,
+       graphlib: () => vx,
+       layout: () => PH,
+       util: () => FH,
+       version: () => vE
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L8-L47` → after: `L15-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L15-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/152.js#L15-L457) · [Before (L8-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/152.js#L8-L47)

```diff
-     const mr = {
-       canChange: !0,
-       blockReach: 6,
-       ezBridging: !0,
-       ezBridgingGrowMs: null,
-       ezTowering: !0,
-       ezToweringGrowMs: null,
-       speedMultiplier: 1,
-       crouchingSpeed: 2,
-       walkingSpeed: 4,
-       runningSpeed: 7,
-       jumpAmount: 8,
-       airJumpCount: 0,
-       jumpHoldThrust: null,
-       bunnyhopMaxMultiplier: 1.3,
-       music: null,
- ... (24 more removed lines; see GitHub link above)
+     var Kx = Object.defineProperty,
+       rx = (xx, Ex, Hx) => ((xx, Ex, Hx) => Ex in xx ? Kx(xx, Ex, {
+         enumerable: !0,
+         configurable: !0,
+         writable: !0,
+         value: Hx
+       }) : xx[Ex] = Hx)(xx, "symbol" != typeof Ex ? Ex + "" : Ex, Hx),
+       vx = {};
+     ((xx, Ex) => {
+       for (var Hx in Ex) Kx(xx, Hx, {
+         get: Ex[Hx],
+         enumerable: !0
+       })
+     })(vx, {
+       Graph: () => kx,
+       alg: () => Sx
+ ... (427 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L50-L149` → after: `L460-L874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L460-L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/152.js#L460-L874) · [Before (L50-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/152.js#L50-L149)

```diff
-       canCustomiseChar: !0,
-       defaultBlock: "Block of Gold",
-       cantChangeError: "You cannot modify this block",
-       cantBreakError: null,
-       cantBuildError: null,
-       touchscreenActionButton: null,
-       strictFluidBuckets: !0,
-       strictLavaBuckets: !1,
-       preserveProtectedFluidSources: !1,
-       fillBrokenBlocksWithWater: !1,
-       fluidFlow: !1,
-       canUseZoomKey: !0,
-       canAltAction: !0,
-       canSeeNametagsThroughWalls: !0,
-       showBasicMovementControls: !0,
-       survivalOnboarding: null,
- ... (84 more removed lines; see GitHub link above)
+       Rx = () => 1;
+ 
+     function tx(xx, Ex, Hx, Kx) {
+       return function(xx, Ex, Hx, Kx) {
+         let rx, vx, Bx = {},
+           ox = new ax,
+           fx = function(xx) {
+             let Ex = xx.v !== rx ? xx.v : xx.w,
+               Kx = Bx[Ex];
+             if (!Kx) return;
+             let fx = Hx(xx),
+               cx = vx.distance + fx;
+             if (fx < 0) throw new Error("dijkstra does not allow negative edge weights. Bad edge: " + xx + " Weight: " + fx);
+             cx < Kx.distance && (Kx.distance = cx, Kx.predecessor = rx, ox.decrease(Ex, cx))
+           };
+         for (xx.nodes().forEach((function(xx) {
+ ... (399 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L151-L204` → after: `L876-L1074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L876-L1074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/152.js#L876-L1074) · [Before (L151-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/152.js#L151-L204)

```diff
-       spectatingPlayer: null,
-       lightingOverride: null,
-       skyLightColourOverride: null,
-       ambientLightColourOverride: null,
-       visionMinLightColour: null,
-       heldLightColourOverride: null,
-       heldLightRangeOverride: null,
-       heldLightConeAngleOverride: null,
-       dayNightSunOpacity: null,
-       dayNightMoonOpacity: null,
-       dayNightStarOpacity: null,
-       hideCoordinates: !1,
-       canRecordReplays: !0,
-       groundArrowPath: null,
-       _aura: 0,
-       _shield: 0,
- ... (38 more removed lines; see GitHub link above)
+       cE = () => 1;
+ 
+     function TE(xx, Ex) {
+       if (xx.nodeCount() <= 1) return [];
+       let Hx = function(xx, Ex) {
+         let Hx = new kx,
+           Kx = 0,
+           rx = 0;
+         xx.nodes().forEach((xx => {
+           Hx.setNode(xx, {
+             v: xx,
+             in: 0,
+             out: 0
+           })
+         })), xx.edges().forEach((xx => {
+           let vx = Hx.edge(xx.v, xx.w) || 0,
+ ... (183 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/152.js` (Changed code · before: `L206-L211` → after: `L1076-L2596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27R1076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-3280b3b35f9e8443ad10bb17f521724731f11f7b9027ac98e382509f74d5be27) · [After (L1076-L2596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/152.js#L1076-L2596) · [Before (L206-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/152.js#L206-L211)

```diff
-         return rr[rr.KART = 0] = "KART", rr[rr.OFF_ROADER = 1] = "OFF_ROADER", rr[rr.CAR = 2] = "CAR", rr[rr.GOLD_MINING_DRILL = 3] = "GOLD_MINING_DRILL", rr[rr.ARMORED_CAR = 4] = "ARMORED_CAR", rr[rr.IRON_MINING_DRILL = 5] = "IRON_MINING_DRILL", rr[rr.DIAMOND_MINING_DRILL = 6] = … [truncated]
-       }({});
-     mr.DEFAULT, mr.BOAT, xr.SPEED, mr.GLIDER, Vr.DIAMOND, mr.BALLOON, Zr.BLACK, mr.SLEEPING, dr.ROTATION_4, mr.RIDING_MOB, mr.CAR, Rr.MOONSTONE_MINING_DRILL, mr.HOVERCRAFT;
-     let gr = function(rr) {
-       return rr[rr.NORMAL = 0] = "NORMAL", rr[rr.GLIDING = 1] = "GLIDING", rr[rr.FLOATING = 2] = "FLOATING", rr
-     }({})
+         let Ex = (new kx).setGraph(xx.graph());
+         return xx.nodes().forEach((Hx => Ex.setNode(Hx, xx.node(Hx)))), xx.edges().forEach((Hx => {
+           let Kx = Ex.edge(Hx.v, Hx.w) || {
+               weight: 0,
+               minlen: 1
+             },
+             rx = xx.edge(Hx);
+           Ex.setEdge(Hx.v, Hx.w, {
+             weight: Kx.weight + rx.weight,
+             minlen: Math.max(Kx.minlen, rx.minlen)
+           })
+         })), Ex
+       }(xx), jE(xx);
+       let Ex, Hx, Kx = SE(xx);
+       for (nE(Kx), bE(Kx, xx); Ex = DE(Kx);) Hx = FE(Kx, xx, Ex), XE(Kx, xx, Ex, Hx)
+     }
+ ... (1505 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/153.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/153.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/153.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/153.js#L4)

```diff
-   40521: (rr, Wr, or) => {
+   8848: (xx, Ex, Hx) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L409-L701` → after: `L9-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L9-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/153.js#L9-L47) · [Before (L409-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/153.js#L409-L701)

```diff
-       left: [-1, 0],
-       right: [1, 0],
-       up: [0, -1],
-       down: [0, 1]
-     };
- 
-     function Qr(rr, Wr, or) {
-       const [mr, xr] = rr.arm ? lr[rr.arm] : [0, 0], Vr = Math.round(Wr * or);
-       return {
-         left: pr(rr.x + mr * Vr, or),
-         top: pr(rr.y + xr * Vr, or)
-       }
-     }
- 
-     function Fr(rr) {
-       return rr.arm ? {
- ... (277 more removed lines; see GitHub link above)
+       canChange: !0,
+       blockReach: 6,
+       ezBridging: !0,
+       ezBridgingGrowMs: null,
+       ezTowering: !0,
+       ezToweringGrowMs: null,
+       speedMultiplier: 1,
+       crouchingSpeed: 2,
+       walkingSpeed: 4,
+       runningSpeed: 7,
+       jumpAmount: 8,
+       airJumpCount: 0,
+       jumpHoldThrust: null,
+       bunnyhopMaxMultiplier: 1.3,
+       music: null,
+       musicVolumeLevel: .6,
+ ... (23 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L704-L836` → after: `L50-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L50-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/153.js#L50-L149) · [Before (L704-L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/153.js#L704-L836)

```diff
-       xr = Object.freeze({
-         style: "classic",
-         color: 16777215,
-         opacity: 100,
-         outline: 1.2,
-         outlineColor: 0,
-         growOnClick: !0,
-         size: 100,
-         lines: !0,
-         lineLength: 6,
-         lineThickness: 2,
-         gap: 3,
-         tStyle: !1,
-         dot: !1,
-         dotSize: 2,
-         circle: !1,
- ... (117 more removed lines; see GitHub link above)
+       canCustomiseChar: !0,
+       defaultBlock: "Block of Gold",
+       cantChangeError: "You cannot modify this block",
+       cantBreakError: null,
+       cantBuildError: null,
+       touchscreenActionButton: null,
+       strictFluidBuckets: !0,
+       strictLavaBuckets: !1,
+       preserveProtectedFluidSources: !1,
+       fillBrokenBlocksWithWater: !1,
+       fluidFlow: !1,
+       canUseZoomKey: !0,
+       canAltAction: !0,
+       canSeeNametagsThroughWalls: !0,
+       showBasicMovementControls: !0,
+       survivalOnboarding: null,
+ ... (84 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L838-L893` → after: `L151-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L151-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/153.js#L151-L180) · [Before (L838-L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/153.js#L838-L893)

```diff
-       Vr = {
-         crosshairAccuracy: rr => {
-           const Wr = xr.crosshairAccuracy.at(-1);
-           Wr ? Wr.hook(rr) : mr = rr
-         },
-         turnDamageIndicators: rr => {
-           var Wr;
-           null === (Wr = xr.turnDamageIndicators.at(-1)) || void 0 === Wr || Wr.hook(rr)
-         },
-         turnSoundCues: rr => {
-           var Wr;
-           null === (Wr = xr.turnSoundCues.at(-1)) || void 0 === Wr || Wr.hook(rr)
-         }
-       };
- 
-     function Zr(rr, Wr) {
- ... (40 more removed lines; see GitHub link above)
+       spectatingPlayer: null,
+       lightingOverride: null,
+       skyLightColourOverride: null,
+       ambientLightColourOverride: null,
+       visionMinLightColour: null,
+       heldLightColourOverride: null,
+       heldLightRangeOverride: null,
+       heldLightConeAngleOverride: null,
+       dayNightSunOpacity: null,
+       dayNightMoonOpacity: null,
+       dayNightStarOpacity: null,
+       hideCoordinates: !1,
+       canRecordReplays: !0,
+       groundArrowPath: null,
+       _aura: 0,
+       _shield: 0,
+ ... (14 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1236-L1238` → after: `L185-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L185-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/153.js#L185-L188) · [Before (L1236-L1238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/153.js#L1236-L1238)

```diff
-       m: () => gr,
-       q: () => mr,
-       r: () => dr
+       n: () => vx,
+       p: () => cx,
+       r: () => Kx,
+       v: () => ox
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/153.js` (Changed code · before: `L1262-L1263` → after: `L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-f78d3b4852b344fb370f3cbb1f267ea53df8d91a1e399f4e19fa4f28001fa3a6) · [After (L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/153.js#L212) · [Before (L1262-L1263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/153.js#L1262-L1263)

```diff
-   },
-   37337: () => {}
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/154.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/154.js` (78 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/154.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/154.js#L4)

```diff
-   40749: (rr, Wr, or) => {
+   40725: (xx, Ex, Hx) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/154.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/154.js#L6-L7)

```diff
-       c: () => Lr,
-       f: () => Kr
+       b: () => Yx,
+       c: () => Ax
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L9-L26` → after: `L9-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L9-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/154.js#L9-L89) · [Before (L9-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/154.js#L9-L26)

```diff
-     var mr = or(3711),
-       xr = or(1725),
-       Vr = or(68),
-       Zr = or(8664),
-       dr = or(3680),
-       Rr = or(1432),
-       gr = or(2321),
-       Xr = or(2286),
-       nr = or(1733),
-       Sr = or(1329),
-       Er = or(40753),
-       Br = or(1247),
-       Nr = or.n(Br),
-       Ur = or(1574),
-       zr = or(1644),
-       Dr = or(1407),
- ... (2 more removed lines; see GitHub link above)
+     Hx(37426);
+     var Kx = Hx(76),
+       rx = Hx(1766),
+       vx = Hx(2437),
+       Bx = Hx(2487),
+       ox = Hx(25),
+       fx = Hx(4028),
+       cx = Hx(40732),
+       Tx = Hx(40739),
+       px = Hx(37408),
+       hx = Hx(37417),
+       Px = Hx(37437),
+       Zx = Hx(37430);
+     var jx = Hx(1482);
+     const Yx = (0, Kx.memo)((function() {
+       var xx;
+ ... (65 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L29-L31` → after: `L92-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L92-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/154.js#L92-L111) · [Before (L29-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/154.js#L29-L31)

```diff
-       const {
-         t: rr
-       } = (0, Sr.v)(), [Wr, or] = (0, Vr.useState)(!1), [Br, Lr] = (0, Vr.useState)(null), [Qr, Fr] = (0, Vr.useState)(1), [ar, Cr] = (0, Vr.useState)(!1), [Ar, fr] = (0, Vr.useState)(!1), wr = (0, Vr.useRef)(0), Or = (0, Vr.useRef)(!1), kr = (0, Vr.useRef)(!1), hr = (0, Vr.useRe … [truncated]
+       return vx.gameBridge.lookup("cameraZoom", null)
+     }
+     const dx = [{
+         current: null
+       }, {
+         current: null
+       }, {
+         current: null
+       }, {
+         current: null
+       }],
+       Gx = {
+         current: null
+       },
+       ux = {
+         current: null
+ ... (4 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L33-L36` → after: `L113-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L113-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/154.js#L113-L115) · [Before (L33-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/154.js#L33-L36)

```diff
-       function br() {
-         const rr = null !== Br && void 0 !== Br ? Br : "Rested Speed";
-         gr.gameBridge.send("wakeUp", Ar ? rr : null), cr.current = null, or(!1), Lr(null), Fr(1), Cr(!1), fr(!1)
-       }
+     function Ax(xx) {
+       Rx = xx, dx[0].current || Gx.current || ux.current ? nx(bx()) : ax = xx
+     }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L38-L39` → after: `L117-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L117-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/154.js#L117-L129) · [Before (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/154.js#L38-L39)

```diff
-       function Gr() {
-         return !ar && (br(), !0)
+     function bx() {
+       return tx ? 0 : Rx
+     }
+ 
+     function Qx(xx) {
+       return ((0, cx.f)(xx) - (0, cx.f)(0)) * window.innerHeight / 100
+     }
+ 
+     function nx(xx) {
+       var Ex;
+       if (null === (Ex = ux.current) || void 0 === Ex || Ex.call(ux, Qx(xx)), dx[0].current) {
+         const Ex = `${(0,cx.f)(xx)}vh`;
+         dx[0].current.style.transform = `translateX(calc(0px - ${Ex}))`, dx[1].current.style.transform = `translateX(calc(0px + ${Ex}))`, dx[2].current.style.transform = `translateY(calc(0px - ${Ex}))`, dx[3].current.style.transform = `translateY(calc(0px + ${Ex}))`
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L41-L61` → after: `L131-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L131-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/154.js#L131-L155) · [Before (L41-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/154.js#L41-L61)

```diff
-       return (0, xr.e)("PlayerPhysicsTypeUpdate", (rr => {
-         rr !== cr.current && (cr.current = rr, rr === Zr.q.SLEEPING ? (kr.current || (wr.current = gr.gameBridge.lookup("cameraZoom", null), kr.current = !0), Or.current = !0, gr.gameBridge.send("setCameraZoom", 3), or(!0), Fr(function() {
-           for (const rr of gr.gameBridge.lookup("blocksStandingOn", null)) {
-             if (Er.e.leafBeds.includes(rr)) return console.log(`Found leaf bed: ${rr}`), 1;
-             if (Er.e.woolBeds.includes(rr)) return console.log(`Found woold bed: ${rr}`), 2;
-             if (Er.e.strongBeds.includes(rr)) return console.log(`Found strong bed ${rr}`), 3
-           }
-           return 1
-         }())) : (kr.current = !1, or(!1), Lr(null), Fr(1)))
-       })), (0, Vr.useEffect)((() => () => {
-         (0, Rr.t)(Kr)
-       }), []), (0, Vr.useEffect)((() => {
-         Wr ? (0, Rr.u)(Kr) : ((0, Rr.t)(Kr), Or.current && (gr.gameBridge.send("setCameraZoom", wr.current), Or.current = !1))
-       }), [Wr]), (0, Dr.s)("overlay", hr, Gr, Wr), (0, pr.jsx)(mr.b, {
-         className: "SleepingOverlay",
-         "data-camera-keeper": "",
- ... (5 more removed lines; see GitHub link above)
+       Gx.current && (Gx.current.style.filter = `blur(${Math.round(xx/10)}px)`)
+     }
+ 
+     function wx(xx) {
+       let {
+         custom: Ex,
+         touch: Hx,
+         watched: vx
+       } = xx;
+       const Bx = (0, rx.j)("aimingOverlay", "none"),
+         ox = "1.2vh",
+         fx = "0.3vh";
+       (0, Kx.useEffect)((() => {
+         ax && !tx && nx(ax)
+       }), []);
+       const cx = (0, Kx.useRef)(null !== Ex),
+ ... (9 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L63-L64` → after: `L157-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L157-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/154.js#L157-L170) · [Before (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/154.js#L63-L64)

```diff
-           onClick: rr => {
-             Gr() && rr.stopPropagation()
+           className: "GunCrosshairOverlayWrapper",
+           children: [(0, jx.jsx)("div", {
+             className: "GunCrosshairOverlay"
+           }), (0, jx.jsx)("div", {
+             className: "GunCrosshairOverlayLine1"
+           }), (0, jx.jsx)("div", {
+             className: "GunCrosshairOverlayLine2"
+           }), (0, jx.jsx)("div", {
+             className: "GunCrosshairOverlayDot"
+           })]
+         }), (0, jx.jsxs)("div", {
+           className: "GunCrosshairWrapper",
+           style: {
+             opacity: "sniper" === Bx ? 0 : 1
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L66-L67` → after: `L172-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L172-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/154.js#L172-L176) · [Before (L66-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/154.js#L66-L67)

```diff
-           children: (0, pr.jsxs)("div", {
-             className: "SleepingOverlayBody",
+           children: [Ex && (0, jx.jsx)(hx.d, {
+             settings: Ex,
+             touch: Hx,
+             spreadRef: ux
+           }), !Ex && (0, jx.jsxs)(jx.Fragment, {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L69-L135` → after: `L178-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L178-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/154.js#L178-L212) · [Before (L69-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/154.js#L69-L135)

```diff
-               className: "SleepingOverlayPerkList",
-               children: dr.h.map((Wr => (0, pr.jsxs)(lr, {
-                 restedEffect: Wr,
-                 iX: Br,
-                 setChosenRestedEffect: Lr,
-                 children: [(0, pr.jsxs)("div", {
-                   className: "SleepingOverlayPerkTitle",
-                   children: [(0, pr.jsx)(Xr.d, {
-                     text: [{
-                       icon: Wr
-                     }]
-                   }), dr.g[Wr].shortName]
-                 }), (0, pr.jsx)("div", {
-                   className: "SleepingOverlayPerkDescription",
-                   children: rr(dr.g[Wr].description, {
-                     time: dr.g[Wr].effectLevelDurations[Qr] / 6e4
- ... (51 more removed lines; see GitHub link above)
+               className: "GunCrosshair",
+               style: {
+                 width: ox,
+                 height: fx,
+                 top: "49.85vh",
+                 left: "calc(50vw - 0.6vh)"
+               },
+               ref: dx[0]
+             }), (0, jx.jsx)("div", {
+               className: "GunCrosshair",
+               style: {
+                 width: ox,
+                 height: fx,
+                 top: "49.85vh",
+                 left: "calc(50vw - 0.6vh)"
+               },
+ ... (19 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L137-L138` → after: `L214-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L214-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/154.js#L214-L215) · [Before (L137-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/154.js#L137-L138)

```diff
-           })
-         })
+           })]
+         })]
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L161-L163` → after: `L219-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L219-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/154.js#L219-L222) · [Before (L161-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/154.js#L161-L163)

```diff
-   41903: (rr, Wr, or) => {
-     or.r(Wr), or.d(Wr, {
-       startWasmPadGameplay: () => uW
+   37417: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => jx,
+       f: () => Zx
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L165-L187` → after: `L224-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L224-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/154.js#L224-L231) · [Before (L165-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/154.js#L165-L187)

```diff
-     var mr = or(11387);
-     var xr = or(25),
-       Vr = or(11310),
-       Zr = or(11317),
-       dr = or(10658),
-       Rr = or(10688),
-       gr = or(10671),
-       Xr = or(10631);
-     class nr {
-       constructor() {
-         this.fullTiltSinceMs = null
-       }
-       update(rr, Wr, or) {
-         const mr = (0, Xr.l)(rr, Wr.lookDeadzone);
-         if (Math.hypot(mr.x, mr.y) < .9 || Math.abs(mr.x) < Math.abs(mr.y)) return this.fullTiltSinceMs = null, 1;
-         null === this.fullTiltSinceMs && (this.fullTiltSinceMs = or);
- ... (7 more removed lines; see GitHub link above)
+     Hx(37426);
+     var Kx = Hx(1311),
+       rx = Hx.n(Kx),
+       vx = Hx(76),
+       Bx = Hx(37414);
+ 
+     function ox(xx, Ex) {
+       return Math.max(1, Math.round(xx * Ex))
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L189-L294` → after: `L233-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L233-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/154.js#L233-L284) · [Before (L189-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/154.js#L189-L294)

```diff
-     const Sr = (rr, Wr, or, mr, xr) => {
-         let Vr = 1;
-         return "boost" === or.lookCurve ? Vr = rr.update(Wr, or, xr) : rr.reset(),
-           function(rr, Wr) {
-             let {
-               yawBoost: or = 1,
-               aiming: mr = !1
-             } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-             const xr = (0, Xr.h)((0, Xr.l)(rr, Wr.lookDeadzone), Wr.lookCurve),
-               Vr = 220 * Math.PI / 180,
-               Zr = mr ? Wr.aimLookSensitivity / 100 : 1,
-               dr = Wr.lookSensitivityX / 100 * Zr,
-               Rr = Wr.lookSensitivityY / 100 * Zr;
-             return {
-               yawRadPerSec: xr.x * Vr * dr * or * (Wr.invertLookX ? -1 : 1),
-               pitchRadPerSec: xr.y * Vr * .7 * Rr * (Wr.invertLookY ? -1 : 1)
- ... (90 more removed lines; see GitHub link above)
+ 
+     function fx(xx, Ex) {
+       const Hx = Ex * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
+         Kx = function(xx, Ex) {
+           if (xx.lines) return ox(xx.lineThickness, Ex) % 2;
+           if (xx.dot) return ox(xx.dotSize, Ex) % 2;
+           return cx(xx, Ex) % 2
+         }(xx, Ex),
+         rx = Tx(xx.lineThickness * Hx, Kx),
+         vx = ox(xx.lineLength, Hx),
+         Bx = Math.round(xx.gap * Hx),
+         fx = xx.outline > 0 ? ox(xx.outline, Hx) : 0,
+         hx = [];
+       if (xx.lines && (hx.push({
+           x: rx + Bx,
+           y: 0,
+ ... (36 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L296-L297` → after: `L286-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L286-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/154.js#L286-L301) · [Before (L296-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/154.js#L296-L297)

```diff
-       update(rr, Wr) {
-         return rr ? (this.lostAtMs = null, !1) : (this.lostAtMs ??= Wr, Wr - this.lostAtMs >= 250)
+       const Px = hx.map((xx => ({
+         ...xx,
+         x: xx.x - fx,
+         y: xx.y - fx,
+         w: xx.w + 2 * fx,
+         h: xx.h + 2 * fx
+       })));
+       let Zx = null,
+         jx = null;
+       if (xx.circle) {
+         const Ex = ox(xx.circleThickness, Hx),
+           vx = function(xx, Ex) {
+             return xx + (xx % 2 === Ex ? 0 : 1)
+           }(cx(xx, Hx), Kx),
+           Bx = (rx - vx) / 2;
+         Zx = px(Bx, vx, Ex), fx > 0 && (jx = px(Bx - fx, vx + 2 * fx, Ex + 2 * fx))
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L299-L300` → after: `L303-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L303-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/154.js#L303-L308) · [Before (L299-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/154.js#L299-L300)

```diff
-       reset() {
-         this.lostAtMs = null
+       return {
+         cell: rx,
+         fills: hx,
+         outlines: fx > 0 ? Px : [],
+         ring: Zx,
+         ringOutline: jx
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L303-L309` → after: `L311-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L311-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/154.js#L311-L327) · [Before (L303-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/154.js#L303-L309)

```diff
-     class Tr {
-       constructor(rr, Wr) {
-         this.press = rr, this.release = Wr, this.downAtMs = null, this.token = null, this.latched = !1
-       }
-       update(rr, Wr, or, mr) {
-         if (rr && null === this.downAtMs) return this.downAtMs = or, this.latched = mr, void(this.token = this.press(mr));
-         null !== this.downAtMs && (this.latched ? rr && this.end() : !Wr && or - this.downAtMs >= 40 && this.end())
+ 
+     function cx(xx, Ex) {
+       return Math.round(xx.circleRadius * Ex * 2 + ox(xx.circleThickness, Ex))
+     }
+ 
+     function Tx(xx, Ex) {
+       return Math.max(2 - Ex, 2 * Math.round((xx - Ex) / 2) + Ex)
+     }
+ 
+     function px(xx, Ex, Hx) {
+       const Kx = 2 * Hx >= Ex - 1;
+       return {
+         x: xx,
+         y: xx,
+         size: Ex,
+         border: Math.min(Hx, Math.floor(Ex / 2)),
+ ... (1 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L311-L312` → after: `L329-L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L329-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/154.js#L329-L351) · [Before (L311-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/154.js#L311-L312)

```diff
-       isLatched() {
-         return null !== this.downAtMs && this.latched
+     }
+     var hx = Hx(1482);
+     const Px = 1.4;
+ 
+     function Zx(xx, Ex) {
+       return xx && Ex ? `scale(${Px})` : "scale(1)"
+     }
+ 
+     function jx(xx) {
+       return "classic" === xx.settings.style ? (0, hx.jsx)(dx, {
+         ...xx
+       }) : (0, hx.jsx)(bx, {
+         ...xx
+       })
+     }
+     const Yx = .125;
+ ... (7 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L314-L315` → after: `L353-L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L353-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/154.js#L353-L355) · [Before (L314-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/154.js#L314-L315)

```diff
-       unlatch() {
-         this.latched = !1
+       if (xx.size !== Bx.f.size) {
+         const Kx = xx.size / 100;
+         Hx.fontSize = Ex ? `calc(max(1.3rem, 18px) * ${Kx})` : `calc(1.3rem * ${Kx})`, Hx.marginTop = `-${Yx}em`, Hx.transformOrigin = `50% calc(50% + ${Yx}em)`
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L317-L318` → after: `L357-L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L357-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/154.js#L357-L393) · [Before (L317-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/154.js#L317-L318)

```diff
-       cancel() {
-         null !== this.downAtMs && this.end()
+       return Hx
+     }
+ 
+     function dx(xx) {
+       let {
+         settings: Ex,
+         touch: Hx,
+         inPreview: Kx,
+         inEditor: vx,
+         pressed: Bx = !1,
+         pressRef: ox
+       } = xx;
+       return (0, hx.jsx)("div", {
+         className: rx()("Crosshair", {
+           Touch: Hx,
+           CrosshairInPreview: Kx,
+ ... (21 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L320-L322` → after: `L395-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L395-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/154.js#L395-L405) · [Before (L320-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/154.js#L320-L322)

```diff
-       end() {
-         const rr = this.token;
-         this.downAtMs = null, this.token = null, this.latched = !1, this.release(rr)
+     }
+ 
+     function ax(xx, Ex, Hx) {
+       return {
+         left: Gx(xx.x, Ex),
+         top: Gx(xx.y, Ex),
+         width: Gx(xx.size, Ex),
+         height: Gx(xx.size, Ex),
+         borderWidth: Gx(xx.border, Ex),
+         borderColor: Hx,
+         background: xx.filled ? Hx : void 0
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L326-L413` → after: `L409-L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L409-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/154.js#L409-L419) · [Before (L326-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/154.js#L326-L413)

```diff
-         kind: "specialAction",
-         action: "SpecialAction2"
-       },
-       sr = rr => {
-         let Wr = null;
-         const or = new Hr.c,
-           mr = () => {
-             Wr && (((rr, Wr, or) => {
-               switch (or.kind) {
-                 case "reload":
-                   return void Wr.specialActionUp("SpecialAction1");
-                 case "specialAction":
-                   return void Wr.specialActionUp(or.action);
-                 case "customButton":
-                   return void Mr.gameBridge.send("pressCustomButton", {
-                     id: or.id,
- ... (72 more removed lines; see GitHub link above)
+       left: [-1, 0],
+       right: [1, 0],
+       up: [0, -1],
+       down: [0, 1]
+     };
+ 
+     function tx(xx, Ex, Hx) {
+       const [Kx, rx] = xx.arm ? Rx[xx.arm] : [0, 0], vx = Math.round(Ex * Hx);
+       return {
+         left: Gx(xx.x + Kx * vx, Hx),
+         top: Gx(xx.y + rx * vx, Hx)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L416-L436` → after: `L422-L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L422-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/154.js#L422-L428) · [Before (L416-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/154.js#L416-L436)

```diff
-     var oW = or(11363),
-       mW = or(11272),
-       xW = or(11277),
-       VW = or(11284);
-     class ZW {
-       constructor(rr) {
-         this.bodies = rr, this.gesture = new Hr.c, this.zoomBodies = null
-       }
-       update(rr, Wr, or, mr, xr) {
-         if (!xr) return this.release(), rr.wasPressed(Wr);
-         if (null !== this.zoomBodies) return rr.isHeld(Wr) || this.endZoom(), !1;
-         const Vr = this.gesture.update(rr.wasPressed(Wr), rr.isHeld(Wr), or, mr);
-         return "hold" === Vr && rr.isHeld(Wr) && (this.zoomBodies = this.bodies(), this.zoomBodies.zoom(!0)), "tap" === Vr
-       }
-       release() {
-         this.gesture.release(), this.endZoom()
- ... (5 more removed lines; see GitHub link above)
+ 
+     function Ax(xx) {
+       return xx.arm ? {
+         "data-arm": xx.arm,
+         "data-x": xx.x,
+         "data-y": xx.y
+       } : {}
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L438-L649` → after: `L430-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L430-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/154.js#L430-L450) · [Before (L438-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/154.js#L438-L649)

```diff
-     var dW = or(11178),
-       RW = or(11235);
-     const gW = () => dW.c[(0, gr.h)().tapHoldTime].wheelMs,
-       XW = () => ((0, br.c)(), (0, RW.b)("controllerMenuKey")),
-       nW = (rr, Wr, or) => new Tr((or => {
-         const mr = rr.bodies();
-         return {
-           bodies: mr,
-           press: Wr(mr, or)
-         }
-       }), (rr => {
-         let {
-           bodies: Wr,
-           press: mr
-         } = rr;
-         or(Wr, mr)
- ... (196 more removed lines; see GitHub link above)
+ 
+     function bx(xx) {
+       let {
+         settings: Ex,
+         inPreview: Hx,
+         inEditor: Kx,
+         pressed: ox = !1,
+         spread: cx,
+         spreadRef: Tx
+       } = xx;
+       const px = (0, vx.useRef)(null),
+         {
+           box: Zx,
+           dpr: jx
+         } = function(xx) {
+           const [Ex, Hx] = (0, vx.useState)({
+ ... (5 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L651-L675` → after: `L452-L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L452-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/154.js#L452-L473) · [Before (L651-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/154.js#L651-L675)

```diff
-             onPeekFrame: Wr => {
-               (0, Gr.k)() && (0, pr.g)(Qr) && rr.hasPlayer() ? QW(Wr, Er(Wr, (0, gr.h)().swapSticks).move, performance.now(), !0) : LW()
-             }
-           }),
-           fW = (rr => {
-             const Wr = [(0, pr.l)(Fr, (() => rr.hasPlayer() && rr.isPlayerDead())), (0, pr.l)("sleeping", (() => ar(Ur.f))), (0, pr.l)("turnstile", (() => ar(Dr.i))), (0, pr.l)("videoAd", zr.f), (0, pr.l)("replay", (() => (0, Nr.i)() || rr.isReplayMode())), (0, pr.l)("freeCamera" … [truncated]
-               let [Wr, or] = rr;
-               return (0, pr.l)(Wr, or)
-             }))];
-             return () => {
-               for (const rr of Wr) rr()
-             }
-           })(rr),
-           wW = (() => {
-             const rr = xr.l.subscribe(yr.d, (rr => {
-               !rr && (0, Gr.k)() && "inGame" === Or.d.get("gameState") && xr.l.Un("showBottomMessage", {
- ... (9 more removed lines; see GitHub link above)
+             dpr: 1
+           });
+           return (0, vx.useLayoutEffect)((() => {
+             const Ex = xx.current;
+             if (!Ex) return;
+             const Kx = () => {
+               const xx = Ex.getBoundingClientRect(),
+                 Kx = window.devicePixelRatio || 1;
+               Hx((Ex => Ex.dpr === Kx && Ex.box.left === xx.left && Ex.box.top === xx.top && Ex.box.width === xx.width && Ex.box.height === xx.height ? Ex : {
+                 box: {
+                   left: xx.left,
+                   top: xx.top,
+                   width: xx.width,
+                   height: xx.height
+                 },
+                 dpr: Kx
+ ... (6 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L677-L757` → after: `L475-L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L475-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/154.js#L475-L482) · [Before (L677-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/154.js#L677-L757)

```diff
-           })();
-         return () => {
-           LW(), rr.uninstall(), (0, oW.c)(!1), (0, VW.f)(!1), xr.l.unsubscribe(Zr), xr.l.unsubscribe(Jr), AW(), fW(), wW(), fr.uninstall()
-         }
-       };
-     var BW = or(2347),
-       NW = or(41910),
-       UW = or(7003),
-       zW = or(6985),
-       DW = or(41918),
-       pW = or(39879),
-       KW = or(7016),
-       LW = or(41999),
-       lW = or(3911),
-       QW = or(42003);
-     const FW = rr => {
- ... (65 more removed lines; see GitHub link above)
+           }), [xx]), Ex
+         }(px),
+         Yx = (0, vx.useRef)(jx);
+       Yx.current = jx;
+       const Sx = fx(Ex, jx, ox && Ex.growOnClick ? Px : 1),
+         dx = function(xx, Ex, Hx) {
+           const Kx = Math.round((xx.left + xx.width / 2) * Hx - Ex / 2),
+             rx = Math.round((xx.top + xx.height / 2) * Hx - Ex / 2);
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L759-L788` → after: `L484-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L484-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/154.js#L484-L485) · [Before (L759-L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/154.js#L759-L788)

```diff
-             primaryFireDown: Wr((rr => (bW(aW, NW.Fd.Down | (rr ? NW.Fd.Repeat : 0)), 0))),
-             primaryFireUp: Wr((() => {
-               tW(aW)
-             })),
-             altFireDown: Wr((() => (GW(CW), 0))),
-             altFireUp: Wr((() => {
-               tW(CW)
-             })),
-             jumpDown: Wr((() => {
-               eW(fW)
-             })),
-             specialActionDown: Wr((rr => {
-               GW(cW[rr])
-             })),
-             specialActionUp: Wr((rr => {
-               tW(cW[rr])
- ... (14 more removed lines; see GitHub link above)
+             x: Kx / Hx - xx.left,
+             y: rx / Hx - xx.top
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L790-L793` → after: `L487-L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L487-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/154.js#L487-L492) · [Before (L790-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/154.js#L790-L793)

```diff
-         })(IW);
-         let Wr = !1,
-           or = null;
-         const mr = () => {
+         }(Zx, Sx.cell, jx),
+         Gx = (0, Bx.k)(Ex.color),
+         Rx = (0, Bx.k)(Ex.outlineColor),
+         bx = (0, vx.useRef)(0);
+       (0, vx.useLayoutEffect)((() => {
+         if (Tx) return Tx.current = xx => {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L795-L905` → after: `L494-L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L494-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/154.js#L494-L499) · [Before (L795-L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/154.js#L795-L905)

```diff
-           null === (rr = or) || void 0 === rr || rr(), or = null
-         };
-         return {
-           bodies: () => rr,
-           look: JW(),
-           move: (rr, or) => {
-             var xr;
-             mr();
-             const {
-               bits: Vr,
-               flips: Zr
-             } = (rr => {
-               if (null === rr) return {
-                 bits: NW.Jd.Peek,
-                 flips: 0
-               };
- ... (95 more removed lines; see GitHub link above)
+           bx.current = xx, null === (Ex = px.current) || void 0 === Ex || Ex.querySelectorAll("[data-arm]").forEach((Ex => {
+             Object.assign(Ex.style, tx(function(xx) {
+               return {
+                 x: Number(xx.dataset.x),
+                 y: Number(xx.dataset.y),
+                 arm: xx.dataset.arm
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L907-L911` → after: `L501-L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L501-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/154.js#L501-L504) · [Before (L907-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/154.js#L907-L911)

```diff
-             })
-           })(),
-           or = null;
-         return () => {
-           rr(), Wr(), null === or || void 0 === or || or()
+             }(Ex), xx, Yx.current))
+           }))
+         }, () => {
+           Tx.current = null
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L913` → after: `L506-L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L506-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/154.js#L506-L542) · [Before (L913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/154.js#L913)

```diff
-       }
+       }), [Tx]);
+       const Qx = null !== cx && void 0 !== cx ? cx : bx.current;
+       return (0, hx.jsx)("div", {
+         ref: px,
+         className: rx()("CrosshairShapes", {
+           CrosshairInPreview: Hx,
+           CrosshairInEditor: Kx || Hx,
+           CrosshairSpreads: void 0 !== Tx
+         }),
+         children: (0, hx.jsx)("div", {
+           className: "CrosshairShapesOrigin",
+           style: {
+             left: dx.x,
+             top: dx.y,
+             opacity: Ex.opacity / 100
+           },
+ ... (21 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L915` → after: `L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/154.js#L544) · [Before (L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/154.js#L915)

```diff
-   41939: (rr, Wr, or) => {
+   37430: (xx, Ex, Hx) => {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L918-L919` → after: `L548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/154.js#L548) · [Before (L918-L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/154.js#L918-L919)

```diff
-       e: () => Rr,
-       g: () => dr
+       f: () => jx
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L921-L924` → after: `L550-L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L550-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/154.js#L550-L557) · [Before (L921-L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/154.js#L921-L924)

```diff
-     var mr = or(1398),
-       xr = or(41910);
-     const Vr = new TextDecoder,
-       Zr = new TextEncoder;
+     var Kx = Hx(37414);
+     const rx = "XH1-",
+       vx = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
+       Bx = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
+       ox = ["color", "outlineColor"],
+       fx = 1 + 3 * ox.length + Bx.length + 1,
+       cx = Math.ceil(8 * fx / Math.log2(62)),
+       Tx = rx.length + cx;
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L926-L933` → after: `L559-L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L559-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/154.js#L559-L562) · [Before (L926-L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/154.js#L926-L933)

```diff
-     function dr(rr, Wr) {
-       const or = rr.queries.entityName(Wr);
-       if (or === xr.Tc) return;
-       const Zr = rr.memoryData(rr.scratch(), 4 + or, 4, "entity_name's answer");
-       if (!Zr) return;
-       const dr = Zr.getUint32(0, !0),
-         Rr = Vr.decode(new Uint8Array(Zr.buffer, Zr.byteOffset + 4, or));
-       return (0, mr.d)(Rr, !1, dr === xr._d ? null : dr)
+     function px(xx) {
+       let Ex = 90;
+       for (const Hx of xx) Ex = 31 * Ex + Hx & 255;
+       return Ex
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L936-L940` → after: `L567-L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L567-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/154.js#L567-L577) · [Before (L936-L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/154.js#L936-L940)

```diff
-     function Rr(rr, Wr, or) {
-       const mr = Zr.encode(or);
-       if (mr.length > xr.Ib) return !1;
-       const Vr = rr.memoryView(Uint8Array, rr.scratch(), mr.length, "has_effect's name");
-       return !!Vr && (Vr.set(mr), 1 === rr.queries.hasEffect(Wr, mr.length))
+     function Zx(xx, Ex) {
+       let Hx = 0n;
+       for (const rx of xx) {
+         const xx = hx.indexOf(rx);
+         if (xx < 0) return null;
+         Hx = Hx * Px + BigInt(xx)
+       }
+       if (Hx >> BigInt(8 * Ex) !== 0n) return null;
+       const Kx = [];
+       for (let rx = 0; rx < Ex; rx++) Kx.unshift(Number(0xffn & Hx)), Hx >>= 8n;
+       return Kx
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L959` → after: `L581-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L581-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/154.js#L581-L603) · [Before (L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/154.js#L959)

```diff
-       mr = rr
+       let Ex = "shapes" === xx.style ? 1 : 0;
+       vx.forEach(((Hx, Kx) => {
+         xx[Hx] && (Ex |= 1 << Kx + 1)
+       }));
+       const Hx = [Ex];
+       for (const rx of ox) {
+         const Ex = (0, Kx.g)(rx, xx[rx]);
+         Hx.push(Ex >> 16 & 255, Ex >> 8 & 255, 255 & Ex)
+       }
+       for (const rx of Bx) {
+         const {
+           min: Ex,
+           step: vx
+         } = Kx.c[rx];
+         Hx.push(Math.round(((0, Kx.g)(rx, xx[rx]) - Ex) / vx))
+       }
+ ... (7 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L963` → after: `L607-L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L607-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/154.js#L607-L611) · [Before (L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/154.js#L963)

```diff
-       mr === rr && (mr = null)
+       for (const Ex of xx.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${cx}})`, "gi"))) {
+         const xx = Sx(Zx(Ex[1], fx));
+         if (xx) return xx
+       }
+       return null
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L966-L968` → after: `L614-L633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L614-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/154.js#L614-L633) · [Before (L966-L968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/154.js#L966-L968)

```diff
-     function Zr() {
-       var rr;
-       null === (rr = mr) || void 0 === rr || rr()
+     function Sx(xx) {
+       if (!xx || xx.length !== fx || px(xx.slice(0, -1)) !== xx[xx.length - 1]) return null;
+       const Ex = xx[0],
+         Hx = {
+           ...Kx.f,
+           style: 1 & Ex ? "shapes" : "classic"
+         };
+       vx.forEach(((xx, Kx) => {
+         Hx[xx] = 0 !== (Ex & 1 << Kx + 1)
+       }));
+       let rx = 1;
+       for (const Kx of ox) Hx[Kx] = xx[rx] << 16 | xx[rx + 1] << 8 | xx[rx + 2], rx += 3;
+       for (const vx of Bx) {
+         const {
+           min: Ex,
+           step: Bx
+ ... (4 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L971` → after: `L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/154.js#L636) · [Before (L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/154.js#L971)

```diff
-   41926: (rr, Wr, or) => {
+   37414: (xx, Ex, Hx) => {
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L973-L987` → after: `L638-L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L638-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/154.js#L638-L639) · [Before (L973-L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/154.js#L973-L987)

```diff
-       B: () => Qr,
-       C: () => wr,
-       D: () => Kr,
-       F: () => Lr,
-       I: () => Ur,
-       L: () => Cr,
-       M: () => kr,
-       O: () => Br,
-       Q: () => Gr,
-       R: () => Dr,
-       V: () => zr,
-       W: () => pr,
-       _: () => lr,
-       d: () => xr,
-       e: () => cr,
+       c: () => Kx,
+       f: () => rx,
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L992-L996` → after: `L644-L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L644-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/154.js#L644-L645) · [Before (L992-L996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/154.js#L992-L996)

```diff
-       q: () => fr,
-       r: () => Fr,
-       v: () => br,
-       w: () => Ar,
-       y: () => ar
+       o: () => ox,
+       s: () => Bx
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1000-L1028` → after: `L648-L723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L648-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/154.js#L648-L723) · [Before (L1000-L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/154.js#L1000-L1028)

```diff
-       Chat: 49,
-       UiRequestResponded: 91,
-       CodeCollab: 89,
-       SetCustomLobbyBlock: 60,
-       UpdateBook: 56,
-       UpdateBoard: 33,
-       UpdateMyCosmetic: 45,
-       PlayEmote: 90,
-       ReqDiscordReportKey: 9,
-       UserReport: 11,
-       LobbyReport: 12,
-       CustomGameReport: 13,
-       IgnoreUser: 34,
-       ShopMenuChanged: 26,
-       GeneralCookieSet: 72,
-       CompleteTask: 69,
- ... (13 more removed lines; see GitHub link above)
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
+ ... (60 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1031` → after: `L726-L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L726-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/154.js#L726-L735) · [Before (L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/154.js#L1031)

```diff
-       return !ArrayBuffer.isView(rr) || rr instanceof DataView ? Array.isArray(rr) ? rr.map((rr => Wr(rr))) : rr : Array.from(rr, (rr => Wr(rr)))
+       var Hx;
+       const {
+         min: vx,
+         max: Bx,
+         step: ox
+       } = Kx[xx];
+       if (!Number.isFinite(Ex)) return rx[xx];
+       const fx = (null !== (Hx = String(ox).split(".")[1]) && void 0 !== Hx ? Hx : "").length,
+         cx = Number((Math.round(Ex / ox) * ox).toFixed(fx));
+       return Math.min(Bx, Math.max(vx, cx))
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1034-L1038` → after: `L738-L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L738-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/154.js#L738-L742) · [Before (L1034-L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/154.js#L1034-L1038)

```diff
-     function Zr(rr) {
-       if ("string" !== typeof rr) return rr;
-       for (let Wr = 0; Wr < rr.length; Wr++) {
-         const or = rr.charCodeAt(Wr);
-         if (or >= 55296 && or <= 57343) return Rr.decode(dr.encode(rr))
+     function Bx(xx, Ex, Hx) {
+       const Kx = "number" === typeof Hx ? vx(Ex, Hx) : Hx;
+       return {
+         ...xx,
+         [Ex]: Kx
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1054-L1065` → after: `L746-L748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L746-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/154.js#L746-L748) · [Before (L1054-L1065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/154.js#L1054-L1065)

```diff
-     function Sr(rr) {
-       return null === rr || "object" !== typeof rr ? rr : [Vr(rr.OW, gr), Vr(rr.tR, gr)]
-     }
- 
-     function Er(rr) {
-       return null === (Wr = rr) || "object" !== typeof Wr ? Wr : [Zr(Wr.LZ), Zr(Wr.lZ)];
-       var Wr
-     }
- 
-     function Br(rr) {
-       return null === (Wr = rr) || "object" !== typeof Wr ? Wr : [Wr.id, Wr.En];
-       var Wr
+     function ox(xx, Ex) {
+       let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
+       return Object.keys(rx).every((Kx => Hx.includes(Kx) || xx[Kx] === Ex[Kx]))
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1069-L1070` → after: `L752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/154.js#L752) · [Before (L1069-L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/154.js#L1069-L1070)

```diff
-       return null === (Wr = rr) || "object" !== typeof Wr ? Wr : [Wr.po, Zr(Wr.Ko), Wr.Qo, Zr(Wr.Co), Wr.Oo, Wr.ko, Wr.CX, Zr(Wr.AX), Zr(Wr.fX)];
-       var Wr
+       return ox(xx, rx)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1074-L1075` → after: `L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/154.js#L756) · [Before (L1074-L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/154.js#L1074-L1075)

```diff
-       return null === (Wr = rr) || "object" !== typeof Wr ? Wr : [Vr(Wr.cX, gr), Wr.bX];
-       var Wr
+       return `#${xx.toString(16).padStart(6,"0")}`
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1079-L1080` → after: `L760-L761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L760-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/154.js#L760-L761) · [Before (L1079-L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/154.js#L1079-L1080)

```diff
-       return null === (Wr = rr) || "object" !== typeof Wr ? Wr : [Vr(Wr.PX, (rr => Zr(rr))), Zr(Wr.jX), Wr.rn];
-       var Wr
+       const Ex = /^#?([0-9a-f]{6})$/i.exec(xx.trim());
+       return Ex ? parseInt(Ex[1], 16) : null
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1083-L1085` → after: `L779-L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L779-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/154.js#L779-L785) · [Before (L1083-L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/154.js#L1083-L1085)

```diff
-     function Dr(rr) {
-       return null === (Wr = rr) || "object" !== typeof Wr ? Wr : [Vr(Wr.Ug, gr), Zr(Wr.zg), Zr(Wr.Dg), Wr.pg];
-       var Wr
+     function Tx() {
+       if (null === fx) {
+         var xx;
+         const Ex = rx.j.getItem(ox);
+         fx = null !== (xx = "string" === typeof Ex ? (0, vx.c)(Ex) : null) && void 0 !== xx ? xx : Bx.f
+       }
+       return fx
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1089-L1090` → after: `L789-L790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L789-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/154.js#L789-L790) · [Before (L1089-L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/154.js#L1089-L1090)

```diff
-       return null === (Wr = rr) || "object" !== typeof Wr ? Wr : [Zr(Wr.OV), Zr(Wr.kV)];
-       var Wr
+       fx = xx, (0, Bx.m)(xx) ? rx.j.removeItem(ox) : rx.j.setItem(ox, (0, vx.f)(xx));
+       for (const Ex of cx) Ex()
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1094-L1095` → after: `L794-L796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L794-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/154.js#L794-L796) · [Before (L1094-L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/154.js#L1094-L1095)

```diff
-       return null === (Wr = rr) || "object" !== typeof Wr ? Wr : [Zr(Wr.BX)];
-       var Wr
+       return cx.add(xx), () => {
+         cx.delete(xx)
+       }
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1098-L1099` → after: `L799-L806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L799-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/154.js#L799-L806) · [Before (L1098-L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/154.js#L1098-L1099)

```diff
-     function Lr(rr) {
-       return Zr(rr)
+     function Px() {
+       const [xx, Ex] = (0, Kx.useState)(Tx);
+       return (0, Kx.useEffect)((() => {
+         const xx = () => {
+           Ex(Tx())
+         };
+         return xx(), hx(xx)
+       }), []), xx
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1101-L1104` → after: `L808-L811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L808-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/154.js#L808-L811) · [Before (L1101-L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/154.js#L1101-L1104)

```diff
- 
-     function lr(rr) {
-       return null === (Wr = rr) || "object" !== typeof Wr ? Wr : [Zr(Wr.NX), Zr(Wr.UX), Zr(Wr.policy), Zr(Wr.eR), Vr(Wr.zX, (rr => Zr(rr)))];
-       var Wr
+   },
+   40732: (xx, Ex, Hx) => {
+     function Kx(xx, Ex, Hx, Kx) {
+       return !(Hx && !xx.aimable) && (!Ex || xx.gun && "head" !== Kx)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1108` → after: `L815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/154.js#L815) · [Before (L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/154.js#L1108)

```diff
-       return nr(rr)
+       return Math.max(.1 * xx, 1)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1111-L1112` → after: `L818-L819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L818-L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/154.js#L818-L819) · [Before (L1111-L1112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/154.js#L1111-L1112)

```diff
-     function Fr(rr) {
-       return nr(rr)
+     function vx(xx, Ex) {
+       return !xx && Ex
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1115-L1117` → after: `L853-L864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L853-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/154.js#L853-L864) · [Before (L1115-L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/154.js#L1115-L1117)

```diff
-     function ar(rr) {
-       return null === (Wr = rr) || "object" !== typeof Wr ? Wr : [Zr(Wr.aX)];
-       var Wr
+     function Bx(xx, Ex) {
+       const Hx = {
+           hook: Ex
+         },
+         Bx = rx[xx];
+       if (Bx.push(Hx), "crosshairAccuracy" === xx && null !== Kx) {
+         const xx = Kx;
+         Kx = null, vx.crosshairAccuracy(xx)
+       }
+       return () => {
+         const xx = Bx.indexOf(Hx); - 1 !== xx && Bx.splice(xx, 1)
+       }
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1120` → after: `L867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/154.js#L867) · [Before (L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/154.js#L1120)

```diff
-     function Cr(rr) {
+     function ox() {
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1124-L1126` → after: `L878-L879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L878-L879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/154.js#L878-L879) · [Before (L1124-L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/154.js#L1124-L1126)

```diff
-     function Ar(rr) {
-       return null === (Wr = rr) || "object" !== typeof Wr ? Wr : [Zr(Wr.Bn), Zr(Wr.Nn)];
-       var Wr
+     function rx(xx, Ex) {
+       return xx && !Ex
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1129-L1130` → after: `L882-L883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L882-L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/154.js#L882-L883) · [Before (L1129-L1130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/154.js#L1129-L1130)

```diff
-     function fr(rr) {
-       return Zr(rr)
+     function vx() {
+       return rx(Kx.d.get("isTouchScreen"), Kx.d.get("clientEscMenuOptions").touchActionButtons)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1132-L1134` → after: `L885-L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L885-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/154.js#L885-L888) · [Before (L1132-L1134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/154.js#L1132-L1134)

```diff
- 
-     function wr(rr) {
-       return Sr(rr)
+   },
+   11533: (xx, Ex, Hx) => {
+     function Kx(xx, Ex) {
+       return 0 === xx.length ? 0 : xx[Math.min(xx.length - 1, Math.floor(Ex * xx.length))]
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1138` → after: `L892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/154.js#L892) · [Before (L1138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/154.js#L1138)

```diff
-       return Sr(rr)
+       return xx.toFixed(1)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1142-L1143` → after: `L906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/154.js#L906) · [Before (L1142-L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/154.js#L1142-L1143)

```diff
-       return null === (Wr = rr) || "object" !== typeof Wr ? Wr : [Zr(Wr.iX)];
-       var Wr
+       return xx === (0, Kx.e)().XM ? (0, Kx.e)().gM : xx
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1145-L1150` → after: `L908-L1065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L908-L1065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/154.js#L908-L1065) · [Before (L1145-L1150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/154.js#L1145-L1150)

```diff
- 
-     function hr(rr) {
-       return (Xr ??= (0, mr.i)().map((rr => rr.name)), Xr).map((Wr => {
-         return "string" === typeof(or = rr[Wr]) ? Zr(or) : Vr(or, gr);
-         var or
-       }))
+   },
+   40301: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       e: () => Qx
+     });
+     var Kx = Hx(12032),
+       rx = Hx(873),
+       vx = Hx(7234),
+       Bx = Hx(12026),
+       ox = Hx(40304),
+       fx = Hx(40364),
+       cx = Hx(40309),
+       Tx = Hx(480),
+       px = Hx.n(Tx),
+       hx = Hx(3130),
+       Px = Hx(40357),
+ ... (142 more added lines; see GitHub link above)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1152-L1154` → after: `L1067-L1164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1067-L1164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/154.js#L1067-L1164) · [Before (L1152-L1154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/154.js#L1152-L1154)

```diff
- 
-     function cr(rr) {
-       return Zr(rr)
+     const Qx = new class {
+       constructor() {
+         this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new Yx.c, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Zx.l.subscribe("appManagerUpdated|soundVolume", (xx => {
+           const Ex = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
+           for (const Hx of Ex) Hx.setGlobalVolume(xx)
+         }))
+       }
+       play(xx, Ex) {
+         var Hx;
+         let vx, Bx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (Hx = (0, hx.e)()) || void 0 === Hx ? void 0 : Hx.gM,
+           ox = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Px.b,
+           fx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Px.d,
+           Tx = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+         var Zx;
+         (0, hx.e)() ? vx = !!Array.isArray(Bx) || (0, cx.e)(Bx) !== (null === (Zx = (0, hx.e)()) || void 0 === Zx ? void 0 : Zx.gM): vx = !1;
+         const jx = (0, Kx.k)(xx),
+ ... (82 more added lines; see GitHub link above)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1158-L1159` → after: `L1175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/154.js#L1175) · [Before (L1158-L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/154.js#L1158-L1159)

```diff
-       return null === (Wr = rr) || "object" !== typeof Wr ? Wr : [Zr(Wr.QX), Zr(Wr.FX)];
-       var Wr
+       return (0, Kx.b)(rx, xx)
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1161-L1164` → after: `L1177-L1181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1177-L1181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/154.js#L1177-L1181) · [Before (L1161-L1164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/154.js#L1161-L1164)

```diff
- 
-     function Gr(rr) {
-       return null === (Wr = rr) || "object" !== typeof Wr ? Wr : [Wr.DX, Wr.pX, Wr.KX];
-       var Wr
+   },
+   40830: (xx, Ex, Hx) => {
+     function Kx(xx, Ex) {
+       var Hx, Kx, rx, vx, Bx, ox, fx, cx;
+       return xx.name === Ex.name && ((null === (Hx = xx.attributes) || void 0 === Hx || null === (Kx = Hx.customAttributes) || void 0 === Kx ? void 0 : Kx.stackKey) === (null === (rx = Ex.attributes) || void 0 === rx || null === (vx = rx.customAttributes) || void 0 === vx ? void  … [truncated]
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1167` → after: `L1187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/154.js#L1187) · [Before (L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/154.js#L1167)

```diff
-   40756: (rr, Wr, or) => {
+   40937: (xx, Ex, Hx) => {
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1184` → after: `L1204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/154.js#L1204) · [Before (L1184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/154.js#L1184)

```diff
-       e: () => Zr,
+       d: () => Bx,
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1186` → after: `L1206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/154.js#L1206) · [Before (L1186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/154.js#L1186)

```diff
-       l: () => Vr,
+       k: () => vx,
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1190` → after: `L1210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/154.js#L1210) · [Before (L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/154.js#L1190)

```diff
-   40753: (rr, Wr, or) => {
+   40932: (xx, Ex, Hx) => {
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1192` → after: `L1212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/154.js#L1212) · [Before (L1192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/154.js#L1192)

```diff
-       e: () => gr
+       b: () => ox
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1194-L1200` → after: `L1214-L1232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1214-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/154.js#L1214-L1232) · [Before (L1194-L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/154.js#L1194-L1200)

```diff
-     var mr = or(40756),
-       xr = or(11845);
-     const Vr = [],
-       Zr = [],
-       dr = [],
-       Rr = [];
-     for (const Xr of Object.keys(xr.k))(0, mr.h)(Xr) ? Vr.push(Xr) : (0, mr.n)(Xr) && Zr.push(Xr), (0, mr.l)(Xr) && dr.push(Xr), (Xr.includes(" Bed Head") || Xr.includes(" Strongbed Head")) && Rr.push(Xr);
+     var Kx = Hx(40937),
+       rx = Hx(12047);
+     let vx = null;
+ 
+     function Bx() {
+       if (null !== vx) return vx;
+       const xx = [],
+         Ex = [],
+         Hx = [],
+         Bx = [];
+       for (const vx of Object.keys(rx.o))(0, Kx.h)(vx) ? xx.push(vx) : (0, Kx.n)(vx) && Ex.push(vx), (0, Kx.k)(vx) && Hx.push(vx), (vx.includes(" Bed Head") || vx.includes(" Strongbed Head")) && Bx.push(vx);
+       return vx = {
+         leafBeds: xx,
+         woolBeds: Ex,
+         strongBeds: Hx,
+         beds: [...xx, ...Ex, ...Hx],
+ ... (3 more added lines; see GitHub link above)
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1202-L1206` → after: `L1234-L1248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1234-L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/154.js#L1234-L1248) · [Before (L1202-L1206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/154.js#L1202-L1206)

```diff
-       leafBeds: Vr,
-       woolBeds: Zr,
-       strongBeds: dr,
-       beds: [...Vr, ...Zr, ...dr],
-       bedHeads: Rr,
+       get leafBeds() {
+         return Bx().leafBeds
+       },
+       get woolBeds() {
+         return Bx().woolBeds
+       },
+       get strongBeds() {
+         return Bx().strongBeds
+       },
+       get beds() {
+         return Bx().beds
+       },
+       get bedHeads() {
+         return Bx().bedHeads
+       },
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1210-L1227` → after: `L1252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/154.js#L1252) · [Before (L1210-L1227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/154.js#L1210-L1227)

```diff
-   41991: (rr, Wr, or) => {
-     or.d(Wr, {
-       e: () => Vr,
-       f: () => dr
-     });
-     var mr = or(423),
-       xr = or(11931);
-     const Vr = new Set(xr.m),
-       Zr = new Map;
- 
-     function dr(rr, Wr) {
-       let or = Zr.get(Wr);
-       void 0 === or && (or = new Map, Zr.set(Wr, or));
-       let xr = or.get(rr);
-       return void 0 === xr && (xr = `${rr}${(0,mr.x)(Wr)}`, or.set(rr, xr)), xr
-     }
- ... (2 more removed lines; see GitHub link above)
+   8841: (xx, Ex, Hx) => {
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1229-L1231` → after: `L1254-L1255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1254-L1255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/154.js#L1254-L1255) · [Before (L1229-L1231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/154.js#L1229-L1231)

```diff
-       c: () => Zr,
-       e: () => xr,
-       i: () => Rr,
+       d: () => Bx,
+       h: () => rx,
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1233-L1235` → after: `L1257-L1260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1257-L1260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/154.js#L1257-L1260) · [Before (L1233-L1235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/154.js#L1233-L1235)

```diff
-       m: () => gr,
-       q: () => mr,
-       r: () => dr
+       n: () => vx,
+       p: () => cx,
+       r: () => Kx,
+       v: () => ox
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/154.js` (Changed code · before: `L1259` → after: `L1284-L1285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4R1284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-1046c65a615e3aa10d1c8558616eca6d4fb274ec524214f2cebcc939898843a4) · [After (L1284-L1285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/154.js#L1284-L1285) · [Before (L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/154.js#L1259)

```diff
-   }
+   },
+   37426: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/155.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/155.js` (58 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/155.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/155.js#L4)

```diff
-   8699: (rr, Wr, or) => {
+   40926: (xx, Ex, Hx) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L8` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/155.js#L7) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/155.js#L8)

```diff
-       h: () => Vr
+       i: () => ux
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L10-L13` → after: `L9-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L9-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/155.js#L9-L35) · [Before (L10-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/155.js#L10-L13)

```diff
-     var mr = or(1079);
-     class xr extends Error {
-       constructor(rr) {
-         super("The game server didn't answer in time"), this.leg = rr, this.name = "SeatRequestTimedOut"
+     var Kx = Hx(3760),
+       rx = Hx(1766),
+       vx = Hx(76),
+       Bx = Hx(8841),
+       ox = Hx(3726),
+       fx = Hx(1513),
+       cx = Hx(2437),
+       Tx = Hx(2395),
+       px = Hx(1772),
+       hx = Hx(1391),
+       Px = Hx(40932),
+       Zx = Hx(1311),
+       jx = Hx.n(Zx),
+       Yx = Hx(1632),
+       Sx = Hx(1700),
+       dx = Hx(1497),
+ ... (11 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L16` → after: `L141-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L141-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/155.js#L141-L173) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/155.js#L16)

```diff
-     const Vr = new class {
+     const Rx = (0, vx.memo)((function(xx) {
+       let {
+         children: Ex,
+         restedEffect: Hx,
+         Fo: Kx,
+         setChosenRestedEffect: rx
+       } = xx;
+       return Hx === Kx ? (0, Gx.jsx)(px.m, {
+         onClick: xx => {
+           xx.stopPropagation()
+         },
+         children: Ex
+       }) : (0, Gx.jsx)(px.i, {
+         onClick: xx => {
+           rx(Hx), xx.stopPropagation()
+         },
+ ... (17 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L18` → after: `L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/155.js#L175) · [Before (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/155.js#L18)

```diff
-         this.count = 0, this.answers = 0, this.waiting = new Set
+         this.fullTiltSinceMs = null
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L20-L21` → after: `L177-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L177-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/155.js#L177-L183) · [Before (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/155.js#L20-L21)

```diff
-       get answered() {
-         return this.answers
+       update(xx, Ex, Hx) {
+         const Kx = (0, Tx.k)(xx, Ex.lookDeadzone);
+         if (Math.hypot(Kx.x, Kx.y) < .9 || Math.abs(Kx.x) < Math.abs(Kx.y)) return this.fullTiltSinceMs = null, 1;
+         null === this.fullTiltSinceMs && (this.fullTiltSinceMs = Hx);
+         const rx = (vx = Ex.lookSensitivityX, Math.min(1, 100 / vx));
+         var vx;
+         return 1 + (1.6 - 1) * Math.max(0, Math.min(1, (Hx - this.fullTiltSinceMs - 250 * rx) / (200 * rx)))
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L23-L24` → after: `L185-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L185-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/155.js#L185-L186) · [Before (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/155.js#L23-L24)

```diff
-       answer() {
-         this.answers++
+       reset() {
+         this.fullTiltSinceMs = null
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L26-L28` → after: `L188-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L188-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/155.js#L188-L294) · [Before (L26-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/155.js#L26-L28)

```diff
-       add() {
-         this.count++;
-         for (const rr of this.waiting) rr()
+     }
+     const hx = (xx, Ex, Hx, Kx, rx) => {
+         let vx = 1;
+         return "boost" === Hx.lookCurve ? vx = xx.update(Ex, Hx, rx) : xx.reset(),
+           function(xx, Ex) {
+             let {
+               yawBoost: Hx = 1,
+               aiming: Kx = !1
+             } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+             const rx = (0, Tx.i)((0, Tx.k)(xx, Ex.lookDeadzone), Ex.lookCurve),
+               vx = 220 * Math.PI / 180,
+               Bx = Kx ? Ex.aimLookSensitivity / 100 : 1,
+               ox = Ex.lookSensitivityX / 100 * Bx,
+               fx = Ex.lookSensitivityY / 100 * Bx;
+             return {
+               yawRadPerSec: rx.x * vx * ox * Hx * (Ex.invertLookX ? -1 : 1),
+ ... (91 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L30-L31` → after: `L296-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L296-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/155.js#L296-L297) · [Before (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/155.js#L30-L31)

```diff
-       remove() {
-         this.count--
+       update(xx, Ex) {
+         return xx ? (this.lostAtMs = null, !1) : (this.lostAtMs ??= Ex, Ex - this.lostAtMs >= 250)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L33-L41` → after: `L299-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L299-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/155.js#L299-L300) · [Before (L33-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/155.js#L33-L41)

```diff
-       whenSlow(rr) {
-         return this.count > 0 || rr.aborted ? Promise.resolve(!rr.aborted) : new Promise((Wr => {
-           const or = () => {
-             this.waiting.delete(or), Wr(!rr.aborted)
-           };
-           this.waiting.add(or), rr.addEventListener("abort", or, {
-             once: !0
-           })
-         }))
+       reset() {
+         this.lostAtMs = null
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L43` → after: `L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/155.js#L302) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/155.js#L43)

```diff
-     };
+     }
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L45-L48` → after: `L304-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L304-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/155.js#L304-L305) · [Before (L45-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/155.js#L45-L48)

```diff
-       constructor(rr) {
-         this.timeout = void 0, this.slow = void 0, this.countedSlow = !1, this.timeout = new mr.e(45e3, rr), this.slow = new mr.e(8e3, (() => {
-           this.countedSlow = !0, Vr.add()
-         }))
+       constructor(xx, Ex) {
+         this.press = xx, this.release = Ex, this.downAtMs = null, this.token = null, this.latched = !1
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L50-L51` → after: `L307-L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L307-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/155.js#L307-L309) · [Before (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/155.js#L50-L51)

```diff
-       restart() {
-         Vr.answer(), this.uncountSlow(), this.timeout.restart(), this.slow.restart()
+       update(xx, Ex, Hx, Kx) {
+         if (xx && null === this.downAtMs) return this.downAtMs = Hx, this.latched = Kx, void(this.token = this.press(Kx));
+         null !== this.downAtMs && (this.latched ? xx && this.end() : !Ex && Hx - this.downAtMs >= 40 && this.end())
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L53-L54` → after: `L311-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L311-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/155.js#L311-L312) · [Before (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/155.js#L53-L54)

```diff
-       stop() {
-         this.timeout.stop(), this.slow.stop(), this.uncountSlow()
+       isLatched() {
+         return null !== this.downAtMs && this.latched
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L56-L57` → after: `L314-L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L314-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/155.js#L314-L315) · [Before (L56-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/155.js#L56-L57)

```diff
-       answered() {
-         this.stop(), Vr.answer()
+       unlatch() {
+         this.latched = !1
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L59-L60` → after: `L317-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L317-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/155.js#L317-L318) · [Before (L59-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/155.js#L59-L60)

```diff
-       socketOpened() {
-         this.slow.stop(), this.uncountSlow(), Vr.answer()
+       cancel() {
+         null !== this.downAtMs && this.end()
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L62-L63` → after: `L320-L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L320-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/155.js#L320-L322) · [Before (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/155.js#L62-L63)

```diff
-       uncountSlow() {
-         this.countedSlow && (this.countedSlow = !1, Vr.remove())
+       end() {
+         const xx = this.token;
+         this.downAtMs = null, this.token = null, this.latched = !1, this.release(xx)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L67` → after: `L915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/155.js#L915) · [Before (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/155.js#L67)

```diff
-   39532: (rr, Wr, or) => {
+   42092: (xx, Ex, Hx) => {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L69-L71` → after: `L917-L919`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L917-L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/155.js#L917-L919) · [Before (L69-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/155.js#L69-L71)

```diff
-       b: () => mr,
-       c: () => xr,
-       e: () => Vr
+       d: () => cx,
+       g: () => fx,
+       k: () => ox
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L73-L74` → after: `L921-L924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L921-L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/155.js#L921-L924) · [Before (L73-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/155.js#L73-L74)

```diff
-     const mr = 1024,
-       xr = 1024 * mr;
+     var Kx = Hx(1460),
+       rx = Hx(42067);
+     const vx = new TextDecoder,
+       Bx = new TextEncoder;
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L76-L77` → after: `L926-L947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L926-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/155.js#L926-L947) · [Before (L76-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/155.js#L76-L77)

```diff
-     function Vr(rr) {
-       return (rr / xr).toFixed(1)
+     function ox(xx, Ex) {
+       const Hx = xx.queries.entityName(Ex);
+       if (Hx === rx.Ec) return;
+       const Bx = xx.memoryData(xx.scratch(), 4 + Hx, 4, "entity_name's answer");
+       if (!Bx) return;
+       const ox = Bx.getUint32(0, !0),
+         fx = vx.decode(new Uint8Array(Bx.buffer, Bx.byteOffset + 4, Hx));
+       return (0, Kx.d)(fx, !1, ox === rx.Hd ? null : ox)
+     }
+ 
+     function fx(xx, Ex, Hx) {
+       const Kx = Bx.encode(Hx);
+       if (Kx.length > rx.zb) return !1;
+       const vx = xx.memoryView(Uint8Array, xx.scratch(), Kx.length, "has_effect's name");
+       return !!vx && (vx.set(Kx), 1 === xx.queries.hasEffect(Ex, Kx.length))
+     }
+ ... (6 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L80` → after: `L950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/155.js#L950) · [Before (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/155.js#L80)

```diff
-   39786: (rr, Wr, or) => {
+   42144: (xx, Ex, Hx) => {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L82` → after: `L952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/155.js#L952) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/155.js#L82)

```diff
-       b: () => Vr,
+       d: () => Bx,
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L84-L87` → after: `L954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/155.js#L954) · [Before (L84-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/155.js#L84-L87)

```diff
-       j: () => dr,
-       n: () => Zr,
-       p: () => gr,
-       q: () => Xr
+       g: () => rx
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L89-L99` → after: `L956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/155.js#L956) · [Before (L89-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/155.js#L89-L99)

```diff
-     var mr = or(860);
-     const xr = 32 * or(39532).c,
-       Vr = 6144,
-       Zr = 4608,
-       dr = 512,
-       Rr = function() {
-         const rr = Sr(mr.c.maxChunkHorizAddDistance + 1, mr.c.maxChunkVertAddDistance + 1);
-         let Wr = rr;
-         for (; nr(Wr) < rr;) Wr++;
-         return Wr
-       }();
+     let Kx = null;
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L102` → after: `L959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/155.js#L959) · [Before (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/155.js#L102)

```diff
-       return Math.floor(xr * rr / Vr)
+       Kx = xx
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L106-L114` → after: `L963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/155.js#L963) · [Before (L106-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/155.js#L106-L114)

```diff
-       const Wr = nr(rr);
-       let or = mr.c.maxChunkHorizAddDistance,
-         xr = mr.c.maxChunkVertAddDistance;
-       if (Sr(or + 1, xr + 1) <= Wr) return null;
-       for (; Sr(or + 1, xr + 1) > Wr && (or > 0 || xr > 0);) or > xr ? or-- : xr--;
-       return {
-         horizontal: or,
-         vertical: xr
-       }
+       Kx === xx && (Kx = null)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L117-L133` → after: `L966-L968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L966-L968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/155.js#L966-L968) · [Before (L117-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/155.js#L117-L133)

```diff
-     function nr(rr) {
-       return rr - Math.floor(rr / 6)
-     }
- 
-     function Sr(rr, Wr) {
-       const or = (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && Wr >= 2 && rr >= 2.5,
-         mr = Math.max(rr, Wr);
-       let xr = 0;
-       for (let Vr = -mr; Vr <= mr; Vr++)
-         for (let Zr = -mr; Zr <= mr; Zr++)
-           for (let dr = -mr; dr <= mr; dr++) Er(rr, Wr, Vr, or && 1 === Math.abs(Zr) ? 0 : Zr, dr) && xr++;
-       return xr
-     }
- 
-     function Er(rr, Wr, or, mr, xr) {
-       const Vr = or * or + xr * xr;
- ... (1 more removed lines; see GitHub link above)
+     function Bx() {
+       var xx;
+       null === (xx = Kx) || void 0 === xx || xx()
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L136` → after: `L971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/155.js#L971) · [Before (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/155.js#L136)

```diff
-   39781: (rr, Wr, or) => {
+   42079: (xx, Ex, Hx) => {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L140-L141` → after: `L988-L991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L988-L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/155.js#L988-L991) · [Before (L140-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/155.js#L140-L141)

```diff
-       i: () => Tr,
-       j: () => ur,
+       hb: () => Sx,
+       k: () => qx,
+       kb: () => Gx,
+       lb: () => Rx,
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L144` → after: `L994-L996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R994) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L994-L996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/155.js#L994-L996) · [Before (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/155.js#L144)

```diff
-       s: () => Jr
+       s: () => jx,
+       w: () => wx,
+       z: () => Ax
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L146-L168` → after: `L998-L1028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L998-L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/155.js#L998-L1028) · [Before (L146-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/155.js#L146-L168)

```diff
-     var mr = or(860),
-       xr = or(103),
-       Vr = or(773),
-       Zr = or(917),
-       dr = or(5348),
-       Rr = or(6172),
-       gr = or(1133),
-       Xr = or(1465),
-       nr = or(6176),
-       Sr = or(2770),
-       Er = or(6185),
-       Br = or(39786),
-       Nr = or(39791),
-       Ur = or(39798);
-     const zr = 1048576,
-       Dr = 1024 * zr,
- ... (7 more removed lines; see GitHub link above)
+     var Kx = Hx(3688);
+     const rx = {
+       Chat: 49,
+       UiRequestResponded: 91,
+       CodeCollab: 89,
+       SetCustomLobbyBlock: 60,
+       UpdateBook: 56,
+       UpdateBoard: 33,
+       UpdateMyCosmetic: 45,
+       PlayEmote: 90,
+       ReqDiscordReportKey: 9,
+       UserReport: 11,
+       LobbyReport: 12,
+       CustomGameReport: 13,
+       IgnoreUser: 34,
+       ShopMenuChanged: 26,
+ ... (15 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L171-L209` → after: `L1031-L1038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1031-L1038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/155.js#L1031-L1038) · [Before (L171-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/155.js#L171-L209)

```diff
-       const {
-         os: or,
-         deviceMemory: mr
-       } = rr;
-       if (rr.oldIosLowMem) return {
-         footprintBytes: ar,
-         basis: "ios-old",
-         namesLimit: !0
-       };
-       if ("ios" === or) switch ((0, Zr.g)(rr)) {
-         case "ipad_m":
-           return {
-             footprintBytes: fr(Br.b, Wr), basis: "ipad-m", namesLimit: !1
-           };
-         case "ipad":
-           return {
- ... (23 more removed lines; see GitHub link above)
+       return !ArrayBuffer.isView(xx) || xx instanceof DataView ? Array.isArray(xx) ? xx.map((xx => Ex(xx))) : xx : Array.from(xx, (xx => Ex(xx)))
+     }
+ 
+     function Bx(xx) {
+       if ("string" !== typeof xx) return xx;
+       for (let Ex = 0; Ex < xx.length; Ex++) {
+         const Hx = xx.charCodeAt(Ex);
+         if (Hx >= 55296 && Hx <= 57343) return fx.decode(ox.encode(xx))
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L214-L215` → after: `L1046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/155.js#L1046) · [Before (L214-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/155.js#L214-L215)

```diff
-       var Wr;
-       return pr + (0, Nr.i)(null !== (Wr = rr.jsFloor) && void 0 !== Wr ? Wr : null) - Nr.g
+       return xx
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L219` → after: `L1051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/155.js#L1051) · [Before (L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/155.js#L219)

```diff
-       return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pr) + rr * Kr
+       return null === xx || "object" !== typeof xx ? xx : [Bx(xx.policy), Bx(xx.DB)]
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L222-L230` → after: `L1054-L1055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1054-L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/155.js#L1054-L1055) · [Before (L222-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/155.js#L222-L230)

```diff
-     function wr() {
-       let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Gr(),
-         Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Vr.siteUsed;
-       if ("android" !== rr.os || "mobileAndroid" === Wr) return !0;
-       const {
-         footprintBytes: or,
-         basis: mr
-       } = Cr(rr, Ar(rr));
-       return "android" === mr || or > 2 * Dr
+     function hx(xx) {
+       return null === xx || "object" !== typeof xx ? xx : [vx(xx.pH, cx), vx(xx.hT, cx)]
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L233-L235` → after: `L1058-L1060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1058) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1058-L1060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/155.js#L1058-L1060) · [Before (L233-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/155.js#L233-L235)

```diff
-     function Or(rr, Wr) {
-       const or = Math.min(rr, fr(Br.b, Wr));
-       return Wr + Math.max(0, or - Wr) / 2
+     function Px(xx) {
+       return null === (Ex = xx) || "object" !== typeof Ex ? Ex : [Bx(Ex.TT), Bx(Ex.pT)];
+       var Ex
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L238-L262` → after: `L1063-L1065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1063-L1065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/155.js#L1063-L1065) · [Before (L238-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/155.js#L238-L262)

```diff
-     function kr(rr, Wr, or) {
-       var xr, Vr, Zr, Rr, gr;
-       let Xr = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       const Sr = Ar(rr);
-       let {
-         footprintBytes: Nr,
-         basis: Ur,
-         namesLimit: zr
-       } = Cr(rr, Sr);
-       or && (Nr = Or(Nr, Sr), Ur += "+killed", zr = !0), null !== Wr && fr(Wr, Sr) < Nr && (Nr = fr(Wr, Sr), Ur += "+learned", zr = !0), Ur += (0, Er.H)(null !== (xr = rr.x32) && void 0 !== xr ? xr : null) + (0, nr.g)(null !== (Vr = rr.lowRam) && void 0 !== Vr ? Vr : null) + (0,  … [truncated]
-       const Dr = function(rr) {
-           let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pr;
-           const or = Math.floor((rr - Wr) / Kr);
-           return Math.min(Br.b, Math.max(Br.j, or))
-         }(Nr, Sr),
-         Lr = zr && Dr < Br.b ? Math.min(Dr, Br.f) : Dr,
- ... (9 more removed lines; see GitHub link above)
+     function Zx(xx) {
+       return null === (Ex = xx) || "object" !== typeof Ex ? Ex : [Ex.id, Ex.Eo];
+       var Ex
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L268-L280` → after: `L1068-L1070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1068-L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/155.js#L1068-L1070) · [Before (L268-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/155.js#L268-L280)

```diff
-     function Gr() {
-       var rr, Wr, or;
-       return hr ??= {
-         os: (0, xr.getOperatingSystem)(),
-         deviceMemory: navigator.deviceMemory,
-         ...(0, Zr.k)(),
-         oldIosLowMem: (0, Sr.k)()
-       }, {
-         ...hr,
-         x32: null !== (rr = (0, Er.E)()) && void 0 !== rr ? rr : void 0,
-         lowRam: null !== (Wr = (0, nr.f)()) && void 0 !== Wr ? Wr : void 0,
-         jsFloor: null !== (or = (0, dr.b)()) && void 0 !== or ? or : void 0
-       }
+     function jx(xx) {
+       return null === (Ex = xx) || "object" !== typeof Ex ? Ex : [Ex.KE, Bx(Ex.rE), Ex.vE, Bx(Ex.cE), Ex.PE, Ex.ZE, Ex.Jo, Bx(Ex.eo), Bx(Ex.mo)];
+       var Ex
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L283-L284` → after: `L1073-L1075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1073-L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/155.js#L1073-L1075) · [Before (L283-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/155.js#L283-L284)

```diff
-     function tr() {
-       return kr(Gr(), (0, Rr.i)(), (0, gr.T)("wasm").length > 0, Jr())
+     function Yx(xx) {
+       return null === (Ex = xx) || "object" !== typeof Ex ? Ex : [vx(Ex.oT, cx), Ex.fT];
+       var Ex
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L287-L288` → after: `L1078-L1080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1078-L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/155.js#L1078-L1080) · [Before (L287-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/155.js#L287-L288)

```diff
-     function er() {
-       return br ??= (0, Ur.j)(kr(Gr(), null, !1, Jr()).chunkCap), br
+     function Sx(xx) {
+       return null === (Ex = xx) || "object" !== typeof Ex ? Ex : [vx(Ex.WB, (xx => Bx(xx))), Bx(Ex.iB), Ex.zB];
+       var Ex
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L296-L312` → after: `L1083-L1085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1083-L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/155.js#L1083-L1085) · [Before (L296-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/155.js#L296-L312)

```diff
-     function Mr() {
-       let rr = null;
-       try {
-         var Wr;
-         rr = JSON.parse(null !== (Wr = (0, Xr.i)((0, Xr.p)(), Ir)) && void 0 !== Wr ? Wr : "null")
-       } catch {
-         return vr
-       }
-       if ("object" !== typeof rr || null === rr) return vr;
-       const {
-         halvedAt: or,
-         reloadSpent: mr
-       } = rr;
-       return {
-         halvedAt: "number" === typeof or && Number.isFinite(or) ? or : null,
-         reloadSpent: !0 === mr
- ... (1 more removed lines; see GitHub link above)
+     function dx(xx) {
+       return null === (Ex = xx) || "object" !== typeof Ex ? Ex : [vx(Ex.zT, cx), Bx(Ex.NT), Bx(Ex.CT), Ex.sT];
+       var Ex
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L315-L316` → after: `L1088-L1090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1088-L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/155.js#L1088-L1090) · [Before (L315-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/155.js#L315-L316)

```diff
-     function Jr() {
-       return null !== Mr().halvedAt
+     function Gx(xx) {
+       return null === (Ex = xx) || "object" !== typeof Ex ? Ex : [Bx(Ex.nH), Bx(Ex.wH)];
+       var Ex
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L320-L327` → after: `L1094-L1095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1094-L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/155.js#L1094-L1095) · [Before (L320-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/155.js#L320-L327)

```diff
-       const Wr = (0, Xr.p)(),
-         or = JSON.stringify(rr);
-       try {
-         null === Wr || void 0 === Wr || Wr.setItem(Ir, or)
-       } catch {
-         return !1
-       }
-       return (0, Xr.i)(Wr, Ir) === or
+       return null === (Ex = xx) || "object" !== typeof Ex ? Ex : [Bx(Ex.JB)];
+       var Ex
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L330-L340` → after: `L1098-L1099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1098-L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/155.js#L1098-L1099) · [Before (L330-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/155.js#L330-L340)

```diff
-     function Hr() {
-       let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Date.now(),
-         Wr = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-       const or = Mr();
-       return null === or.halvedAt ? qr({
-         halvedAt: rr,
-         reloadSpent: Wr
-       }) ? (br = null, cr = null, "halve") : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent") : or.reloadSpent ? "spent" : qr({
-         ...or,
-         reloadSpent: !0
-       }) ? "reload" : (console.warn("[bloxd-wasm-client] the tab's memory record wouldn't keep: no further step"), "spent")
+     function ax(xx) {
+       return Bx(xx)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L343-L344` → after: `L1102-L1104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1102-L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/155.js#L1102-L1104) · [Before (L343-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/155.js#L343-L344)

```diff
-     function ur() {
-       return cr ??= tr(), cr
+     function Rx(xx) {
+       return null === (Ex = xx) || "object" !== typeof Ex ? Ex : [Bx(Ex.nB), Bx(Ex.wB), Bx(Ex.policy), Bx(Ex.DB), vx(Ex.FB, (xx => Bx(xx)))];
+       var Ex
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L347-L349` → after: `L1107-L1108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1107-L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/155.js#L1107-L1108) · [Before (L347-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/155.js#L347-L349)

```diff
-     function Tr() {
-       var rr;
-       return (null !== (rr = cr) && void 0 !== rr ? rr : tr()).basis
+     function tx(xx) {
+       return px(xx)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L352-L353` → after: `L1111-L1112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1111-L1112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/155.js#L1111-L1112) · [Before (L352-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/155.js#L352-L353)

```diff
-     function Yr(rr, Wr) {
-       return rr.setChunkCap(Wr.chunkCap)
+     function Ax(xx) {
+       return px(xx)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L370-L372` → after: `L1115-L1117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1115-L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/155.js#L1115-L1117) · [Before (L370-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/155.js#L370-L372)

```diff
-     function gr() {
-       var rr, Wr;
-       return null !== (rr = null === (Wr = performance.memory) || void 0 === Wr ? void 0 : Wr.Qp) && void 0 !== rr ? rr : null
+     function bx(xx) {
+       return null === (Ex = xx) || "object" !== typeof Ex ? Ex : [Bx(Ex.ao)];
+       var Ex
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L376` → after: `L1121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/155.js#L1121) · [Before (L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/155.js#L376)

```diff
-       return "floor" === rr ? dr : Zr
+       return xx
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L378-L428` → after: `L1123-L1126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1123-L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/155.js#L1123-L1126) · [Before (L378-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/155.js#L378-L428)

```diff
-     class nr {
-       constructor(rr, Wr) {
-         this.budgetBytes = rr, this.reads = Wr, this.estimate = null, this.shedAt = null
-       }
-       read(rr) {
-         var Wr;
-         const or = this.reads.storedChunks(),
-           mr = this.reads.gpuBytes(),
-           Zr = Math.max(null !== (Wr = this.reads.jsHeapBytes()) && void 0 !== Wr ? Wr : 0, this.reads.jsHeapFloorBytes),
-           dr = xr + rr + Zr + mr + or * Vr;
-         this.estimate = {
-           wasmBytes: rr,
-           jsHeapBytes: Zr,
-           gpuBytes: mr,
-           storedChunks: or,
-           totalBytes: dr
- ... (35 more removed lines; see GitHub link above)
+ 
+     function nx(xx) {
+       return null === (Ex = xx) || "object" !== typeof Ex ? Ex : [Bx(Ex.ko), Bx(Ex.Mo)];
+       var Ex
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L449` → after: `L1130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/155.js#L1130) · [Before (L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/155.js#L449)

```diff
-       return "footprint" !== rr && "gcPressure" !== rr
+       return Bx(xx)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L453` → after: `L1134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/155.js#L1134) · [Before (L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/155.js#L453)

```diff
-       return nr(rr) ? "wasm memory was refused" : "gcPressure" === rr ? "the page's full GCs ran high" : "the tab's footprint reached its budget"
+       return hx(xx)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L462-L463` → after: `L1138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/155.js#L1138) · [Before (L462-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/155.js#L462-L463)

```diff
-       const Wr = Ur + (0, xr.p)(rr) + rr * zr;
-       return Math.ceil((2 * Nr + Wr) / Vr) * Vr
+       return hx(xx)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L476` → after: `L1142-L1143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1142-L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/155.js#L1142-L1143) · [Before (L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/155.js#L476)

```diff
-       return rr >= xr.b ? pr : Kr
+       return null === (Ex = xx) || "object" !== typeof Ex ? Ex : [Bx(Ex.Fo)];
+       var Ex
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L480-L481` → after: `L1146-L1150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1146-L1150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/155.js#L1146-L1150) · [Before (L480-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/155.js#L480-L481)

```diff
-     function Qr(rr, Wr, or) {
-       return rr + Wr + lr > or
+     function qx(xx) {
+       return (Tx ??= (0, Kx.h)().map((xx => xx.name)), Tx).map((Ex => {
+         return "string" === typeof(Hx = xx[Ex]) ? Bx(Hx) : vx(Hx, cx);
+         var Hx
+       }))
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L483-L688` → after: `L1152-L1159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1152-L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/155.js#L1152-L1159) · [Before (L483-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/155.js#L483-L688)

```diff
-     const Fr = {
-       now: () => performance.now(),
-       requestIdle: "function" === typeof requestIdleCallback ? rr => {
-         requestIdleCallback(rr)
-       } : null
-     };
-     class ar {
-       constructor(rr, Wr, or) {
-         let mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Fr;
-         this.memory = rr, this.readPeakStoredChunks = Wr, this.onError = or, this.clock = mr, this.pendingSince = null, this.stepsRefused = !1, this.stepsHeldUntil = null, this.shedding = null, this.sheds = 0, this.gcSheds = 0, this.shedCap = null, this.stopped = !1, this.statsAt … [truncated]
-           reserves: 0,
-           allocations: 0
-         }, this.joinReserveTaken = null, this.ceilingBytes = null, this.ballastCheckAt = -1 / 0, this.ballastPeakBytes = 0, this.distanceInUse = null, this.footprint = null, this.gcPressure = null
-       }
-       setShed(rr, Wr, or) {
-         this.shedding = {
- ... (190 more removed lines; see GitHub link above)
+ 
+     function gx(xx) {
+       return Bx(xx)
+     }
+ 
+     function Vx(xx) {
+       return null === (Ex = xx) || "object" !== typeof Ex ? Ex : [Bx(Ex.LB), Bx(Ex.OB)];
+       var Ex
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/155.js` (Changed code · before: `L692-L693` → after: `L1163-L1169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4R1163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e1b235b0ffbb9706a5141c311e9f29cce3be814197bcd768d18b4ddb706811b4) · [After (L1163-L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/155.js#L1163-L1169) · [Before (L692-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/155.js#L692-L693)

```diff
-       const Wr = (rr, Wr) => `${rr}/${(0,mr.e)(Wr)}`;
-       return `memory ${(0,mr.e)(rr.memoryBytes)} live ${(0,mr.e)(rr.liveBytes)} peak ${(0,mr.e)(rr.peakLiveBytes)} unused ${(0,mr.e)(rr.unusedBytes)} ceiling ${(0,mr.e)(rr.ceilingBytes)} MiB; grows upFront ${Wr(rr.grows.upFront,rr.grownBytes.upFront)} ahead ${Wr(rr.grows.ahead,rr … [truncated]
+       return null === (Ex = xx) || "object" !== typeof Ex ? Ex : [Ex.PT, Ex.ZT, Ex.jT];
+       var Ex
+     }
+   },
+   40937: (xx, Ex, Hx) => {
+     function Kx(xx) {
+       return xx.includes("Leaf Bed")
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/156.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/156.js` (54 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb)

#### 1. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/156.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/156.js#L4-L6)

```diff
-   39972: (rr, Wr, or) => {
-     or.r(Wr), or.d(Wr, {
-       default: () => JW
+   9160: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       b: () => Bx,
+       f: () => ox
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L8-L41` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/156.js#L9-L11) · [Before (L8-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/156.js#L8-L41)

```diff
-     var mr = or(412),
-       xr = or(4717),
-       Vr = or(4683),
-       Zr = or(4735),
-       dr = or(5864),
-       Rr = or(1329),
-       gr = or(37),
-       Xr = or(2083),
-       nr = or(1618),
-       Sr = or(1733),
-       Er = or(1247),
-       Br = or.n(Er),
-       Nr = or(2016),
-       Ur = or(68),
-       zr = or(79),
-       Dr = or(2735),
- ... (18 more removed lines; see GitHub link above)
+     var Kx = Hx(113);
+     const rx = "AW-16469618203",
+       vx = !(0, Kx.isMobileApp)();
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L43-L251` → after: `L13-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L13-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/156.js#L13-L33) · [Before (L43-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/156.js#L43-L251)

```diff
-     function er(rr) {
-       var Wr;
-       let {
-         eventName: or,
-         children: mr
-       } = rr;
-       const {
-         t: xr
-       } = (0, Rr.v)(), Vr = Ar.d[or], [Zr, dr] = (0, Ur.useState)((() => Date.now() >= Vr.endsAt.getTime())), [gr, Xr] = (0, Ur.useState)("overall"), nr = function(rr, Wr) {
-         const {
-           userContext: or,
-           isUserContextUpdating: mr
-         } = (0, Lr.d)(), xr = `${rr}:${Wr}`, [Vr, Zr] = (0, Ur.useState)({
-           requestKey: xr,
-           leaderboard: {
-             status: "loading"
- ... (193 more removed lines; see GitHub link above)
+     function Bx() {
+       vx && window.gtag("config", rx)
+     }
+ 
+     function ox() {
+       vx && (window.gtag ? window.gtag("event", "conversion", {
+         send_to: `${rx}/ipUBCJKWoJUZEJvcqa09`
+       }) : console.error("window.gtag not defined"))
+     }
+   },
+   40465: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       c: () => vx,
+       f: () => Bx,
+       g: () => ox
+     });
+ ... (5 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L255-L299` → after: `L37-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L37-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/156.js#L37-L40) · [Before (L255-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/156.js#L255-L299)

```diff
-       let {
-         event: Wr,
-         progress: or
-       } = rr;
-       const {
-         t: mr
-       } = (0, Rr.v)(), xr = null !== or && Wr.prizeGoals.some(((rr, Wr) => or[Wr] >= rr.target));
-       let Vr = 1 === Wr.prizeGoals.length ? "gameEvents:goalHeading" : "gameEvents:goalsHeading";
-       return xr && (Vr = "gameEvents:prizeEarned"), (0, br.jsxs)("div", {
-         className: "GameEventPanelGoals",
-         children: [(0, br.jsx)("div", {
-           className: "GameEventPanelGoalsHeading",
-           children: mr(Vr)
-         }), (0, br.jsx)("div", {
-           className: "GameEventPanelGoalRow",
-           children: Wr.prizeGoals.map(((rr, Wr) => {
- ... (29 more removed lines; see GitHub link above)
+       if (Kx === xx) return !1;
+       Kx = xx;
+       for (const Ex of rx) Ex();
+       return !0
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L308-L401` → after: `L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/156.js#L44) · [Before (L308-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/156.js#L308-L401)

```diff
-       let {
-         gameNameWithVariation: Wr
-       } = rr;
-       const or = (0, vr.w)(Wr),
-         [mr, xr] = (0, Ur.useState)(null);
-       if ((0, Ur.useEffect)((() => {
-           if (!or) return;
-           let rr = !0;
-           return (0, Mr.g)(or).then((Wr => {
-             rr && xr(Wr)
-           })).catch((rr => {
-             console.error(`Failed to load the page copy for ${or.name}`, rr)
-           })), () => {
-             rr = !1
-           }
-         }), [or]), !or || !mr || mr.name !== or.name) return null;
- ... (78 more removed lines; see GitHub link above)
+       rx.push(xx)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L403-L427` → after: `L46-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L46-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/156.js#L46-L55) · [Before (L403-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/156.js#L403-L427)

```diff
-     var Tr = or(1644),
-       Yr = or(103),
-       sr = or(1270),
-       yr = or(37489),
-       ir = or(1960),
-       Pr = or(1820),
-       jr = or(1806),
-       rW = or(1902),
-       WW = or(1753),
-       oW = or(1604),
-       mW = or(2700),
-       xW = or(721),
-       VW = or(707),
-       ZW = or(423),
-       dW = or(1224),
-       RW = or(1839),
- ... (9 more removed lines; see GitHub link above)
+   },
+   40446: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       c: () => ox,
+       e: () => Bx,
+       i: () => fx
+     });
+     var Kx = Hx(40455);
+     let rx = 0;
+     const vx = new Set;
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L430-L451` → after: `L58-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L58-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/156.js#L58-L68) · [Before (L430-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/156.js#L430-L451)

```diff
-       let {
-         preview: Wr,
-         isBroken: or
-       } = rr;
-       const mr = null === Wr ? null : (0, Vr.g)(Wr, "small"),
-         Zr = (0, xr.f)(null !== mr && void 0 !== mr ? mr : Vr.s);
-       return null === Wr ? (0, br.jsx)("div", {
-         className: Br()("FeaturedGamesPopupSlotThumbnail FeaturedGamesPopupSlotThumbnailEmpty", {
-           FeaturedGamesPopupSlotThumbnailBroken: or
-         }),
-         children: (0, br.jsx)(Tr.e, {
-           name: or ? "triangle-exclamation" : "star"
-         })
-       }) : (0, br.jsx)("div", {
-         className: Br()("FeaturedGamesPopupSlotThumbnail", dr.h),
-         style: (0, dr.d)(Zr),
- ... (6 more removed lines; see GitHub link above)
+       rx++;
+       const Ex = (0, Kx.f)(),
+         Hx = () => {
+           if (Ex(), rx--, 0 === rx)
+             for (const xx of [...vx]) xx()
+         };
+       return xx.then(Hx, Hx), xx
+     }
+ 
+     function ox() {
+       return rx > 0
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L455-L560` → after: `L72-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L72-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/156.js#L72-L79) · [Before (L455-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/156.js#L455-L560)

```diff
-       let {
-         schematicId: Wr,
-         gameName: or
-       } = rr;
-       const {
-         userContext: xr
-       } = (0, Lr.d)(), Vr = (0, zW.d)(), [Zr, dr] = (0, Ur.useState)(null), [Rr, gr] = (0, Ur.useState)(null), [Xr, nr] = (0, Ur.useState)(!1), Er = (0, Ur.useCallback)((() => {
-         gr(null), fr.e.getFeaturedGames(xr).then((rr => {
-           Vr.current && dr(rr.slots)
-         })).catch((rr => {
-           console.error("Failed to get featured games", rr), Vr.current && gr("Failed to load featured games")
-         }))
-       }), [xr, Vr]);
-       (0, Ur.useEffect)((() => {
-         Er()
-       }), [Er]);
- ... (90 more removed lines; see GitHub link above)
+       return new Promise((Ex => {
+         let Hx = !1;
+         const Kx = () => {
+             Hx || (Hx = !0, clearTimeout(Bx), vx.delete(Kx), setTimeout(Ex, 0))
+           },
+           Bx = setTimeout(Kx, xx);
+         0 !== rx ? vx.add(Kx) : Kx()
+       }))
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L562-L566` → after: `L81-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L81-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/156.js#L81-L87) · [Before (L562-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/156.js#L562-L566)

```diff
-     var KW = or(6541),
-       LW = or(6332),
-       lW = or(5761);
-     const QW = 8,
-       FW = 12;
+   },
+   40434: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       b: () => Bx,
+       c: () => vx
+     });
+     const Kx = 2;
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L569-L591` → after: `L90-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L90-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/156.js#L90-L91) · [Before (L569-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/156.js#L569-L591)

```diff
-       let {
-         customLobbies: Wr,
-         favouriteLobbies: or,
-         toggleLikeLobby: mr,
-         showReport: xr
-       } = rr;
-       const [Vr, Zr] = (0, Ur.useState)(QW);
-       return (0, Ur.useEffect)((() => {
-         if (Vr >= Wr.length) return;
-         let rr = !0;
-         return (0, lW.f)().then((() => {
-           rr && Zr(Vr + FW)
-         })), () => {
-           rr = !1
-         }
-       }), [Vr, Wr.length]), (0, br.jsx)(br.Fragment, {
- ... (7 more removed lines; see GitHub link above)
+       var Ex;
+       return !0 !== (null === xx || void 0 === xx ? void 0 : xx.saveData) && !/2g$/.test(null !== (Ex = null === xx || void 0 === xx ? void 0 : xx.effectiveType) && void 0 !== Ex ? Ex : "")
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L593-L605` → after: `L93-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L93-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/156.js#L93-L155) · [Before (L593-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/156.js#L593-L605)

```diff
-     var CW = or(6337),
-       AW = or(6349),
-       fW = or(6313),
-       wW = or(5902),
-       OW = or(6469),
-       kW = or(2728),
-       hW = or(1928);
-     var cW = or(11522);
-     var bW = or(382);
-     const GW = {
-       skyblock: [or(39980).c]
-     };
-     var tW = or(699);
+ 
+     function vx() {
+       return rx(navigator.connection)
+     }
+ 
+     function Bx() {
+       return xx = navigator.connection, Ex = navigator.hardwareConcurrency, void 0 !== xx && rx(xx) && "cellular" !== xx.type && void 0 !== Ex && Ex > 0 && Ex <= Kx;
+       var xx, Ex
+     }
+   },
+   40429: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       loadCharacterCustomisationUI: () => FE,
+       loadCharacterPreview: () => XE,
+       loadGameAheadOfCode: () => DE,
+       matchmakeAndPlay: () => IE,
+ ... (47 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L607-L622` → after: `L157-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L157-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/156.js#L157-L178) · [Before (L607-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/156.js#L607-L622)

```diff
-       listedVariations: null,
-       backgroundImage: Vr.s,
-       badges: [],
-       category: null,
-       title: null,
-       variationTitle: null,
-       description: null,
-       ownerSocialPreviewWithoutLocation: null,
-       ccu: null,
-       favourites: null,
-       isFavourite: null,
-       useRejoinLastLobbyButton: null,
-       showWorldsInsteadOfCustomLobbies: null,
-       canCreateCustomLobbies: null,
-       countdownInformation: null
-     };
+         timeout: {
+           ok: "retry_ok:timeout",
+           failed: "retry_failed:timeout",
+           unreadable: "retry_skipped_flag_unreadable:timeout"
+         },
+         network: {
+           ok: "retry_ok:network",
+           failed: "retry_failed:network",
+           unreadable: "retry_skipped_flag_unreadable:network"
+         },
+         matchmake: {
+           ok: "retry_ok:matchmake",
+           failed: "retry_failed:matchmake",
+           unreadable: "retry_skipped_flag_unreadable:matchmake"
+         },
+         place_gone: {
+ ... (6 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L625-L642` → after: `L181-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L181-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/156.js#L181-L235) · [Before (L625-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/156.js#L625-L642)

```diff
-       const or = EW.g[rr.schematicId];
-       return {
-         listedVariations: [],
-         backgroundImage: (0, Vr.g)(rr, "large"),
-         badges: [],
-         category: rr.gameCategory,
-         title: void 0 !== (null === or || void 0 === or ? void 0 : or.title) ? Wr(or.title) : rr.name,
-         variationTitle: null,
-         description: void 0 !== (null === or || void 0 === or ? void 0 : or.description) ? Wr(or.description) : rr.description,
-         ownerSocialPreviewWithoutLocation: "owner" in rr ? rr.owner : null,
-         ccu: rr.ccu,
-         favourites: rr.favourites,
-         isFavourite: null,
-         useRejoinLastLobbyButton: "persistWorld" in rr ? rr.persistWorld : null,
-         showWorldsInsteadOfCustomLobbies: !1,
-         canCreateCustomLobbies: !0,
- ... (2 more removed lines; see GitHub link above)
+       if (!xx.isError() || Ex.direct || Ex.review) return null;
+       const {
+         code: Hx,
+         debugResult: Kx
+       } = xx.asError(), {
+         SK: vx,
+         gameRefused: Bx,
+         rematch: ox,
+         gameServerUnreachable: fx,
+         joinFailure: cx,
+         error: Tx
+       } = Kx;
+       return !0 === vx || !0 === Bx || !0 === ox ? null : Hx === rx.q.REQUEST_TO_MATCHMAKING ? (0, Wx.c)(Tx) && !Ex.updateRejoin && !0 !== Kx.serverWaitEnded ? "matchmake" : null : Hx !== rx.q.CONNECT_TO_GAME_SERVER || void 0 === cx ? null : "refused" === cx.at ? cx.code === ex.e … [truncated]
+     }
+     const Cx = {
+       readFlag: () => (0, Ox.j)(mx.b, {
+ ... (39 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L646-L653` → after: `L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/156.js#L239) · [Before (L646-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/156.js#L646-L653)

```diff
-       var Wr, or, mr;
-       return null !== (Wr = null !== (or = (0, bW.j)() ? function(rr) {
-         for (const [Wr, or] of Object.entries(GW)) {
-           const mr = [Wr, ...or.map((rr => (0, ZW.Yb)(Wr, rr)))];
-           if (mr.includes(rr)) return mr
-         }
-         return null
-       }(rr) : null) && void 0 !== or ? or : null === (mr = EW.c[rr]) || void 0 === mr ? void 0 : mr.listedVariations) && void 0 !== Wr ? Wr : null
+       null !== xx && Ix.f.afterAliasJoinLeft(performance.now() - xx)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L658-L665` → after: `L243-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L243-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/156.js#L243-L246) · [Before (L658-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/156.js#L658-L665)

```diff
-       const {
-         gameNameWithVariation: rr
-       } = (0, Pr.q)();
-       if ((0, Ur.useEffect)(wW.s, []), rr && (0, xW.p)(rr)) return (0, br.jsx)(qW, {
-         urlId: rr
-       }, rr);
-       const Wr = rr && (0, VW.l)(rr) ? rr : "firstParty";
-       return (0, br.jsx)(uW, {}, Wr)
+       return Kx.b.errorWithCode("Left the game while it loaded", rx.q.REQUEST_TO_MATCHMAKING, {
+         severity: "low",
+         SK: !0
+       })
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L668-L705` → after: `L249-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L249-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/156.js#L249-L255) · [Before (L668-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/156.js#L668-L705)

```diff
-     function qW(rr) {
-       let {
-         urlId: Wr
-       } = rr;
-       const {
-         t: or
-       } = (0, Rr.v)(), {
-         userContext: mr,
-         isUserContextUpdating: xr
-       } = (0, Lr.d)(), Vr = (0, Ur.useMemo)((() => (0, ir.f)(Wr)), [Wr]);
-       (0, Ur.useMemo)((() => {
-         if (null === Vr) return;
-         const rr = sr.userContextManager.peekCurrentUserContext();
-         (null !== rr ? fr.e.getGame(rr, Vr.schematicId) : sr.userContextManager.getCurrentUserContext().then((rr => fr.e.getGame(rr, Vr.schematicId)))).catch((rr => {
-           null === (0, fr.j)(rr) && console.error(`Failed to get the custom game ${Vr.schematicId}`, rr), (0, ir.e)(Wr)
-         }))
- ... (22 more removed lines; see GitHub link above)
+     function HE(xx, Ex, Hx, Kx, rx) {
+       const vx = KE(xx);
+       !(0, Gx.F)(vx) && (0, Ux.h)() && qx.d.getLobbyKnownPlayers(Hx, Ex, vx).then((xx => {
+         !0 !== (null === Kx || void 0 === Kx ? void 0 : Kx.aborted) && (0, Ux.l)(xx.knownPlayers, rx)
+       })).catch((xx => {
+         console.warn("Couldn't read the lobby's friends and network players", xx), !0 !== (null === Kx || void 0 === Kx ? void 0 : Kx.aborted) && (0, Ux.l)([], rx)
+       }))
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L708-L709` → after: `L258-L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L258-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/156.js#L258-L259) · [Before (L708-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/156.js#L708-L709)

```diff
-     function HW(rr, Wr) {
-       (0, jr.navigateToHomePage)(), (0, cW.f)(rr, Wr)
+     function KE(xx) {
+       return xx instanceof ux.h ? xx.getLobbyName() : xx
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L712-L744` → after: `L266-L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L266-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/156.js#L266-L290) · [Before (L712-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/156.js#L712-L744)

```diff
-     function uW(rr) {
-       var Wr, or, Zr, Er, Ar, wr, Or, kr;
-       let {
-         gameNameWithVariation: cr,
-         knownCustomGame: Gr = null
-       } = rr;
-       const {
-         t: tr
-       } = (0, Rr.v)();
-       (0, SW.j)();
-       const Ir = (0, SW.o)(),
-         {
-           userContext: Mr,
-           isUserContextUpdating: Jr
-         } = (0, Lr.d)(),
-         qr = (0, fW.f)(),
- ... (17 more removed lines; see GitHub link above)
+     function vE(xx, Ex, Hx, vx) {
+       let Bx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+         ox = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Bx,
+         fx = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
+         cx = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
+       (0, nx.k)();
+       const Tx = performance.now();
+       return (0, Mx.e)(async function(xx, Ex, Hx, vx) {
+         let Bx = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+           ox = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+           fx = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6],
+           cx = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
+         if (!(0, Gx.F)(xx) && !(xx instanceof ux.h) && xx.length > Rx.J) return console.error("Invalid lobby ID:", xx), Kx.b.errorWithCode("This lobby link's name is too long. Ask for a new link.", rx.q.REQUEST_TO_MATCHMAKING, {
+           severity: "low"
+         });
+         let Tx = (0, Ux.d)(Bx);
+ ... (9 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L747-L883` → after: `L299-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L299-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/156.js#L299-L303) · [Before (L747-L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/156.js#L747-L883)

```diff
-         }), [ir]);
-       (0, Ur.useEffect)((() => {
-         const rr = ir.gameNameWithVariation;
-         WW.gameNameWithVariation !== rr && rr !== (0, ZW.Zb)(rr) && Hr((0, vr.u)(WW.gameNameWithVariation), {
-           replace: !0
-         })
-       }), [WW.gameNameWithVariation, ir.gameNameWithVariation, Hr]);
-       const xW = (0, kW.n)({
-         kind: "play",
-         gameNameWithVariation: WW.gameNameWithVariation,
-         lobbyName: null
-       });
-       var BW;
-       BW = ir.gameNameWithVariation, (0, Ur.useEffect)((() => (hW.e.setViewingGame(BW), () => {
-         hW.e.setViewingGame(null)
-       })), [BW]);
- ... (121 more removed lines; see GitHub link above)
+           const Zx = BE(Ix.f.hostFor(Bx));
+           return Zx.isError() ? (px(), Zx.asError().forward()) : Kx.b.value({
+             endpoint: Zx.getValue(),
+             gameNameWithVariation: cx,
+             lobbyName: ox
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L885-L1348` → after: `L305-L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L305-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/156.js#L305-L310) · [Before (L885-L1348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/156.js#L885-L1348)

```diff
-         });
-       (0, Ur.useEffect)((() => {
-         if (!wW || Jr) return;
-         let rr = !0;
-         const Wr = (0, VW.n)(WW.gameNameWithVariation);
-         return fr.e.getGame(Mr, Wr).then((Wr => {
-           rr && (Wr.takenDown ? qW({
-             ownGame: Wr
-           }) : Xo(Wr))
-         })).catch((Wr => {
-           const or = null !== (0, fr.j)(Wr);
-           or || console.error("Failed to get Custom Game information", Wr), rr && (or ? qW({
-             ownGame: null
-           }) : (0, jr.navigateToHomePage)())
-         })), fr.e.getFavouriteGames(Mr).then((or => {
-           rr && YW((rr => ({
- ... (448 more removed lines; see GitHub link above)
+         })).catch((xx => (console.error("Bad response from the matchmaking server:", xx), px(), (0, Jx.g)(xx))))
+       }(xx, Ex, Hx, vx, ox, Bx, fx, cx).then((xx => ({
+         result: xx,
+         at: performance.now(),
+         askedAt: Tx
+       }))))
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L1352-L1380` → after: `L314-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L314-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/156.js#L314-L317) · [Before (L1352-L1380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/156.js#L1352-L1380)

```diff
-       let {
-         variation: Wr,
-         isSelected: or,
-         children: mr
-       } = rr;
-       const Rr = EW.c[Wr],
-         Xr = (0, Vr.l)(Wr, (0, Vr.p)(Rr)),
-         nr = (0, xr.f)(Xr),
-         Sr = (0, Zr.f)([(0, Vr.h)(Wr, (0, Vr.e)(Rr))]);
-       return (0, br.jsxs)(jr.LinkPreserveSearch, {
-         to: (0, vr.u)(Wr),
-         replace: !0,
-         className: Br()("GameInformationVariation", dr.h, {
-           SelectedGameInformationVariation: or
-         }),
-         onClick: rr => {
- ... (13 more removed lines; see GitHub link above)
+       const Ex = gx.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(xx);
+       return Ex.isError() ? Kx.b.errorWithCode(Ex.asError().message, rx.q.CONNECT_TO_GAME_SERVER, {
+         severity: "medium"
+       }) : Kx.b.value(Ex.getValue())
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L1382-L1398` → after: `L319-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L319-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/156.js#L319-L326) · [Before (L1382-L1398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/156.js#L1382-L1398)

```diff
-   },
-   8713: (rr, Wr, or) => {
-     or.d(Wr, {
-       c: () => Dr
-     });
-     var mr = or(68),
-       xr = or(1733),
-       Vr = or(1793),
-       Zr = or(2635),
-       dr = or(1267),
-       Rr = or(1743),
-       gr = or(1618),
-       Xr = or(1644),
-       nr = or(1247),
-       Sr = or.n(nr),
-       Er = or(8709),
- ... (1 more removed lines; see GitHub link above)
+     window.leaveGame = () => {
+       (0, Xx.k)("/")
+     };
+     var oE = Hx(2460),
+       fE = Hx(452),
+       cE = Hx(40465),
+       TE = Hx(1987),
+       pE = Hx(2407);
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L1400-L1442` → after: `L328-L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L328-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/156.js#L328-L329) · [Before (L1400-L1442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/156.js#L1400-L1442)

```diff
-     function Nr(rr) {
-       let {
-         info: Wr,
-         className: or
-       } = rr;
-       const {
-         statusText: mr,
-         rowText: xr
-       } = (0, Er.d)();
-       return (0, Br.jsxs)("div", {
-         className: Sr()("GameApprovalInfoDetails", or),
-         children: [(0, Br.jsxs)("div", {
-           className: Sr()("GameApprovalInfoSummary", Wr.overallPassed ? "Passed" : "Failed"),
-           children: [(0, Br.jsx)(Xr.e, {
-             name: Wr.overallPassed ? "circle-check" : "circle-xmark"
-           }), (0, Br.jsx)("span", {
- ... (27 more removed lines; see GitHub link above)
+     function hE() {
+       return !1 !== oE.d.get("canCustomiseChar")
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L1444-L1445` → after: `L331-L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L331-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/156.js#L331-L337) · [Before (L1444-L1445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/156.js#L1444-L1445)

```diff
-     var Ur = or(1329),
-       zr = or(1604);
+     let PE = !1;
+     var ZE = Hx(6649),
+       jE = Hx(1435),
+       YE = Hx(891),
+       SE = Hx(40474),
+       dE = Hx(11714);
+     let GE = !1;
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L1447-L1455` → after: `L339-L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L339-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/156.js#L339-L355) · [Before (L1447-L1455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/156.js#L1447-L1455)

```diff
-     function Dr(rr) {
-       zr.NotificationProvider.showCustomPopup({
-         body: () => (0, Br.jsx)(pr, {
-           ...rr
-         }),
-         middleScreenPopupClassName: "ApprovalInfoPopup",
-         onClose: () => {},
-         unlockPointerKey: "approvalInfoPopup"
-       })
+     function uE() {
+       return {
+         joinStarted: Bx.d,
+         language: jE.c.get().getCurrentLanguageCode()
+       }
+     }
+ 
+     function aE() {
+       return new Promise((xx => {
+         (0, ZE.o)(xx)
+       }))
+     }
+ 
+     function RE() {
+       (0, Bx.d)() || (0, dE.loadWasmPlayAhead)().catch((xx => {
+         console.warn("[bloxd-wasm-client] the play chunk did not load ahead of a join: the join loads it itself", xx)
+ ... (1 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L1459-L1547` → after: `L359-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L359-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/156.js#L359-L361) · [Before (L1459-L1547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/156.js#L1459-L1547)

```diff
-       let {
-         schematicId: Wr,
-         canOverride: or,
-         onApprovalChanged: nr
-       } = rr;
-       const {
-         t: Sr
-       } = (0, Ur.v)(), {
-         userContext: Er
-       } = (0, dr.d)(), zr = (0, Zr.d)(), [Dr, pr] = (0, mr.useState)(null), [Kr, Lr] = (0, mr.useState)(null), [lr, Qr] = (0, mr.useState)(!1), Fr = (0, mr.useCallback)((() => {
-         Lr(null), Vr.e.getGameApprovalInfo(Er, Wr).then((rr => {
-           zr.current && pr(rr)
-         })).catch((rr => {
-           console.error("Failed to get game approval info", rr), zr.current && Lr(Sr("studio:approvalLoadFailed"))
-         }))
-       }), [Er, Wr, zr, Sr]);
- ... (73 more removed lines; see GitHub link above)
+       GE || (0, SE.e)({
+         step: "skip",
+         reason: xx
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L1550-L1565` → after: `L364-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L364-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/156.js#L364-L366) · [Before (L1550-L1565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/156.js#L1550-L1565)

```diff
-   },
-   8709: (rr, Wr, or) => {
-     or.d(Wr, {
-       b: () => dr,
-       d: () => Zr
-     });
-     var mr = or(423),
-       xr = or(1329);
-     const Vr = {
-       manuallyApproved: "studio:approvalStatusManuallyApproved",
-       manuallyAndAutoApproved: "studio:approvalStatusManuallyAndAutoApproved",
-       manuallyDenied: "studio:approvalStatusManuallyDenied",
-       autoApproved: "studio:approvalStatusAutoApproved",
-       notApproved: "studio:approvalStatusNotApproved",
-       notIndexed: "studio:approvalStatusNotIndexed"
-     };
+     var AE = Hx(5896),
+       bE = Hx(1215),
+       QE = Hx(1331);
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L1568-L1588` → after: `L369-L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L369-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/156.js#L369-L489) · [Before (L1568-L1588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/156.js#L1568-L1588)

```diff
-       const {
-         t: rr,
-         selectedLanguage: Wr
-       } = (0, xr.v)();
-       return {
-         statusText: Wr => rr(Vr[Wr]),
-         rowText: or => {
-           const Vr = (rr, or) => (0, mr.hb)((0, xr.l)(Wr.code, rr), 0, or),
-             Zr = (Wr, or) => null === or ? Wr : rr("studio:approvalWithMinDays", {
-               value: Wr,
-               days: or
-             });
-           switch (or.kind) {
-             case "ownerAccountAge": {
-               const Wr = or.ownerIsLoggedIn ? "studio:approvalAccountAgeLoggedIn" : "studio:approvalAccountAgeNotLoggedIn";
-               return {
- ... (5 more removed lines; see GitHub link above)
+       QE.userContextManager.getCurrentUserContext().then((xx => {
+         xx.markTrafficCodeWanted()
+       }), (() => {}))
+     }
+     let wE = null;
+ 
+     function DE(xx, Ex) {
+       (wE ??= (0, Ox.j)(mx.n).then((xx => !0 === xx), (() => !1)), wE).then((async Hx => {
+         if (!Hx || !Ex()) return;
+         const Kx = await (0, dE.loadWasmPlay)();
+         Ex() && Kx.loadGameAheadOfCode(xx, Ex)
+       })).catch((() => {}))
+     }
+ 
+     function FE() {
+       return Promise.all([Hx.e(264), Hx.e(271)]).then((() => Hx(53365)))
+ ... (105 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L1590-L1620` → after: `L491-L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L491-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/156.js#L491-L533) · [Before (L1590-L1620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/156.js#L1590-L1620)

```diff
-             case "sinceUnbannedOrUnmuted":
-               return {
-                 label: rr("studio:approvalSinceUnbannedLabel"), value: Zr(Vr("studio:approvalSinceUnbannedLabel", or.sinceMs), or.minDays)
-               };
-             case "reportHold": {
-               const {
-                 detail: Wr
-               } = or;
-               if (null === Wr) return {
-                 label: rr("studio:approvalUnderInvestigation"),
-                 value: null
-               };
-               const mr = Wr.weightedReporters.toFixed(1),
-                 xr = Wr.threshold.toFixed(1),
-                 Zr = rr("studio:approvalReportHoldLabel", {
-                   hours: Wr.windowHours
- ... (15 more removed lines; see GitHub link above)
+             const rx = await (0, Jx.m)(Ex, (xx => Yx(!1, !1, !0, xx)), jx);
+             if (null === rx) return EE();
+             rx !== Ex && (Kx = rx), null !== Kx && (null === hx || void 0 === hx || hx.markAnswer("own", Kx)), Ex = rx;
+             const Bx = Ex.result;
+             if (Zx = Ex.at, fx.aborted || Dx.h.matchmakingEnded(Bx.isError() ? null : Ex.at), Bx.isError()) {
+               const xx = Bx.asError();
+               return console.log("Join room did not succeed, reason:", xx.message), xx.forward()
+             }
+             Px = Bx.getValue(), Ix.f.afterMatchmade(Px.endpoint)
+           } else {
+             Dx.h.skipPlayWait(), HE(Hx, vx, ox, fx, (0, Ux.d)());
+             const xx = BE(Bx.replace("https://", "").replace("http://", ""));
+             if (xx.isError()) return xx.asError().forward();
+             Px = {
+               endpoint: xx.getValue(),
+               gameNameWithVariation: vx,
+ ... (27 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L1627` → after: `L626-L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L626-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/156.js#L626-L653) · [Before (L1627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/156.js#L1627)

```diff
-     }
+     }((async function(xx, Ex) {
+       let {
+         place: Hx,
+         userContext: vx,
+         direct: Bx,
+         matchedAt: ox,
+         rematch: fx
+       } = xx;
+       const cx = Bx ? 1 / 0 : ox;
+       let Tx;
+       try {
+         Tx = await (0, dE.loadWasmPlay)()
+       } catch (px) {
+         return console.error("The wasm client did not load:", px), (0, Xx.p)({
+           websocketUrl: null
+         }), Kx.b.errorWithCode(String(px), rx.q.CONNECT_TO_GAME_SERVER, {
+ ... (12 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L1629-L1630` → after: `L655-L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L655-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/156.js#L655-L656) · [Before (L1629-L1630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/156.js#L1629-L1630)

```diff
-     function dr(rr) {
-       return null === rr.manualOverride && rr.rows.some((rr => "reportHold" === rr.kind && !rr.passed))
+     function IE() {
+       return (0, dE.loadWasmPlay)().catch((() => {})), VE(...arguments)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L1633` → after: `L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/156.js#L659) · [Before (L1633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/156.js#L1633)

```diff
-   37489: (rr, Wr, or) => {
+   8866: (xx, Ex, Hx) => {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L1635` → after: `L661-L662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L661-L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/156.js#L661-L662) · [Before (L1635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/156.js#L1635)

```diff
-       d: () => Vr
+       b: () => px,
+       f: () => Zx
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L1637-L1649` → after: `L664-L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L664-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/156.js#L664-L680) · [Before (L1637-L1649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/156.js#L1637-L1649)

```diff
-     var mr = or(68),
-       xr = or(5761);
- 
-     function Vr() {
-       const [rr, Wr] = (0, mr.useState)(!1);
-       return (0, mr.useLayoutEffect)((() => {
-         let rr = !0;
-         return (0, xr.f)().then((() => {
-           rr && Wr(!0)
-         })), () => {
-           rr = !1
-         }
-       }), []), rr
+     var Kx = Hx(8873),
+       rx = Hx(42),
+       vx = Hx(799),
+       Bx = Hx(1415),
+       ox = Hx(2308),
+       fx = Hx(8868),
+       cx = Hx(2252);
+     const Tx = Date.UTC(2026, 11, 8),
+       px = new Set(["seat_lost", "socket_unopened", "socket_timeout_unopened"]),
+       hx = "gameServerRoute";
+     async function Px(xx) {
+       if (!xx.ok) {
+         const Ex = await xx.text().catch((() => ""));
+         return 403 === xx.status && Ex === Kx.e ? "ipv6Refused" : "other"
+       }
+       const Ex = await xx.json().catch((() => null));
+ ... (1 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L1652` → after: `L881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR881) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/156.js#L881) · [Before (L1652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/156.js#L1652)

```diff
-   11522: (rr, Wr, or) => {
+   40441: (xx, Ex, Hx) => {
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L1654-L1655` → after: `L883-L886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L883-L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/156.js#L883-L886) · [Before (L1654-L1655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/156.js#L1654-L1655)

```diff
-       c: () => Ur,
-       f: () => zr
+       d: () => hx,
+       g: () => Tx,
+       j: () => Px,
+       n: () => px
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L1657-L1669` → after: `L888-L898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L888-L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/156.js#L888-L898) · [Before (L1657-L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/156.js#L1657-L1669)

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
+     var Kx = Hx(468),
+       rx = Hx(1105),
+       vx = Hx(1176),
+       Bx = Hx(42);
+     const ox = {
+         idStorageKey: "playSessionId",
+         lastActivityStorageKey: "playSessionLastActivityMs",
+         expiryMs: 3e5
+       },
+       fx = "playSessionGameNameWithVariation",
+       cx = "wasMatchmakePlayer";
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L1671-L1702` → after: `L900-L902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L900-L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/156.js#L900-L902) · [Before (L1671-L1702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/156.js#L1671-L1702)

```diff
-     function Ur(rr, Wr) {
-       const or = !0 === Wr.debugResult.gameRefused,
-         Vr = or || Wr.code === mr.m.REQUEST_TO_MATCHMAKING ? (0, Er.p)(Wr.message) : null;
-       if (null !== Vr) return Lr(rr, rr((0, Er.v)(Vr)), rr(Er.t[Vr])), !0;
-       if (or) return async function(rr) {
-         const {
-           gameNameWithVariation: Wr,
-           lobbyName: or,
-           shownLobbyName: mr
-         } = Rr.gameBridge.latest("connectedGame"), xr = "classic" === Wr && (0, dr.s)(or) ? mr : await (0, gr.g)(rr, Wr, or);
-         return "" !== xr ? rr("general:cantJoinGame", {
-           game: xr
-         }) : rr("general:cantJoinThisGame")
-       }(rr).then((or => {
-         Lr(rr, or, Wr.message)
-       })), !0;
- ... (16 more removed lines; see GitHub link above)
+     function Tx() {
+       let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Bx.m;
+       (0, vx.h)(xx, ox)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L1705-L1708` → after: `L905-L906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L905-L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/156.js#L905-L906) · [Before (L1705-L1708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/156.js#L1705-L1708)

```diff
-     function zr(rr, Wr) {
-       !0 !== (null === Wr || void 0 === Wr ? void 0 : Wr.takenDown) ? Lr(rr, rr("general:cantJoinThisGame"), xr.b.customGameTakenDown.text) : pr(rr, "lock", rr("studio:gameTakenDownTitle", {
-         game: Wr.name
-       }), rr("studio:viewInStudio"), Wr.schematicId)
+     function px() {
+       (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Bx.m).setItem(cx, !0)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L1712` → after: `L910-L911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L910-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/156.js#L910-L911) · [Before (L1712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/156.js#L1712)

```diff
-       return (0, Vr.n)(Rr.gameBridge.latest("connectedGame").gameNameWithVariation)
+       let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Bx.m;
+       return (0, vx.e)(xx, ox)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L1714-L1720` → after: `L913-L934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L913-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/156.js#L913-L934) · [Before (L1714-L1720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/156.js#L1714-L1720)

```diff
-     async function pr(rr, Wr, or, mr, xr) {
-       !0 === await nr.NotificationProvider.showPromptPopup({
-         icon: Wr,
-         title: or,
-         confirmText: mr,
-         cancelText: rr("general:cancel")
-       }).getResult() && (0, Br.navigatePreserveSearch)((0, Nr.p)((0, Zr.d)(xr), "manage"))
+ 
+     function Px(xx) {
+       let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Bx.m;
+       const Hx = (0, vx.e)(Ex, ox),
+         Tx = function(xx) {
+           const Ex = xx.getItem(fx);
+           return "string" !== typeof Ex ? null : Ex
+         }(Ex),
+         px = function() {
+           return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Bx.m).getItem(cx)
+         }(Ex);
+       let hx;
+       return hx = null !== Hx && null !== Tx && (0, vx.g)(Ex, ox) && function(xx, Ex, Hx) {
+           const rx = (0, Kx.Vb)(xx),
+             vx = (0, Kx.Vb)(Ex),
+             Bx = (0, Kx.Qb)(xx),
+ ... (6 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L1722-L1727` → after: `L936-L966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L936-L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/156.js#L936-L966) · [Before (L1722-L1727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/156.js#L1722-L1727)

```diff
-     async function Kr(rr) {
-       try {
-         return await Xr.e.getGame(await Sr.userContextManager.getCurrentUserContext(), rr, !0)
-       } catch (Wr) {
-         return (0, Xr.g)(Wr) || console.error(`Failed to get game ${rr}`, Wr), null
-       }
+   },
+   40438: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       b: () => Ax,
+       d: () => bx
+     });
+     var Kx = Hx(742),
+       rx = Hx(142),
+       vx = Hx(992),
+       Bx = Hx(738),
+       ox = Hx(3698),
+       fx = Hx(468),
+       cx = Hx(746),
+       Tx = Hx(2275),
+       px = Hx(1530),
+       hx = Hx(6396),
+ ... (15 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L1730-L1737` → after: `L969-L1021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L969-L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/156.js#L969-L1021) · [Before (L1730-L1737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/156.js#L1730-L1737)

```diff
-     function Lr(rr, Wr, or) {
-       nr.NotificationProvider.showPromptPopup({
-         icon: "lock",
-         title: Wr,
-         subtitle: or,
-         confirmText: rr("general:ok"),
-         cancelText: ""
-       })
+     function bx(xx, Ex, Hx, bx, Qx) {
+       const nx = (0, Kx.l)(Ex) ? (0, Kx.p)(Ex) : null,
+         wx = xx.isLoggedIn() && void 0 !== (0, rx.b)(vx.m, Zx.siteUsed) ? (0, ax.i)() : null,
+         {
+           review: Dx
+         } = (0, tx.c)(),
+         Fx = {
+           cookies: (0, jx.getAllCookiesForGameNameWithVariation)(Ex),
+           isMobile: (0, Px.isMobile)(),
+           isUsingCustomGameTexturePack: null !== nx && Qx(nx),
+           generalCookies: {
+             joinDiscord: !!dx.j.getItem("DiscordPressed"),
+             newGo: hx.c,
+             ...(0, ux.d)(xx.getMetricsCookies()),
+             trafficCode: bx,
+             compliance: Px.compliance
+ ... (37 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L1740` → after: `L1024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR1024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/156.js#L1024) · [Before (L1740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/156.js#L1740)

```diff
-   11519: (rr, Wr, or) => {
+   40474: (xx, Ex, Hx) => {
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L1742-L1748` → after: `L1026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR1026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/156.js#L1026) · [Before (L1742-L1748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/156.js#L1742-L1748)

```diff
-       d: () => Vr,
-       f: () => Rr,
-       j: () => Zr,
-       l: () => Xr,
-       p: () => nr,
-       t: () => Er,
-       v: () => Sr
+       e: () => rx
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L1750-L1751` → after: `L1028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR1028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/156.js#L1028) · [Before (L1750-L1751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/156.js#L1750-L1751)

```diff
-     var mr = or(860),
-       xr = or(6364);
+     var Kx = Hx(1524);
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L1754` → after: `L1031-L1043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR1031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L1031-L1043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/156.js#L1031-L1043) · [Before (L1754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/156.js#L1754)

```diff
-       return Zr(rr) === mr.b.gameOrPluginOnPlayerAuthRejected.code
+       const Ex = Math.round(performance.now());
+       if ("finish" === xx.step) {
+         const {
+           tookMs: Hx,
+           ...rx
+         } = xx;
+         (0, Kx.logClientMeasurement)("wasm_load_ahead", {
+           ms: Ex,
+           took: Math.round(Hx)
+         }, rx)
+       } else(0, Kx.logClientMeasurement)("wasm_load_ahead", {
+         ms: Ex
+       }, xx)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L1758` → after: `L1057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR1057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/156.js#L1057) · [Before (L1758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/156.js#L1758)

```diff
-       return "object" === typeof rr && null !== rr ? rr.code : void 0
+       return `${Kx}${xx}`
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L1763-L1768` → after: `L1061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR1061) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L1061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/156.js#L1061) · [Before (L1763-L1768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/156.js#L1763-L1768)

```diff
-       return "refused" === (null === rr || void 0 === rr ? void 0 : rr.at) && dr.has(rr.code)
-     }
-     let gr = 0;
- 
-     function Xr() {
-       return gr++, 1 === gr ? "general:joinNotVerified" : "general:joinNotVerifiedAgain"
+       return xx.slice(Kx.length)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L1772-L1773` → after: `L1065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR1065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L1065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/156.js#L1065) · [Before (L1772-L1773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/156.js#L1772-L1773)

```diff
-       var Wr;
-       return null !== (Wr = Object.keys(xr.d).find((Wr => xr.d[Wr] === rr))) && void 0 !== Wr ? Wr : null
+       return xx.startsWith(rx("game-server-"))
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L1777-L1783` → after: `L1069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR1069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/156.js#L1069) · [Before (L1777-L1783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/156.js#L1777-L1783)

```diff
-       return "notWhitelisted" === rr ? "customLobby:cantJoinNotWhitelistedTitle" : "customLobby:cantJoinWorld"
-     }
-     const Er = {
-       private: "customLobby:cantJoinPrivate",
-       notWhitelisted: "customLobby:cantJoinNotWhitelisted",
-       banned: "customLobby:cantJoinBanned",
-       adminLocked: "customLobby:cantJoinAdminLocked"
+       return /^game-server-[a-z0-9-]+\.bloxd\.io$/i.test(xx)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L1786` → after: `L1073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR1073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L1073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/156.js#L1073) · [Before (L1786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/156.js#L1786)

```diff
-   39980: (rr, Wr, or) => {
+   40457: (xx, Ex, Hx) => {
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L1788-L1789` → after: `L1075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR1075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/156.js#L1075) · [Before (L1788-L1789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/156.js#L1788-L1789)

```diff
-       c: () => xr,
-       g: () => mr
+       d: () => rx
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/156.js` (Changed code · before: `L1791-L1792` → after: `L1077-L1082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfbR1077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-eb36297a0276f77fd71b4d140c79e309981e5fef5b07e691d600b8b709757cfb) · [After (L1077-L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/156.js#L1077-L1082) · [Before (L1791-L1792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/156.js#L1791-L1792)

```diff
-     const mr = "skyblockSkills",
-       xr = "skills_test_gym"
+     var Kx = Hx(139);
+ 
+     function rx(xx) {
+       var Ex, Hx;
+       return null !== (Ex = null === (Hx = (0, Kx.r)(xx)) || void 0 === Hx ? void 0 : Hx.defaultListedVariation) && void 0 !== Ex ? Ex : xx
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/157.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/157.js` (52 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94)

#### 1. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/157.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/157.js#L4)

```diff
-   37193: (rr, Wr, or) => {
+   8868: (xx, Ex, Hx) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L7-L11` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/157.js#L8) · [Before (L7-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/157.js#L7-L11)

```diff
-       e: () => Sr,
-       g: () => Xr,
-       j: () => dr,
-       l: () => nr,
-       n: () => Zr
+       f: () => vx
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L13-L20` → after: `L10-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L10-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/157.js#L10-L13) · [Before (L13-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/157.js#L13-L20)

```diff
-     var mr = or(2083);
-     let xr = !1;
-     const Vr = [];
- 
-     function Zr(rr) {
-       if (rr !== xr) {
-         xr = rr;
-         for (const rr of Vr) rr()
+     var Kx = Hx(1107);
+     class rx extends Error {
+       constructor(xx) {
+         super("The game server didn't answer in time"), this.leg = xx, this.name = "SeatRequestTimedOut"
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L23-L43` → after: `L16-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L16-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/157.js#L16-L64) · [Before (L23-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/157.js#L23-L43)

```diff
- 
-     function dr(rr) {
-       Vr.push(rr)
-     }
- 
-     function Rr() {
-       return xr
-     }
-     const gr = [];
- 
-     function Xr() {
-       for (const rr of gr) rr()
-     }
- 
-     function nr(rr) {
-       gr.push(rr)
- ... (5 more removed lines; see GitHub link above)
+     const vx = new class {
+       constructor() {
+         this.count = 0, this.answers = 0, this.waiting = new Set
+       }
+       get answered() {
+         return this.answers
+       }
+       answer() {
+         this.answers++
+       }
+       add() {
+         this.count++;
+         for (const xx of this.waiting) xx()
+       }
+       remove() {
+         this.count--
+ ... (33 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L46` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/157.js#L67) · [Before (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/157.js#L46)

```diff
-   11263: (rr, Wr, or) => {
+   39739: (xx, Ex, Hx) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L48-L49` → after: `L69-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L69-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/157.js#L69-L71) · [Before (L48-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/157.js#L48-L49)

```diff
-       c: () => Zr,
-       d: () => Vr
+       b: () => Kx,
+       e: () => rx,
+       g: () => vx
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L51-L54` → after: `L73-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L73-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/157.js#L73-L78) · [Before (L51-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/157.js#L51-L54)

```diff
-     var mr = or(2304);
-     const xr = /^(?:Key[A-Z]|Digit[0-9]|Arrow(?:Up|Down|Left|Right)|Space)$/,
-       Vr = rr => "string" === typeof rr.icon && "" !== rr.icon && "string" === typeof rr.keycode && xr.test(rr.keycode),
-       Zr = rr => "Space" === rr ? "_" : mr.f[rr]
+     const Kx = 1024,
+       rx = 1024 * Kx;
+ 
+     function vx(xx) {
+       return (xx / rx).toFixed(1)
+     }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L56` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/157.js#L80) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/157.js#L56)

```diff
-   40270: (rr, Wr, or) => {
+   40002: (xx, Ex, Hx) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L59-L60` → after: `L83-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L83-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/157.js#L83-L87) · [Before (L59-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/157.js#L59-L60)

```diff
-       f: () => Zr,
-       h: () => dr
+       g: () => fx,
+       j: () => ox,
+       k: () => Bx,
+       l: () => cx,
+       m: () => Tx
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L62-L67` → after: `L89-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L89-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/157.js#L89-L99) · [Before (L62-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/157.js#L62-L67)

```diff
-     let mr = !1;
-     const xr = [];
- 
-     function Vr() {
-       return mr
-     }
+     var Kx = Hx(873);
+     const rx = 32 * Hx(39739).e,
+       vx = 6144,
+       Bx = 4608,
+       ox = 512,
+       fx = function() {
+         const xx = hx(Kx.f.maxChunkHorizAddDistance + 1, Kx.f.maxChunkVertAddDistance + 1);
+         let Ex = xx;
+         for (; px(Ex) < xx;) Ex++;
+         return Ex
+       }();
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L70-L73` → after: `L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/157.js#L102) · [Before (L70-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/157.js#L70-L73)

```diff
-       if (mr === rr) return !1;
-       mr = rr;
-       for (const Wr of xr) Wr();
-       return !0
+       return Math.floor(rx * xx / vx)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L77-L122` → after: `L106-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L106-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/157.js#L106-L113) · [Before (L77-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/157.js#L77-L122)

```diff
-       xr.push(rr)
-     }
-   },
-   40950: (rr, Wr, or) => {
-     or.d(Wr, {
-       c: () => mr
-     });
-     class mr {
-       constructor(rr) {
-         this.events = rr, this.recent = [], this.episode = null, this.sampleSum = 0, this.sampleCount = 0, this.minWindowAvg = null
-       }
-       addSample(rr, Wr) {
-         if (null === rr) return this.recent.length = 0, void this.endEpisode(Wr);
-         if (this.sampleSum += rr, this.sampleCount++, this.recent.push(rr), this.recent.length > 5 && this.recent.shift(), null !== this.episode && (this.episode.minFps = Math.min(this.episode.minFps, rr), this.episode.sum += rr, this.episode.count++), this.recent.length < 5) ret … [truncated]
-         const or = function(rr) {
-           let Wr = 0;
- ... (30 more removed lines; see GitHub link above)
+       const Ex = px(xx);
+       let Hx = Kx.f.maxChunkHorizAddDistance,
+         rx = Kx.f.maxChunkVertAddDistance;
+       if (hx(Hx + 1, rx + 1) <= Ex) return null;
+       for (; hx(Hx + 1, rx + 1) > Ex && (Hx > 0 || rx > 0);) Hx > rx ? Hx-- : rx--;
+       return {
+         horizontal: Hx,
+         vertical: rx
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L127` → after: `L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/157.js#L118) · [Before (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/157.js#L127)

```diff
-       return rr < 15 ? "<15" : rr < 30 ? "15-30" : rr < 50 ? "30-50" : "50+"
+       return xx - Math.floor(xx / 6)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L130-L131` → after: `L121-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L121-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/157.js#L121-L128) · [Before (L130-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/157.js#L130-L131)

```diff
-     function Vr(rr) {
-       return Math.round(10 * rr) / 10
+     function hx(xx, Ex) {
+       const Hx = (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]) && Ex >= 2 && xx >= 2.5,
+         Kx = Math.max(xx, Ex);
+       let rx = 0;
+       for (let vx = -Kx; vx <= Kx; vx++)
+         for (let Bx = -Kx; Bx <= Kx; Bx++)
+           for (let ox = -Kx; ox <= Kx; ox++) Px(xx, Ex, vx, Hx && 1 === Math.abs(Bx) ? 0 : Bx, ox) && rx++;
+       return rx
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L140-L154` → after: `L131-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L131-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/157.js#L131-L133) · [Before (L140-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/157.js#L140-L154)

```diff
-     function xr(rr) {
-       if ("error" === rr.type) {
-         const {
-           error: Wr,
-           filename: or
-         } = rr;
-         return Wr instanceof Error && (or.startsWith(window.location.origin) || or.startsWith("wasm://"))
-       }
-       const Wr = rr.reason;
-       if (Wr instanceof Error) {
-         var or;
-         const rr = `${Wr.name}: ${Wr.message}`;
-         return !(0, mr.o)(null !== (or = Wr.stack) && void 0 !== or ? or : "") && !(0, mr.j)(rr) && !(0, mr.m)(rr)
-       }
-       return "string" === typeof Wr && !(0, mr.j)(Wr)
+     function Px(xx, Ex, Hx, Kx, rx) {
+       const vx = Hx * Hx + rx * rx;
+       return xx === Ex ? vx + Kx * Kx <= xx * xx : xx > Ex ? Math.abs(Kx) <= Ex && vx + Kx * Kx <= xx * xx : vx <= xx * xx && vx + Kx * Kx <= Ex * Ex
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L157` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/157.js#L136) · [Before (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/157.js#L157)

```diff
-   40927: (rr, Wr, or) => {
+   39996: (xx, Ex, Hx) => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/157.js` (Changed code · before: `L159` → after: `L138-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-65e5e026d631198eb69b45f00299a73ff32888a2cf1dee108a0033dce41d5e94) · [After (L138-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/157.js#L138-L144) · [Before (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/157.js#L159)

```diff
-       e: () => kr
+       d: () => Dx,
+       f: () => Wx,
+       j: () => Ox,
+       n: () => Lx,
+       o: () => yx,
+       r: () => mx,
+       t: () => Jx
```
