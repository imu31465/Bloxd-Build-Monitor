# Changed — Bundle Modifications Report (Part 020 / 076)

- **Updated at**: `2026-12-11T01:35 JST`
- **Part**: `20 / 76` (**314** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 019](part-019.md) · [Part 021 →](part-021.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/305.js` (8wx45.6e265ffb → u5xdw.1043d2f9 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/305.js` (46 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f)

#### 3. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L11-L14` → after: `L32-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L32-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/305.js#L32-L196) · [Before (L11-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/305.js#L11-L14)

```diff
-     var Lt = ht(41239),
-       Rt = ht(41232),
-       At = ht(41267),
-       bt = ht(41278);
+     const mr = function(rr) {
+         const Wr = [];
+         let or = 0;
+         for (let mr = 0; mr < rr.length; mr++) {
+           let xr = rr.charCodeAt(mr);
+           xr < 128 ? Wr[or++] = xr : xr < 2048 ? (Wr[or++] = xr >> 6 | 192, Wr[or++] = 63 & xr | 128) : 55296 === (64512 & xr) && mr + 1 < rr.length && 56320 === (64512 & rr.charCodeAt(mr + 1)) ? (xr = 65536 + ((1023 & xr) << 10) + (1023 & rr.charCodeAt(++mr)), Wr[or++] = xr >> 1 … [truncated]
+         }
+         return Wr
+       },
+       xr = {
+         byteToCharMap_: null,
+         charToByteMap_: null,
+         byteToCharMapWebSafe_: null,
+         charToByteMapWebSafe_: null,
+         ENCODED_VALS_BASE: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
+         get ENCODED_VALS() {
+ ... (149 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L16-L17` → after: `L198-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L198-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/305.js#L198-L199) · [Before (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/305.js#L16-L17)

```diff
-     function Ut(tt) {
-       return Math.pow(tt, Rt.i)
+     function Br() {
+       return "undefined" !== typeof navigator && "string" === typeof navigator.userAgent ? navigator.userAgent : ""
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L20-L21` → after: `L202-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/305.js#L202-L203) · [Before (L20-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/305.js#L20-L21)

```diff
-     function Gt(tt) {
-       return tt <= .04045 ? .0773993808 * tt : Math.pow(.947867299 * (tt + .055), 2.4)
+     function Nr() {
+       return "undefined" !== typeof window && !!(window.cordova || window.phonegap || window.PhoneGap) && /ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(Br())
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L24-L25` → after: `L206-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L206-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/305.js#L206-L208) · [Before (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/305.js#L24-L25)

```diff
-     function et(tt) {
-       return Math.pow(tt, Rt.e)
+     function Ur() {
+       const rr = "object" === typeof chrome ? chrome.runtime : "object" === typeof browser ? browser.runtime : void 0;
+       return "object" === typeof rr && void 0 !== rr.id
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L28-L29` → after: `L211-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/305.js#L211-L212) · [Before (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/305.js#L28-L29)

```diff
-     function kt(tt) {
-       return tt <= .0031308 ? 12.92 * tt : 1.055 * Math.pow(tt, .41666) - .055
+     function zr() {
+       return "object" === typeof navigator && "ReactNative" === navigator.product
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L31-L325` → after: `L214-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L214-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/305.js#L214-L217) · [Before (L31-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/305.js#L31-L325)

```diff
-     class mt {
-       constructor() {
-         let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-         this.r = tt, this.g = pt, this.b = ht
-       }
-       toString() {
-         return "{R: " + this.r + " G:" + this.g + " B:" + this.b + "}"
-       }
-       getClassName() {
-         return "Color3"
-       }
-       getHashCode() {
-         let tt = 255 * this.r | 0;
-         return tt = 397 * tt ^ 255 * this.g, tt = 397 * tt ^ 255 * this.b, tt
- ... (279 more removed lines; see GitHub link above)
+ 
+     function Dr() {
+       const rr = Br();
+       return rr.indexOf("MSIE ") >= 0 || rr.indexOf("Trident/") >= 0
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L327-L467` → after: `L219-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L219-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/305.js#L219-L224) · [Before (L327-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/305.js#L327-L467)

```diff
-     mt._V8PerformanceHack = new mt(.5, .5, .5), mt._BlackReadOnly = mt.Black();
-     class Tt {
-       constructor() {
-         let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-           Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
-         this.r = tt, this.g = pt, this.b = ht, this.a = Lt
-       }
-       bUt() {
-         return [this.r, this.g, this.b, this.a]
-       }
-       toArray(tt) {
-         let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         return tt[pt] = this.r, tt[pt + 1] = this.g, tt[pt + 2] = this.b, tt[pt + 3] = this.a, this
-       }
- ... (125 more removed lines; see GitHub link above)
+ 
+     function pr() {
+       try {
+         return "object" === typeof indexedDB
+       } catch (rr) {
+         return !1
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L469-L560` → after: `L226-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L226-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/305.js#L226-L240) · [Before (L469-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/305.js#L469-L560)

```diff
-       Jw(tt) {
-         return this.r = tt.r, this.g = tt.g, this.b = tt.b, this.a = tt.a, this
-       }
-       MLt(tt, pt, ht, Lt) {
-         return this.r = tt, this.g = pt, this.b = ht, this.a = Lt, this
-       }
-       set(tt, pt, ht, Lt) {
-         return this.MLt(tt, pt, ht, Lt)
-       }
-       Eht(tt) {
-         return this.r = this.g = this.b = this.a = tt, this
-       }
-       toHexString() {
-         let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         const pt = Math.round(255 * this.r),
-           ht = Math.round(255 * this.g),
- ... (76 more removed lines; see GitHub link above)
+     }
+ 
+     function Kr() {
+       return new Promise(((rr, Wr) => {
+         try {
+           let or = !0;
+           const mr = "validate-browser-context-for-indexeddb-analytics-module",
+             xr = self.indexedDB.open(mr);
+           xr.onsuccess = () => {
+             xr.result.close(), or || self.indexedDB.deleteDatabase(mr), rr(!0)
+           }, xr.onupgradeneeded = () => {
+             or = !1
+           }, xr.onerror = () => {
+             var rr;
+             Wr((null === (rr = xr.error) || void 0 === rr ? void 0 : rr.message) || "")
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L562` → after: `L242-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L242-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/305.js#L242-L243) · [Before (L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/305.js#L562)

```diff
-           return pt
+         } catch (or) {
+           Wr(or)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L564-L565` → after: `L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/305.js#L245) · [Before (L564-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/305.js#L564-L565)

```diff
-         return tt
-       }
+       }))
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L573-L587` → after: `L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/305.js#L249) · [Before (L573-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/305.js#L573-L587)

```diff
-       rt || (rt = !0, Object.defineProperties(mt.prototype, {
-         dimension: {
-           value: [3]
-         },
-         rank: {
-           value: 1
-         }
-       }), Object.defineProperties(Tt.prototype, {
-         dimension: {
-           value: [4]
-         },
-         rank: {
-           value: 1
-         }
-       }), (0, bt.e)("BABYLON.Color3", mt), (0, bt.e)("BABYLON.Color4", Tt))
+       return !("undefined" === typeof navigator || !navigator.cookieEnabled)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L589-L601` → after: `L251-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L251-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/305.js#L251-L275) · [Before (L589-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/305.js#L589-L601)

```diff
-   },
-   41232: (tt, pt, ht) => {
-     ht.d(pt, {
-       d: () => At,
-       e: () => Lt,
-       i: () => Rt
-     });
-     const Lt = 1 / 2.2,
-       Rt = 2.2;
-     Math.sqrt(5);
-     let At = .001
-   },
-   41267: (tt, pt, ht) => {
+     class lr extends Error {
+       constructor(rr, Wr, or) {
+         super(Wr), this.code = rr, this.customData = or, this.name = "FirebaseError", Object.setPrototypeOf(this, lr.prototype), Error.captureStackTrace && Error.captureStackTrace(this, Qr.prototype.create)
+       }
+     }
+     class Qr {
+       constructor(rr, Wr, or) {
+         this.service = rr, this.serviceName = Wr, this.errors = or
+       }
+       create(rr) {
+         const Wr = (arguments.length <= 1 ? void 0 : arguments[1]) || {},
+           or = `${this.service}/${rr}`,
+           mr = this.errors[rr],
+           xr = mr ? function(rr, Wr) {
+             return rr.replace(Fr, ((rr, or) => {
+               const mr = Wr[or];
+ ... (9 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L603` → after: `L277-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L277-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/305.js#L277-L279) · [Before (L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/305.js#L603)

```diff
-       return parseInt(tt.toString().replace(/\W/g, ""))
+       for (const Wr in rr)
+         if (Object.prototype.hasOwnProperty.call(rr, Wr)) return !1;
+       return !0
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L607-L608` → after: `L283-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L283-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/305.js#L283-L296) · [Before (L607-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/305.js#L607-L608)

```diff
-       let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
-       return Math.abs(tt - pt) <= ht
+       if (rr === Wr) return !0;
+       const or = Object.keys(rr),
+         mr = Object.keys(Wr);
+       for (const xr of or) {
+         if (!mr.includes(xr)) return !1;
+         const or = rr[xr],
+           Vr = Wr[xr];
+         if (Ar(or) && Ar(Vr)) {
+           if (!Cr(or, Vr)) return !1
+         } else if (or !== Vr) return !1
+       }
+       for (const xr of mr)
+         if (!or.includes(xr)) return !1;
+       return !0
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L611-L613` → after: `L299-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L299-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/305.js#L299-L300) · [Before (L611-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/305.js#L611-L613)

```diff
-     function At(tt, pt, ht) {
-       let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1401298e-51;
-       return tt < pt - Lt || tt > ht + Lt
+     function Ar(rr) {
+       return null !== rr && "object" === typeof rr
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L616-L617` → after: `L303-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L303-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/305.js#L303-L308) · [Before (L616-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/305.js#L616-L617)

```diff
-     function bt(tt, pt) {
-       return tt === pt ? tt : Math.random() * (pt - tt) + tt
+     function fr(rr) {
+       const Wr = [];
+       for (const [or, mr] of Object.entries(rr)) Array.isArray(mr) ? mr.forEach((rr => {
+         Wr.push(encodeURIComponent(or) + "=" + encodeURIComponent(rr))
+       })) : Wr.push(encodeURIComponent(or) + "=" + encodeURIComponent(mr));
+       return Wr.length ? "&" + Wr.join("&") : ""
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L620-L621` → after: `L311-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L311-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/305.js#L311-L318) · [Before (L620-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/305.js#L620-L621)

```diff
-     function Ut(tt, pt, ht) {
-       return tt + (pt - tt) * ht
+     function wr(rr) {
+       const Wr = {};
+       return rr.replace(/^\?/, "").split("&").forEach((rr => {
+         if (rr) {
+           const [or, mr] = rr.split("=");
+           Wr[decodeURIComponent(or)] = decodeURIComponent(mr)
+         }
+       })), Wr
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L624-L626` → after: `L321-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L321-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/305.js#L321-L325) · [Before (L624-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/305.js#L624-L626)

```diff
-     function Gt(tt, pt, ht) {
-       let Lt = Kt(pt - tt, 360);
-       return Lt > 180 && (Lt -= 360), tt + Lt * Tt(ht)
+     function Or(rr) {
+       const Wr = rr.indexOf("?");
+       if (!Wr) return "";
+       const or = rr.indexOf("#", Wr);
+       return rr.substring(Wr, or > 0 ? or : void 0)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L629-L631` → after: `L328-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L328-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/305.js#L328-L330) · [Before (L629-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/305.js#L629-L631)

```diff
-     function et(tt, pt, ht) {
-       let Lt;
-       return Lt = tt != pt ? Tt((ht - tt) / (pt - tt)) : 0, Lt
+     function kr(rr, Wr) {
+       const or = new hr(rr, Wr);
+       return or.subscribe.bind(or)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L633-L637` → after: `L332-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L332-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/305.js#L332-L395) · [Before (L633-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/305.js#L633-L637)

```diff
- 
-     function kt(tt, pt, ht, Lt, Rt) {
-       const At = Rt * Rt,
-         bt = Rt * At;
-       return tt * (2 * bt - 3 * At + 1) + ht * (-2 * bt + 3 * At) + pt * (bt - 2 * At + Rt) + Lt * (bt - At)
+     class hr {
+       constructor(rr, Wr) {
+         this.observers = [], this.unsubscribes = [], this.observerCount = 0, this.task = Promise.resolve(), this.finalized = !1, this.onNoObservers = Wr, this.task.then((() => {
+           rr(this)
+         })).catch((rr => {
+           this.error(rr)
+         }))
+       }
+       next(rr) {
+         this.forEachObserver((Wr => {
+           Wr.next(rr)
+         }))
+       }
+       error(rr) {
+         this.forEachObserver((Wr => {
+           Wr.error(rr)
+ ... (48 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L640-L642` → after: `L398-L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L398-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/305.js#L398-L408) · [Before (L640-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/305.js#L640-L642)

```diff
-     function mt(tt, pt, ht, Lt, Rt) {
-       const At = Rt * Rt;
-       return 6 * (At - Rt) * tt + (3 * At - 4 * Rt + 1) * pt + 6 * (-At + Rt) * ht + (3 * At - 2 * Rt) * Lt
+     function cr() {}
+     const br = 1e3,
+       Gr = 2,
+       tr = 144e5,
+       er = .5;
+ 
+     function Ir(rr) {
+       let Wr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Gr;
+       const or = (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : br) * Math.pow(Wr, rr),
+         mr = Math.round(er * or * (Math.random() - .5) * 2);
+       return Math.min(tr, or + mr)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L646-L648` → after: `L412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/305.js#L412) · [Before (L646-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/305.js#L646-L648)

```diff
-       let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-         ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-       return Math.min(ht, Math.max(pt, tt))
+       return rr && rr._delegate ? rr._delegate : rr
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L652` → after: `L459-L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L459-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/305.js#L459-L469) · [Before (L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/305.js#L652)

```diff
-       return tt -= 2 * Math.PI * Math.floor((tt + Math.PI) / (2 * Math.PI))
+       return rr !== IDBDatabase.prototype.transaction || "objectStoreNames" in IDBTransaction.prototype ? (dr || (dr = [IDBCursor.prototype.advance, IDBCursor.prototype.continue, IDBCursor.prototype.continuePrimaryKey])).includes(rr) ? function() {
+         for (var Wr = arguments.length, or = new Array(Wr), mr = 0; mr < Wr; mr++) or[mr] = arguments[mr];
+         return rr.apply(zr(this), or), Ur(Rr.get(this))
+       } : function() {
+         for (var Wr = arguments.length, or = new Array(Wr), mr = 0; mr < Wr; mr++) or[mr] = arguments[mr];
+         return Ur(rr.apply(zr(this), or))
+       } : function(Wr) {
+         for (var or = arguments.length, mr = new Array(or > 1 ? or - 1 : 0), xr = 1; xr < or; xr++) mr[xr - 1] = arguments[xr];
+         const Vr = rr.call(zr(this), Wr, ...mr);
+         return Xr.set(Vr, Wr.sort ? Wr.sort() : [Wr]), Ur(Vr)
+       }
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L656-L657` → after: `L473-L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L473-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/305.js#L473-L489) · [Before (L656-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/305.js#L656-L657)

```diff
-       const pt = tt.toString(16);
-       return tt <= 15 ? ("0" + pt).toUpperCase() : pt.toUpperCase()
+       return "function" === typeof rr ? Br(rr) : (rr instanceof IDBTransaction && function(rr) {
+         if (gr.has(rr)) return;
+         const Wr = new Promise(((Wr, or) => {
+           const mr = () => {
+               rr.removeEventListener("complete", xr), rr.removeEventListener("error", Vr), rr.removeEventListener("abort", Vr)
+             },
+             xr = () => {
+               Wr(), mr()
+             },
+             Vr = () => {
+               or(rr.error || new DOMException("AbortError", "AbortError")), mr()
+             };
+           rr.addEventListener("complete", xr), rr.addEventListener("error", Vr), rr.addEventListener("abort", Vr)
+         }));
+         gr.set(rr, Wr)
+       }(rr), Wr = rr, (Zr || (Zr = [IDBDatabase, IDBObjectStore, IDBIndex, IDBCursor, IDBTransaction])).some((rr => Wr instanceof rr)) ? new Proxy(rr, Er) : rr);
+ ... (1 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L661-L670` → after: `L493-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR493) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L493-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/305.js#L493-L512) · [Before (L661-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/305.js#L661-L670)

```diff
-       if (Math.log2) return Math.floor(Math.log2(tt));
-       if (tt < 0) return NaN;
-       if (0 === tt) return -1 / 0;
-       let pt = 0;
-       if (tt < 1) {
-         for (; tt < 1;) pt++, tt *= 2;
-         pt = -pt
-       } else if (tt > 1)
-         for (; tt > 1;) pt++, tt = Math.floor(tt / 2);
-       return pt
+       if (rr instanceof IDBRequest) return function(rr) {
+         const Wr = new Promise(((Wr, or) => {
+           const mr = () => {
+               rr.removeEventListener("success", xr), rr.removeEventListener("error", Vr)
+             },
+             xr = () => {
+               Wr(Ur(rr.result)), mr()
+             },
+             Vr = () => {
+               or(rr.error), mr()
+             };
+           rr.addEventListener("success", xr), rr.addEventListener("error", Vr)
+         }));
+         return Wr.then((Wr => {
+           Wr instanceof IDBCursor && Rr.set(Wr, rr)
+         })).catch((() => {})), Sr.set(Wr, rr), Wr
+ ... (4 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L674` → after: `L520-L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L520-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/305.js#L520-L532) · [Before (L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/305.js#L674)

```diff
-       return tt - Math.floor(tt / pt) * pt
+       if (!(rr instanceof IDBDatabase) || Wr in rr || "string" !== typeof Wr) return;
+       if (Kr.get(Wr)) return Kr.get(Wr);
+       const or = Wr.replace(/FromIndex$/, ""),
+         mr = Wr !== or,
+         xr = pr.includes(or);
+       if (!(or in (mr ? IDBIndex : IDBObjectStore).prototype) || !xr && !Dr.includes(or)) return;
+       const Vr = async function(rr) {
+         const Wr = this.transaction(rr, xr ? "readwrite" : "readonly");
+         let Vr = Wr.store;
+         for (var Zr = arguments.length, dr = new Array(Zr > 1 ? Zr - 1 : 0), Rr = 1; Rr < Zr; Rr++) dr[Rr - 1] = arguments[Rr];
+         return mr && (Vr = Vr.index(dr.shift())), (await Promise.all([Vr[or](...dr), xr && Wr.done]))[0]
+       };
+       return Kr.set(Wr, Vr), Vr
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L677-L678` → after: `L615-L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L615-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/305.js#L615-L620) · [Before (L677-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/305.js#L677-L678)

```diff
-     function it(tt, pt, ht) {
-       return (tt - pt) / (ht - pt)
+     function oW(rr, Wr) {
+       try {
+         rr.container.A_(Wr)
+       } catch (or) {
+         ar.debug(`Component ${Wr.name} failed to register with FirebaseApp ${rr.name}`, or)
+       }
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L681-L682` → after: `L623-L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L623-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/305.js#L623-L632) · [Before (L681-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/305.js#L681-L682)

```diff
-     function qt(tt, pt, ht) {
-       return tt * (ht - pt) + pt
+     function mW(rr, Wr) {
+       rr.container.addOrOverwriteComponent(Wr)
+     }
+ 
+     function xW(rr) {
+       const Wr = rr.name;
+       if (WW.has(Wr)) return ar.debug(`There were multiple attempts to register component ${Wr}.`), !1;
+       WW.set(Wr, rr);
+       for (const or of rW.values()) oW(or, rr);
+       return !0
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L686-L687` → after: `L636-L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L636-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/305.js#L636-L639) · [Before (L686-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/305.js#L686-L687)

```diff
-       let ht = Kt(pt - tt, 360);
-       return ht > 180 && (ht -= 360), ht
+       const or = rr.container.getProvider("heartbeat").getImmediate({
+         optional: !0
+       });
+       return or && or.triggerHeartbeat(), rr.container.getProvider(Wr)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L691-L692` → after: `L643-L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L643-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/305.js#L643-L644) · [Before (L691-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/305.js#L691-L692)

```diff
-       const ht = Kt(tt, 2 * pt);
-       return pt - Math.abs(ht - pt)
+       let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Pr;
+       VW(rr, Wr).clearInstance(or)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L695-L697` → after: `L647-L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L647-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/305.js#L647-L696) · [Before (L695-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/305.js#L695-L697)

```diff
-     function Qt(tt, pt, ht) {
-       let Lt = Tt(ht);
-       return Lt = -2 * Lt * Lt * Lt + 3 * Lt * Lt, pt * Lt + tt * (1 - Lt)
+     function dW() {
+       WW.clear()
+     }
+     const RW = {
+         "no-app": "No Firebase App '{$appName}' has been created - call initializeApp() first",
+         "bad-app-name": "Illegal App name: '{$appName}",
+         "duplicate-app": "Firebase App named '{$appName}' already exists with different options or config",
+         "app-deleted": "Firebase App named '{$appName}' already deleted",
+         "no-options": "Need to provide options, when not being deployed to hosting via source.",
+         "invalid-app-argument": "firebase.{$appName}() takes either no argument or a Firebase App instance.",
+         "invalid-log-argument": "First argument to `onLog` must be null or a function.",
+         "idb-open": "Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.",
+         "idb-get": "Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.",
+         "idb-set": "Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.",
+         "idb-delete": "Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}."
+       },
+ ... (34 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L700-L702` → after: `L700-L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L700-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/305.js#L700-L727) · [Before (L700-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/305.js#L700-L702)

```diff
-     function Yt(tt, pt, ht) {
-       let Lt;
-       return Lt = Math.abs(pt - tt) <= ht ? pt : tt + Math.sign(pt - tt) * ht, Lt
+     function SW(rr) {
+       let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+         or = rr;
+       if ("object" !== typeof Wr) {
+         Wr = {
+           name: Wr
+         }
+       }
+       const xr = Object.assign({
+           name: Pr,
+           automaticDataCollectionEnabled: !1
+         }, Wr),
+         Zr = xr.name;
+       if ("string" !== typeof Zr || !Zr) throw gW.create("bad-app-name", {
+         appName: String(Zr)
+       });
+ ... (12 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L705-L708` → after: `L730-L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L730-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/305.js#L730-L737) · [Before (L705-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/305.js#L705-L708)

```diff
-     function Bt(tt, pt, ht) {
-       const Lt = ot(tt, pt);
-       let Rt;
-       return Rt = -ht < Lt && Lt < ht ? pt : Yt(tt, pt = tt + Lt, ht), Rt
+     function EW() {
+       let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Pr;
+       const Wr = rW.get(rr);
+       if (!Wr && rr === Pr && (0, Vr.C)()) return SW();
+       if (!Wr) throw gW.create("no-app", {
+         appName: rr
+       });
+       return Wr
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L711-L712` → after: `L740-L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L740-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/305.js#L740-L745) · [Before (L711-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/305.js#L711-L712)

```diff
-     function Dt(tt, pt, ht) {
-       return (tt - pt) / (ht - pt)
+     function BW() {
+       return Array.from(rW.values())
+     }
+     async function NW(rr) {
+       const Wr = rr.name;
+       rW.has(Wr) && (rW.delete(Wr), await Promise.all(rr.container.getProviders().map((rr => rr.delete()))), rr.isDeleted = !0)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L716` → after: `L749-L761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L749-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/305.js#L749-L761) · [Before (L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/305.js#L716)

```diff
-       return (ht - pt) * tt + pt
+       var xr;
+       let Vr = null !== (xr = jr[rr]) && void 0 !== xr ? xr : rr;
+       or && (Vr += `-${or}`);
+       const Zr = Vr.match(/\s|\//),
+         dr = Wr.match(/\s|\//);
+       if (Zr || dr) {
+         const rr = [`Unable to register library "${Vr}" with version "${Wr}":`];
+         return Zr && rr.push(`library name "${Vr}" contains illegal characters (whitespace or "/")`), Zr && dr && rr.push("and"), dr && rr.push(`version name "${Wr}" contains illegal characters (whitespace or "/")`), void ar.warn(rr.join(" "))
+       }
+       xW(new mr.f(`${Vr}-version`, (() => ({
+         library: Vr,
+         version: Wr
+       })), "VERSION"))
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L720-L754` → after: `L765-L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L765-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/305.js#L765-L766) · [Before (L720-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/305.js#L720-L754)

```diff
-       const ht = tt % pt;
-       return 0 === ht ? pt : Ct(pt, ht)
-     }
-     ht.r(pt), ht.d(pt, {
-       Clamp: () => Tt,
-       DeltaAngle: () => ot,
-       Denormalize: () => qt,
-       ExtractAsInt: () => Lt,
-       Hermite: () => kt,
-       Hermite1stDerivative: () => mt,
-       HighestCommonFactor: () => Ct,
-       ILog2: () => ft,
-       InverseLerp: () => et,
-       Lerp: () => Ut,
-       LerpAngle: () => Gt,
-       MoveTowards: () => Yt,
- ... (19 more removed lines; see GitHub link above)
+       if (null !== rr && "function" !== typeof rr) throw gW.create("invalid-log-argument");
+       (0, xr.l)(rr, Wr)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L757-L758` → after: `L769-L770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L769-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/305.js#L769-L770) · [Before (L757-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/305.js#L757-L758)

```diff
-     function Rt(tt, pt) {
-       return Lt(tt, pt)
+     function DW(rr) {
+       (0, xr.i)(rr)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L761-L763` → after: `L941-L942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L941-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/305.js#L941-L942) · [Before (L761-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/305.js#L761-L763)

```diff
-       c: () => Lt,
-       f: () => Rt,
-       g: () => bt
+       b: () => dr,
+       f: () => xr
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L765-L780` → after: `L944-L1064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L944-L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/305.js#L944-L1064) · [Before (L765-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/305.js#L765-L780)

```diff
-     const At = ["push", "splice", "pop", "shift", "unshift"];
- 
-     function bt(tt, pt) {
-       const ht = At.map((ht => function(tt, pt, ht) {
-         const Lt = tt[pt];
-         if ("function" !== typeof Lt) return null;
-         const Rt = function() {
-           const Lt = tt.length,
-             At = Rt.previous.apply(tt, arguments);
-           return ht(pt, Lt), At
-         };
-         return Lt.next = Rt, Rt.previous = Lt, tt[pt] = Rt, () => {
-           const ht = Rt.previous;
-           if (!ht) return;
-           const Lt = Rt.next;
-           Lt ? (ht.next = Lt, Lt.previous = ht) : (ht.next = void 0, tt[pt] = ht), Rt.next = void 0, Rt.previous = void 0
+     var mr = or(41886);
+     class xr {
+       constructor(rr, Wr, or) {
+         this.name = rr, this.instanceFactory = Wr, this.type = or, this.multipleInstances = !1, this.serviceProps = {}, this.instantiationMode = "LAZY", this.onInstanceCreated = null
+       }
+       setInstantiationMode(rr) {
+         return this.instantiationMode = rr, this
+       }
+       setMultipleInstances(rr) {
+         return this.multipleInstances = rr, this
+       }
+       setServiceProps(rr) {
+         return this.serviceProps = rr, this
+       }
+       setInstanceCreatedCallback(rr) {
+         return this.onInstanceCreated = rr, this
+ ... (105 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L782-L784` → after: `L1066-L1114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR1066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L1066-L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/305.js#L1066-L1114) · [Before (L782-L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/305.js#L782-L784)

```diff
-       }(tt, ht, pt)));
-       return () => {
-         for (const tt of ht) tt?.()
+       }
+       invokeOnInitCallbacks(rr, Wr) {
+         const or = this.onInitCallbacks.get(Wr);
+         if (or)
+           for (const xr of or) try {
+             xr(rr, Wr)
+           } catch (mr) {}
+       }
+       getOrInitializeService(rr) {
+         let {
+           instanceIdentifier: Wr,
+           options: or = {}
+         } = rr, mr = this.instances.get(Wr);
+         if (!mr && this.component && (mr = this.component.instanceFactory(this.container, {
+             instanceIdentifier: (xr = Wr, xr === Vr ? void 0 : xr),
+             options: or
+ ... (33 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L788` → after: `L1118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR1118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/305.js#L1118) · [Before (L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/305.js#L788)

```diff
-   41278: (tt, pt, ht) => {
+   41894: (rr, Wr, or) => {
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L791` → after: `L1121-L1123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR1121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L1121-L1123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/305.js#L1121-L1123) · [Before (L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/305.js#L791)

```diff
-       e: () => Rt
+       h: () => gr,
+       i: () => Xr,
+       l: () => nr
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L793-L796` → after: `L1125-L1200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR1125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L1125-L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/305.js#L1125-L1200) · [Before (L793-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/305.js#L793-L796)

```diff
-     const Lt = {};
- 
-     function Rt(tt, pt) {
-       Lt[tt] = pt
+     const mr = [];
+     var xr;
+     ! function(rr) {
+       rr[rr.DEBUG = 0] = "DEBUG", rr[rr.VERBOSE = 1] = "VERBOSE", rr[rr.INFO = 2] = "INFO", rr[rr.WARN = 3] = "WARN", rr[rr.ERROR = 4] = "ERROR", rr[rr.SILENT = 5] = "SILENT"
+     }(xr || (xr = {}));
+     const Vr = {
+         debug: xr.DEBUG,
+         verbose: xr.VERBOSE,
+         info: xr.INFO,
+         warn: xr.WARN,
+         error: xr.ERROR,
+         silent: xr.SILENT
+       },
+       Zr = xr.INFO,
+       dr = {
+         [xr.DEBUG]: "log",
+ ... (60 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L800` → after: `L1204-L1232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR1204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L1204-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/305.js#L1204-L1232) · [Before (L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/305.js#L800)

```diff
-       return Lt[tt]
+       mr.forEach((Wr => {
+         Wr.setLogLevel(rr)
+       }))
+     }
+ 
+     function nr(rr, Wr) {
+       for (const or of mr) {
+         let mr = null;
+         Wr && Wr.level && (mr = Vr[Wr.level]), or.userLogHandler = null === rr ? null : function(Wr, or) {
+           for (var Vr = arguments.length, Zr = new Array(Vr > 2 ? Vr - 2 : 0), dr = 2; dr < Vr; dr++) Zr[dr - 2] = arguments[dr];
+           const Rr = Zr.map((rr => {
+             if (null == rr) return null;
+             if ("string" === typeof rr) return rr;
+             if ("number" === typeof rr || "boolean" === typeof rr) return rr.toString();
+             if (rr instanceof Error) return rr.message;
+             try {
+ ... (13 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/306.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/306.js` (35 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L4-L6` → after: `L5-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L5-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/306.js#L5-L18) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/306.js#L4-L6)

```diff
-   41251: (tt, pt, ht) => {
-     ht.d(pt, {
-       d: () => Rt
+   41896: (rr, Wr, or) => {
+     or.r(Wr), or.d(Wr, {
+       getAnalytics: () => TW,
+       getGoogleAnalyticsClientId: () => iW,
+       initializeAnalytics: () => YW,
+       isSupported: () => sW,
+       logEvent: () => oo,
+       setAnalyticsCollectionEnabled: () => ro,
+       setConsent: () => mo,
+       setCurrentScreen: () => yW,
+       setDefaultEventParameters: () => Wo,
+       setUserId: () => PW,
+       setUserProperties: () => jW,
+       settings: () => HW
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L8-L14` → after: `L20-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L20-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/306.js#L20-L53) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/306.js#L8-L14)

```diff
-     var Lt = ht(41258);
-     class Rt {
-       static get LastCreatedEngine() {
-         return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
-       }
-       static get LastCreatedScene() {
-         return this._LastCreatedScene
+     var mr = or(41880),
+       xr = or(41894),
+       Vr = or(41886),
+       Zr = or(41884);
+     let dr, Rr;
+     const gr = new WeakMap,
+       Xr = new WeakMap,
+       nr = new WeakMap,
+       Sr = new WeakMap,
+       Er = new WeakMap;
+     let Br = {
+       get(rr, Wr, or) {
+         if (rr instanceof IDBTransaction) {
+           if ("done" === Wr) return Xr.get(rr);
+           if ("objectStoreNames" === Wr) return rr.objectStoreNames || nr.get(rr);
+           if ("store" === Wr) return or.objectStoreNames[1] ? void 0 : or.objectStore(or.objectStoreNames[0])
+ ... (18 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L17-L29` → after: `L56-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L56-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/306.js#L56-L205) · [Before (L17-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/306.js#L17-L29)

```diff
-     Rt.Instances = [], Rt.OnEnginesDisposedObservable = new Lt.c, Rt._LastCreatedScene = null, Rt.UseFallbackTexture = !0, Rt.FallbackTexture = ""
-   },
-   42956: (tt, pt, ht) => {
-     ht.d(pt, {
-       b: () => At
-     });
-     var Lt = ht(42964);
-     const Rt = (tt, pt, ht) => tt ? tt.getClassName && "Mesh" === tt.getClassName() ? null : !tt.getClassName || "SubMesh" !== tt.getClassName() && "PhysicsBody" !== tt.getClassName() ? tt.clone ? tt.clone() : Array.isArray(tt) ? tt.slice() : ht && "object" === typeof tt ? {
-       ...tt
-     } : null : tt.clone(pt) : null;
-     class At {
-       static DeepCopy(tt, pt, ht, At) {
-         let bt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+ 
+     function Ur(rr) {
+       return "function" === typeof rr ? Nr(rr) : (rr instanceof IDBTransaction && function(rr) {
+         if (Xr.has(rr)) return;
+         const Wr = new Promise(((Wr, or) => {
+           const mr = () => {
+               rr.removeEventListener("complete", xr), rr.removeEventListener("error", Vr), rr.removeEventListener("abort", Vr)
+             },
+             xr = () => {
+               Wr(), mr()
+             },
+             Vr = () => {
+               or(rr.error || new DOMException("AbortError", "AbortError")), mr()
+             };
+           rr.addEventListener("complete", xr), rr.addEventListener("error", Vr), rr.addEventListener("abort", Vr)
+         }));
+ ... (134 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L31-L36` → after: `L207-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L207-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/306.js#L207-L209) · [Before (L31-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/306.js#L31-L36)

```diff
-           const pt = [];
-           do {
-             const ht = Object.getOwnPropertyNames(tt);
-             for (const tt of ht) - 1 === pt.indexOf(tt) && pt.push(tt)
-           } while (tt = Object.getPrototypeOf(tt));
-           return pt
+           const Wr = (or = rr, btoa(String.fromCharCode(...or)).replace(/\+/g, "-").replace(/\//g, "_"));
+           var or;
+           return Wr.substr(0, 22)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L38-L58` → after: `L211-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L211-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/306.js#L211-L213) · [Before (L38-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/306.js#L38-L58)

```diff
-         for (const et of Ut) {
-           if ("_" === et[0] && (!At || -1 === At.indexOf(et))) continue;
-           if (et.endsWith("Observable")) continue;
-           if (ht && -1 !== ht.indexOf(et)) continue;
-           const Ut = tt[et],
-             kt = typeof Ut;
-           if ("function" !== kt) try {
-             if ("object" === kt)
-               if (Ut instanceof Uint8Array) pt[et] = Uint8Array.from(Ut);
-               else if (Ut instanceof Array) {
-               if (pt[et] = [], Ut.length > 0)
-                 if ("object" == typeof Ut[0])
-                   for (let tt = 0; tt < Ut.length; tt++) {
-                     const ht = Rt(Ut[tt], pt, bt); - 1 === pt[et].indexOf(ht) && pt[et].push(ht)
-                   } else pt[et] = Ut.slice(0)
-             } else pt[et] = Rt(Ut, pt, bt);
- ... (5 more removed lines; see GitHub link above)
+         return vr.test(Wr) ? Wr : ""
+       } catch (rr) {
+         return ""
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L61-L62` → after: `L216-L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L216-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/306.js#L216-L241) · [Before (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/306.js#L61-L62)

```diff
-   },
-   42119: (tt, pt, ht) => {
+ 
+     function Jr(rr) {
+       return `${rr.appName}!${rr.appId}`
+     }
+     const qr = new Map;
+ 
+     function Hr(rr, Wr) {
+       const or = Jr(rr);
+       ur(or, Wr),
+         function(rr, Wr) {
+           const or = Yr();
+           or && or.postMessage({
+             key: rr,
+             fid: Wr
+           });
+           sr()
+ ... (10 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L64-L67` → after: `L243-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L243-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/306.js#L243-L245) · [Before (L64-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/306.js#L64-L67)

```diff
-       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (tt => {
-         const pt = 16 * Math.random() | 0;
-         return ("x" === tt ? pt : 3 & pt | 8).toString(16)
-       }))
+       return !Tr && "BroadcastChannel" in self && (Tr = new BroadcastChannel("[Firebase] FID Change"), Tr.onmessage = rr => {
+         ur(rr.data.key, rr.data.fid)
+       }), Tr
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L69-L112` → after: `L247-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L247-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/306.js#L247-L385) · [Before (L69-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/306.js#L69-L112)

```diff
-     ht.d(pt, {
-       e: () => Lt
-     })
-   },
-   42964: (tt, pt, ht) => {
-     ht.d(pt, {
-       c: () => Lt
-     });
-     class Lt {
-       static _CheckLimit(tt, pt) {
-         let ht = Lt._LogLimitOutputs[tt];
-         return ht ? ht.current++ : (ht = {
-           limit: pt,
-           current: 1
-         }, Lt._LogLimitOutputs[tt] = ht), ht.current <= ht.limit
-       }
- ... (28 more removed lines; see GitHub link above)
+ 
+     function sr() {
+       0 === qr.size && Tr && (Tr.close(), Tr = null)
+     }
+     const yr = "firebase-installations-store";
+     let ir = null;
+ 
+     function Pr() {
+       return ir || (ir = function(rr, Wr) {
+         let {
+           blocked: or,
+           upgrade: mr,
+           blocking: xr,
+           terminated: Vr
+         } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+         const Zr = indexedDB.open(rr, Wr),
+ ... (123 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L114-L115` → after: `L387-L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L387-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/306.js#L387-L396) · [Before (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/306.js#L114-L115)

```diff
-       static get LogCache() {
-         return Lt._LogCache
+     }
+     async function mW(rr) {
+       let Wr = await xW(rr.appConfig);
+       for (; 1 === Wr.registrationStatus;) await Ir(100), Wr = await xW(rr.appConfig);
+       if (0 === Wr.registrationStatus) {
+         const {
+           installationEntry: Wr,
+           registrationPromise: or
+         } = await oW(rr);
+         return or || Wr
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L117-L118` → after: `L398-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L398-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/306.js#L398-L432) · [Before (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/306.js#L117-L118)

```diff
-       static ClearLogCache() {
-         Lt._LogCache = "", Lt._LogLimitOutputs = {}, Lt.errorsCount = 0
+       return Wr
+     }
+ 
+     function xW(rr) {
+       return WW(rr, (rr => {
+         if (!rr) throw Or.create("installation-not-found");
+         return VW(rr)
+       }))
+     }
+ 
+     function VW(rr) {
+       return 1 === (Wr = rr).registrationStatus && Wr.registrationTime + ar < Date.now() ? {
+         fid: rr.fid,
+         registrationStatus: 0
+       } : rr;
+       var Wr
+ ... (19 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L120-L126` → after: `L434-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L434-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/306.js#L434-L437) · [Before (L120-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/306.js#L120-L126)

```diff
-       static set LogLevels(tt) {
-         Lt.Log = Lt._LogDisabled, Lt.Warn = Lt._LogDisabled, Lt.Error = Lt._LogDisabled;
-         const pt = [Lt.MessageLogLevel, Lt.WarningLogLevel, Lt.ErrorLogLevel];
-         for (const ht of pt)
-           if ((tt & ht) === ht) {
-             const tt = this._Levels[ht];
-             Lt[tt.name] = Lt._LogEnabled.bind(Lt, ht)
+       const dr = {
+           installation: {
+             sdkVersion: Cr,
+             appId: or.appId
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L130-L161` → after: `L451-L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L451-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/306.js#L451-L500) · [Before (L130-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/306.js#L130-L161)

```diff
-     Lt.NoneLogLevel = 0, Lt.MessageLogLevel = 1, Lt.WarningLogLevel = 2, Lt.ErrorLogLevel = 4, Lt.AllLogLevel = 7, Lt.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", Lt._LogCache = "", Lt._LogLimitOutputs = {}, Lt._Levels =  … [truncated]
-       color: "white",
-       logFunc: console.log,
-       name: "Log"
-     }, {
-       color: "orange",
-       logFunc: console.warn,
-       name: "Warn"
-     }, {}, {
-       color: "red",
-       logFunc: console.error,
-       name: "Error"
-     }], Lt.errorsCount = 0, Lt.Log = Lt._LogEnabled.bind(Lt, Lt.MessageLogLevel), Lt.Warn = Lt._LogEnabled.bind(Lt, Lt.WarningLogLevel), Lt.Error = Lt._LogEnabled.bind(Lt, Lt.ErrorLogLevel)
-   },
-   41258: (tt, pt, ht) => {
-     ht.d(pt, {
- ... (16 more removed lines; see GitHub link above)
+     async function dW(rr) {
+       let Wr, or = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+       const mr = await WW(rr.appConfig, (mr => {
+         if (!gW(mr)) throw Or.create("not-registered");
+         const xr = mr.authToken;
+         if (!or && function(rr) {
+             return 2 === rr.requestStatus && ! function(rr) {
+               const Wr = Date.now();
+               return Wr < rr.creationTime || rr.creationTime + rr.expiresIn < Wr + fr
+             }(rr)
+           }(xr)) return mr;
+         if (1 === xr.requestStatus) return Wr = async function(rr, Wr) {
+           let or = await RW(rr.appConfig);
+           for (; 1 === or.authToken.requestStatus;) await Ir(100), or = await RW(rr.appConfig);
+           const mr = or.authToken;
+           return 0 === mr.requestStatus ? dW(rr, Wr) : mr
+ ... (34 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L163-L166` → after: `L502-L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L502-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/306.js#L502-L599) · [Before (L163-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/306.js#L163-L166)

```diff
-     class At {
-       constructor(tt, pt) {
-         let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-         this.callback = tt, this.mask = pt, this.scope = ht, this._willBeUnregistered = !1, this.unregisterOnNextCall = !1, this._remove = null
+ 
+     function RW(rr) {
+       return WW(rr, (rr => {
+         if (!gW(rr)) throw Or.create("not-registered");
+         const Wr = rr.authToken;
+         return 1 === (or = Wr).requestStatus && or.requestTime + ar < Date.now() ? Object.assign(Object.assign({}, rr), {
+           authToken: {
+             requestStatus: 0
+           }
+         }) : rr;
+         var or
+       }))
+     }
+ 
+     function gW(rr) {
+       return void 0 !== rr && 2 === rr.registrationStatus
+ ... (82 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L168-L170` → after: `L601-L675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L601-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/306.js#L601-L675) · [Before (L168-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/306.js#L168-L170)

```diff
-       remove() {
-         let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         this._remove && this._remove(tt)
+       return rr
+     }
+ 
+     function LW(rr) {
+       return Promise.all(rr.map((rr => rr.catch((rr => rr)))))
+     }
+ 
+     function lW(rr, Wr) {
+       const or = function(rr, Wr) {
+           let or;
+           return window.trustedTypes && (or = window.trustedTypes.createPolicy(rr, Wr)), or
+         }("firebase-js-sdk-policy", {
+           createScriptURL: KW
+         }),
+         mr = document.createElement("script"),
+         xr = `${UW}?l=${rr}&id=${Wr}`;
+ ... (59 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L173-L181` → after: `L678-L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L678-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/306.js#L678-L682) · [Before (L173-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/306.js#L173-L181)

```diff
-     class bt {
-       static FromPromise(tt, pt) {
-         const ht = new bt;
-         return tt.then((tt => {
-           ht.notifyObservers(tt)
-         })).catch((tt => {
-           if (!pt) throw tt;
-           pt.notifyObservers(tt)
-         })), ht
+     const FW = new class {
+       constructor() {
+         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
+           Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
+         this.throttleMetadata = rr, this.intervalMillis = Wr
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L183-L184` → after: `L684-L685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L684-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/306.js#L684-L685) · [Before (L183-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/306.js#L183-L184)

```diff
-       get observers() {
-         return this._observers
+       getThrottleMetadata(rr) {
+         return this.throttleMetadata[rr]
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L186-L188` → after: `L687-L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L687-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/306.js#L687-L688) · [Before (L186-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/306.js#L186-L188)

```diff
-       constructor(tt) {
-         let pt = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         this.notifyIfTriggered = pt, this._observers = new Array, this._numObserversMarkedAsDeleted = 0, this._hasNotified = !1, this._eventState = new Rt(0), tt && (this._onObserverAdded = tt)
+       setThrottleMetadata(rr, Wr) {
+         this.throttleMetadata[rr] = Wr
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L190-L203` → after: `L690-L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L690-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/306.js#L690-L691) · [Before (L190-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/306.js#L190-L203)

```diff
-       add(tt) {
-         let pt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-           ht = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         if (!tt) return null;
-         const Rt = new At(tt, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null);
-         Rt.unregisterOnNextCall = ht, pt ? this._observers.unshift(Rt) : this._observers.push(Rt), this._onObserverAdded && this._onObserverAdded(Rt), this._hasNotified && this.notifyIfTriggered && this.notifyObserver(Rt, this._lastNotifiedValue);
-         const bt = Lt ? new WeakRef(this) : {
-           deref: () => this
-         };
-         return Rt._remove = function() {
-           let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-           const pt = bt.deref();
-           pt && (tt ? pt.remove(Rt) : pt._remove(Rt))
-         }, Rt
+       deleteThrottleMetadata(rr) {
+         delete this.throttleMetadata[rr]
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L205-L206` → after: `L693-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L693-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/306.js#L693-L715) · [Before (L205-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/306.js#L205-L206)

```diff
-       addOnce(tt) {
-         return this.add(tt, void 0, void 0, void 0, !0)
+     };
+ 
+     function aW(rr) {
+       return new Headers({
+         Accept: "application/json",
+         "x-goog-api-key": rr
+       })
+     }
+     async function CW(rr) {
+       let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FW,
+         or = arguments.length > 2 ? arguments[2] : void 0;
+       const {
+         appId: mr,
+         apiKey: xr,
+         measurementId: Vr
+       } = rr.options;
+ ... (7 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L208-L211` → after: `L717-L758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L717-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/306.js#L717-L758) · [Before (L208-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/306.js#L208-L211)

```diff
-       remove(tt) {
-         if (!tt) return !1;
-         tt._remove = null;
-         return -1 !== this._observers.indexOf(tt) && (this._deferUnregister(tt), !0)
+       const Zr = Wr.getThrottleMetadata(mr) || {
+           backoffCount: 0,
+           throttleEndTimeMillis: Date.now()
+         },
+         dr = new fW;
+       return setTimeout((async () => {
+         dr.abort()
+       }), void 0 !== or ? or : 6e4), AW({
+         appId: mr,
+         apiKey: xr,
+         measurementId: Vr
+       }, Zr, dr, Wr)
+     }
+     async function AW(rr, Wr, or) {
+       let {
+         throttleEndTimeMillis: mr,
+ ... (26 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L213-L216` → after: `L760-L795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L760-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/306.js#L760-L795) · [Before (L213-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/306.js#L213-L216)

```diff
-       removeCallback(tt, pt) {
-         for (let ht = 0; ht < this._observers.length; ht++) {
-           const Lt = this._observers[ht];
-           if (!Lt._willBeUnregistered && (Lt.callback === tt && (!pt || pt === Lt.scope))) return this._deferUnregister(Lt), !0
+       try {
+         const Wr = await async function(rr) {
+           var Wr;
+           const {
+             appId: or,
+             apiKey: mr
+           } = rr, xr = {
+             method: "GET",
+             headers: aW(mr)
+           }, Vr = "https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig".replace("{app-id}", or), Zr = await fetch(Vr, xr);
+           if (200 !== Zr.status && 304 !== Zr.status) {
+             let rr = "";
+             try {
+               const or = await Zr.json();
+               (null === (Wr = or.error) || void 0 === Wr ? void 0 : Wr.message) && (rr = or.error.message)
+             } catch (dr) {}
+ ... (20 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L218-L223` → after: `L797-L802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L797-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/306.js#L797-L802) · [Before (L218-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/306.js#L218-L223)

```diff
-         return !1
-       }
-       _deferUnregister(tt) {
-         tt._willBeUnregistered || (this._numObserversMarkedAsDeleted++, tt.unregisterOnNextCall = !1, tt._willBeUnregistered = !0, setTimeout((() => {
-           this._remove(tt)
-         }), 0))
+         const mr = 503 === Number(null === (dr = null === Wr || void 0 === Wr ? void 0 : Wr.customData) || void 0 === dr ? void 0 : dr.httpStatus) ? (0, Vr.r)(xr, Zr.intervalMillis, 30) : (0, Vr.r)(xr, Zr.intervalMillis),
+           nr = {
+             throttleEndTimeMillis: Date.now() + mr,
+             backoffCount: xr + 1
+           };
+         return Zr.setThrottleMetadata(Rr, nr), zW.debug(`Calling attemptFetch again in ${mr} millis`), AW(rr, nr, or, Zr)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L225-L229` → after: `L804-L807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L804-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/306.js#L804-L807) · [Before (L225-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/306.js#L225-L229)

```diff
-       _remove(tt) {
-         let pt = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         if (!tt) return !1;
-         const ht = this._observers.indexOf(tt);
-         return -1 !== ht && (pt && this._numObserversMarkedAsDeleted--, this._observers.splice(ht, 1), !0)
+     }
+     class fW {
+       constructor() {
+         this.listeners = []
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L231-L232` → after: `L809-L810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L809-L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/306.js#L809-L810) · [Before (L231-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/306.js#L231-L232)

```diff
-       makeObserverTopPriority(tt) {
-         this._remove(tt, !1), this._observers.unshift(tt)
+       addEventListener(rr) {
+         this.listeners.push(rr)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L234-L235` → after: `L812-L813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L812-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/306.js#L812-L813) · [Before (L234-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/306.js#L234-L235)

```diff
-       makeObserverBottomPriority(tt) {
-         this._remove(tt, !1), this._observers.push(tt)
+       abort() {
+         this.listeners.forEach((rr => rr()))
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L237-L246` → after: `L815-L841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L815-L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/306.js#L815-L841) · [Before (L237-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/306.js#L237-L246)

```diff
-       notifyObservers(tt) {
-         let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
-           ht = arguments.length > 2 ? arguments[2] : void 0,
-           Lt = arguments.length > 3 ? arguments[3] : void 0,
-           Rt = arguments.length > 4 ? arguments[4] : void 0;
-         if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = tt), !this._observers.length) return !0;
-         const At = this._eventState;
-         At.mask = pt, At.target = ht, At.currentTarget = Lt, At.skipNextObservers = !1, At.lastReturnValue = tt, At.userInfo = Rt;
-         for (const bt of this._observers)
-           if (!bt._willBeUnregistered && (bt.mask & pt && (bt.unregisterOnNextCall && this._deferUnregister(bt), bt.scope ? At.lastReturnValue = bt.callback.apply(bt.scope, [tt, At]) : At.lastReturnValue = bt.callback(tt, At)), At.skipNextObservers)) return !1;
+     }
+     let wW, OW;
+ 
+     function kW(rr) {
+       OW = rr
+     }
+ 
+     function hW(rr) {
+       wW = rr
+     }
+     async function cW(rr, Wr, or, mr, xr, Zr, dr) {
+       var Rr;
+       const gr = CW(rr);
+       gr.then((Wr => {
+         or[Wr.measurementId] = Wr.appId, rr.options.measurementId && Wr.measurementId !== rr.options.measurementId && zW.warn(`The measurement ID in the local Firebase config (${rr.options.measurementId}) does not match the measurement ID fetched from the server (${Wr.measurement … [truncated]
+       })).catch((rr => zW.error(rr))), Wr.push(gr);
+ ... (11 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L249-L256` → after: `L857-L858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L857-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/306.js#L857-L858) · [Before (L249-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/306.js#L249-L256)

```diff
-       notifyObserver(tt, pt) {
-         let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1;
-         if (this.notifyIfTriggered && (this._hasNotified = !0, this._lastNotifiedValue = pt), tt._willBeUnregistered) return;
-         const Lt = this._eventState;
-         Lt.mask = ht, Lt.skipNextObservers = !1, tt.unregisterOnNextCall && this._deferUnregister(tt), tt.callback(pt, Lt)
-       }
-       hasObservers() {
-         return this._observers.length - this._numObserversMarkedAsDeleted > 0
+       _delete() {
+         return delete GW[this.app.options.appId], Promise.resolve()
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L258-L261` → after: `L860-L881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L860-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/306.js#L860-L881) · [Before (L258-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/306.js#L258-L261)

```diff
-       clear() {
-         for (; this._observers.length;) {
-           const tt = this._observers.pop();
-           tt && (tt._remove = null)
+     }
+     let GW = {},
+       tW = [];
+     const eW = {};
+     let IW, vW, MW = "dataLayer",
+       JW = "gtag",
+       qW = !1;
+ 
+     function HW(rr) {
+       if (qW) throw pW.create("already-initialized");
+       rr.dataLayerName && (MW = rr.dataLayerName), rr.gtagName && (JW = rr.gtagName)
+     }
+ 
+     function uW(rr, Wr, or) {
+       ! function() {
+         const rr = [];
+ ... (6 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L263` → after: `L883-L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L883-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/306.js#L883-L888) · [Before (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/306.js#L263)

```diff
-         this._onObserverAdded = null, this._numObserversMarkedAsDeleted = 0, this.cleanLastNotifiedState()
+       }();
+       const mr = rr.options.appId;
+       if (!mr) throw pW.create("no-app-id");
+       if (!rr.options.apiKey) {
+         if (!rr.options.measurementId) throw pW.create("no-api-key");
+         zW.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${rr.options.measurementId} provided in the "measurementId" field in the local Firebase config.`)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L265-L266` → after: `L890-L911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L890-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/306.js#L890-L911) · [Before (L265-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/306.js#L265-L266)

```diff
-       cleanLastNotifiedState() {
-         this._hasNotified = !1, this._lastNotifiedValue = void 0
+       if (null != GW[mr]) throw pW.create("already-exists", {
+         id: mr
+       });
+       if (!qW) {
+         ! function(rr) {
+           let Wr = [];
+           Array.isArray(window[rr]) ? Wr = window[rr] : window[rr] = Wr
+         }(MW);
+         const {
+           wrappedGtag: rr,
+           gtagCore: Wr
+         } = function(rr, Wr, or, mr, xr) {
+           let Vr = function() {
+             for (var rr = arguments.length, Wr = new Array(rr), or = 0; or < rr; or++) Wr[or] = arguments[or];
+             window[mr].push(arguments)
+           };
+ ... (6 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L268-L270` → after: `L913-L930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L913-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/306.js#L913-L930) · [Before (L268-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/306.js#L268-L270)

```diff
-       clone() {
-         const tt = new bt;
-         return tt._observers = this._observers.slice(0), tt
+       GW[mr] = cW(rr, tW, eW, Wr, IW, MW, or);
+       return new bW(rr)
+     }
+ 
+     function TW() {
+       let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : (0, mr.I)();
+       rr = (0, Vr.J)(rr);
+       const Wr = (0, mr.y)(rr, NW);
+       return Wr.isInitialized() ? Wr.getImmediate() : YW(rr)
+     }
+ 
+     function YW(rr) {
+       let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       const or = (0, mr.y)(rr, NW);
+       if (or.isInitialized()) {
+         const rr = or.getImmediate();
+ ... (2 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L272-L275` → after: `L932-L942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L932-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/306.js#L932-L942) · [Before (L272-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/306.js#L272-L275)

```diff
-       hasSpecificMask() {
-         let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : -1;
-         for (const pt of this._observers)
-           if (pt.mask & tt || pt.mask === tt) return !0;
+       return or.initialize({
+         options: Wr
+       })
+     }
+     async function sW() {
+       if ((0, Vr.Q)()) return !1;
+       if (!(0, Vr.l)()) return !1;
+       if (!(0, Vr.U)()) return !1;
+       try {
+         return await (0, Vr.cb)()
+       } catch (rr) {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L279-L295` → after: `L946-L993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L946-L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/306.js#L946-L993) · [Before (L279-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/306.js#L279-L295)

```diff
-   },
-   68398: (tt, pt, ht) => {
-     ht.r(pt), ht.d(pt, {
-       AsyncLoop: () => Lt.b,
-       RegisterTools: () => Lt.f,
-       Tools: () => Lt.j,
-       className: () => Lt.m
-     });
-     var Lt = ht(44928);
-     (0, Lt.f)()
-   },
-   41278: (tt, pt, ht) => {
-     ht.d(pt, {
-       d: () => At,
-       e: () => Rt
-     });
- ... (1 more removed lines; see GitHub link above)
+ 
+     function yW(rr, Wr, or) {
+       rr = (0, Vr.J)(rr), async function(rr, Wr, or, mr) {
+         if (mr && mr.global) return rr("set", {
+           screen_name: or
+         }), Promise.resolve();
+         rr("config", await Wr, {
+           update: !0,
+           screen_name: or
+         })
+       }(vW, GW[rr.app.options.appId], Wr, or).catch((rr => zW.error(rr)))
+     }
+     async function iW(rr) {
+       return rr = (0, Vr.J)(rr), async function(rr, Wr) {
+         const or = await Wr;
+         return new Promise(((Wr, mr) => {
+ ... (32 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L298` → after: `L996-L1015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L996-L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/306.js#L996-L1015) · [Before (L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/306.js#L298)

```diff
-       Lt[tt] = pt
+       rr = (0, Vr.J)(rr), async function(rr, Wr) {
+         const or = await rr;
+         window[`ga-disable-${or}`] = !Wr
+       }(GW[rr.app.options.appId], Wr).catch((rr => zW.error(rr)))
+     }
+ 
+     function Wo(rr) {
+       vW ? vW("set", rr) : hW(rr)
+     }
+ 
+     function oo(rr, Wr, or, mr) {
+       rr = (0, Vr.J)(rr), async function(rr, Wr, or, mr, xr) {
+         if (xr && xr.global) rr("event", or, mr);
+         else {
+           const xr = await Wr;
+           rr("event", or, Object.assign(Object.assign({}, mr), {
+ ... (4 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L302` → after: `L1019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R1019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/306.js#L1019) · [Before (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/306.js#L302)

```diff
-       return Lt[tt]
+       vW ? vW("consent", "update", rr) : kW(rr)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/307.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/307.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710)

#### 1. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L4-L14` → after: `L5-L4026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L5-L4026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/307.js#L5-L4026) · [Before (L4-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/307.js#L4-L14)

```diff
-   41327: (tt, pt, ht) => {
-     ht.d(pt, {
-       Color3: () => Lt.c,
-       d: () => Lt.e
-     });
-     var Lt = ht(41329);
-     (0, Lt.g)()
-   }
- };
- Object.freeze(modules);
- for (const tt in modules) Object.freeze(modules[tt]);
+     41900: (rr, Wr, or) => {
+         or.r(Wr), or.d(Wr, {
+           ActionCodeOperation: () => Sr,
+           ActionCodeURL: () => iW,
+           AuthCredential: () => eW,
+           AuthErrorCodes: () => zr,
+           EmailAuthCredential: () => uW,
+           EmailAuthProvider: () => jW,
+           FacebookAuthProvider: () => mo,
+           FactorId: () => Rr,
+           GithubAuthProvider: () => Vo,
+           GoogleAuthProvider: () => xo,
+           OAuthCredential: () => YW,
+           OAuthProvider: () => oo,
+           OperationType: () => nr,
+           PhoneAuthCredential: () => yW,
+ ... (4006 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/308.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/308.js` (52 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L4-L40` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/308.js#L4) · [Before (L4-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/308.js#L4-L40)

```diff
-   68422: (tt, pt, ht) => {
-     ht.r(pt), ht.d(pt, {
-       DEVTOOLS_SHADERS: () => At,
-       registerDevtoolsShader: () => bt
-     });
-     var Lt = ht(44701),
-       Rt = ht(41342);
-     const At = {
-       devtoolsNormal: function(tt) {
-         return {
-           vertex: `\n\t\t\t${(0,Rt.d)(tt,"position","vec3")}\n\t\t\t${(0,Rt.d)(tt,"normal","vec3")}\n\t\t\t${(0,Rt.ub)(tt,"worldViewProjection","mat4")}\n\t\t\t${(0,Rt.ub)(tt,"world","mat4")}\n\t\t\t${(0,Rt.Bb)(tt,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,Rt.Eb)(tt,`\n\t\t\t\t${ … [truncated]
-           fragment: `\n\t\t\t${(0,Rt.Bb)(tt,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,Rt.I)(tt,`\n\t\t\t\t\n\t\t\t\t${(0,Rt.s)(tt,"vec3","normalColor",`abs(${(0,Rt.L)(tt,"vNormal")})`)}\n\t\t\t\t${(0,Rt.C)(tt)} = ${(0,Rt.h)(tt,"vec4","normalColor","1.0")};\n\t\t\t`)}\n\t\t`
-         }
-       },
-       devtoolsWhite: function(tt) {
-         return {
- ... (21 more removed lines; see GitHub link above)
+   41910: (rr, Wr, or) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L43` → after: `L7-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L7-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/308.js#L7-L13) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/308.js#L43)

```diff
-       A: () => At,
+       $b: () => Or,
+       $e: () => Mo,
+       Ac: () => gr,
+       Ad: () => Br,
+       Ae: () => Qo,
+       Af: () => wo,
+       B: () => Sr,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L45` → after: `L15-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L15-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/308.js#L15-L23) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/308.js#L45)

```diff
-       C: () => Pt,
+       Be: () => uo,
+       Bf: () => fo,
+       Bg: () => To,
+       Cd: () => Vo,
+       Cg: () => Eo,
+       Dd: () => Zo,
+       De: () => Bo,
+       Df: () => dm,
+       E: () => xW,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L47-L48` → after: `L25-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L25-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/308.js#L25-L34) · [Before (L47-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/308.js#L47-L48)

```diff
-       F: () => ut,
-       I: () => It,
+       Ec: () => HW,
+       Ed: () => lr,
+       Fd: () => cr,
+       Fe: () => yo,
+       Gd: () => hr,
+       Ge: () => Yo,
+       Gg: () => No,
+       H: () => Ar,
+       Hc: () => Mr,
+       Hf: () => om,
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L50-L55` → after: `L36-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L36-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/308.js#L36-L66) · [Before (L50-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/308.js#L50-L55)

```diff
-       Jb: () => jt,
-       L: () => lt,
-       N: () => st,
-       R: () => nt,
-       V: () => Rt,
-       W: () => Wt,
+       If: () => xm,
+       Jc: () => ur,
+       Jd: () => Gr,
+       K: () => wr,
+       Ke: () => bo,
+       Kf: () => Wm,
+       Ld: () => br,
+       Lf: () => mm,
+       M: () => fr,
+       Mb: () => dW,
+       Mc: () => YW,
+       Md: () => BW,
+       Nb: () => xr,
+       Nd: () => Rr,
+       O: () => JW,
+       Oe: () => to,
+ ... (15 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L57-L58` → after: `L68-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L68-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/308.js#L68-L82) · [Before (L57-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/308.js#L57-L58)

```diff
-       c: () => Lt,
-       cb: () => Bt,
+       Xc: () => Cr,
+       Yf: () => zo,
+       Zb: () => ro,
+       Zc: () => gW,
+       Zd: () => vr,
+       Ze: () => co,
+       _d: () => SW,
+       ab: () => sr,
+       ad: () => RW,
+       af: () => ho,
+       ag: () => Po,
+       b: () => Vr,
+       be: () => sW,
+       cf: () => Ho,
+       cg: () => Io,
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L60-L64` → after: `L84-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L84-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/308.js#L84-L93) · [Before (L60-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/308.js#L60-L64)

```diff
-       db: () => Yt,
-       f: () => Mt,
-       fb: () => yt,
-       g: () => qt,
-       h: () => Gt,
+       dc: () => Pr,
+       de: () => vW,
+       e: () => Qr,
+       eb: () => iW,
+       ed: () => oW,
+       eg: () => vo,
+       fe: () => rW,
+       gc: () => ir,
+       gf: () => qo,
+       hd: () => ar,
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L66-L68` → after: `L95-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L95-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/308.js#L95-L109) · [Before (L66-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/308.js#L66-L68)

```diff
-       jb: () => wt,
-       kb: () => vt,
-       m: () => Ft,
+       ib: () => PW,
+       id: () => Kr,
+       ie: () => jr,
+       ig: () => Ko,
+       jc: () => WW,
+       jf: () => Jo,
+       k: () => Xo,
+       l: () => Ro,
+       lc: () => NW,
+       ld: () => mr,
+       le: () => Jr,
+       lf: () => Rm,
+       mb: () => Yr,
+       mc: () => Tr,
+       mg: () => Uo,
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L70-L76` → after: `L111-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L111-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/308.js#L111-L135) · [Before (L70-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/308.js#L70-L76)

```diff
-       o: () => Ot,
-       ob: () => Qt,
-       p: () => mt,
-       s: () => kt,
-       sb: () => et,
-       ub: () => it,
-       v: () => Dt,
+       nb: () => yW,
+       nf: () => Co,
+       od: () => Fr,
+       pb: () => er,
+       pd: () => ZW,
+       pe: () => Lr,
+       q: () => MW,
+       qc: () => kr,
+       qe: () => nr,
+       qg: () => eo,
+       rb: () => mo,
+       re: () => go,
+       rf: () => Oo,
+       sc: () => VW,
+       sg: () => ao,
+       tb: () => xo,
+ ... (9 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L78` → after: `L137-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L137-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/308.js#L137-L143) · [Before (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/308.js#L78)

```diff
-       xb: () => Xt
+       xb: () => Ir,
+       xd: () => Nr,
+       xf: () => ko,
+       xg: () => po,
+       yc: () => XW,
+       z: () => TW,
+       ze: () => Do
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L81-L82` → after: `L861-L912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L861-L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/308.js#L861-L912) · [Before (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/308.js#L81-L82)

```diff
-       GLSL: 0,
-       WGSL: 1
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
+       ParticleBurst: 320,
+ ... (36 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L86` → after: `L917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/308.js#L917) · [Before (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/308.js#L86)

```diff
-       return tt === Lt.WGSL
+       return no.buffer !== rr.buffer && (no = new Uint8Array(rr.buffer)), no
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L90-L101` → after: `L921-L924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR921) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L921-L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/308.js#L921-L924) · [Before (L90-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/308.js#L90-L101)

```diff
-       return Rt(tt) ? ht : pt
-     }
-     const bt = new Map([
-       ["int", "i32"],
-       ["float", "f32"],
-       ["vec2", "vec2f"],
-       ["vec3", "vec3f"],
-       ["vec4", "vec4f"],
-       ["mat2", "mat2x2f"],
-       ["mat3", "mat3x3f"],
-       ["mat4", "mat4x4f"]
-     ]);
+       const mr = rr.vn(66, Wr, 4);
+       if (mr < 0) return !1;
+       return rr.view.setUint8(mr + 0, or), !0
+     }
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L103-L107` → after: `L926-L929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L926-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/308.js#L926-L929) · [Before (L103-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/308.js#L103-L107)

```diff
-     function Ut(tt, pt) {
-       if (!Rt(tt)) return pt;
-       const ht = bt.get(pt);
-       if (!ht) throw new Error(`No WGSL name for shader type "${pt}"`);
-       return ht
+     function Bo(rr, Wr, or) {
+       const mr = rr.vn(67, Wr, 4);
+       if (mr < 0) return !1;
+       return rr.view.setUint32(mr + 0, or, !0), !0
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L110-L112` → after: `L932-L935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L932-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/308.js#L932-L935) · [Before (L110-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/308.js#L110-L112)

```diff
-     function Gt(tt, pt) {
-       for (var ht = arguments.length, Lt = new Array(ht > 2 ? ht - 2 : 0), Rt = 2; Rt < ht; Rt++) Lt[Rt - 2] = arguments[Rt];
-       return `${Ut(tt,pt)}(${Lt.join(", ")})`
+     function No(rr, Wr, or) {
+       const mr = rr.vn(68, Wr, 4);
+       if (mr < 0) return !1;
+       return rr.view.setUint8(mr + 0, or), !0
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L115-L116` → after: `L938-L942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L938-L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/308.js#L938-L942) · [Before (L115-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/308.js#L115-L116)

```diff
-     function et(tt, pt) {
-       return Gt(tt, "int", pt)
+     function Uo(rr, Wr, or, mr) {
+       const xr = rr.vn(69, Wr, 4 + mr.length);
+       if (xr < 0) return !1;
+       const Vr = rr.view;
+       return Vr.setUint8(xr + 0, or), So(Vr).set(mr, Vr.byteOffset + xr + 4), !0
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L120` → after: `L946-L949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L946-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/308.js#L946-L949) · [Before (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/308.js#L120)

```diff
-       return Rt(tt) ? `var ${ht}: ${Ut(tt,pt)} = ${Lt};` : `${rt(tt,At)}${pt} ${ht} = ${Lt};`
+       const Vr = rr.vn(128, Wr, 4 + xr.length);
+       if (Vr < 0) return !1;
+       const Zr = rr.view;
+       return Zr.setUint8(Vr + 0, or), Zr.setUint16(Vr + 2, mr, !0), So(Zr).set(xr, Zr.byteOffset + Vr + 4), !0
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L124` → after: `L953-L955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L953-L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/308.js#L953-L955) · [Before (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/308.js#L124)

```diff
-       return Rt(tt) ? `var ${ht}: ${Ut(tt,pt)};` : `${pt} ${ht};`
+       const mr = rr.vn(131, Wr, 4);
+       if (mr < 0) return !1;
+       return rr.view.setInt32(mr + 0, or, !0), !0
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L127-L128` → after: `L958-L961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L958-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/308.js#L958-L961) · [Before (L127-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/308.js#L127-L128)

```diff
-     function Tt(tt, pt, ht, Lt) {
-       return Rt(tt) ? `const ${ht}: ${Ut(tt,pt)} = ${Lt};` : `const ${pt} ${ht} = ${Lt};`
+     function po(rr, Wr, or) {
+       const mr = rr.vn(132, Wr, 4);
+       if (mr < 0) return !1;
+       return rr.view.setUint32(mr + 0, or, !0), !0
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L131-L135` → after: `L964-L967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L964-L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/308.js#L964-L967) · [Before (L131-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/308.js#L131-L135)

```diff
-     function Ot(tt, pt, ht, Lt, At) {
-       if (Rt(tt)) {
-         return `fn ${ht}(${Lt.map((pt=>`${pt.name}: ${Ut(tt,pt.type)}`)).join(", ")}) -> ${Ut(tt,pt)} {${At}}`
-       }
-       return `${pt} ${ht}(${Lt.map((tt=>`${tt.type} ${tt.name}`)).join(", ")}) {${At}}`
+     function Ko(rr, Wr, or) {
+       const mr = rr.vn(133, Wr, 4);
+       if (mr < 0) return !1;
+       return rr.view.setUint32(mr + 0, or, !0), !0
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L138-L139` → after: `L970-L973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L970-L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/308.js#L970-L973) · [Before (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/308.js#L138-L139)

```diff
-     function rt(tt, pt) {
-       return !pt || Rt(tt) ? "" : `${pt} `
+     function Lo(rr, Wr, or) {
+       const mr = rr.vn(144, Wr, 4);
+       if (mr < 0) return !1;
+       return rr.view.setUint8(mr + 0, or), !0
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L142-L143` → after: `L976-L980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L976-L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/308.js#L976-L980) · [Before (L142-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/308.js#L142-L143)

```diff
-     function ft(tt, pt, ht, Lt) {
-       return Rt(tt) ? `attribute ${pt}: ${Ut(tt,ht)};` : `attribute ${rt(tt,Lt)}${ht} ${pt};`
+     function Qo(rr, Wr, or, mr, xr) {
+       const Vr = rr.vn(145, Wr, 12);
+       if (Vr < 0) return !1;
+       const Zr = rr.view;
+       return Zr.setInt32(Vr + 0, or, !0), Zr.setInt32(Vr + 4, mr, !0), Zr.setInt32(Vr + 8, xr, !0), !0
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L147` → after: `L984-L987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L984-L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/308.js#L984-L987) · [Before (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/308.js#L147)

```diff
-       return Rt(tt) ? `varying ${pt}: ${Ut(tt,ht)};` : `varying ${rt(tt,Lt)}${ht} ${pt};`
+       const xr = rr.vn(256, Wr, 4 + mr.length);
+       if (xr < 0) return !1;
+       const Vr = rr.view;
+       return Vr.setUint16(xr + 0, or, !0), So(Vr).set(mr, Vr.byteOffset + xr + 4), !0
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L151` → after: `L991-L993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L991-L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/308.js#L991-L993) · [Before (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/308.js#L151)

```diff
-       return Rt(tt) ? `uniform ${pt}: ${Ut(tt,ht)};` : `uniform ${ht} ${pt};`
+       const mr = rr.vn(258, Wr, 4);
+       if (mr < 0) return !1;
+       return rr.view.setUint8(mr + 0, or), !0
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L154-L155` → after: `L996-L1003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L996-L1003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/308.js#L996-L1003) · [Before (L154-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/308.js#L154-L155)

```diff
-     function qt(tt) {
-       return Rt(tt) ? "vertexOutputs.position" : "gl_Position"
+     function Co(rr, Wr, or, mr, xr, Vr, Zr, dr, Rr) {
+       const gr = rr.vn(320, Wr, 48 + Rr.length);
+       if (gr < 0) return !1;
+       const Xr = rr.view;
+       Xr.setUint32(gr + 0, or, !0), Xr.setUint16(gr + 4, mr, !0), Xr.setUint16(gr + 6, xr, !0), Xr.setUint32(gr + 8, Vr, !0);
+       for (let nr = 0; nr < 3; nr++) Xr.setFloat64(gr + 12 + 8 * nr, Zr[nr], !0);
+       for (let nr = 0; nr < 3; nr++) Xr.setFloat32(gr + 36 + 4 * nr, dr[nr], !0);
+       return So(Xr).set(Rr, Xr.byteOffset + gr + 48), !0
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L158-L159` → after: `L1006-L1013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR1006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L1006-L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/308.js#L1006-L1013) · [Before (L158-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/308.js#L158-L159)

```diff
-     function ot(tt, pt) {
-       return Rt(tt) ? `@vertex\nfn main(input: VertexInputs) -> FragmentInputs {${pt}}` : `void main() {${pt}}`
+     function Ao(rr, Wr, or, mr, xr, Vr, Zr, dr, Rr) {
+       const gr = rr.vn(321, Wr, 48 + Rr.length);
+       if (gr < 0) return !1;
+       const Xr = rr.view;
+       Xr.setUint32(gr + 0, or, !0), Xr.setInt32(gr + 4, mr, !0), Xr.setUint16(gr + 8, xr, !0), Xr.setUint16(gr + 10, Vr, !0);
+       for (let nr = 0; nr < 3; nr++) Xr.setFloat64(gr + 12 + 8 * nr, Zr[nr], !0);
+       for (let nr = 0; nr < 3; nr++) Xr.setFloat32(gr + 36 + 4 * nr, dr[nr], !0);
+       return So(Xr).set(Rr, Xr.byteOffset + gr + 48), !0
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L162-L163` → after: `L1016-L1023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR1016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L1016-L1023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/308.js#L1016-L1023) · [Before (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/308.js#L162-L163)

```diff
-     function It(tt, pt) {
-       return Rt(tt) ? `@fragment\nfn main(input: FragmentInputs) -> FragmentOutputs {${pt}}` : `void main() {${pt}}`
+     function fo(rr, Wr, or, mr, xr, Vr, Zr) {
+       const dr = rr.vn(322, Wr, 44 + Zr.length);
+       if (dr < 0) return !1;
+       const Rr = rr.view;
+       Rr.setUint32(dr + 0, or, !0), Rr.setUint32(dr + 4, mr, !0);
+       for (let gr = 0; gr < 3; gr++) Rr.setFloat64(dr + 8 + 8 * gr, xr[gr], !0);
+       for (let gr = 0; gr < 3; gr++) Rr.setFloat32(dr + 32 + 4 * gr, Vr[gr], !0);
+       return So(Rr).set(Zr, Rr.byteOffset + dr + 44), !0
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L167-L170` → after: `L1027-L1080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR1027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L1027-L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/308.js#L1027-L1080) · [Before (L167-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/308.js#L167-L170)

```diff
-       if (Rt(tt)) {
-         return [`var ${pt}Sampler: sampler;`, `var ${pt}: ${"2dArray"===ht?"texture_2d_array<f32>":"texture_2d<f32>"};`].join("\n")
-       }
-       return `uniform highp ${"2dArray"===ht?"sampler2DArray":"sampler2D"} ${pt};`
+       const mr = rr.vn(323, Wr, 4);
+       if (mr < 0) return !1;
+       return rr.view.setUint32(mr + 0, or, !0), !0
+     }
+ 
+     function Oo(rr, Wr, or, mr, xr, Vr) {
+       const Zr = rr.vn(324, Wr, 32 + Vr.length);
+       if (Zr < 0) return !1;
+       const dr = rr.view;
+       dr.setUint32(Zr + 0, or, !0), dr.setUint32(Zr + 4, mr, !0);
+       for (let Rr = 0; Rr < 3; Rr++) dr.setFloat64(Zr + 8 + 8 * Rr, xr[Rr], !0);
+       return So(dr).set(Vr, dr.byteOffset + Zr + 32), !0
+     }
+ 
+     function ko(rr, Wr) {
+       return !(rr.vn(325, Wr, 0) < 0)
+ ... (38 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L174` → after: `L1084-L1086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR1084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L1084-L1086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/308.js#L1084-L1086) · [Before (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/308.js#L174)

```diff
-       return Rt(tt) ? `textureSample(${pt}, ${pt}Sampler, ${ht})` : `texture2D(${pt}, ${ht})`
+       const mr = rr.vn(388, Wr, 4);
+       if (mr < 0) return !1;
+       return rr.view.setUint32(mr + 0, or, !0), !0
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L177-L182` → after: `L1089-L1093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR1089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L1089-L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/308.js#L1089-L1093) · [Before (L177-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/308.js#L177-L182)

```diff
-     function Bt(tt, pt, ht, Lt, At) {
-       if (Rt(tt)) {
-         return `${At?"textureSampleLevel":"textureSample"}(${pt}, ${pt}Sampler, ${ht}, ${et(tt,`round(${Lt})`)}${At?`, ${At}`:""})`
-       }
-       const bt = Gt(tt, "vec3", ht, Lt);
-       return At ? `textureLod(${pt}, ${bt}, ${At})` : `texture(${pt}, ${bt})`
+     function eo(rr, Wr, or, mr) {
+       const xr = rr.vn(389, Wr, 8);
+       if (xr < 0) return !1;
+       const Vr = rr.view;
+       return Vr.setInt32(xr + 0, or, !0), Vr.setFloat32(xr + 4, mr, !0), !0
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L185-L186` → after: `L1096-L1100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR1096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L1096-L1100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/308.js#L1096-L1100) · [Before (L185-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/308.js#L185-L186)

```diff
-     function Dt(tt) {
-       return Rt(tt) ? "!baseColor\\=\\w+\\(diffuseSampler,diffuseSamplerSampler,fragmentInputs\\.vDiffuseUV\\+uvOffset\\);" : "!baseColor\\=\\w+\\(diffuseSampler,vDiffuseUV\\+uvOffset\\);"
+     function Io(rr, Wr, or, mr) {
+       const xr = rr.vn(390, Wr, 8);
+       if (xr < 0) return !1;
+       const Vr = rr.view;
+       return Vr.setInt32(xr + 0, or, !0), Vr.setFloat32(xr + 4, mr, !0), !0
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L189-L194` → after: `L1103-L1107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR1103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L1103-L1107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/308.js#L1103-L1107) · [Before (L189-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/308.js#L189-L194)

```diff
-     function Mt(tt) {
-       return Rt(tt) ? {
-         "!varying vMainUV1: vec2f;": "centroid varying vMainUV1: vec2f;"
-       } : {
-         "!varying vec2 vMainUV1;": "#ifdef WEBGL2\ncentroid varying vec2 vMainUV1;\n#else\nvarying vec2 vMainUV1;\n#endif"
-       }
+     function vo(rr, Wr, or, mr, xr, Vr) {
+       const Zr = rr.vn(391, Wr, 12);
+       if (Zr < 0) return !1;
+       const dr = rr.view;
+       return dr.setFloat32(Zr + 0, or, !0), dr.setFloat32(Zr + 4, mr, !0), dr.setUint8(Zr + 8, xr), dr.setUint8(Zr + 9, Vr), !0
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L197-L198` → after: `L1110-L1113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR1110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L1110-L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/308.js#L1110-L1113) · [Before (L197-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/308.js#L197-L198)

```diff
-     function Ct(tt, pt) {
-       return Rt(tt) ? `vertexInputs.${pt}` : pt
+     function Mo(rr, Wr, or) {
+       const mr = rr.vn(392, Wr, 4);
+       if (mr < 0) return !1;
+       return rr.view.setUint32(mr + 0, or, !0), !0
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L201-L202` → after: `L1116-L1120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR1116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L1116-L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/308.js#L1116-L1120) · [Before (L201-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/308.js#L201-L202)

```diff
-     function jt(tt, pt) {
-       return Rt(tt) ? `vertexOutputs.${pt}` : pt
+     function Jo(rr, Wr, or, mr, xr) {
+       const Vr = rr.vn(393, Wr, 12);
+       if (Vr < 0) return !1;
+       const Zr = rr.view;
+       return Zr.setUint32(Vr + 0, or, !0), Zr.setUint16(Vr + 4, mr, !0), Zr.setFloat32(Vr + 8, xr, !0), !0
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L205-L206` → after: `L1123-L1131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR1123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L1123-L1131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/308.js#L1123-L1131) · [Before (L205-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/308.js#L205-L206)

```diff
-     function lt(tt, pt) {
-       return Rt(tt) ? `fragmentInputs.${pt}` : pt
+     function qo(rr, Wr, or, mr, xr, Vr, Zr, dr, Rr, gr, Xr, nr) {
+       const Sr = rr.vn(394, Wr, 56 + nr.length);
+       if (Sr < 0) return !1;
+       const Er = rr.view;
+       Er.setUint32(Sr + 0, or, !0), Er.setUint16(Sr + 4, mr, !0), Er.setUint8(Sr + 6, xr), Er.setUint8(Sr + 7, Vr);
+       for (let Br = 0; Br < 3; Br++) Er.setFloat64(Sr + 8 + 8 * Br, Zr[Br], !0);
+       Er.setFloat32(Sr + 32, dr, !0), Er.setInt32(Sr + 36, Rr, !0);
+       for (let Br = 0; Br < 3; Br++) Er.setFloat32(Sr + 40 + 4 * Br, gr[Br], !0);
+       return Er.setFloat32(Sr + 52, Xr, !0), So(Er).set(nr, Er.byteOffset + Sr + 56), !0
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L209-L210` → after: `L1134-L1144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR1134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L1134-L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/308.js#L1134-L1144) · [Before (L209-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/308.js#L209-L210)

```diff
-     function Xt(tt, pt) {
-       return Rt(tt) ? `uniforms.${pt}` : pt
+     function Ho(rr, Wr, or) {
+       const mr = rr.vn(398, Wr, 4);
+       if (mr < 0) return !1;
+       return rr.view.setUint32(mr + 0, or, !0), !0
+     }
+ 
+     function uo(rr, Wr, or, mr, xr) {
+       const Vr = rr.vn(399, Wr, 12);
+       if (Vr < 0) return !1;
+       const Zr = rr.view;
+       return Zr.setUint32(Vr + 0, or, !0), Zr.setUint32(Vr + 4, mr, !0), Zr.setFloat32(Vr + 8, xr, !0), !0
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L214` → after: `L1148-L1150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR1148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L1148-L1150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/308.js#L1148-L1150) · [Before (L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/308.js#L214)

```diff
-       return Rt(tt) ? `frame.${pt}` : ht
+       const mr = rr.vn(448, Wr, 4);
+       if (mr < 0) return !1;
+       return rr.view.setFloat32(mr + 0, or, !0), !0
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L217-L218` → after: `L1153-L1158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR1153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L1153-L1158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/308.js#L1153-L1158) · [Before (L217-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/308.js#L217-L218)

```diff
-     function dt(tt) {
-       return Rt(tt) ? "scene.vEyePosition" : "vEyePosition"
+     function Yo(rr, Wr, or, mr) {
+       const xr = rr.vn(450, Wr, 12);
+       if (xr < 0) return !1;
+       const Vr = rr.view;
+       for (let Zr = 0; Zr < 2; Zr++) Vr.setFloat32(xr + 0 + 4 * Zr, or[Zr], !0);
+       return Vr.setUint8(xr + 8, mr), !0
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L221-L222` → after: `L1161-L1165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR1161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L1161-L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/308.js#L1161-L1165) · [Before (L221-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/308.js#L221-L222)

```diff
-     function Wt(tt) {
-       return Rt(tt) ? "mesh.visibility" : "visibility"
+     function so(rr, Wr, or, mr) {
+       const xr = rr.vn(452, Wr, 8);
+       if (xr < 0) return !1;
+       const Vr = rr.view;
+       return Vr.setFloat32(xr + 0, or, !0), Vr.setUint8(xr + 4, mr), !0
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L225-L226` → after: `L1168-L1172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR1168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L1168-L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/308.js#L1168-L1172) · [Before (L225-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/308.js#L225-L226)

```diff
-     function ut(tt) {
-       return Rt(tt) ? "fragmentInputs.position" : "gl_FragCoord"
+     function yo(rr, Wr, or, mr, xr) {
+       const Vr = rr.vn(454, Wr, 4);
+       if (Vr < 0) return !1;
+       const Zr = rr.view;
+       return Zr.setUint8(Vr + 0, or), Zr.setUint8(Vr + 1, mr), Zr.setUint8(Vr + 2, xr), !0
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L229-L230` → after: `L1175-L1180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR1175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L1175-L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/308.js#L1175-L1180) · [Before (L229-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/308.js#L229-L230)

```diff
-     function Pt(tt) {
-       return Rt(tt) ? "fragmentOutputs.color" : "gl_FragColor"
+     function io(rr, Wr, or, mr) {
+       const xr = rr.vn(455, Wr, 40);
+       if (xr < 0) return !1;
+       const Vr = rr.view;
+       for (let Zr = 0; Zr < 9; Zr++) Vr.setInt32(xr + 0 + 4 * Zr, or[Zr], !0);
+       return Vr.setUint32(xr + 36, mr, !0), !0
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L233-L234` → after: `L1183-L1187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR1183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L1183-L1187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/308.js#L1183-L1187) · [Before (L233-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/308.js#L233-L234)

```diff
-     function gt(tt, pt) {
-       return Rt(tt) ? `dpdx(${pt})` : `dFdx(${pt})`
+     function Po(rr, Wr, or, mr) {
+       const xr = rr.vn(456, Wr, 8);
+       if (xr < 0) return !1;
+       const Vr = rr.view;
+       return Vr.setFloat32(xr + 0, or, !0), Vr.setUint8(xr + 4, mr), !0
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L237-L238` → after: `L1190-L1196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR1190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L1190-L1196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/308.js#L1190-L1196) · [Before (L237-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/308.js#L237-L238)

```diff
-     function Ft(tt, pt) {
-       return Rt(tt) ? `dpdy(${pt})` : `dFdy(${pt})`
+     function jo(rr, Wr, or, mr, xr) {
+       const Vr = rr.vn(457, Wr, 16);
+       if (Vr < 0) return !1;
+       const Zr = rr.view;
+       for (let dr = 0; dr < 3; dr++) Zr.setInt32(Vr + 0 + 4 * dr, or[dr], !0);
+       for (let dr = 0; dr < 3; dr++) Zr.setInt8(Vr + 12 + 1 * dr, mr[dr]);
+       return Zr.setUint8(Vr + 15, xr), !0
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L241-L242` → after: `L1199-L1204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR1199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L1199-L1204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/308.js#L1199-L1204) · [Before (L241-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/308.js#L241-L242)

```diff
-     function nt(tt, pt) {
-       return Rt(tt) ? `inverseSqrt(${pt})` : `inversesqrt(${pt})`
+     function rm(rr, Wr, or, mr) {
+       const xr = rr.vn(458, Wr, 16);
+       if (xr < 0) return !1;
+       const Vr = rr.view;
+       for (let Zr = 0; Zr < 3; Zr++) Vr.setFloat32(xr + 0 + 4 * Zr, or[Zr], !0);
+       return Vr.setFloat32(xr + 12, mr, !0), !0
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L246` → after: `L1208-L1211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR1208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L1208-L1211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/308.js#L1208-L1211) · [Before (L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/308.js#L246)

```diff
-       return Rt(tt) ? `select(${Lt}, ${ht}, ${pt})` : `((${pt}) ? (${ht}) : (${Lt}))`
+       const xr = rr.vn(530, Wr, 4 + mr.length);
+       if (xr < 0) return !1;
+       const Vr = rr.view;
+       return Vr.setUint8(xr + 0, or), So(Vr).set(mr, Vr.byteOffset + xr + 4), !0
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L249-L250` → after: `L1214-L1218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR1214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L1214-L1218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/308.js#L1214-L1218) · [Before (L249-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/308.js#L249-L250)

```diff
-     function Zt(tt, pt, ht) {
-       return Rt(tt) ? `((${pt}) - (${ht}) * floor((${pt}) / (${ht})))` : `mod(${pt}, ${ht})`
+     function om(rr, Wr, or, mr, xr, Vr) {
+       const Zr = rr.vn(531, Wr, 12 + Vr.length);
+       if (Zr < 0) return !1;
+       const dr = rr.view;
+       return dr.setFloat32(Zr + 0, or, !0), dr.setFloat32(Zr + 4, mr, !0), dr.setUint32(Zr + 8, xr, !0), So(dr).set(Vr, dr.byteOffset + Zr + 12), !0
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L253-L254` → after: `L1221-L1225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR1221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L1221-L1225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/308.js#L1221-L1225) · [Before (L253-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/308.js#L253-L254)

```diff
-     function yt(tt, pt, ht) {
-       return Rt(tt) ? `${pt} = vec4f(${ht}, ${pt}.a);` : `${pt}.rgb = ${ht};`
+     function mm(rr, Wr, or, mr, xr, Vr) {
+       const Zr = rr.vn(532, Wr, 12 + Vr.length);
+       if (Zr < 0) return !1;
+       const dr = rr.view;
+       return dr.setInt32(Zr + 0, or, !0), dr.setInt32(Zr + 4, mr, !0), dr.setUint32(Zr + 8, xr, !0), So(dr).set(Vr, dr.byteOffset + Zr + 12), !0
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L257-L258` → after: `L1228-L1232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR1228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L1228-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/308.js#L1228-L1232) · [Before (L257-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/308.js#L257-L258)

```diff
-     function Nt(tt, pt, ht) {
-       return Rt(tt) ? `${pt} = vec4f(${pt}.rgb * (${ht}), ${pt}.a);` : `${pt}.rgb *= ${ht};`
+     function xm(rr, Wr, or, mr, xr) {
+       const Vr = rr.vn(533, Wr, 8 + xr.length);
+       if (Vr < 0) return !1;
+       const Zr = rr.view;
+       return Zr.setInt32(Vr + 0, or, !0), Zr.setInt32(Vr + 4, mr, !0), So(Zr).set(xr, Zr.byteOffset + Vr + 8), !0
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L261-L262` → after: `L1235-L1260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR1235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L1235-L1260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/308.js#L1235-L1260) · [Before (L261-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/308.js#L261-L262)

```diff
-     function wt(tt, pt, ht) {
-       return Rt(tt) ? `${pt} = vec4f(${ht}, ${pt}.w);` : `${pt}.xyz = ${ht};`
+     function Vm(rr, Wr) {
+       return !(rr.vn(576, Wr, 0) < 0)
+     }
+ 
+     function Zm(rr, Wr, or, mr, xr, Vr) {
+       const Zr = rr.vn(577, Wr, 36 + Vr.length);
+       if (Zr < 0) return !1;
+       const dr = rr.view;
+       dr.setUint8(Zr + 0, or);
+       for (let Rr = 0; Rr < 16; Rr++) dr.setUint8(Zr + 4 + 1 * Rr, mr[Rr]);
+       for (let Rr = 0; Rr < 16; Rr++) dr.setUint8(Zr + 20 + 1 * Rr, xr[Rr]);
+       return So(dr).set(Vr, dr.byteOffset + Zr + 36), !0
+     }
+ 
+     function dm(rr, Wr, or, mr) {
+       const xr = rr.vn(578, Wr, 4 + mr.length);
+ ... (10 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L270-L271` → after: `L1263-L1400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR1263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L1263-L1400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/308.js#L1263-L1400) · [Before (L270-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/308.js#L270-L271)

```diff
-       static GetShadersRepository() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Lt.ShadersRepository : Lt.ShadersRepositoryWGSL
+       constructor(rr, Wr) {
+         this.core = rr, this.afterCall = Wr
+       }
+       canModify(rr, Wr, or) {
+         const mr = this.core.orr(rr, Wr, or);
+         return this.afterCall(), mr
+       }
+       terrainBlocked(rr, Wr, or, mr, xr) {
+         const Vr = this.core.aWr(rr, Wr, or, mr, xr);
+         return this.afterCall(), Vr
+       }
+       LS(rr, Wr, or, mr) {
+         const xr = this.core.EN(rr, Wr, or, mr);
+         return this.afterCall(), xr
+       }
+       blockData(rr, Wr, or) {
+ ... (122 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L273-L274` → after: `L1402-L1404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR1402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L1402-L1404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/308.js#L1402-L1404) · [Before (L273-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/308.js#L273-L274)

```diff
-       static GetShadersStore() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Lt.ShadersStore : Lt.ShadersStoreWGSL
+       passTimings(rr) {
+         const Wr = this.core.Irr(rr);
+         return this.afterCall(), Wr
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L276-L277` → after: `L1406-L1408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR1406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L1406-L1408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/308.js#L1406-L1408) · [Before (L276-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/308.js#L276-L277)

```diff
-       static GetIncludesShadersStore() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Lt.IncludesShadersStore : Lt.IncludesShadersStoreWGSL
+       drawCensus() {
+         const rr = this.core.Srr();
+         return this.afterCall(), rr
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/309.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/309.js` (42 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/309.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/309.js#L4)

```diff
-   45848: (tt, pt, ht) => {
+   41956: (rr, Wr, or) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/309.js#L6-L8) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/309.js#L6)

```diff
-       noaDevTools: () => mt
+       b: () => Rr,
+       d: () => dr,
+       h: () => Zr
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L8-L37` → after: `L10-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L10-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/309.js#L10-L79) · [Before (L8-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/309.js#L8-L37)

```diff
-     var Lt = ht(41615),
-       Rt = ht(41595),
-       At = ht(3028),
-       bt = ht(2169),
-       Ut = ht(45648);
- 
-     function Gt(tt) {
-       const {
-         Wm: pt
-       } = tt, ht = pt.engine, Lt = {
-         width: ht.getRenderWidth(),
-         height: ht.getRenderHeight()
-       };
-       return {
-         canvas: ht.getRenderingCanvas(),
-         maxTextureSize: ht.getCaps().maxTextureSize,
- ... (14 more removed lines; see GitHub link above)
+     var mr = or(41960),
+       xr = or(6995),
+       Vr = or(41963);
+ 
+     function Zr(rr) {
+       return rr.payloadKind === xr.Ac.Msgpack ? (0, mr.d)(rr.payload) : void 0
+     }
+ 
+     function dr(rr, Wr) {
+       if (Wr.payloadKind === xr.Ac.Bytes || Wr.payloadKind === xr.Ac.MsgpackBin) return (0, Vr.c)(rr, Wr.payload)
+     }
+ 
+     function Rr(rr) {
+       return null !== rr && "object" === typeof rr
+     }
+   },
+ ... (54 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L41` → after: `L93-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L93-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/309.js#L93-L99) · [Before (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/309.js#L41)

```diff
-     var et = ht(37269);
+   },
+   41960: (rr, Wr, or) => {
+     or.d(Wr, {
+       d: () => xr,
+       e: () => Xr
+     });
+     const mr = new TextDecoder;
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L43-L128` → after: `L101-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L101-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/309.js#L101-L251) · [Before (L43-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/309.js#L43-L128)

```diff
-     function kt(tt, pt) {
-       let {
-         width: et,
-         height: kt,
-         colouring: mt
-       } = pt;
-       const Tt = "normals" === mt,
-         Ot = "depth" === mt;
-       return new Promise((pt => {
-         try {
-           const rt = (0, At.d)();
-           if (rt.Wm.ff) return "screenshot" !== tt || null !== mt ? (console.warn("GLB downloads and coloured screenshots need WebGPU off in Graphics settings"), void pt()) : void(0, Ut.c)(Gt(rt), et, kt).finally(pt);
-           const ft = rt.Wm.engine,
-             Kt = rt.Wm.bJ(),
-             it = et,
-             qt = kt;
- ... (70 more removed lines; see GitHub link above)
+     function xr(rr) {
+       const Wr = new Vr(rr),
+         or = Wr.value();
+       if (Wr.at !== rr.length) throw new Error(`msgpack: ${rr.length-Wr.at} bytes after the value`);
+       return or
+     }
+     class Vr {
+       constructor(rr) {
+         this.bytes = rr, this.at = 0, this.depth = 0, this.view = void 0, this.view = new DataView(rr.buffer, rr.byteOffset, rr.byteLength)
+       }
+       value() {
+         const rr = this.u8();
+         if (rr <= 127) return rr;
+         if (rr >= 224) return rr - 256;
+         if (rr >= 128 && rr <= 143) return this.map(15 & rr);
+         if (rr >= 144 && rr <= 159) return this.array(15 & rr);
+ ... (135 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L130-L221` → after: `L253-L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L253-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/309.js#L253-L256) · [Before (L130-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/309.js#L130-L221)

```diff
-             if ((0, Lt.h)(Kt.meshes, !0), Qt = !0, "glb" === tt && (Yt = (0, Rt.c)(Kt.meshes)), "screenshot" === tt) {
-               let tt = `bloxd-screenshot-${it}x${qt}-${Date.now()}.png`;
-               Tt ? tt = `bloxd-screenshot-normals-${it}x${qt}-${Date.now()}.png` : Ot && (tt = `bloxd-screenshot-depth-${it}x${qt}-${Date.now()}.png`), Ut(ft, Kt.activeCamera, {
-                 width: it,
-                 height: qt
-               }, (function(ht) {
-                 Bt(), fetch(ht).then((function(tt) {
-                   return tt.blob()
-                 })).then((function(ht) {
-                   (0, bt.downloadBlob)(ht, tt), pt()
-                 })).catch((function(tt) {
-                   console.error("Error processing screenshot:", tt), pt()
-                 }))
-               }), "image/png", void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, void 0, (function() {
-                 console.error("Screenshot timed out"), Bt(), pt()
-               }))
- ... (76 more removed lines; see GitHub link above)
+             if (12 === rr) {
+               const rr = this.view.getUint32(or, !1),
+                 Wr = 4294967296 * this.view.getInt32(or + 4, !1) + this.view.getUint32(or + 8, !1);
+               return new Date(1e3 * Wr + rr / 1e6)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L223-L227` → after: `L258-L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L258-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/309.js#L258-L259) · [Before (L223-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/309.js#L223-L227)

```diff
-           })).catch((tt => {
-             console.error("Error downloading the scene:", tt), pt()
-           }))
-         } catch (rt) {
-           console.error("Error taking screenshot:", rt), pt()
+           }
+           throw new Error(`msgpack: ext type ${Wr} of ${rr} bytes`)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L229` → after: `L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/309.js#L261) · [Before (L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/309.js#L229)

```diff
-       }))
+       }
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L231` → after: `L263-L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L263-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/309.js#L263-L272) · [Before (L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/309.js#L231)

```diff
-     const mt = new class {
+     const Zr = new TextEncoder,
+       dr = -(2n ** 63n),
+       Rr = 2n ** 63n - 1n,
+       gr = 2n ** 64n - 1n;
+ 
+     function Xr(rr) {
+       const Wr = new nr;
+       return Wr.value(rr, 0), Wr.bytes()
+     }
+     class nr {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L233` → after: `L274-L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L274-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/309.js#L274-L322) · [Before (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/309.js#L233)

```diff
-         this.tools = et.ALL_DEV_TOOLS
+         this.buf = new Uint8Array(64), this.view = new DataView(this.buf.buffer), this.at = 0
+       }
+       bytes() {
+         return this.buf.subarray(0, this.at)
+       }
+       value(rr, Wr) {
+         if (Wr > 512) throw new Error("msgpack: nested too deep");
+         switch (typeof rr) {
+           case "undefined":
+             return this.u8(212), this.u8(0), void this.u8(0);
+           case "boolean":
+             return void this.u8(rr ? 195 : 194);
+           case "number":
+             return void this.number(rr);
+           case "bigint":
+             return void this.bigint(rr);
+ ... (33 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L235-L236` → after: `L324-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L324-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/309.js#L324-L325) · [Before (L235-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/309.js#L235-L236)

```diff
-       downloadScene(tt, pt) {
-         return kt(tt, pt)
+       head(rr, Wr, or, mr, xr) {
+         or >= 0 && rr < (160 === or ? 32 : 16) ? this.u8(or | rr) : Wr !== mr && rr < 256 ? (this.u8(Wr), this.u8(rr)) : rr < 65536 ? (this.u8(mr), this.u16(rr)) : (this.u8(xr), this.u32(rr))
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L238-L242` → after: `L327-L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L327-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/309.js#L327-L332) · [Before (L238-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/309.js#L238-L242)

```diff
-       async setAmbientLightIntensity(tt) {
-         const {
-           Color3: pt
-         } = await Promise.all([ht.e(305), ht.e(307)]).then((() => ht(41327)));
-         (0, At.d)().Wm.bJ().ambientColor = pt.FromArray([tt, tt, tt])
+       room(rr) {
+         if (this.at + rr <= this.buf.length) return;
+         let Wr = 2 * this.buf.length;
+         for (; Wr < this.at + rr;) Wr *= 2;
+         const or = new Uint8Array(Wr);
+         or.set(this.buf.subarray(0, this.at)), this.buf = or, this.view = new DataView(or.buffer)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L244-L247` → after: `L334-L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L334-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/309.js#L334-L335) · [Before (L244-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/309.js#L244-L247)

```diff
-       capturePhoto(tt, pt, ht) {
-         return function(tt, pt, ht, Lt) {
-           return (0, Ut.b)(Gt(tt), pt, ht, Lt)
-         }((0, At.d)(), tt, pt, ht)
+       u8(rr) {
+         this.room(1), this.buf[this.at++] = rr
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L249-L250` → after: `L337-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L337-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/309.js#L337-L341) · [Before (L249-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/309.js#L249-L250)

```diff
-       snapshotNextFrame() {
-         return (0, Ut.g)(Gt((0, At.d)()))
+       u16(rr) {
+         this.room(2), this.view.setUint16(this.at, rr, !1), this.at += 2
+       }
+       u32(rr) {
+         this.room(4), this.view.setUint32(this.at, rr, !1), this.at += 4
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L254` → after: `L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/309.js#L345) · [Before (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/309.js#L254)

```diff
-   45648: (tt, pt, ht) => {
+   41963: (rr, Wr, or) => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L256-L258` → after: `L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/309.js#L347) · [Before (L256-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/309.js#L256-L258)

```diff
-       b: () => Ut,
-       c: () => et,
-       g: () => Gt
+       c: () => Zr
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L260-L281` → after: `L349-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L349-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/309.js#L349-L387) · [Before (L260-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/309.js#L260-L281)

```diff
-     var Lt = ht(2187);
-     const Rt = 33177600,
-       At = 3e4;
-     let bt = !1;
- 
-     function Ut(tt, pt, ht) {
-       let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
-       const {
-         scale: Ut = 1,
-         type: Gt = "image/png",
-         quality: et
-       } = Lt;
-       return tt.lm() ? bt ? Promise.reject(new Error("A screenshot is already being taken")) : (bt = !0, new Promise(((Lt, kt) => {
-         let mt, Tt = 2,
-           Ot = null;
-         const rt = () => {
- ... (6 more removed lines; see GitHub link above)
+     var mr = or(41947);
+     const xr = new TextDecoder("utf-8", {
+       ignoreBOM: !0
+     });
+     class Vr {
+       constructor(rr) {
+         this.buf = rr, this.at = 0, this.view = null
+       }
+       bool() {
+         return 0 !== this.u8()
+       }
+       long() {
+         let rr = this.u8(),
+           Wr = 127 & rr,
+           or = 128;
+         for (; 128 & rr;) {
+ ... (23 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L283-L299` → after: `L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/309.js#L389) · [Before (L283-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/309.js#L283-L299)

```diff
-         };
-         mt = setTimeout((() => {
-           rt(), kt(new Error("No frame was drawn to capture"))
-         }), At);
-         try {
-           const Lt = function(tt, pt, ht) {
-             const Lt = Math.max(1, tt),
-               At = Math.max(1, pt),
-               bt = Math.min(1, ht / Math.max(Lt, At), Math.sqrt(Rt / (Lt * At)));
-             return {
-               width: Math.max(1, Math.floor(Lt * bt)),
-               height: Math.max(1, Math.floor(At * bt))
-             }
-           }(pt, ht, tt.maxTextureSize);
-           tt.resize(Lt.width, Lt.height, Ut * Lt.width / Math.max(1, pt))
-         } catch (ft) {
- ... (1 more removed lines; see GitHub link above)
+           return rr
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L301-L327` → after: `L391-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L391-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/309.js#L391-L418) · [Before (L301-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/309.js#L301-L327)

```diff
-         Ot = tt.onFrameDrawn((() => {
-           if (Tt--, Tt > 0) return;
-           const {
-             canvas: pt
-           } = tt, ht = {
-             width: pt.width,
-             height: pt.height
-           };
-           try {
-             "toBlob" in pt ? pt.toBlob((tt => {
-               tt ? Lt({
-                 blob: tt,
-                 ...ht
-               }) : kt(new Error("The canvas gave no image"))
-             }), Gt, et) : pt.convertToBlob({
-               type: Gt,
- ... (11 more removed lines; see GitHub link above)
+         return xr.decode(this.buf.subarray(Wr, or))
+       }
+       bytes() {
+         return this.fixed(this.size())
+       }
+       fixed(rr) {
+         const Wr = this.take(rr);
+         return this.buf.slice(Wr, Wr + rr)
+       }
+       index(rr) {
+         const Wr = this.long();
+         if (!(Wr >= 0 && Wr < rr)) throw new RangeError(`avro: index ${Wr} of ${rr}`);
+         return Wr
+       }
+       Qn(rr) {
+         const Wr = [];
+ ... (12 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L329-L330` → after: `L420-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L420-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/309.js#L420-L448) · [Before (L329-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/309.js#L329-L330)

```diff
-         }))
-       }))) : Promise.reject(new Error("Screenshots need a game to be running"))
+         }
+         return Wr
+       }
+       end() {
+         if (this.at !== this.buf.length) throw new RangeError(`avro: ${this.buf.length-this.at} bytes after the value`)
+       }
+       block(rr) {
+         let Wr = rr;
+         if (Wr < 0 && (Wr = -Wr, this.long()), Wr > this.buf.length - this.at) throw new RangeError(`avro: block of ${Wr} items in ${this.buf.length-this.at} bytes`);
+         return Wr
+       }
+       floats() {
+         return this.view ??= new DataView(this.buf.buffer, this.buf.byteOffset, this.buf.byteLength), this.view
+       }
+       size() {
+         const rr = this.long();
+ ... (13 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L333-L350` → after: `L451-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L451-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/309.js#L451-L454) · [Before (L333-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/309.js#L333-L350)

```diff
-     function Gt(tt) {
-       return tt.lm() ? new Promise(((pt, ht) => {
-         let Lt;
-         const Rt = tt.onFrameDrawn((() => {
-           Rt(), clearTimeout(Lt), createImageBitmap(tt.canvas).then(pt, ht)
-         }));
-         Lt = setTimeout((() => {
-           Rt(), ht(new Error("No frame was drawn to take"))
-         }), At)
-       })) : Promise.reject(new Error("No game is drawing"))
-     }
-     async function et(tt, pt, ht) {
-       try {
-         const Rt = await Ut(tt, pt, ht);
-         (0, Lt.b)(Rt.blob, `bloxd-screenshot-${Rt.width}x${Rt.height}-${Date.now()}.png`)
-       } catch (Rt) {
- ... (2 more removed lines; see GitHub link above)
+     function Zr(rr, Wr) {
+       const or = new Vr(Wr),
+         xr = (0, mr.ub)(rr, or);
+       return or.end(), xr
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L353` → after: `L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/309.js#L457) · [Before (L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/309.js#L353)

```diff
-   41615: (tt, pt, ht) => {
+   41947: (rr, Wr, or) => {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L356-L357` → after: `L472-L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L472-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/309.js#L472-L484) · [Before (L356-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/309.js#L356-L357)

```diff
-       h: () => Ut,
-       j: () => bt
+       gb: () => Cr,
+       i: () => zr,
+       ib: () => Br,
+       jb: () => pr,
+       l: () => Dr,
+       n: () => Qr,
+       nb: () => Nr,
+       o: () => mr,
+       q: () => Vr,
+       rb: () => Rr,
+       u: () => Kr,
+       ub: () => fr,
+       y: () => Sr
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L359-L361` → after: `L486-L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L486-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/309.js#L486-L510) · [Before (L359-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/309.js#L359-L361)

```diff
-     var Lt = ht(41607),
-       Rt = ht(41621);
-     let At = 0;
+     const mr = 2,
+       xr = 12,
+       Vr = 27,
+       Zr = 40,
+       dr = 52,
+       Rr = 59,
+       gr = 63,
+       Xr = 83,
+       nr = 84,
+       Sr = 89,
+       Er = 91,
+       Br = 93,
+       Nr = 94,
+       Ur = 95,
+       zr = 97,
+       Dr = 101,
+ ... (9 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L364-L367` → after: `L513-L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L513-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/309.js#L513-L681) · [Before (L364-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/309.js#L364-L367)

```diff
-       const ht = tt;
-       ht._noaFaceGroups = null !== pt && void 0 !== pt ? pt : null, ht._noaFaceEpoch = -1, ht._noaFaceMask = -1, ht._noaFaceCount = -1, ht._noaFaceMaterial = null;
-       const Lt = tt.FX;
-       Lt && 1 === Lt.length && (Lt[0].indexStart = 0, Lt[0].indexCount = tt.getTotalIndices())
+       switch (rr) {
+         case mr:
+           return function(rr) {
+             return {
+               IW: sr(rr),
+               JW: rr.float(),
+               qW: rr.long()
+             }
+           }(Wr);
+         case xr:
+           return function(rr) {
+             return {
+               zx: cr(rr),
+               Dx: cr(rr)
+             }
+           }(Wr);
+ ... (153 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L370-L375` → after: `L684-L717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L684-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/309.js#L684-L717) · [Before (L370-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/309.js#L370-L375)

```diff
-     function Ut(tt, pt) {
-       if (pt) {
-         At++;
-         for (const pt of tt) {
-           const tt = pt._noaFaceGroups;
-           tt && bt(pt, tt)
+     function wr(rr) {
+       return {
+         entityName: rr.str()
+       }
+     }
+ 
+     function Or(rr) {
+       const Wr = rr.index(4);
+       return 0 === Wr ? rr.str() : 1 === Wr ? rr.long() : 2 === Wr ? rr.bool() : wr(rr)
+     }
+ 
+     function kr(rr) {
+       return 0 === rr.index(2) ? null : function(rr) {
+         return rr.map(Or)
+       }(rr)
+     }
+ ... (18 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L377` → after: `L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/309.js#L719) · [Before (L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/309.js#L377)

```diff
-       } else At = Math.max(0, At - 1)
+       }(rr)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L380-L386` → after: `L722-L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L722-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/309.js#L722-L725) · [Before (L380-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/309.js#L380-L386)

```diff
-     function Gt(tt, pt, ht) {
-       let Rt = -1,
-         At = 0;
-       for (let bt = 0; bt < Lt.d; bt++) {
-         const ht = tt[bt],
-           Ut = tt[bt + 1];
-         Ut > ht && pt & 1 << Lt.c[bt] && (Rt < 0 && (Rt = ht), At = Ut)
+     function Gr(rr) {
+       return {
+         icon: rr.str(),
+         style: br(rr)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L390-L434` → after: `L728-L757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L728-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/309.js#L728-L757) · [Before (L390-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/309.js#L390-L434)

```diff
-     class et {
-       constructor(tt, pt) {
-         this.Bm = tt, this.engine = pt, this.epoch = 0, this.eyeX = NaN, this.eyeY = NaN, this.eyeZ = NaN, this.focalPx = NaN, this.culling = !1, this.range = new Int32Array(2)
-       }
-       apply(tt, pt) {
-         if (!pt) return;
-         const ht = pt.getProjectionMatrix().m,
-           bt = 0 === At && 0 === ht[15],
-           Ut = pt.globalPosition,
-           {
-             engine: et
-           } = this,
-           kt = bt ? (0, Rt.c)(ht, et.getRenderWidth(), et.getRenderHeight()) : 0;
-         Ut.x === this.eyeX && Ut.y === this.eyeY && Ut.z === this.eyeZ && kt === this.focalPx && bt === this.culling || (this.epoch++, this.eyeX = Ut.x, this.eyeY = Ut.y, this.eyeZ = Ut.z, this.focalPx = kt, this.culling = bt);
-         const {
-           epoch: mt,
- ... (29 more removed lines; see GitHub link above)
+ 
+     function tr(rr) {
+       const Wr = rr.index(3);
+       return 0 === Wr ? {
+         string: rr.str()
+       } : 1 === Wr ? {
+         styledEntityName: wr(rr)
+       } : {
+         styledTranslatedText: hr(rr)
+       }
+     }
+ 
+     function er(rr) {
+       const Wr = rr.index(3);
+       return 0 === Wr ? null : 1 === Wr ? rr.str() : rr.long()
+     }
+ ... (14 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L436` → after: `L759-L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L759-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/309.js#L759-L766) · [Before (L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/309.js#L436)

```diff
-         tt.length = it
+       }(rr)
+     }
+ 
+     function Mr(rr) {
+       return {
+         str: tr(rr),
+         style: vr(rr),
+         clickableUrl: cr(rr)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L449-L450` → after: `L770-L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L770-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/309.js#L770-L771) · [Before (L449-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/309.js#L449-L450)

```diff
-     function bt(tt, pt) {
-       tt._data = pt
+     function Jr(rr) {
+       return rr.str()
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L454-L455` → after: `L775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/309.js#L775) · [Before (L454-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/309.js#L454-L455)

```diff
-       var pt, ht;
-       (null !== (pt = null === (ht = tt.getBuffer()) || void 0 === ht ? void 0 : ht.capacity) && void 0 !== pt ? pt : 0) > 0 && (Lt.add(tt), 0 === Rt ? bt(tt, null) : At.add(tt))
+       return rr.Qn(Jr)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L459-L476` → after: `L779-L861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L779-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/309.js#L779-L861) · [Before (L459-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/309.js#L459-L476)

```diff
-       Rt++;
-       for (const ht of function(tt) {
-           const pt = new Set;
-           for (const Rt of tt) {
-             const tt = Rt.geometry;
-             for (const Rt of Object.values(null !== (ht = null === tt || void 0 === tt ? void 0 : tt.getVertexBuffers()) && void 0 !== ht ? ht : {})) {
-               var ht;
-               const tt = Rt.getWrapperBuffer();
-               Lt.has(tt) && pt.add(tt)
-             }
-           }
-           return pt
-         }(tt)) ht.getData() || et(ht), At.add(ht);
-       let pt = !0;
-       return () => {
-         if (pt && (pt = !1, Rt--, 0 === Rt)) {
- ... (2 more removed lines; see GitHub link above)
+       return 0 === rr.index(2) ? null : qr(rr)
+     }
+ 
+     function ur(rr) {
+       return {
+         type: rr.str(),
+         progress: rr.float(),
+         width: cr(rr),
+         height: cr(rr),
+         colours: Hr(rr),
+         backgroundColour: cr(rr)
+       }
+     }
+ 
+     function Tr(rr) {
+       return {
+ ... (67 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L482-L486` → after: `L927-L929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L927-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/309.js#L927-L929) · [Before (L482-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/309.js#L482-L486)

```diff
-       const pt = tt.getBuffer();
-       if (!pt || !(pt.capacity > 0)) return;
-       const ht = tt._engine,
-         Lt = new Uint8Array(pt.capacity);
-       ht.bindArrayBuffer(pt), ht._gl.getBufferSubData(ht._gl.ARRAY_BUFFER, 0, Lt), ht._resetVertexBufferBinding(), bt(tt, Lt)
+       return 0 === rr.index(2) ? null : function(rr) {
+         return dW[rr.index(2)]
+       }(rr)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L513` → after: `L933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/309.js#L933) · [Before (L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/309.js#L513)

```diff
-       return !!tt && tt.backFaceCulling && (0 === tt.transparencyMode || 1 === tt.transparencyMode)
+       return rr.float()
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L530-L531` → after: `L936-L937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L936-L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/309.js#L936-L937) · [Before (L530-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/309.js#L530-L531)

```diff
-     function Ut(tt, pt, ht) {
-       return Math.min(Math.abs(tt[0] * pt), Math.abs(tt[5] * ht)) / 2
+     function XW(rr) {
+       return rr.Qn(gW)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L534-L535` → after: `L940-L945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L940-L945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/309.js#L940-L945) · [Before (L534-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/309.js#L534-L535)

```diff
-     function Gt(tt, pt) {
-       return Rt + At * tt * tt / pt
+     function nW(rr) {
+       return 0 === rr.index(2) ? null : XW(rr)
+     }
+ 
+     function SW(rr) {
+       return 0 === rr.index(2) ? null : sr(rr)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L538-L540` → after: `L948-L949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L948-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/309.js#L948-L949) · [Before (L538-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/309.js#L538-L540)

```diff
-     function et(tt, pt, ht, Rt, At) {
-       const bt = Lt.j;
-       return kt(tt[bt], tt[bt + 1], tt[bt + 2], tt[bt + 3], tt[bt + 4], tt[bt + 5], pt, ht, Rt, At)
+     function EW(rr) {
+       return rr.long()
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L543-L544` → after: `L952-L955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L952-L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/309.js#L952-L955) · [Before (L543-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/309.js#L543-L544)

```diff
-     function kt(tt, pt, ht, Lt, Rt, At, bt, Ut, Gt, et) {
-       return (bt <= tt - et ? 0 : 1) | (bt >= pt + et ? 0 : 2) | (Ut <= ht - et ? 0 : 4) | (Ut >= Lt + et ? 0 : 8) | (Gt <= Rt - et ? 0 : 16) | (Gt >= At + et ? 0 : 32)
+     function BW(rr) {
+       return 0 === rr.index(2) ? null : function(rr) {
+         return rr.Qn(EW)
+       }(rr)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L546-L558` → after: `L957-L962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L957-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/309.js#L957-L962) · [Before (L546-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/309.js#L546-L558)

```diff
-     const mt = (() => {
-         const tt = [];
-         for (let pt = 0; pt < Lt.l.length; pt++) {
-           let ht = 0;
-           for (let Rt = pt + 1; Rt <= Lt.l.length; Rt++) {
-             const At = 1 << Lt.l[Rt - 1];
-             if (ht & At) break;
-             ht |= At, tt.push({
-               start: pt,
-               end: Rt,
-               Yh: ht
-             })
-           }
+ 
+     function NW(rr) {
+       return 0 === rr.index(2) ? null : function(rr) {
+         return {
+           tW: rr.str(),
+           eW: rr.long()
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L560-L562` → after: `L964-L965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L964-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/309.js#L964-L965) · [Before (L560-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/309.js#L560-L562)

```diff
-         return tt
-       })(),
-       Tt = [];
+       }(rr)
+     }
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L564-L603` → after: `L967-L1121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L967-L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/309.js#L967-L1121) · [Before (L564-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/309.js#L564-L603)

```diff
-     function Ot(tt, pt) {
-       const ht = Lt.g[pt];
-       return tt[ht + 1] - tt[ht]
-     }
- 
-     function rt(tt, pt, ht) {
-       let Rt = 0;
-       for (let bt = 0; bt < Lt.i; bt++) Ot(tt, bt) > 0 && (Rt |= 1 << bt);
-       if (0 === (pt &= Rt)) return 0;
-       if (pt === Rt) return ht[0] = 0, ht[1] = tt[Lt.d], 1;
-       let At = null,
-         Ut = 1 / 0;
-       for (const et of function(tt) {
-           let pt = Tt[tt];
-           if (pt) return pt;
-           const ht = new Map,
- ... (24 more removed lines; see GitHub link above)
+     function UW(rr) {
+       const Wr = rr.index(3);
+       return 0 === Wr ? null : 1 === Wr ? rr.str() : hr(rr)
+     }
+ 
+     function zW(rr) {
+       return {
+         wV: rr.str(),
+         OV: rr.str(),
+         kV: rr.str()
+       }
+     }
+ 
+     function DW(rr) {
+       return {
+         yV: rr.str(),
+ ... (139 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/310.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/310.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/310.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/310.js#L2)

```diff
- export const ids = [310, 311];
+ export const ids = [310];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/310.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/310.js#L4)

```diff
-   45082: (tt, pt, ht) => {
+   42124: (rr, Wr, or) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/310.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/310.js#L6-L7)

```diff
-       b: () => kt,
-       c: () => Tt
+       d: () => xr,
+       e: () => Vr
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L9-L92` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/310.js#L9) · [Before (L9-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/310.js#L9-L92)

```diff
-     var Lt = ht(44827),
-       Rt = ht(44835),
-       At = ht(41225),
-       bt = ht(41329),
-       Ut = ht(45084),
-       Gt = ht(45047),
-       et = ht(41278);
-     let kt = (() => {
-         var tt;
-         let pt, ht, Gt = Ut.d,
-           et = [],
-           kt = [],
-           mt = [],
-           Tt = [];
-         return tt = class extends Gt {
-           constructor(tt, pt, ht, Rt) {
- ... (68 more removed lines; see GitHub link above)
+     let mr = Number.NEGATIVE_INFINITY;
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L95` → after: `L12-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L12-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/310.js#L12-L16) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/310.js#L95)

```diff
-       mt || (mt = !0, Gt.c.AddNodeConstructor("Light_Type_3", ((tt, pt) => () => new kt(tt, At.s.Zero(), pt))), (0, et.e)("BABYLON.HemisphericLight", kt))
+       mr = performance.now()
+     }
+ 
+     function Vr(rr, Wr) {
+       return Wr - mr <= rr
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L98` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/310.js#L19) · [Before (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/310.js#L98)

```diff
-   41955: (tt, pt, ht) => {
+   42097: (rr, Wr, or) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L102-L140` → after: `L23-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L23-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/310.js#L23-L32) · [Before (L102-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/310.js#L102-L140)

```diff
-     var Lt = ht(41957);
-     class Rt {
-       static GetPlanes(tt) {
-         const pt = [];
-         for (let ht = 0; ht < 6; ht++) pt.push(new Lt.d(0, 0, 0, 0));
-         return Rt.GetPlanesToRef(tt, pt), pt
-       }
-       static GetNearPlaneToRef(tt, pt) {
-         const ht = tt.m;
-         pt.normal.x = ht[3] + ht[2], pt.normal.y = ht[7] + ht[6], pt.normal.z = ht[11] + ht[10], pt.d = ht[15] + ht[14], pt.normalize()
-       }
-       static GetFarPlaneToRef(tt, pt) {
-         const ht = tt.m;
-         pt.normal.x = ht[3] - ht[2], pt.normal.y = ht[7] - ht[6], pt.normal.z = ht[11] - ht[10], pt.d = ht[15] - ht[14], pt.normalize()
-       }
-       static GetLeftPlaneToRef(tt, pt) {
- ... (23 more removed lines; see GitHub link above)
+     const mr = {
+       stop: () => mr,
+       fade: () => mr,
+       rate: () => mr,
+       getVolume: () => 0,
+       getRelativeVolume: () => 0,
+       setRelativeVolume: () => mr,
+       setPannerAttr: () => mr,
+       setPosition: () => mr,
+       setMuffle: () => mr
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L143` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/310.js#L35) · [Before (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/310.js#L143)

```diff
-   41957: (tt, pt, ht) => {
+   42130: (rr, Wr, or) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L145` → after: `L37-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L37-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/310.js#L37-L39) · [Before (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/310.js#L145)

```diff
-       d: () => Rt
+       d: () => Xr,
+       g: () => gr,
+       k: () => Rr
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L147-L223` → after: `L41-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L41-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/310.js#L41-L52) · [Before (L147-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/310.js#L147-L223)

```diff
-     var Lt = ht(41225);
-     class Rt {
-       constructor(tt, pt, ht, Rt) {
-         this.normal = new Lt.s(tt, pt, ht), this.d = Rt
-       }
-       bUt() {
-         return [this.normal.x, this.normal.y, this.normal.z, this.d]
-       }
-       clone() {
-         return new Rt(this.normal.x, this.normal.y, this.normal.z, this.d)
-       }
-       getClassName() {
-         return "Plane"
-       }
-       getHashCode() {
-         let tt = this.normal.getHashCode();
- ... (61 more removed lines; see GitHub link above)
+     var mr = or(7003),
+       xr = or(3903),
+       Vr = or(7020);
+     let Zr = !1,
+       dr = !1;
+ 
+     function Rr(rr) {
+       Zr = !0;
+       try {
+         rr()
+       } finally {
+         Zr = !1
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L226-L243` → after: `L55-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L55-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/310.js#L55-L70) · [Before (L226-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/310.js#L226-L243)

```diff
-     Rt._TmpMatrix = Lt.c.Identity()
-   },
-   42300: (tt, pt, ht) => {
-     ht.d(pt, {
-       c: () => Lt
-     });
-     class Lt {
-       constructor(tt, pt, ht, Lt) {
-         this.x = tt, this.y = pt, this.width = ht, this.height = Lt
-       }
-       toGlobal(tt, pt) {
-         return new Lt(this.x * tt, this.y * pt, this.width * tt, this.height * pt)
-       }
-       toGlobalToRef(tt, pt, ht) {
-         return ht.x = this.x * tt, ht.y = this.y * pt, ht.width = this.width * tt, ht.height = this.height * pt, this
-       }
- ... (2 more removed lines; see GitHub link above)
+ 
+     function gr(rr, Wr) {
+       if (Zr) return !1;
+       switch (rr) {
+         case mr.I.MouseDown:
+         case mr.I.MouseUp:
+         case mr.I.TouchStart:
+         case mr.I.TouchEnd:
+         case mr.I.TouchCancel:
+         case mr.I.TouchButton:
+           return !0;
+         case mr.I.KeyDown:
+         case mr.I.KeyUp:
+           return 0 === (Wr & xr.e.Repeat) && !(0, Vr.g)(document.activeElement);
+         default:
+           return !1
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L247` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/310.js#L80) · [Before (L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/310.js#L247)

```diff
-   42956: (tt, pt, ht) => {
+   42208: (rr, Wr, or) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L251-L288` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/310.js#L84) · [Before (L251-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/310.js#L251-L288)

```diff
-     var Lt = ht(42964);
-     const Rt = (tt, pt, ht) => tt ? tt.getClassName && "Mesh" === tt.getClassName() ? null : !tt.getClassName || "SubMesh" !== tt.getClassName() && "PhysicsBody" !== tt.getClassName() ? tt.clone ? tt.clone() : Array.isArray(tt) ? tt.slice() : ht && "object" === typeof tt ? {
-       ...tt
-     } : null : tt.clone(pt) : null;
-     class At {
-       static DeepCopy(tt, pt, ht, At) {
-         let bt = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         const Ut = function(tt) {
-           const pt = [];
-           do {
-             const ht = Object.getOwnPropertyNames(tt);
-             for (const tt of ht) - 1 === pt.indexOf(tt) && pt.push(tt)
-           } while (tt = Object.getPrototypeOf(tt));
-           return pt
-         }(tt);
-         for (const et of Ut) {
- ... (22 more removed lines; see GitHub link above)
+     const mr = 2e3
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L290-L296` → after: `L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/310.js#L86) · [Before (L290-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/310.js#L290-L296)

```diff
-   42119: (tt, pt, ht) => {
-     function Lt() {
-       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (tt => {
-         const pt = 16 * Math.random() | 0;
-         return ("x" === tt ? pt : 3 & pt | 8).toString(16)
-       }))
-     }
+   42223: (rr, Wr, or) => {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L298-L381` → after: `L88-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L88-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/310.js#L88-L90) · [Before (L298-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/310.js#L298-L381)

```diff
-       e: () => Lt
-     })
-   },
-   42964: (tt, pt, ht) => {
-     ht.d(pt, {
-       c: () => Lt
-     });
-     class Lt {
-       static _CheckLimit(tt, pt) {
-         let ht = Lt._LogLimitOutputs[tt];
-         return ht ? ht.current++ : (ht = {
-           limit: pt,
-           current: 1
-         }, Lt._LogLimitOutputs[tt] = ht), ht.current <= ht.limit
-       }
-       static _GenerateLimitMessage(tt) {
- ... (68 more removed lines; see GitHub link above)
+       c: () => Zr,
+       f: () => Vr,
+       i: () => xr
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L847-L911` → after: `L94-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/310.js#L94-L95) · [Before (L847-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/310.js#L847-L911)

```diff
-     function gt(tt, pt, ht, Lt) {
-       let Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
-         At = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-         bt = arguments.length > 6 ? arguments[6] : void 0,
-         Ut = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
-         Gt = arguments.length > 8 && void 0 !== arguments[8] && arguments[8];
-       const {
-         height: et,
-         width: kt
-       } = Nt(tt, pt, ht);
-       if (!et || !kt) return void Tt.c.Error("Invalid 'size' parameter !");
-       const mt = pt.bJ();
-       let rt = mt.activeCamera !== pt;
-       if (mt.frameGraph) {
-         const tt = ut.FindMainObjectRenderer(mt.frameGraph);
-         tt && (rt = tt.camera !== pt)
- ... (49 more removed lines; see GitHub link above)
+     function xr(rr) {
+       mr = rr
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L914-L1092` → after: `L98-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L98-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/310.js#L98-L99) · [Before (L914-L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/310.js#L914-L1092)

```diff
-     function vt(tt, pt, At, bt) {
-       let Ut = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
-         Gt = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
-         et = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-         kt = arguments.length > 7 ? arguments[7] : void 0,
-         Ot = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
-         it = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
-         qt = !(arguments.length > 10 && void 0 !== arguments[10]) || arguments[10],
-         ot = arguments.length > 11 ? arguments[11] : void 0,
-         It = arguments.length > 12 ? arguments[12] : void 0,
-         Qt = arguments.length > 13 ? arguments[13] : void 0,
-         Yt = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 3e4,
-         Bt = arguments.length > 15 ? arguments[15] : void 0;
-       const Dt = pt.bJ();
-       if (Dt.frameGraph) return void yt(Dt.frameGraph, pt, At, Ut, Gt, et, kt, ot, Qt, !bt).then((tt => {
-         bt && bt(tt)
- ... (163 more removed lines; see GitHub link above)
+     function Vr(rr) {
+       mr === rr && (mr = null)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L1095-L1109` → after: `L102-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L102-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/310.js#L102-L104) · [Before (L1095-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/310.js#L1095-L1109)

```diff
-     function Nt(tt, pt, ht) {
-       let Lt = 0,
-         Rt = 0,
-         At = 0,
-         bt = 0;
-       if ("object" === typeof ht) {
-         const Ut = ht.precision ? Math.abs(ht.precision) : 1;
-         ht.width && ht.height ? (Lt = ht.height * Ut, Rt = ht.width * Ut) : ht.width && !ht.height ? (Rt = ht.width * Ut, Lt = Math.round(Rt / tt.getAspectRatio(pt))) : ht.height && !ht.width ? (Lt = ht.height * Ut, Rt = Math.round(Lt * tt.getAspectRatio(pt))) : (Rt = Math.round( … [truncated]
-       } else isNaN(ht) || (Lt = ht, Rt = ht, At = ht, bt = ht);
-       return Rt && (Rt = Math.floor(Rt)), Lt && (Lt = Math.floor(Lt)), At && (At = Math.floor(At)), bt && (bt = Math.floor(bt)), {
-         height: 0 | Lt,
-         width: 0 | Rt,
-         finalWidth: 0 | At,
-         finalHeight: 0 | bt
-       }
+     function Zr() {
+       var rr;
+       null === (rr = mr) || void 0 === rr || rr()
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L1111-L1119` → after: `L106-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L106-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/310.js#L106-L120) · [Before (L1111-L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/310.js#L1111-L1119)

```diff
-     const wt = {
-       CreateScreenshot: gt,
-       CreateScreenshotAsync: Ft,
-       CreateScreenshotWithResizeAsync: nt,
-       CreateScreenshotUsingRenderTarget: vt,
-       CreateScreenshotUsingRenderTargetAsync: Zt,
-       CreateScreenshotForFrameGraphAsync: yt
-     };
-     let xt = !1;
+   },
+   42100: (rr, Wr, or) => {
+     function mr(rr, Wr) {
+       if (!Object.prototype.hasOwnProperty.call(rr, Wr)) throw new TypeError("attempted to use private field on non-instance");
+       return rr
+     }
+     or.d(Wr, {
+       d: () => mr
+     })
+   },
+   42109: (rr, Wr, or) => {
+     or.d(Wr, {
+       e: () => xr
+     });
+     var mr = 0;
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L1121-L1124` → after: `L122-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L122-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/310.js#L122-L123) · [Before (L1121-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/310.js#L1121-L1124)

```diff
-     function Ht() {
-       if (xt) return;
-       xt = !0;
-       Ot.j.CreateScreenshot = gt, Ot.j.CreateScreenshotAsync = Ft, Ot.j.CreateScreenshotUsingRenderTarget = vt, Ot.j.CreateScreenshotUsingRenderTargetAsync = Zt
+     function xr(rr) {
+       return "__private_" + mr++ + "_" + rr
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/311.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/311.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/311.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/311.js#L4)

```diff
-   41955: (tt, pt, ht) => {
+   42243: (rr, Wr, or) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/311.js#L6-L8) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/311.js#L6)

```diff
-       c: () => Rt
+       d: () => Sr,
+       h: () => Rr,
+       i: () => Xr
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L8-L47` → after: `L10-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L10-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/311.js#L10-L144) · [Before (L8-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/311.js#L8-L47)

```diff
-     var Lt = ht(41957);
-     class Rt {
-       static GetPlanes(tt) {
-         const pt = [];
-         for (let ht = 0; ht < 6; ht++) pt.push(new Lt.d(0, 0, 0, 0));
-         return Rt.GetPlanesToRef(tt, pt), pt
-       }
-       static GetNearPlaneToRef(tt, pt) {
-         const ht = tt.m;
-         pt.normal.x = ht[3] + ht[2], pt.normal.y = ht[7] + ht[6], pt.normal.z = ht[11] + ht[10], pt.d = ht[15] + ht[14], pt.normalize()
-       }
-       static GetFarPlaneToRef(tt, pt) {
-         const ht = tt.m;
-         pt.normal.x = ht[3] - ht[2], pt.normal.y = ht[7] - ht[6], pt.normal.z = ht[11] - ht[10], pt.d = ht[15] - ht[14], pt.normalize()
-       }
-       static GetLeftPlaneToRef(tt, pt) {
- ... (24 more removed lines; see GitHub link above)
+     var mr = or(2330),
+       xr = or(1435),
+       Vr = or(41947),
+       Zr = or(41956),
+       dr = or(41967);
+     const Rr = new class {
+       constructor() {
+         this.members = new Map
+       }
+       apply(rr) {
+         const Wr = {
+           added: [],
+           removed: [],
+           settingChanges: []
+         };
+         for (const mr of rr.sV) {
+ ... (119 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L49-L51` → after: `L146-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L146-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/311.js#L146-L148) · [Before (L49-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/311.js#L49-L51)

```diff
-   41957: (tt, pt, ht) => {
-     ht.d(pt, {
-       d: () => Rt
+   54243: (rr, Wr, or) => {
+     or.r(Wr), or.d(Wr, {
+       packetTapSource: () => Sr
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L53-L257` → after: `L150-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L150-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/311.js#L150-L275) · [Before (L53-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/311.js#L53-L257)

```diff
-     var Lt = ht(41225);
-     class Rt {
-       constructor(tt, pt, ht, Rt) {
-         this.normal = new Lt.s(tt, pt, ht), this.d = Rt
-       }
-       bUt() {
-         return [this.normal.x, this.normal.y, this.normal.z, this.d]
-       }
-       clone() {
-         return new Rt(this.normal.x, this.normal.y, this.normal.z, this.d)
-       }
-       getClassName() {
-         return "Plane"
-       }
-       getHashCode() {
-         let tt = this.normal.getHashCode();
- ... (189 more removed lines; see GitHub link above)
+     var mr = or(2347),
+       xr = or(41910),
+       Vr = or(6985),
+       Zr = or(42243),
+       dr = or(39879),
+       Rr = or(20),
+       gr = (or(1587), or(40463), or(6995));
+ 
+     function Xr(rr) {
+       const Wr = rr.host(),
+         or = [],
+         mr = [NaN, NaN, NaN];
+       let Vr = Number.MAX_SAFE_INTEGER,
+         Zr = !1;
+       if (null !== Wr && void 0 !== Wr && Wr.isCoreRunning)
+         if (Wr.api.readPosition(Wr.api.localId, mr)) {
+ ... (110 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/312.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/312.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5)

#### 1. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/312.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/312.js#L2)

```diff
- export const ids = [311, 312];
+ export const ids = [312];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/312.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/312.js#L4)

```diff
-   68405: (tt, pt, ht) => {
+   42309: (rr, Wr, or) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L6-L11` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/312.js#L6-L9) · [Before (L6-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/312.js#L6-L11)

```diff
-       RegisterShaderMaterial: () => Lt.d,
-       ShaderMaterial: () => Lt.o,
-       ShaderMaterialCreateFromSnippetAsync: () => Lt.f,
-       ShaderMaterialParse: () => Lt.m,
-       ShaderMaterialParseFromFileAsync: () => Lt.i,
-       ShaderMaterialParseFromSnippetAsync: () => Lt.j
+       AchievementsMenuBody: () => ar,
+       AchievementsTabLabel: () => pr,
+       AchievementsTabShown: () => Qr,
+       default: () => Lr
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L13-L14` → after: `L11-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L11-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/312.js#L11-L173) · [Before (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/312.js#L13-L14)

```diff
-     var Lt = ht(45312);
-     (0, Lt.d)()
+     or(39999);
+     var mr = or(68),
+       xr = or(412),
+       Vr = or(20),
+       Zr = or(1329),
+       dr = or(1776),
+       Rr = or(42313),
+       gr = or(42345),
+       Xr = or(42351),
+       nr = or(42370),
+       Sr = or(42425),
+       Er = or(42379),
+       Br = or(42427),
+       Nr = or(40036),
+       Ur = or(42437),
+       zr = or(1425);
+ ... (147 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L16` → after: `L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/312.js#L175) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/312.js#L16)

```diff
-   41955: (tt, pt, ht) => {
+   42437: (rr, Wr, or) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L18` → after: `L177-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L177-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/312.js#L177-L179) · [Before (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/312.js#L18)

```diff
-       c: () => Rt
+       b: () => dr,
+       f: () => Zr,
+       g: () => Vr
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L20-L25` → after: `L181-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L181-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/312.js#L181-L187) · [Before (L20-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/312.js#L20-L25)

```diff
-     var Lt = ht(41957);
-     class Rt {
-       static GetPlanes(tt) {
-         const pt = [];
-         for (let ht = 0; ht < 6; ht++) pt.push(new Lt.d(0, 0, 0, 0));
-         return Rt.GetPlanesToRef(tt, pt), pt
+     const mr = 5e3;
+     let xr = null;
+ 
+     function Vr(rr) {
+       xr = {
+         key: rr,
+         atMs: performance.now()
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L27-L269` → after: `L189-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L189-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/312.js#L189-L197) · [Before (L27-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/312.js#L27-L269)

```diff
-       static GetNearPlaneToRef(tt, pt) {
-         const ht = tt.m;
-         pt.normal.x = ht[3] + ht[2], pt.normal.y = ht[7] + ht[6], pt.normal.z = ht[11] + ht[10], pt.d = ht[15] + ht[14], pt.normalize()
-       }
-       static GetFarPlaneToRef(tt, pt) {
-         const ht = tt.m;
-         pt.normal.x = ht[3] - ht[2], pt.normal.y = ht[7] - ht[6], pt.normal.z = ht[11] - ht[10], pt.d = ht[15] - ht[14], pt.normalize()
-       }
-       static GetLeftPlaneToRef(tt, pt) {
-         const ht = tt.m;
-         pt.normal.x = ht[3] + ht[0], pt.normal.y = ht[7] + ht[4], pt.normal.z = ht[11] + ht[8], pt.d = ht[15] + ht[12], pt.normalize()
-       }
-       static GetRightPlaneToRef(tt, pt) {
-         const ht = tt.m;
-         pt.normal.x = ht[3] - ht[0], pt.normal.y = ht[7] - ht[4], pt.normal.z = ht[11] - ht[8], pt.d = ht[15] - ht[12], pt.normalize()
-       }
- ... (227 more removed lines; see GitHub link above)
+     }
+ 
+     function Zr() {
+       return xr && performance.now() - xr.atMs < mr ? xr.key : null
+     }
+ 
+     function dr() {
+       xr = null
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/313.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/313.js` (71 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207)

#### 1. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/313.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/313.js#L4)

```diff
-   45643: (tt, pt, ht) => {
+   42317: (rr, Wr, or) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6-L7` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/313.js#L6-L8) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/313.js#L6-L7)

```diff
-       b: () => bt,
-       d: () => At
+       d: () => Vr,
+       g: () => Zr,
+       h: () => xr
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L9-L10` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/313.js#L10) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/313.js#L9-L10)

```diff
-     var Lt = ht(2707),
-       Rt = ht(741);
+     var mr = or(40043);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L12-L13` → after: `L12-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L12-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/313.js#L12-L48) · [Before (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/313.js#L12-L13)

```diff
-     function At(tt, pt) {
-       return null !== tt.gameSource && (0, Lt.o)(pt, tt.gameSource)
+     function xr(rr) {
+       const Wr = new Map;
+       for (const mr of rr) {
+         var or;
+         if (mr) Wr.set(mr.currency, (null !== (or = Wr.get(mr.currency)) && void 0 !== or ? or : 0) + mr.amount)
+       }
+       return [...Wr].map((rr => {
+         let [Wr, or] = rr;
+         return {
+           currency: Wr,
+           amount: or
+         }
+       }))
+     }
+ 
+     function Vr(rr) {
+ ... (21 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L17-L19` → after: `L52-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L52-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/313.js#L52-L58) · [Before (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/313.js#L17-L19)

```diff
-       if (null === tt.gameSource || "" === tt.gameSource || null === pt) return !0;
-       const ht = (0, Rt.j)(pt) ? (0, Rt.o)(pt) : null;
-       return null !== ht && At(tt, ht)
+       const or = [rr.newLevel, Wr.newLevel].filter((rr => null !== rr));
+       return {
+         keys: [...rr.keys, ...Wr.keys],
+         xp: rr.xp + Wr.xp,
+         rewards: xr([...rr.rewards, ...Wr.rewards]),
+         newLevel: 0 === or.length ? null : Math.max(...or)
+       }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L22` → after: `L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/313.js#L61) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/313.js#L22)

```diff
-   45621: (tt, pt, ht) => {
+   42320: (rr, Wr, or) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L26-L40` → after: `L65-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L65-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/313.js#L65-L78) · [Before (L26-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/313.js#L26-L40)

```diff
-     var Lt = ht(709),
-       Rt = ht(45626),
-       At = ht(40167);
-     async function bt(tt) {
-       const pt = await (0, Rt.m)({
-         Helmet: ht(42170),
-         Chestplate: ht(42176),
-         Gauntlets: ht(42192),
-         Leggings: ht(42178),
-         Boots: ht(42186)
-       } [Lt.d[tt]]);
-       try {
-         return (0, At.r)(pt)
-       } finally {
-         pt.close()
+     var mr = or(4122),
+       xr = or(4129),
+       Vr = or(40019),
+       Zr = or(40032),
+       dr = or(42324),
+       Rr = or(37512),
+       gr = or(40043),
+       Xr = or(42338),
+       nr = or(4119);
+     class Sr {
+       constructor(rr, Wr) {
+         let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0,
+           mr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, dr.c)(Wr, "all");
+         this.record = rr, this.wn = Wr, this.isScopeUnlockable = or, this.releaseNow = mr
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L42-L47` → after: `L80-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L80-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/313.js#L80-L81) · [Before (L42-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/313.js#L42-L47)

```diff
-     }
-     const Ut = new class {
-       constructor() {
-         let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : bt,
-           pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Rt.u;
-         this.decode = tt, this.register = pt, this.decoded = new Map
+       get release() {
+         return "function" === typeof this.releaseNow ? this.releaseNow() : this.releaseNow
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L49-L52` → after: `L83-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L83-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/313.js#L83-L87) · [Before (L49-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/313.js#L49-L52)

```diff
-       warm() {
-         for (let tt = 0; tt < Lt.d.length; tt++) this.part(tt).catch((pt => {
-           console.warn(`The grayscale armour ${Lt.d[tt]} image didn't decode ahead of use`, pt)
-         }))
+       isUnlocked(rr) {
+         return Object.hasOwn(this.record.unlocks, rr)
+       }
+       isClaimed(rr) {
+         return Object.hasOwn(this.record.claims, rr)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L54` → after: `L89-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L89-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/313.js#L89-L103) · [Before (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/313.js#L54)

```diff
-       async load(tt, pt) {
+       isClaimable(rr) {
+         return this.isUnlocked(rr) && !this.isClaimed(rr) && null !== this.wn.getDefinition(rr) && this.release.isKeyShown(rr)
+       }
+       getClaimableKeys() {
+         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
+         return Object.keys(this.record.unlocks).filter((Wr => {
+           var or;
+           return this.isClaimable(Wr) && (null === rr || (null === (or = (0, mr.k)(Wr)) || void 0 === or ? void 0 : or.scope) === rr)
+         })).sort(((rr, Wr) => this.record.unlocks[rr] - this.record.unlocks[Wr]))
+       }
+       getCounter(rr, Wr) {
+         var or;
+         return rr === xr.lb && xr.B.includes(Wr) ? this.getDerivedCounters()[Wr] : null !== (or = this.record.counters[(0, mr.f)(rr, Wr)]) && void 0 !== or ? or : 0
+       }
+       getDerivedCounters() {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L56-L76` → after: `L105-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L105-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/313.js#L105-L109) · [Before (L56-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/313.js#L56-L76)

```diff
-           width: ht,
-           height: At,
-           pixels: bt
-         } = await this.part(tt), Ut = new ImageData(function(tt, pt) {
-           const ht = new Uint8ClampedArray(tt.length);
-           for (let Lt = 0; Lt < tt.length; Lt += 4) ht[Lt] = Math.round(tt[Lt] * pt[0] / 255), ht[Lt + 1] = Math.round(tt[Lt + 1] * pt[1] / 255), ht[Lt + 2] = Math.round(tt[Lt + 2] * pt[2] / 255), ht[Lt + 3] = tt[Lt + 3];
-           return ht
-         }(bt, function(tt) {
-           return [tt >>> 16 & 255, tt >>> 8 & 255, 255 & tt]
-         }(pt)), ht, At);
-         let Gt;
-         try {
-           Gt = await createImageBitmap(Ut, {
-             premultiplyAlpha: "none",
-             colorSpaceConversion: "none"
-           })
- ... (5 more removed lines; see GitHub link above)
+           shown: rr
+         } = this.release;
+         let Wr = 0;
+         for (const mr in this.record.unlocks) !mr.startsWith(`${xr.lb}/`) && rr.getDefinition(mr) && Wr++;
+         const or = rr.sets.filter((Wr => Wr !== rr.globalSet && this.isSetMastered(Wr))).length;
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L78-L80` → after: `L111-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L111-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/313.js#L111-L114) · [Before (L78-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/313.js#L78-L80)

```diff
-           id: this.register(Gt),
-           width: ht,
-           height: At
+           modes_played: this.record.modesPlayed.length,
+           achievements_unlocked: Wr,
+           achievement_xp: this.getAchievementXp(),
+           games_mastered: or
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L83-L91` → after: `L117-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L117-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/313.js#L117-L124) · [Before (L83-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/313.js#L83-L91)

```diff
-       part(tt) {
-         const pt = this.decoded.get(tt);
-         if (void 0 !== pt) return pt;
-         const ht = this.decode(tt).catch((pt => {
-           throw this.decoded.delete(tt), pt instanceof Rt.e ? pt : new Rt.e("decode", `grayscale armour ${Lt.d[tt]}`, {
-             cause: pt
-           })
-         }));
-         return this.decoded.set(tt, ht), ht
+       getShownDerivedCounters() {
+         const rr = this.getDerivedCounters(),
+           Wr = {};
+         for (const or of xr.B) {
+           const Vr = (0, mr.f)(xr.lb, or);
+           this.release.isCounterShown(Vr) && (Wr[Vr] = rr[or])
+         }
+         return Wr
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L93-L144` → after: `L126-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L126-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/313.js#L126-L132) · [Before (L93-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/313.js#L93-L144)

```diff
-     }
-   },
-   45616: (tt, pt, ht) => {
-     ht.d(pt, {
-       b: () => bt,
-       f: () => Kt,
-       i: () => kt,
-       l: () => mt,
-       o: () => ft
-     });
-     var Lt = ht(40156),
-       Rt = ht(45621),
-       At = ht(45626);
-     const bt = 396,
-       Ut = 1,
-       Gt = 2,
- ... (36 more removed lines; see GitHub link above)
+       getAchievementXp() {
+         let rr = 0;
+         for (const Wr in this.record.claims) {
+           const or = this.wn.getDefinition(Wr);
+           or && this.isUnlocked(Wr) && (rr += (0, xr.ib)(or))
+         }
+         return rr
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L146-L153` → after: `L134-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L134-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/313.js#L134-L142) · [Before (L146-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/313.js#L146-L153)

```diff
-     }
-     class Kt {
-       constructor(tt, pt) {
-         var ht, bt, Ut, Gt;
-         let et = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         this.sources = tt, this.onFailure = pt, this.loading = new Map, this.glbImages = new Map, this.glbWrittenImages = new Map, this.glbTakenCount = new Map, this.answered = new Map, this.ready = [], this.load = void 0, this.release = void 0, this.fetchFile = void 0, this.grey … [truncated]
-           (0, At.v)(this, tt)
-         }, this.fetchFile = null !== (Ut = et.fetchFile) && void 0 !== Ut ? Ut : tt => (0, Lt.g)(tt), this.greyscaleArmour = null !== (Gt = et.greyscaleArmour) && void 0 !== Gt ? Gt : Rt.e
+       getPlayXp() {
+         var rr;
+         return Math.floor(null !== (rr = this.record.counters[mr.c]) && void 0 !== rr ? rr : 0) * Rr.d
+       }
+       getXp() {
+         return this.getPlayXp() + this.getAchievementXp()
+       }
+       getLevel() {
+         return (0, gr.g)(this.getXp())
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L155-L156` → after: `L144-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L144-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/313.js#L144-L146) · [Before (L155-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/313.js#L155-L156)

```diff
-       get waiting() {
-         return this.ready.length
+       isSetMastered(rr) {
+         const Wr = (0, xr.jb)(rr);
+         return (0, xr.jb)(rr, Number.POSITIVE_INFINITY).length > 0 && Wr.length > 0 && Wr.every((Wr => this.isUnlocked((0, mr.f)(rr.scope, Wr))))
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L158-L159` → after: `L148-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L148-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/313.js#L148-L150) · [Before (L158-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/313.js#L158-L159)

```diff
-       get inFlight() {
-         return this.loading.size
+       applyIncrement(rr, Wr, or, mr) {
+         const xr = this.addToSum(rr, Wr, or);
+         return xr ? this.unlockReachedTargets(xr, Wr, mr) : []
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L161-L162` → after: `L152-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L152-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/313.js#L152-L154) · [Before (L161-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/313.js#L161-L162)

```diff
-       glbWritten(tt, pt) {
-         this.glbWrittenImages.set(tt, Bt(pt))
+       unlockCounterTargets(rr, Wr, or) {
+         const mr = this.getStoredCounterSet(rr, Wr, "sum");
+         return mr ? this.unlockReachedTargets(mr, Wr, or) : []
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L164-L166` → after: `L156-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/313.js#L156-L157) · [Before (L164-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/313.js#L164-L166)

```diff
-       glbTaken(tt, pt) {
-         const ht = this.glbWrittenImages.get(tt);
-         this.glbWrittenImages.delete(tt), pt && this.setGlbImages(tt, void 0 !== ht && ht.length > 0 ? ht : void 0)
+       applyMax(rr, Wr, or, mr) {
+         return this.raiseCounter(this.getStoredCounterSet(rr, Wr, "max"), rr, Wr, or, mr)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L168` → after: `L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/313.js#L159) · [Before (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/313.js#L168)

```diff
-       setGlbImages(tt, pt) {
+       seedCounter(rr, Wr, or, mr) {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L170-L201` → after: `L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/313.js#L161) · [Before (L170-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/313.js#L170-L201)

```diff
-         this.glbTakenCount.set(tt, (null !== (ht = this.glbTakenCount.get(tt)) && void 0 !== ht ? ht : 0) + 1), void 0 === pt ? this.glbImages.delete(tt) : this.glbImages.set(tt, pt);
-         const Lt = [];
-         for (const {
-             key: Rt
-           }
-           of this.loading.values()) Rt.kind === kt.Glb && Rt.word === tt && Lt.push(Rt);
-         for (let Rt = this.ready.length - 1; Rt >= 0; Rt--) {
-           const {
-             key: pt,
-             id: ht
-           } = this.ready[Rt];
-           pt.kind === kt.Glb && pt.word === tt && (this.ready.splice(Rt, 1), null !== ht && (this.answered.delete(ht), this.release(ht)), Lt.push(pt))
-         }
-         this.loadAgain(Lt)
-       }
-       onEvent(tt) {
- ... (16 more removed lines; see GitHub link above)
+         return this.raiseCounter(null !== (xr = this.getStoredCounterSet(rr, Wr, "sum")) && void 0 !== xr ? xr : this.getStoredCounterSet(rr, Wr, "max"), rr, Wr, or, mr)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L203-L220` → after: `L163-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L163-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/313.js#L163-L167) · [Before (L203-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/313.js#L203-L220)

```diff
-       reload(tt, pt) {
-         const ht = ht => tt.includes(ht.kind) && (void 0 === pt || pt(ht)),
-           Lt = new Map;
-         for (const Rt of this.answered.values()) ht(Rt) && Lt.set(it(Rt), Rt);
-         for (const [Rt, {
-             key: At
-           }] of this.loading) ht(At) && Lt.set(Rt, At);
-         this.loadAgain(Lt.values())
-       }
-       loadAgain(tt) {
-         for (const pt of tt) this.loading.delete(it(pt)), this.want(pt)
-       }
-       drain(tt) {
-         if (null !== tt)
-           for (; this.ready.length > 0;) {
-             if (!tt(bt, 0, this.ready[0].record)) return;
- ... (2 more removed lines; see GitHub link above)
+       raiseCounter(rr, Wr, or, xr, Vr) {
+         var Zr;
+         if (!rr || !(Number.isSafeInteger(xr) && xr >= 0)) return console.warn(`Ignored achievement counter ${Wr}/${or} raised to ${xr}`), [];
+         const dr = (0, mr.f)(Wr, or);
+         return xr <= (null !== (Zr = this.record.counters[dr]) && void 0 !== Zr ? Zr : 0) ? [] : (this.record.counters[dr] = xr, this.unlockReachedTargets(rr, or, Vr))
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L222-L225` → after: `L169-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L169-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/313.js#L169-L170) · [Before (L222-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/313.js#L222-L225)

```diff
-       dispose() {
-         this.Wr = !0, this.loading.clear(), this.ready.length = 0;
-         for (const tt of this.answered.keys()) this.release(tt);
-         this.answered.clear()
+       unlock(rr, Wr, or) {
+         return this.unlockWithoutMeta(rr, Wr, or) ? [(0, mr.f)(rr, Wr), ...this.evaluateDerivedUnlocks(or)] : []
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L227-L247` → after: `L172-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L172-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/313.js#L172-L201) · [Before (L227-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/313.js#L227-L247)

```diff
-       want(tt) {
-         const pt = it(tt);
-         if (this.loading.has(pt)) return;
-         const ht = {
-           key: tt
-         };
-         this.loading.set(pt, ht), this.loadKey(tt).then((Lt => {
-           this.Wr || this.loading.get(pt) !== ht ? this.release(Lt.id) : (this.loading.delete(pt), this.answered.set(Lt.id, tt), this.ready.push({
-             record: ot(tt, Tt, Lt),
-             key: tt,
-             id: Lt.id
-           }))
-         }), (Lt => {
-           if (this.Wr || this.loading.get(pt) !== ht) return;
-           this.loading.delete(pt), this.onFailure({
-             key: tt,
- ... (5 more removed lines; see GitHub link above)
+       unlockWithoutMeta(rr, Wr, or) {
+         const Vr = (0, mr.f)(rr, Wr),
+           Zr = this.wn.getDefinition(Vr);
+         return !Zr || Zr.progress || (0, xr.ob)(Zr, 1e3 * or) ? (console.warn(`Ignored direct unlock of achievement ${Vr}`), !1) : !(this.isUnlocked(Vr) || !this.isScopeUnlockable(rr)) && (this.record.unlocks[Vr] = or, !0)
+       }
+       takeUnannouncedOutOfGame() {
+         const {
+           announcedOutOfGame: rr
+         } = this.record, Wr = nr.i.filter((Wr => this.isUnlocked(Wr) && !rr.includes(Wr)));
+         return this.record.announcedOutOfGame = (0, Zr.o)([...rr, ...Wr]), Wr
+       }
+       markModePlayed(rr, Wr) {
+         const or = this.wn.getModeKey(rr);
+         return !this.record.modesPlayed.includes(or) && this.record.modesPlayed.length < Zr.b && this.record.modesPlayed.push(or), this.evaluateDerivedUnlocks(Wr)
+       }
+       evaluateDerivedUnlocks(rr) {
+ ... (14 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L249-L250` → after: `L203-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L203-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/313.js#L203-L205) · [Before (L249-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/313.js#L249-L250)

```diff
-             id: null
-           })
+             unlockedAt: this.record.unlocks[rr],
+             xp: Wr ? (0, xr.ib)(Wr) : 0
+           }
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L253-L279` → after: `L208-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L208-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/313.js#L208-L234) · [Before (L253-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/313.js#L253-L279)

```diff
-       async loadKey(tt) {
-         switch (tt.kind) {
-           case kt.Glb:
-             return this.load(await this.glbImage(tt), "none");
-           case kt.LifeformAtlas:
-             return this.load(qt(await this.sources.lifeformAtlasUrl(tt.word), tt), "none", !0);
-           case kt.ArmourAtlas:
-             return this.load(qt(await this.sources.armourAtlasUrl(), tt), "none");
-           case kt.Cape:
-             return this.load(qt(await this.sources.capeUrl(tt.word), tt), "none");
-           case kt.AttachmentImage:
-             return this.load(qt(await this.sources.attachmentImageUrl(tt.word), tt), "none");
-           case kt.GroupAtlas:
-             return this.load(qt(await this.sources.groupAtlasUrl(tt.word), tt), "none");
-           case kt.BlockImage:
-             return this.load(qt(await this.sources.blockImageUrl(tt.word), tt), "none");
- ... (11 more removed lines; see GitHub link above)
+       claimWithoutMeta(rr, Wr) {
+         const or = (0, mr.k)(rr);
+         return !!(or && this.isClaimable(rr) && this.isScopeUnlockable(or.scope)) && (this.record.claims[rr] = Wr, !0)
+       }
+       getClaimSteps(rr) {
+         const Wr = rr.map((rr => {
+           const Wr = this.wn.getDefinition(rr);
+           return Wr ? (0, xr.ib)(Wr) : 0
+         }));
+         let or = this.getXp();
+         for (const xr of Wr) or -= xr;
+         let mr = (0, gr.g)(or).level;
+         return rr.map(((rr, xr) => {
+           or += Wr[xr];
+           const Vr = (0, gr.g)(or).level,
+             Zr = {
+ ... (11 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L281` → after: `L236-L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L236-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/313.js#L236-L244) · [Before (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/313.js#L281)

```diff
-       async glbImage(tt) {
+       unlockStoredTargets(rr, Wr) {
+         const or = this.wn.getAchievementSet(rr);
+         return or ? Object.keys(or.counters).flatMap((rr => "derived" === (0, xr.H)(or, rr) ? [] : this.unlockReachedTargets(or, rr, Wr))) : []
+       }
+       getStoredCounterSet(rr, Wr, or) {
+         const mr = this.wn.getAchievementSet(rr);
+         return mr && Object.hasOwn(mr.counters, Wr) && (0, xr.H)(mr, Wr) === or ? mr : null
+       }
+       addToSum(rr, Wr, or) {
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L283-L294` → after: `L246-L261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L246-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/313.js#L246-L261) · [Before (L283-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/313.js#L283-L294)

```diff
-         let ht = this.glbImages.get(tt.word);
-         if (void 0 === ht) {
-           const pt = this.glbTakenCount.get(tt.word),
-             Lt = qt(await this.sources.glbUrl(tt.word), tt);
-           try {
-             ht = Bt(await this.fetchFile(Lt))
-           } catch (Rt) {
-             throw new At.e("fetch", Lt, {
-               cause: Rt
-             })
-           }
-           this.glbTakenCount.get(tt.word) === pt && this.glbImages.set(tt.word, ht)
+         const Vr = this.getStoredCounterSet(rr, Wr, "sum");
+         if (!Vr || !(Number.isSafeInteger(or) && or > 0)) return console.warn(`Ignored achievement increment of ${rr}/${Wr} by ${or}`), null;
+         const Zr = (0, mr.f)(rr, Wr);
+         return this.record.counters[Zr] = (null !== (xr = this.record.counters[Zr]) && void 0 !== xr ? xr : 0) + or, Vr
+       }
+       unlockReachedTargets(rr, Wr, or) {
+         const xr = this.unlockTargetsAt(rr, Wr, this.record.counters[(0, mr.f)(rr.scope, Wr)], or);
+         return xr.length > 0 ? [...xr, ...this.evaluateDerivedUnlocks(or)] : []
+       }
+       unlockTargetsAt(rr, Wr, or, Vr) {
+         const Zr = [];
+         if (!this.isScopeUnlockable(rr.scope)) return Zr;
+         for (const dr of (0, xr.T)(rr, Wr)) {
+           const Wr = (0, mr.f)(rr.scope, dr),
+             Rr = rr.achievements[dr];
+           !(0, xr.ob)(Rr, 1e3 * Vr) && !this.isUnlocked(Wr) && or >= Rr.progress.target && (this.record.unlocks[Wr] = Vr, this.record.showcase = (0, Xr.e)(this.wn, Wr, this.record.showcase), Zr.push(Wr))
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L305-L362` → after: `L269-L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L269-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/313.js#L269-L309) · [Before (L305-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/313.js#L305-L362)

```diff
-       let {
-         kind: pt,
-         index: ht,
-         word: Lt
-       } = tt;
-       return `${pt}:${ht}:${Lt}`
-     }
- 
-     function qt(tt, pt) {
-       if (null === tt) throw new At.e("fetch", `no URL for image ${it(pt)}`, {
-         cause: null
-       });
-       return tt
-     }
- 
-     function ot(tt, pt, ht) {
- ... (42 more removed lines; see GitHub link above)
+       let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Vr.h;
+       const or = {
+           ...(0, Zr.i)(),
+           unlocks: {
+             ...rr.unlocks
+           },
+           claims: {
+             ...rr.claims
+           },
+           counters: {
+             ...rr.counters
+           }
+         },
+         mr = (0, dr.c)(Wr, rr.releasedScopes),
+         xr = new Sr(or, Wr, void 0, mr),
+         Rr = {
+ ... (25 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L365-L370` → after: `L312-L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L312-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/313.js#L312-L315) · [Before (L365-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/313.js#L365-L370)

```diff
-   45628: (tt, pt, ht) => {
-     ht.d(pt, {
-       b: () => kt,
-       c: () => At,
-       g: () => mt,
-       i: () => bt
+   42313: (rr, Wr, or) => {
+     or.r(Wr), or.d(Wr, {
+       AchievementClientState: () => zr,
+       achievementClientState: () => Kr
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L372-L374` → after: `L317-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L317-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/313.js#L317-L330) · [Before (L372-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/313.js#L372-L374)

```diff
-     var Lt = ht(45616),
-       Rt = ht(40156);
-     const At = new class {
+     var mr = or(128),
+       xr = or(25),
+       Vr = or(40019),
+       Zr = or(40646),
+       dr = or(40032),
+       Rr = or(4122),
+       gr = or(42338),
+       Xr = or(42329),
+       nr = or(42317),
+       Sr = or(42320),
+       Er = or(2321),
+       Br = or(1587),
+       Nr = or(1597);
+     class Ur {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L376` → after: `L332-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L332-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/313.js#L332-L341) · [Before (L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/313.js#L376)

```diff
-         this.page = null, this.session = void 0, this.follower = null, this.isWanted = !1, this.listeners = new Set, this.pageListeners = new Set, this.wantedListeners = new Set
+         this.listeners = new Set, this.held = []
+       }
+       subscribe(rr) {
+         return this.listeners.add(rr), this.held.length > 0 && queueMicrotask((() => {
+           const rr = this.held;
+           this.held = [];
+           for (const Wr of rr) this.tell(Wr)
+         })), () => {
+           this.listeners.delete(rr)
+         }
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L378-L379` → after: `L343-L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L343-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/313.js#L343-L344) · [Before (L378-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/313.js#L378-L379)

```diff
-       get current() {
-         return void 0 === this.session ? this.page : this.session
+       emit(rr) {
+         0 === this.listeners.size ? this.held.push(rr) : this.tell(rr)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L381-L384` → after: `L346-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L346-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/313.js#L346-L350) · [Before (L381-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/313.js#L381-L384)

```diff
-       setPageFiles(tt) {
-         this.change((() => {
-           this.page = tt
-         }))
+       dropHeld() {
+         this.held = []
+       }
+       tell(rr) {
+         for (const Wr of this.listeners) Wr(rr)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L386-L391` → after: `L352-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L352-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/313.js#L352-L356) · [Before (L386-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/313.js#L386-L391)

```diff
-       setSessionFiles(tt) {
-         const pt = void 0 !== this.session && void 0 === tt;
-         if (this.change((() => {
-             this.session = tt
-           })), pt)
-           for (const ht of [...this.pageListeners]) ht()
+     }
+     class zr {
+       constructor(rr) {
+         let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Vr.h;
+         this.sender = rr, this.wn = Wr, this.snapshot = void 0, this.listeners = new Set, this.unlocks = new Ur, this.backfills = new Ur, this.claimed = new Ur, this.announced = new Set, this.snapshot = this.buildSnapshot(Dr())
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L393-L394` → after: `L358-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L358-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/313.js#L358-L359) · [Before (L393-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/313.js#L393-L394)

```diff
-       showsPage() {
-         return void 0 === this.session
+       getSnapshot() {
+         return this.snapshot
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L396-L398` → after: `L361-L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L361-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/313.js#L361-L363) · [Before (L396-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/313.js#L396-L398)

```diff
-       onPageShown(tt) {
-         return this.pageListeners.add(tt), () => {
-           this.pageListeners.delete(tt)
+       subscribe(rr) {
+         return this.listeners.add(rr), () => {
+           this.listeners.delete(rr)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L401-L402` → after: `L366-L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L366-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/313.js#L366-L377) · [Before (L401-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/313.js#L401-L402)

```diff
-       setFollower(tt) {
-         this.follower = tt, this.startFollower()
+       onUnlock(rr) {
+         return this.unlocks.subscribe(rr)
+       }
+       onBackfill(rr) {
+         return this.backfills.subscribe(rr)
+       }
+       onClaimed(rr) {
+         return this.claimed.subscribe(rr)
+       }
+       setRequestSender(rr) {
+         const Wr = this.sender;
+         return this.sender = rr, Wr
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L404-L407` → after: `L379-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L379-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/313.js#L379-L381) · [Before (L404-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/313.js#L404-L407)

```diff
-       wanted() {
-         this.isWanted = !0;
-         for (const tt of [...this.wantedListeners]) tt();
-         this.startFollower()
+       applyServerMessage(rr) {
+         const Wr = (0, Zr.k)(rr);
+         Wr && this.apply(Wr)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L409-L411` → after: `L383-L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L383-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/313.js#L383-L401) · [Before (L409-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/313.js#L409-L411)

```diff
-       onWanted(tt) {
-         return this.wantedListeners.add(tt), () => {
-           this.wantedListeners.delete(tt)
+       setShowcase(rr) {
+         return rr.length <= dr.f && new Set(rr).size === rr.length && rr.every((rr => Object.hasOwn(this.snapshot.unlocks, rr) && null !== this.snapshot.shown.getDefinition(rr))) && this.sendShown({
+           achKind: "setShowcase",
+           achKeys: [...rr]
+         }, {
+           ...this.snapshot,
+           showcase: [...rr]
+         })
+       }
+       claim(rr) {
+         const Wr = [...new Set(rr)].filter((rr => this.snapshot.claimable.includes(rr)));
+         let or = !1;
+         for (let mr = 0; mr < Wr.length; mr += Zr.e) {
+           const rr = Wr.slice(mr, mr + Zr.e);
+           if (!this.sendShown({
+               achKind: "claim",
+ ... (3 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L414-L416` → after: `L405-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L405-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/313.js#L405-L447) · [Before (L414-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/313.js#L414-L416)

```diff
-       onChange(tt) {
-         return this.listeners.add(tt), () => {
-           this.listeners.delete(tt)
+       claimAll(rr) {
+         const Wr = this.snapshot.claimable.filter((Wr => {
+           var or;
+           return null === rr || (null === (or = (0, Rr.k)(Wr)) || void 0 === or ? void 0 : or.scope) === rr
+         }));
+         return Wr.length > 0 && this.sendShown({
+           achKind: "claimAll",
+           achScope: rr
+         }, this.withClaimed(Wr))
+       }
+       sendShown(rr, Wr) {
+         const or = this.snapshot;
+         return this.snapshot = Wr, this.notify(), !!this.sender.send(rr) || (this.snapshot === Wr && (this.snapshot = or, this.notify()), !1)
+       }
+       apply(rr) {
+         switch (rr.achKind) {
+ ... (27 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L419-L423` → after: `L450-L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L450-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/313.js#L450-L461) · [Before (L419-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/313.js#L419-L423)

```diff
-       startFollower() {
-         const tt = this.follower;
-         this.isWanted && null !== tt && (this.follower = null, tt((() => {
-           this.follower = tt
-         })))
+       applyShown(rr) {
+         const Wr = !rr;
+         if (Wr !== (!0 === this.snapshot.hidden) || this.snapshot.hasRecord) {
+           if (this.announced.clear(), Wr)
+             for (const rr of [this.unlocks, this.backfills, this.claimed]) rr.dropHeld();
+           this.snapshot = this.buildSnapshot({
+             ...Dr(),
+             ...Wr ? {
+               hidden: !0
+             } : {}
+           }), this.notify()
+         }
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L425-L428` → after: `L463-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L463-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/313.js#L463-L511) · [Before (L425-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/313.js#L425-L428)

```diff
-       change(tt) {
-         const pt = this.current;
-         if (tt(), this.current !== pt)
-           for (const ht of this.listeners) ht()
+       applySnapshot(rr) {
+         var Wr;
+         const or = rr.achCreatorSet;
+         for (const mr of this.announced) Object.hasOwn(rr.achUnlocks, mr) || this.announced.delete(mr);
+         this.snapshot = this.buildSnapshot({
+           hasRecord: !0,
+           releasedScopes: null !== (Wr = rr.achReleasedScopes) && void 0 !== Wr ? Wr : [],
+           scopes: rr.achScopes,
+           rewardScopes: rr.achRewardScopes,
+           unlocks: pr(rr.achUnlocks),
+           claims: pr(rr.achClaims),
+           counters: pr(rr.achCounters),
+           companions: pr(rr.achCompanions),
+           showcase: rr.achShowcase,
+           creatorGames: rr.achCreatorGames.map((rr => {
+             let {
+ ... (33 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L430-L448` → after: `L513-L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L513-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/313.js#L513-L541) · [Before (L430-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/313.js#L430-L448)

```diff
-     };
- 
-     function bt(tt, pt) {
-       return {
-         ...tt,
-         armourAtlasUrl: () => {
-           var ht, Lt;
-           return null !== (ht = null === (Lt = pt()) || void 0 === Lt ? void 0 : Lt.armourAtlasUrl()) && void 0 !== ht ? ht : tt.armourAtlasUrl()
-         },
-         lifeformAtlasUrl: ht => Gt(pt(), (tt => tt.LIFEFORM_ATLAS_PATHS[ht]), (() => tt.lifeformAtlasUrl(ht))),
-         groupAtlasUrl: ht => Gt(pt(), (tt => tt.GROUP_ATLAS_PATHS[ht]), (() => tt.groupAtlasUrl(ht))),
-         particleItemUrl: Lt => et(pt(), (async () => {
-           const tt = await ht.e(49).then((() => ht(58824))).catch((() => null));
-           return (null === tt || void 0 === tt ? void 0 : tt.particleItemSprite(Lt)) || null
-         }), (() => tt.particleItemUrl(Lt))),
-         blockImageUrl: ht => et(pt(), (async () => {
- ... (3 more removed lines; see GitHub link above)
+       applyUnlock(rr) {
+         const {
+           achKey: Wr
+         } = rr;
+         if (this.announced.has(Wr)) return;
+         this.announced.add(Wr);
+         const or = {
+             ...this.snapshot.unlocks,
+             [Wr]: rr.achUnlockedAt
+           },
+           mr = (0, gr.e)(this.wn, Wr, this.snapshot.showcase),
+           xr = this.withCreatorGameFirst(Wr, rr.achUnlockedAt),
+           Vr = rr.achWith,
+           Zr = null === Vr ? this.snapshot.companions : {
+             ...this.snapshot.companions,
+             [Wr]: Vr
+ ... (13 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L450-L457` → after: `L543-L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L543-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/313.js#L543-L558) · [Before (L450-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/313.js#L450-L457)

```diff
-     }
- 
-     function Ut() {
-       return (0, Rt.n)().catch((() => null))
-     }
- 
-     function Gt(tt, pt, ht) {
-       return et(tt, (async () => {
+       markClaimed(rr) {
+         const Wr = this.withClaimed(rr);
+         Wr !== this.snapshot && (this.snapshot = Wr, this.notify())
+       }
+       withClaimed(rr) {
+         const Wr = rr.filter((rr => !Object.hasOwn(this.snapshot.claims, rr)));
+         if (0 === Wr.length) return this.snapshot;
+         const or = Math.floor(Date.now() / 1e3),
+           mr = pr(this.snapshot.claims);
+         for (const xr of Wr) mr[xr] = or;
+         return this.buildSnapshot({
+           ...this.snapshot,
+           claims: mr
+         })
+       }
+       withCreatorGameFirst(rr, Wr) {
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L459-L469` → after: `L560-L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L560-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/313.js#L560-L576) · [Before (L459-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/313.js#L459-L469)

```diff
-         const ht = await Ut(),
-           Lt = null === ht ? null : pt(ht),
-           Rt = null !== (tt = null === Lt || void 0 === Lt ? void 0 : Lt.slice(Lt.lastIndexOf("/") + 1)) && void 0 !== tt ? tt : null;
-         return "Player_Atlas" === Rt ? null : Rt
-       }), ht)
-     }
-     async function et(tt, pt, ht) {
-       if (null !== tt) {
-         const ht = await pt(),
-           Lt = null === ht ? null : tt.textureUrl(ht);
-         if (null !== Lt) return Lt
+         const {
+           creatorGames: mr,
+           creatorSet: xr
+         } = this.snapshot, Vr = null === (or = (0, Rr.k)(rr)) || void 0 === or ? void 0 : or.scope;
+         if (!xr || Vr !== xr.game.scope) return mr;
+         const Zr = mr.filter((rr => rr.scope !== Vr));
+         return [{
+           scope: Vr,
+           name: xr.game.name,
+           playedAt: Wr
+         }, ...Zr].slice(0, dr.l)
+       }
+       buildSnapshot(rr) {
+         return (0, Sr.e)(rr, this.wn)
+       }
+       notify() {
+ ... (1 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L505-L511` → after: `L581-L593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L581-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/313.js#L581-L593) · [Before (L505-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/313.js#L505-L511)

```diff
-       return new Promise((() => {}))
-     }
- 
-     function bt(tt) {
-       Gt((() => {
-         window.location.replace(tt(window.location.href))
-       }))
+       return {
+         hasRecord: !1,
+         releasedScopes: Xr.c.releasedSets,
+         scopes: [],
+         rewardScopes: [],
+         unlocks: (0, mr.j)(),
+         claims: (0, mr.j)(),
+         counters: (0, mr.j)(),
+         showcase: [],
+         creatorGames: [],
+         creatorSet: null,
+         companions: (0, mr.j)()
+       }
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L515-L522` → after: `L597-L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L597-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/313.js#L597-L599) · [Before (L515-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/313.js#L515-L522)

```diff
-       Promise.resolve().then((() => ht(111))).then((pt => {
-         let {
-           currentUrl: ht
-         } = pt;
-         bt((() => ht.mergeSearchParamsInto(tt)))
-       }), (() => {
-         bt((() => tt))
-       }))
+       const Wr = (0, mr.j)();
+       for (const or in rr) Wr[or] = rr[or];
+       return Wr
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L524-L529` → after: `L601-L609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L601-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/313.js#L601-L609) · [Before (L524-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/313.js#L524-L529)

```diff
- 
-     function Gt(tt) {
-       null !== window.onbeforeunload ? Promise.resolve().then((() => ht(2169))).then((pt => {
-         let {
-           prepareForUnloadWithoutConfirmation: ht
-         } = pt;
+     const Kr = new zr(new class {
+       constructor() {
+         this.sentAtMs = [], this.queued = [], this.queuedFor = null, this.timer = null, Nr.e.subscribe("connectedGameChanged", (() => {
+           (0, Br.c)().websocketUrl !== this.queuedFor && this.dropQueued()
+         }))
+       }
+       send(rr) {
+         if (null === (0, Br.c)().websocketUrl) return !1;
+         0 === this.queued.length && (this.queuedFor = (0, Br.c)().websocketUrl), this.queued.push(rr);
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L531` → after: `L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/313.js#L611) · [Before (L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/313.js#L531)

```diff
-           ht()
+           this.flush()
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L533` → after: `L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/313.js#L613) · [Before (L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/313.js#L533)

```diff
-           console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", Lt), window.onbeforeunload = null
+           return this.dropQueued(), console.warn("Dropped achievement requests made outside a game", Wr), !1
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L535-L539` → after: `L615-L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L615-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/313.js#L615-L636) · [Before (L535-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/313.js#L535-L539)

```diff
-         tt()
-       }), (() => {
-         window.onbeforeunload = null, tt()
-       })) : tt()
-     }
+         return !0
+       }
+       dropQueued() {
+         this.queued.length = 0, null !== this.timer && (clearTimeout(this.timer), this.timer = null)
+       }
+       flush() {
+         const rr = Date.now();
+         for (; this.sentAtMs.length > 0 && rr - this.sentAtMs[0] >= 1e4;) this.sentAtMs.shift();
+         for (; this.queued.length > 0 && this.sentAtMs.length < 9;) {
+           const Wr = this.queued.shift();
+           Er.gameBridge.send("achievementRequest", Wr), this.sentAtMs.push(rr)
+         }
+         this.queued.length > 0 && null === this.timer && (this.timer = setTimeout((() => {
+           this.timer = null;
+           try {
+             this.flush()
+ ... (6 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L541` → after: `L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/313.js#L638) · [Before (L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/313.js#L541)

```diff
-   45518: (tt, pt, ht) => {
+   42329: (rr, Wr, or) => {
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L546-L608` → after: `L644-L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L644-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/313.js#L644-L647) · [Before (L546-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/313.js#L546-L608)

```diff
-     var Lt = ht(39718),
-       Rt = ht(45494),
-       At = ht(6240),
-       bt = ht(969),
-       Ut = ht(39987),
-       Gt = ht(45524);
-     async function et(tt, pt) {
-       return await Promise.all([(0, At.g)(void 0, !0), (0, bt.j)()]), (0, Gt.e)(), (0, Lt.n)(tt, Rt.f, {
-         ...pt,
-         memoryMaximumBytes: (0, Ut.p)()
-       })
-     }
-     async function kt() {
-       return await (0, At.g)(void 0, !0), (0, Lt.q)((0, Ut.p)())
-     }
-   },
- ... (47 more removed lines; see GitHub link above)
+     var mr = or(40021),
+       xr = or(4133),
+       Vr = or(4122),
+       Zr = or(4129);
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L611-L626` → after: `L650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/313.js#L650) · [Before (L611-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/313.js#L611-L626)

```diff
-       const pt = (0, bt.n)(),
-         [ht, Lt] = qt().size(pt);
-       return (0, bt.i)(ht, Lt, pt, tt.n)
-     }
- 
-     function It(tt) {
-       var pt, ht, Lt, Rt;
-       const At = (0, bt.n)(),
-         [Gt, et] = qt().size(At);
-       if (Gt <= 0 || et <= 0) return null;
-       const kt = (0, bt.i)(Gt, et, At, Tt().n);
-       return (0, bt.h)(tt, kt), tt.style.left = `${null!==(pt=null===(ht=Kt)||void 0===ht?void 0:ht.rect.left)&&void 0!==pt?pt:0}px`, tt.style.top = `${null!==(Lt=null===(Rt=Kt)||void 0===Rt?void 0:Rt.rect.top)&&void 0!==Lt?Lt:0}px`, (0, Ut.Y)(tt.style, Kt), kt
-     }
- 
-     function Qt(tt) {
-       Kt = tt, qt(), (0, Ut.P)(rt.style, tt, ""), it()
+       return (0, xr.g)() || mr.f.includes(rr)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L630` → after: `L654-L655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L654-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/313.js#L654-L655) · [Before (L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/313.js#L630)

```diff
-       tt.style.imageRendering = (0, bt.O)(pt.pixelated)
+       let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "achievement";
+       return (0, xr.g)() || (0, mr.c)(rr, Wr, or)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L634-L641` → after: `L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/313.js#L659) · [Before (L634-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/313.js#L634-L641)

```diff
-       const ht = (0, At.o)("appManagerUpdated|clientEscMenuOptions", (() => {
-           Yt(tt, Tt()), pt()
-         })),
-         Lt = (0, Gt.G)(pt),
-         Rt = (0, et.l)(pt);
-       return qt(), ft.add(pt), () => {
-         ht(), Lt(), Rt(), ft.delete(pt)
-       }
+       return Wr === Zr.lb || (0, Vr.j)(Wr) || ("all" === rr || rr.includes(Wr)) && dr(Wr)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L644-L695` → after: `L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/313.js#L672) · [Before (L644-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/313.js#L644-L695)

```diff
-   45635: (tt, pt, ht) => {
-     ht.d(pt, {
-       d: () => At
-     });
-     var Lt = ht(45643),
-       Rt = ht(45628);
-     const At = new class {
-       constructor(tt) {
-         this.pack = tt, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, tt.onWanted((() => {
-           this.release()
-         }))
-       }
-       setGame(tt) {
-         if (void 0 === tt && null !== this.hold) return void(this.endedWhileHeld = !0);
-         this.hold = null, this.endedWhileHeld = !1;
-         const pt = this.inGame();
- ... (36 more removed lines; see GitHub link above)
+   42324: (rr, Wr, or) => {
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L697-L704` → after: `L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/313.js#L674) · [Before (L697-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/313.js#L697-L704)

```diff
-       e: () => Ut,
-       i: () => It,
-       m: () => Gt,
-       p: () => Mt,
-       s: () => mt,
-       u: () => Dt,
-       v: () => jt,
-       w: () => lt
+       c: () => Nr
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L706-L730` → after: `L676-L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L676-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/313.js#L676-L680) · [Before (L706-L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/313.js#L706-L730)

```diff
-     var Lt = ht(3050);
-     const Rt = 8388608,
-       At = 1e3,
-       bt = 3e4;
-     class Ut extends Error {
-       constructor(tt, pt, ht) {
-         super(`${"fetch"===tt?"fetching":"decoding"} ${pt} failed`, ht), this.stage = tt, this.source = pt, this.name = "ShellImageError"
-       }
-     }
-     async function Gt(tt) {
-       let pt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Lt.J,
-         ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
-       return Tt(await et(tt, pt), "string" === typeof tt ? tt : null, ht)
-     }
-     async function et(tt, pt) {
-       if ("string" !== typeof tt) return tt;
- ... (9 more removed lines; see GitHub link above)
+     var mr = or(128),
+       xr = or(42329),
+       Vr = or(4122),
+       Zr = or(40019),
+       dr = or(4129);
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L733-L767` → after: `L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/313.js#L683) · [Before (L733-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/313.js#L733-L767)

```diff
-       kt = tt
-     }
-     async function Tt(tt, pt, ht) {
-       const Lt = kt,
-         Rt = null === Lt ? 0 : performance.now();
-       let At, bt = 0;
-       try {
-         const pt = new Blob([tt.slice()], {
-             type: "image/png"
-           }),
-           Rt = createImageBitmap(pt, {
-             premultiplyAlpha: "none",
-             colorSpaceConversion: "none",
-             imageOrientation: ht
-           });
-         bt = null === Lt ? 0 : performance.now(), At = await Rt
- ... (19 more removed lines; see GitHub link above)
+       return (0, dr.jb)(rr, Number.POSITIVE_INFINITY)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L778-L783` → after: `L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/313.js#L687) · [Before (L778-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/313.js#L778-L783)

```diff
-       var pt;
-       if (Ot = tt, null !== tt) {
-         null === (pt = tt.eUt) || void 0 === pt || pt.call(tt, Bt);
-         for (const [pt, ht] of rt) Qt(tt, pt, ht);
-         rt.clear()
-       }
+       return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Rr(rr)).reduce(((Wr, or) => Wr + (0, dr.ib)(rr.achievements[or])), 0)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L787-L802` → after: `L691-L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L691-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/313.js#L691-L694) · [Before (L787-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/313.js#L787-L802)

```diff
-       Kt.has(pt) && void 0 !== tt.OUt ? tt.OUt(pt, ht) : tt.kUt(pt, ht)
-     }
- 
-     function Yt(tt, pt) {
-       Ot ? Qt(Ot, tt, pt) : rt.set(tt, pt)
-     }
- 
-     function Bt(tt) {
-       const pt = Kt.get(tt);
-       void 0 === pt || pt.decoding || (pt.decoding = !0, Tt(pt.bytes, pt.url, pt.orientation).then((ht => {
-         pt.decoding = !1, Kt.get(tt) === pt ? (pt.failures = 0, Yt(tt, ht)) : ht.close()
-       }), (ht => {
-         pt.decoding = !1, pt.failures++, 1 === pt.failures && console.warn(`shellImages: decoding image ${tt} again failed; trying again until it decodes`, ht), setTimeout((() => {
-           Bt(tt)
-         }), Math.min(At * 2 ** (pt.failures - 1), bt))
-       })))
+       return Rr(rr).filter((mr => {
+         const xr = rr.achievements[mr].progress;
+         return (null === xr || void 0 === xr ? void 0 : xr.counter) === Wr && xr.target > or
+       }))
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L806-L807` → after: `L698-L704`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L698-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/313.js#L698-L704) · [Before (L806-L807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/313.js#L806-L807)

```diff
-       const pt = ft++;
-       return Yt(pt, tt), pt
+       const Wr = Wr => (0, xr.d)(rr.scope, Wr),
+         or = Wr => (0, xr.d)(rr.scope, Wr, "counter");
+       return Object.keys(rr.achievements).every(Wr) && Object.keys(rr.counters).every(or) ? rr : {
+         ...rr,
+         achievements: (0, mr.k)(rr.achievements, Wr),
+         counters: (0, mr.k)(rr.counters, or)
+       }
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L809-L827` → after: `L706-L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L706-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/313.js#L706-L735) · [Before (L809-L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/313.js#L809-L827)

```diff
-     async function Mt(tt, pt) {
-       let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Lt.J,
-         Rt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
-         At = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-       if (At && "string" === typeof pt && function() {
-           if (null === ot) {
-             if ("undefined" === typeof window) return !1;
-             let tt = new URLSearchParams(window.location.search).get("labAtlasReuse");
-             if (null === tt) try {
-               tt = window.localStorage.getItem("labAtlasReuse")
-             } catch {}
-             ot = "off" !== tt
-           }
-           return ot
-         }()) {
-         const Lt = function(tt, pt, ht, Lt) {
- ... (3 more removed lines; see GitHub link above)
+     class Sr {
+       constructor(rr, Wr) {
+         this.shown = void 0, this.scopes = void 0, this.isScopeShown = rr => (0, Vr.j)(rr) || null !== this.shown.getAchievementSet(rr), this.isKeyShown = rr => {
+           var Wr;
+           const or = null === (Wr = (0, Vr.k)(rr)) || void 0 === Wr ? void 0 : Wr.scope;
+           return void 0 !== or && ((0, Vr.j)(or) || null !== this.shown.getDefinition(rr))
+         }, this.isCounterShown = rr => {
+           const Wr = (0, Vr.k)(rr);
+           if (!Wr) return !1;
+           if ((0, Vr.j)(Wr.scope)) return !0;
+           const or = this.shown.getAchievementSet(Wr.scope);
+           return null !== or && Object.hasOwn(or.counters, Wr.name)
+         };
+         const or = rr.sets.filter((or => or !== rr.globalSet && (0, xr.f)(Wr, or.scope))).map(nr),
+           mr = function(rr, Wr) {
+             const or = Wr.reduce(((rr, Wr) => rr + Rr(Wr).length), 0),
+ ... (14 more added lines; see GitHub link above)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L829-L831` → after: `L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/313.js#L737) · [Before (L829-L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/313.js#L829-L831)

```diff
-               key: Rt,
-               holders: new Set([Lt]),
-               loaded: Ct(tt, pt, ht, !0)
+               ...rr.achievements
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L833-L864` → after: `L739-L752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L739-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/313.js#L739-L752) · [Before (L833-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/313.js#L833-L864)

```diff
-             return it.set(Rt, At), At.loaded.then((tt => {
-               qt.set(tt.id, At)
-             }), (() => {
-               it.get(Rt) === At && it.delete(Rt)
-             })), At.loaded
-           }
-           if (At.holders.has(Lt)) return null;
-           return At.holders.add(Lt), At.loaded.catch((() => Ct(tt, pt, ht, !0)))
-         }(pt, ht, Rt, tt);
-         if (null !== Lt) return Lt
-       }
-       return Ct(pt, ht, Rt, At)
-     }
-     async function Ct(tt, pt, ht, Lt) {
-       const At = "string" === typeof tt ? tt : null,
-         bt = await et(tt, pt),
- ... (16 more removed lines; see GitHub link above)
+             for (const dr of xr) delete Er[dr];
+             return {
+               ...rr,
+               achievements: Er
+             }
+           }(nr(rr.globalSet), or),
+           Sr = [mr, ...or],
+           Er = Sr.length === rr.sets.length && Sr.every((Wr => rr.sets.includes(Wr)));
+         this.shown = Er ? rr : new Zr.d(Sr), this.scopes = Sr.map((rr => {
+           let {
+             scope: Wr
+           } = rr;
+           return Wr
+         }))
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L869-L870` → after: `L759-L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L759-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/313.js#L759-L763) · [Before (L869-L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/313.js#L869-L870)

```diff
-       const ht = qt.get(pt);
-       void 0 !== ht && (!ht.holders.delete(tt) || ht.holders.size > 0) || Xt(pt)
+       const or = "all" === Wr ? "*" : [...Wr].sort().join(",");
+       let mr = Er.get(rr);
+       mr || (mr = new Map, Er.set(rr, mr));
+       let xr = mr.get(or);
+       return xr || (mr.size >= Br && mr.clear(), xr = new Sr(rr, Wr), mr.set(or, xr)), xr
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L873-L875` → after: `L773-L778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L773-L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/313.js#L773-L778) · [Before (L873-L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/313.js#L873-L875)

```diff
-     function lt(tt) {
-       const pt = qt.get(tt);
-       void 0 !== pt && pt.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${tt} is shared: releaseHeldImage releases it once its last holder does`) : Xt(tt)
+     function Vr(rr, Wr) {
+       var or, Vr;
+       const Zr = (0, mr.k)(Wr),
+         dr = Zr && rr.getAchievementSet(Zr.scope),
+         Rr = null === (or = rr.getDefinition(Wr)) || void 0 === or || null === (Vr = or.progress) || void 0 === Vr ? void 0 : Vr.counter;
+       return dr && void 0 !== Rr ? (0, xr.bb)(dr, Rr).map((rr => (0, mr.f)(dr.scope, rr))) : []
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L878-L884` → after: `L781-L783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L781-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/313.js#L781-L783) · [Before (L878-L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/313.js#L878-L884)

```diff
-     function Xt(tt) {
-       var pt;
-       const ht = qt.get(tt);
-       void 0 !== ht && (qt.delete(tt), it.get(ht.key) === ht && it.delete(ht.key)), Kt.delete(tt);
-       const Lt = rt.get(tt);
-       if (Lt) return Lt.close(), void rt.delete(tt);
-       null === (pt = Ot) || void 0 === pt || pt.rUt(tt)
+     function Zr(rr, Wr, or) {
+       const mr = rr.indexOf(Wr);
+       return mr >= 0 && mr < rr.indexOf(or) ? or : Wr
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L886-L923` → after: `L785-L789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L785-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/313.js#L785-L789) · [Before (L886-L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/313.js#L886-L923)

```diff
-   },
-   45509: (tt, pt, ht) => {
-     tt.exports = ht.p + "static/media/bloxd_wasm_models_bg.547fdca1edfaa9779745.wasm"
-   },
-   45502: (tt, pt, ht) => {
-     tt.exports = ht.p + "static/media/bloxd_wasm_workers_bg.8ca00e8925505873701d.wasm"
-   },
-   42186: tt => {
-     tt.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v+LFy8yvH//noGXl/ccuq8A/vQKd00yOdIAAAAASUVORK5CYII="
-   },
-   42176: tt => {
-     tt.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAALUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMnBzczN8/PjxHLLPAORwCnfkvOdNAAAAAElFTkSuQmCC"
-   },
-   42192: tt => {
-     tt.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
-   },
- ... (22 more removed lines; see GitHub link above)
+ 
+     function dr(rr, Wr, or) {
+       const mr = Vr(rr, Wr),
+         xr = or.map((rr => Zr(mr, rr, Wr)));
+       return [...new Set(xr)]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/314.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/314.js` (86 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/314.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/314.js#L4)

```diff
-   42736: (tt, pt, ht) => {
+   42351: (rr, Wr, or) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L6-L12` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/314.js#L6) · [Before (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/314.js#L6-L12)

```diff
-       c: () => Gt,
-       f: () => bt,
-       g: () => Ut,
-       h: () => et,
-       j: () => mt,
-       m: () => Tt,
-       o: () => kt
+       e: () => lW
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L14-L20` → after: `L8-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L8-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/314.js#L8-L18) · [Before (L14-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/314.js#L14-L20)

```diff
-     const Lt = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
-       Rt = [0, 1, 2, 0, 2, 3],
-       At = [4, 5];
- 
-     function bt(tt, pt, ht, Lt, Rt) {
-       for (let bt = 0; bt < 6; bt++) At.includes(bt) === Rt && Ot(tt, pt, ht, Lt, bt)
-     }
+     var mr = or(68),
+       xr = or(1247),
+       Vr = or.n(xr),
+       Zr = or(40032),
+       dr = or(1329),
+       Rr = or(1644),
+       gr = or(6318),
+       Xr = or(42358),
+       nr = or(40013),
+       Sr = or(40026),
+       Er = or(1425);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L22-L23` → after: `L20-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L20-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/314.js#L20-L76) · [Before (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/314.js#L22-L23)

```diff
-     function Ut(tt, pt, ht, Lt) {
-       for (let Rt = 0; Rt < 6; Rt++) Ot(tt, pt, ht, Lt, Rt)
+     function Br(rr) {
+       let {
+         badge: Wr,
+         rarities: or,
+         picked: mr,
+         onPick: xr,
+         dragProps: Zr,
+         endsIn: Rr = null,
+         caption: gr = null
+       } = rr;
+       const {
+         t: Br,
+         selectedLanguage: Nr
+       } = (0, dr.v)(), {
+         face: Ur
+       } = Wr, zr = Wr.tiers.length > 1, Dr = or.get(Ur.key), pr = (0, Xr.m)(Wr), Kr = null !== pr, Lr = [(0, Sr.B)(Br, Ur), ...Dr ? [(0, Sr.n)(Br, Nr.code, Dr)] : [], ...Kr ? [Br("achievements:toClaimTag")] : [], ...Rr ? [(0, Sr.l)(Br, Nr.code, Rr)] : [], ...null !== gr ? [gr] :  … [truncated]
+ ... (41 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L26-L36` → after: `L86-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L86-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/314.js#L86-L87) · [Before (L26-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/314.js#L26-L36)

```diff
-     function Gt(tt, pt, ht, Lt, Rt) {
-       for (let At = 0; At < 3; At++) {
-         const [bt, Gt] = [(At + 1) % 3, (At + 2) % 3];
-         for (const et of [-1, 1])
-           for (const kt of [-1, 1]) {
-             const mt = [ht[0], ht[1], ht[2]];
-             mt[bt] += et * Lt[bt] / 2, mt[Gt] += kt * Lt[Gt] / 2;
-             const Tt = [Rt, Rt, Rt];
-             Tt[At] = Lt[At] + Rt, Ut(tt, pt, mt, Tt)
-           }
-       }
+     function lr(rr, Wr) {
+       return null !== Wr && rr.achName.toLowerCase() === Wr.toLowerCase()
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L39-L54` → after: `L95-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L95-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/314.js#L95-L121) · [Before (L39-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/314.js#L39-L54)

```diff
-     function et(tt, pt, ht, At, bt) {
-       for (let Ut = 0; Ut < 6; Ut++)
-         for (const Gt of [0, 1]) {
-           const [et, kt, mt] = [Gt + 2, Gt + 1, (Gt + 3) % 4], Tt = tt.length / 3;
-           for (const [pt, Rt] of [
-               [Gt, kt],
-               [et, kt],
-               [et, mt],
-               [Gt, mt]
-             ])
-             for (let Gt = 0; Gt < 3; Gt++) {
-               const et = Lt[3 * (4 * Ut + pt) + Gt],
-                 kt = Lt[3 * (4 * Ut + Rt) + Gt];
-               tt.push((et + (kt - et) * bt) * At / 2 + ht[Gt])
-             }
-           for (const tt of Rt) pt.push(Tt + tt)
+     function fr(rr) {
+       let {
+         friends: Wr,
+         achievementKey: or,
+         companion: xr
+       } = rr;
+       const {
+         t: Zr,
+         selectedLanguage: gr
+       } = (0, dr.v)(), {
+         userContext: Xr
+       } = (0, ar.d)(), [nr, Sr] = (0, mr.useState)(null), [Br, Nr] = (0, mr.useState)(null), Ur = (0, mr.useRef)(!0);
+       (0, mr.useEffect)((() => (Ur.current = !0, () => {
+         Ur.current = !1
+       })), []);
+       const zr = function(rr, Wr, or) {
+ ... (11 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L56-L83` → after: `L123-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L123-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/314.js#L123-L170) · [Before (L56-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/314.js#L56-L83)

```diff
-     }
- 
-     function kt(tt, pt, ht) {
-       const Lt = [pt[0] - tt[0], pt[1] - tt[1], pt[2] - tt[2]],
-         Rt = [(tt[0] + pt[0]) / 2, (tt[1] + pt[1]) / 2, (tt[2] + pt[2]) / 2],
-         At = [];
-       for (let bt = 0; bt < 3; bt++) {
-         const Ut = (bt + 1) % 3,
-           Gt = (bt + 2) % 3;
-         for (const et of [tt[Ut], pt[Ut]])
-           for (const kt of [tt[Gt], pt[Gt]]) {
-             const tt = [0, 0, 0],
-               pt = [ht, ht, ht];
-             tt[bt] = Rt[bt], pt[bt] = Lt[bt] + ht, tt[Ut] = et, tt[Gt] = kt, At.push([tt, pt])
-           }
-       }
- ... (12 more removed lines; see GitHub link above)
+       }(Wr, or, xr);
+       if (!zr) return null;
+       const Dr = (null === nr || void 0 === nr ? void 0 : nr.key) === or ? function(rr, Wr) {
+           return rr.filter((rr => !lr(rr, Wr)))
+         }(nr.friends, xr) : null,
+         pr = Dr && Dr.length > 0 ? Dr : null,
+         Qr = null !== pr && void 0 !== pr ? pr : zr.named,
+         Fr = pr ? 0 : zr.count - zr.named.length,
+         fr = pr ? pr.length : zr.count;
+       return (0, Er.jsxs)("div", {
+         className: "AchievementFriendsLine",
+         children: [(0, Er.jsxs)("span", {
+           className: "AchievementFriendsLineCount",
+           children: [(0, Er.jsx)(Rr.e, {
+             name: "user-group"
+           }), wr(Zr, fr.toLocaleString(gr.code), 1 === fr, zr.others)]
+ ... (32 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L87-L569` → after: `L174-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L174-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/314.js#L174-L178) · [Before (L87-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/314.js#L87-L569)

```diff
-       const Rt = [],
-         At = [];
-       for (const [bt, Gt, et, kt, mt, Tt] of pt) Ut(Rt, At, [kt + .5, mt + .5, Tt + .5], [bt, Gt, et]);
-       return tt.createGameMesh({
-         positions: Rt,
-         indices: At
-       }, ht, Lt)
-     }
- 
-     function Ot(tt, pt, ht, At, bt) {
-       let [Ut, Gt, et] = ht, [kt, mt, Tt] = At;
-       const Ot = tt.length / 3;
-       for (let Rt = 4 * bt; Rt < 4 * bt + 4; Rt++) tt.push(Lt[3 * Rt] * kt / 2 + Ut, Lt[3 * Rt + 1] * mt / 2 + Gt, Lt[3 * Rt + 2] * Tt / 2 + et);
-       for (const Lt of Rt) pt.push(Ot + Lt)
-     }
-   },
- ... (467 more removed lines; see GitHub link above)
+       return mr ? or ? rr("achievements:otherFriendsHaveOne") : rr("achievements:otherFriendsHaveMany", {
+         count: Wr
+       }) : or ? rr("achievements:friendsHaveOne") : rr("achievements:friendsHaveMany", {
+         count: Wr
+       })
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L573-L584` → after: `L182-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L182-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/314.js#L182-L203) · [Before (L573-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/314.js#L573-L584)

```diff
-       bt = tt
-     }
-     const et = {
-       11: "uraniumLine",
-       12: "centrifuge",
-       13: "reactorOnline",
-       14: "cryoCoolant",
-       15: "moreLasers"
-     };
- 
-     function kt() {
-       return bt ? Rt.length : At
+       let {
+         friend: Wr
+       } = rr;
+       const or = (0, mr.useRef)(null);
+       return (0, mr.useEffect)((() => () => {
+         Fr.c.release(or)
+       }), []), (0, Er.jsx)("button", {
+         ref: or,
+         type: "button",
+         className: "AchievementFriendName",
+         [Fr.g]: !0,
+         onClick: () => {
+           const rr = (0, Qr.c)(Wr.achName);
+           Fr.c.toggle(or, {
+             playerSocialPreview: null !== rr && void 0 !== rr ? rr : kr(Wr),
+             isFriend: !0,
+ ... (6 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L604-L606` → after: `L208-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L208-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/314.js#L208-L215) · [Before (L604-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/314.js#L604-L606)

```diff
-         key: pt[Lt],
-         params: {
-           [Lt]: ht ? String(Rt) : Rt
+         isError: !1,
+         name: rr.achName,
+         urlId: rr.achUrlId,
+         ranks: [],
+         cosmetics: {},
+         nameColour: pr.e,
+         location: {
+           status: "offline"
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L610-L614` → after: `L219-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L219-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/314.js#L219-L222) · [Before (L610-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/314.js#L610-L614)

```diff
-     const rt = {
-       tier: "coreTierName",
-       stage: "coreStageName",
-       atomic: "coreAtomicName"
-     };
+     var hr = or(42381),
+       cr = or(42386),
+       br = or(42388),
+       Gr = or(42397);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L616-L617` → after: `L224-L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L224-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/314.js#L224-L335) · [Before (L616-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/314.js#L616-L617)

```diff
-     function ft(tt, pt) {
-       return mt(tt) > 0 && pt < At
+     function tr(rr) {
+       let {
+         badge: Wr,
+         snapshot: or,
+         context: xr,
+         shownKey: Zr,
+         onShowTier: Br,
+         onClose: Ur,
+         nowMs: pr
+       } = rr;
+       const {
+         t: Kr,
+         selectedLanguage: Lr
+       } = (0, dr.v)(), lr = (0, Xr.B)(Wr, Zr), Qr = (0, Xr.v)(Wr, lr), Fr = null === lr.unlockedAt, ar = (0, Sr.h)(Kr, lr), Cr = Fr ? lr : Wr.next, Ar = null === Cr || null === Cr.countsIn || Cr.hidden ? null : (0, Sr.f)(Kr, Cr.countsIn, Cr.scope, Cr.countsInMaxPerMinute), wr = x … [truncated]
+         after: tr
+       } = (0, gr.g)(cr, "y", lr.key), Jr = (0, mr.useRef)(!0);
+ ... (96 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L621-L638` → after: `L339-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L339-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/314.js#L339-L357) · [Before (L621-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/314.js#L621-L638)

```diff
-       const pt = mt(tt);
-       if (pt > 0) return {
-         kind: "atomic",
-         n: pt,
-         short: `A${pt}`
-       };
-       const ht = function(tt) {
-         return tt >= 6 && tt <= 10 ? tt - 6 + 1 : 0
-       }(tt);
-       return ht > 0 ? {
-         kind: "stage",
-         n: ht,
-         short: `S${ht}`
-       } : {
-         kind: "tier",
-         n: tt,
- ... (2 more removed lines; see GitHub link above)
+       let {
+         view: Wr
+       } = rr;
+       const {
+         t: or,
+         selectedLanguage: mr
+       } = (0, dr.v)();
+       return null !== Wr.unlockedAt ? (0, Er.jsx)("span", {
+         className: "AchievementCabinetDetailDate",
+         children: Wr.undated ? or("achievements:earned") : or("achievements:unlockedOn", {
+           date: (0, Sr.d)(mr.code, Wr.unlockedAt)
+         })
+       }) : Wr.hidden ? (0, Er.jsx)("span", {
+         className: "AchievementCabinetDetailSecret",
+         children: or("achievements:secretProgress")
+       }) : Wr.progress && (0, Er.jsx)(br.b, {
+ ... (3 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L642` → after: `L361-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L361-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/314.js#L361-L409) · [Before (L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/314.js#L642)

```diff
-       return Rt[Math.max(1, Math.min(tt, Rt.length)) - 1]
+       let {
+         view: Wr,
+         next: or,
+         onPick: mr
+       } = rr;
+       const {
+         t: xr,
+         selectedLanguage: Zr
+       } = (0, dr.v)(), Rr = null === Wr.unlockedAt, gr = Rr ? (0, Sr.P)(xr, Zr.code, Wr.xp) : Wr.undated ? xr("achievements:earned") : (0, Sr.d)(Zr.code, Wr.unlockedAt);
+       return (0, Er.jsxs)("button", {
+         type: "button",
+         className: Vr()("AchievementCabinetTier", (0, Dr.d)(Wr.difficulty), {
+           Locked: Rr,
+           Next: or
+         }),
+         onClick: mr,
+ ... (33 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L645-L649` → after: `L412-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L412-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/314.js#L412-L432) · [Before (L645-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/314.js#L645-L649)

```diff
-     function qt(tt, pt) {
-       return tt < pt ? function(tt) {
-         var pt;
-         return null !== (pt = Rt[tt]) && void 0 !== pt ? pt : null
-       }(tt) : null
+     function vr(rr) {
+       let {
+         text: Wr
+       } = rr;
+       return (0, Er.jsx)(Ur.e, {
+         delayShow: 0,
+         tapToggles: !0,
+         edgeGap: 8,
+         tooltipInner: (0, Er.jsx)("div", {
+           className: "CircleInfoTooltip",
+           children: Wr
+         }),
+         children: (0, Er.jsx)("button", {
+           type: "button",
+           className: "AchievementCabinetDetailCountsIn",
+           "aria-label": Wr,
+ ... (5 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L654-L655` → after: `L436-L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L436-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/314.js#L436-L468) · [Before (L654-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/314.js#L654-L655)

```diff
-       var pt;
-       return null !== (pt = tt.baf2CoreOpen) && void 0 !== pt ? pt : At
+       let {
+         badge: Wr,
+         snapshot: or,
+         save: xr
+       } = rr;
+       const {
+         t: Vr
+       } = (0, dr.v)(), [gr, nr] = (0, mr.useState)(!1), Sr = (0, cr.d)(), [Br, zr] = (0, mr.useState)(null), Dr = rr => (0, Xr.c)(Wr, rr), pr = or.showcase.some(Dr), Kr = !pr && or.showcase.length >= Zr.f;
+       return (0, Er.jsxs)(Er.Fragment, {
+         children: [(0, Er.jsx)(Ur.e, {
+           tooltipInner: Vr("achievements:showcaseFull"),
+           hideTooltip: !Kr,
+           children: (0, Er.jsxs)(Nr.cb, {
+             className: "AchievementCabinetDetailAction",
+             active: pr,
+             disabled: Kr || gr || Sr,
+ ... (17 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L660` → after: `L472-L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L472-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/314.js#L472-L519) · [Before (L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/314.js#L660)

```diff
-       return Qt.includes(tt)
+       let {
+         groups: Wr,
+         rarities: or,
+         picked: mr,
+         onPick: xr,
+         dragProps: Vr
+       } = rr;
+       const {
+         t: Zr,
+         selectedLanguage: Rr
+       } = (0, dr.v)();
+       return (0, Er.jsxs)("section", {
+         className: "AchievementCabinetShelf AchievementCabinetLimitedTime",
+         children: [(0, Er.jsx)("div", {
+           className: "AchievementCabinetShelfLabel",
+           children: (0, Er.jsx)("span", {
+ ... (32 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L662-L664` → after: `L521-L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L521-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/314.js#L521-L523) · [Before (L662-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/314.js#L662-L664)

```diff
-     const Bt = (tt, pt) => pt.map((pt => [pt, [tt]])),
-       Dt = Object.fromEntries([...Bt("Furnace", ["Iron Bar", "Gold Bar", "Copper Bar"]), ...Bt("Workbench", ["Machine Bench", "Parts Bench", "Tool Bench", "Atomic Bench"]), ...Bt("Machine Bench", ["Burner Drill", "Crusher", "Smelter", "Conveyor Belt", "Tree Cutter", "Generator",  … [truncated]
-     new Set(["Recall Beacon", "Iron Hammer", "Wrench"]);
+     var qr = or(42405),
+       Hr = or(42362),
+       ur = or(42417);
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L667-L668` → after: `L526-L586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L526-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/314.js#L526-L586) · [Before (L667-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/314.js#L667-L668)

```diff
-       var pt;
-       return null !== (pt = Dt[tt]) && void 0 !== pt ? pt : ["Workbench"]
+       let {
+         snapshot: Wr,
+         sets: or,
+         onPick: xr,
+         onCreatorGames: Zr
+       } = rr;
+       const {
+         t: Rr
+       } = (0, dr.v)(), Xr = (0, ur.d)(Wr), nr = (0, mr.useRef)(null), Br = `${or.map((rr=>rr.scope)).join()}/${Xr.length>0}`, {
+         before: Nr,
+         after: Ur
+       } = (0, gr.g)(nr, "x", Br), zr = (rr, Wr) => {
+         const or = nr.current,
+           mr = rr * or.clientWidth * .75,
+           xr = (0, gr.d)(or, "x", or.scrollLeft + mr),
+           Vr = rr < 0 ? or.firstElementChild : or.lastElementChild;
+ ... (45 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L672` → after: `L590-L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L590-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/314.js#L590-L608) · [Before (L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/314.js#L672)

```diff
-       return Mt(tt)[0]
+       let {
+         direction: Wr,
+         onClick: or
+       } = rr;
+       const {
+         t: mr
+       } = (0, dr.v)();
+       return (0, Er.jsx)("button", {
+         type: "button",
+         className: Vr()("AchievementSetPickerArrow", Wr < 0 ? "AchievementSetPickerArrowBefore" : "AchievementSetPickerArrowAfter"),
+         "aria-label": mr(Wr < 0 ? "achievements:setsBack" : "achievements:setsMore"),
+         "data-pad-ignore": !0,
+         onClick: rr => {
+           or(Wr, rr.currentTarget)
+         },
+         children: (0, Er.jsx)(Rr.e, {
+ ... (3 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L679` → after: `L612-L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L612-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/314.js#L612-L645) · [Before (L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/314.js#L679)

```diff
-       return "on" === tt
+       let {
+         name: Wr,
+         count: or,
+         toClaim: mr = 0,
+         mastered: xr,
+         onClick: Zr
+       } = rr;
+       const {
+         t: Rr,
+         selectedLanguage: gr
+       } = (0, dr.v)(), Xr = Rr("achievements:toClaim", {
+         count: mr.toLocaleString(gr.code)
+       });
+       return (0, Er.jsxs)("div", {
+         ...(0, Nr.lb)({
+           focusOnClick: !1
+ ... (18 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L683-L688` → after: `L648-L667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L648-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/314.js#L648-L667) · [Before (L683-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/314.js#L683-L688)

```diff
-     function dt(tt, pt) {
-       for (var ht = arguments.length, Lt = new Array(ht > 2 ? ht - 2 : 0), Rt = 2; Rt < ht; Rt++) Lt[Rt - 2] = arguments[Rt];
-       return {
-         baf2RxAt: [tt[0], tt[1], tt[2]],
-         baf2RxVerb: pt,
-         baf2RxArgs: Lt
+     function yr(rr, Wr, or) {
+       const mr = [...rr];
+       return or < mr.length ? [mr[Wr], mr[or]] = [mr[or], mr[Wr]] : mr.push(...mr.splice(Wr, 1)), mr
+     }
+ 
+     function ir(rr, Wr, or) {
+       let mr;
+       if ("shelf" === Wr.from) {
+         if (null === Wr.badge.face.unlockedAt || "off" === or) return null;
+         mr = function(rr, Wr, or) {
+           const mr = rr.findIndex((rr => (0, Xr.c)(Wr, rr))),
+             xr = [...rr];
+           return -1 !== mr ? (xr[mr] = Wr.face.key, yr(xr, mr, or)) : (or < xr.length ? xr[or] = Wr.face.key : xr.push(Wr.face.key), xr)
+         }(rr, Wr.badge, or)
+       } else {
+         if (Wr.index < 0 || Wr.index >= rr.length) return null;
+ ... (4 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L691-L692` → after: `L671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/314.js#L671) · [Before (L691-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/314.js#L691-L692)

```diff
-     const Wt = 2,
-       ut = 4,
+     const Pr = 400,
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L694-L701` → after: `L673-L677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L673-L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/314.js#L673-L677) · [Before (L694-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/314.js#L694-L701)

```diff
-       gt = 16,
-       Ft = 32,
-       nt = 64,
-       vt = 128,
-       Zt = 256,
-       yt = 512;
-     var Nt = ht(432);
-     const wt = "Mob Farm",
+       rW = 24,
+       WW = 48,
+       oW = .84,
+       mW = 50,
+       xW = "data-achievement-drop",
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L703-L711` → after: `L679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/314.js#L679) · [Before (L703-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/314.js#L703-L711)

```diff
-         Pig: 1,
-         Cow: 1,
-         Sheep: 1,
-         Deer: 1,
-         Stag: 1,
-         "Draugr Zombie": 2,
-         "Draugr Skeleton": 2,
-         "Cave Golem": 3,
-         "Magma Golem": 3
+         phase: "idle"
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L715-L724` → after: `L682-L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L682-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/314.js#L682-L683) · [Before (L715-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/314.js#L715-L724)

```diff
-         1: 20,
-         2: 60,
-         3: 120
-       },
-       ct = "Caged ",
-       zt = " Spawner Block";
- 
-     function Et(tt) {
-       return `lifeform:${(0,Nt.Ue)(tt)}`
-     }
+         type: "none"
+       };
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L726-L734` → after: `L685-L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L685-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/314.js#L685-L688) · [Before (L726-L734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/314.js#L726-L734)

```diff
-     function St(tt) {
-       if (!tt) return null;
-       if (tt.startsWith(ct)) {
-         const pt = tt.slice(6);
-         return Ht.includes(pt) ? pt : null
-       }
-       if (tt.endsWith(zt)) {
-         const pt = tt.slice(0, -14);
-         return void 0 !== xt[pt] ? pt : null
+     function dW(rr, Wr) {
+       return {
+         state: rr,
+         effect: Wr
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L740-L744` → after: `L693-L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L693-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/314.js#L693-L697) · [Before (L740-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/314.js#L740-L744)

```diff
-       return !0 === tt.mobFarm
-     }
- 
-     function tp(tt, pt) {
-       return Vt[xt[pt]] * tt.opMs / 1e3
+       return dW(VW, "dragging" === rr.phase ? {
+         type: "cancel"
+       } : "pending" === rr.phase ? {
+         type: "release"
+       } : ZW)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L750-L752` → after: `L700-L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L700-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/314.js#L700-L701) · [Before (L750-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/314.js#L750-L752)

```diff
-     function Rp(tt) {
-       const pt = Rt.findIndex((pt => pt.unlocks.includes(tt)));
-       return pt < 0 ? 1 : pt + 1
+     function gW(rr, Wr, or) {
+       return Math.hypot(Wr - rr.startX, or - rr.startY) > jr
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L756` → after: `L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/314.js#L705) · [Before (L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/314.js#L756)

```diff
-       return Math.floor(tt).toLocaleString("en-US")
+       return String(rr)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L758-L759` → after: `L707-L709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L707-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/314.js#L707-L709) · [Before (L758-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/314.js#L758-L759)

```diff
-     var bp = ht(42627);
-     const Up = "baf2TerminalRequest";
+     var nW = or(11425);
+     const SW = 600,
+       EW = 150;
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L762-L768` → after: `L712-L713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L712-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/314.js#L712-L713) · [Before (L762-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/314.js#L762-L768)

```diff
-       const ht = "number" === typeof tt ? tt : "one" === tt ? 1 : "stack" === tt ? 99 : pt;
-       return Math.min(pt, ht)
-     }
-     const ep = ["running", "slowed", "noPower", "noInput", "outputFull", "noLasers", "blocked", "hold"];
- 
-     function kp(tt) {
-       return [0, 1, 2, 3].map((pt => 0 !== (tt & 1 << pt)))
+       var or, mr, xr;
+       return "off" === (xr = null === (or = document.elementFromPoint(rr, Wr)) || void 0 === or || null === (mr = or.closest(`[${xW}]`)) || void 0 === mr ? void 0 : mr.getAttribute(xW)) || "row" === xr ? xr : null !== xr && void 0 !== xr && /^\d+$/.test(xr) ? Number(xr) : null
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L772-L782` → after: `L717-L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L717-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/314.js#L717-L725) · [Before (L772-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/314.js#L772-L782)

```diff
-       const pt = [];
-       for (let ht = 8; ht + 2 < tt.length; ht += 3) pt.push([tt[ht], tt[ht + 1], tt[ht + 2]]);
-       return {
-         focus: [tt[0], tt[1], tt[2]],
-         lasers: kp(tt[3]),
-         open: kp(tt[4]),
-         live: kp(tt[5]),
-         on: 1 === tt[6],
-         state: ep[tt[7]],
-         blockers: pt
-       }
+       const Wr = new AbortController;
+       window.addEventListener("click", (or => {
+         or.target instanceof Node && rr.contains(or.target) && (or.preventDefault(), or.stopPropagation()), Wr.abort()
+       }), {
+         capture: !0,
+         signal: Wr.signal
+       }), setTimeout((() => {
+         Wr.abort()
+       }), SW)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L814-L930` → after: `L728-L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L728-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/314.js#L728-L735) · [Before (L814-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/314.js#L814-L930)

```diff
-     function ip(tt) {
-       return {
-         input: fp,
-         inputAmount: 1,
-         output: tt,
-         outputAmount: 1
-       }
-     }
-     const qp = ["Burner Drill", "Crusher", "Smelter", "Generator", "Press", "Wire Mill", "Alloy Kiln", "Electric Drill", "Assembler", "Tree Cutter", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Crystal Vat", "Recycler", "Crop Harvester", "Condenser", "Centrifuge", "Sy … [truncated]
-       op = ["Raw Porkchop", "Raw Beef", "Raw Mutton", "Raw Venison"],
-       Ip = ["Cooked Porkchop", "Steak", "Cooked Mutton", "Cooked Venison"],
-       Qp = function(tt, pt) {
-         return {
-           input: tt,
-           inputAmount: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
-           output: pt,
- ... (101 more removed lines; see GitHub link above)
+     function UW(rr, Wr, or, mr, xr, Vr, Zr) {
+       let dr, Rr = VW,
+         gr = 0,
+         Xr = 0,
+         nr = null,
+         Sr = {
+           x: rr.clientX,
+           y: rr.clientY
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L932-L939` → after: `L737-L754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L737-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/314.js#L737-L754) · [Before (L932-L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/314.js#L932-L939)

```diff
-         "Tree Cutter": {
-           kind: "Tree Cutter",
-           opMs: 4e3,
-           inputSlot: null,
-           fuelSlot: 0,
-           outputSlots: [1, 2, 3],
-           recipes: [],
-           treeCutter: !0
+         Er = !1,
+         Br = !1;
+       const Nr = new AbortController,
+         Ur = rr.target instanceof Node && rr.target !== Wr ? rr.target : null;
+       null === Ur || void 0 === Ur || Ur.addEventListener("touchmove", xr, {
+         passive: !1,
+         signal: Nr.signal
+       });
+       const zr = () => {
+           if (null === nr) return null;
+           const rr = (Wr = Sr.x, or = Sr.y, mr = nr.height, {
+             x: Wr,
+             y: or - rW - mr / 2
+           });
+           var Wr, or, mr;
+           nr.moveTo(rr.x, rr.y);
+ ... (2 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L941-L949` → after: `L756-L760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L756-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/314.js#L756-L760) · [Before (L941-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/314.js#L941-L949)

```diff
-         "Volt Engine": {
-           kind: "Volt Engine",
-           opMs: 4e3,
-           inputSlot: null,
-           fuelSlot: 0,
-           outputSlots: [],
-           recipes: [],
-           fuels: ["Voltite Cell"],
-           powerMade: 400
+         Dr = (rr, Wr) => {
+           Sr = {
+             x: rr,
+             y: Wr
+           }, Vr().over(or, zr())
```
